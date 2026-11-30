//! APEX-OS Microkernel IPC & API Server
//!
//! Exposes kernel system calls to the native CLI (`apexsh`) and
//! the Generative Desktop Canvas.

use crate::kernel::ApexMicroKernel;
use apex_quantum::QuantumAlgorithms;
use apex_security::{Rights, SecurityRing};
use serde::{Deserialize, Serialize};
use std::sync::Arc;
use tokio::io::{AsyncReadExt, AsyncWriteExt};
use tokio::net::TcpListener;

#[derive(Debug, Deserialize)]
pub struct IntentRequest {
    pub prompt: String,
    pub token_id: Option<String>,
}

#[derive(Debug, Deserialize)]
pub struct QuantumRequest {
    pub algorithm: String,
    pub num_qubits: Option<usize>,
    pub shots: Option<usize>,
}

#[derive(Debug, Serialize)]
pub struct ApiResponse<T> {
    pub success: bool,
    pub data: Option<T>,
    pub error: Option<String>,
}

pub struct KernelServer {
    kernel: Arc<ApexMicroKernel>,
    port: u16,
}

impl KernelServer {
    pub fn new(kernel: Arc<ApexMicroKernel>, port: u16) -> Self {
        Self { kernel, port }
    }

    pub async fn run(&self) -> Result<(), Box<dyn std::error::Error>> {
        let listener = TcpListener::bind(format!("127.0.0.1:{}", self.port)).await?;
        log::info!("APEX-OS Microkernel IPC listening on http://127.0.0.1:{}", self.port);

        // Pre-issue a Master System Capability Token for the desktop interface
        let master_token = self.kernel.sys_cap_grant(
            "apex_generative_desktop",
            "*",
            Rights::READ
                | Rights::WRITE
                | Rights::EXECUTE
                | Rights::QUANTUM_DISPATCH
                | Rights::AI_INFER
                | Rights::SYSTEM_ADMIN,
            SecurityRing::Ring0Core,
            86400 * 365,
        );

        loop {
            let (mut socket, _) = listener.accept().await?;
            let kernel = Arc::clone(&self.kernel);
            let token = master_token.clone();

            tokio::spawn(async move {
                let mut buf = vec![0u8; 65536];
                let n = match socket.read(&mut buf).await {
                    Ok(n) if n > 0 => n,
                    _ => return,
                };

                let request_str = String::from_utf8_lossy(&buf[..n]);
                let lines: Vec<&str> = request_str.lines().collect();
                if lines.is_empty() {
                    return;
                }

                let first_line = lines[0];
                let parts: Vec<&str> = first_line.split_whitespace().collect();
                if parts.len() < 2 {
                    return;
                }

                let method = parts[0];
                let path = parts[1];

                // Extract body if POST
                let body = if let Some(pos) = request_str.find("\r\n\r\n") {
                    &request_str[pos + 4..]
                } else {
                    ""
                };

                let (status, response_json) = match (method, path) {
                    ("GET", "/api/telemetry") => {
                        let telem = kernel.sys_telemetry();
                        (200, serde_json::to_string(&ApiResponse {
                            success: true,
                            data: Some(telem),
                            error: None,
                        }).unwrap())
                    }
                    ("GET", "/api/token/master") => {
                        (200, serde_json::to_string(&ApiResponse {
                            success: true,
                            data: Some(token.clone()),
                            error: None,
                        }).unwrap())
                    }
                    ("POST", "/api/intent") => {
                        match serde_json::from_str::<IntentRequest>(body) {
                            Ok(req) => match kernel.sys_intent(&req.prompt, &token) {
                                Ok((dag, report)) => (200, serde_json::to_string(&ApiResponse {
                                    success: true,
                                    data: Some(serde_json::json!({
                                        "dag": dag,
                                        "report": report
                                    })),
                                    error: None,
                                }).unwrap()),
                                Err(e) => (400, serde_json::to_string(&ApiResponse::<serde_json::Value> {
                                    success: false,
                                    data: None,
                                    error: Some(e.to_string()),
                                }).unwrap()),
                            },
                            Err(e) => (400, serde_json::to_string(&ApiResponse::<serde_json::Value> {
                                success: false,
                                data: None,
                                error: Some(format!("Invalid request body: {}", e)),
                            }).unwrap()),
                        }
                    }
                    ("POST", "/api/quantum") => {
                        match serde_json::from_str::<QuantumRequest>(body) {
                            Ok(req) => {
                                let shots = req.shots.unwrap_or(1024);
                                let circuit = match req.algorithm.as_str() {
                                    "bell" => QuantumAlgorithms::bell_phi_plus(),
                                    "ghz" => QuantumAlgorithms::ghz_state(req.num_qubits.unwrap_or(3)),
                                    "qft" => QuantumAlgorithms::quantum_fourier_transform(req.num_qubits.unwrap_or(4)),
                                    "grover" => QuantumAlgorithms::grovers_search(3, req.num_qubits.unwrap_or(3)),
                                    "qrng" => QuantumAlgorithms::quantum_rng(req.num_qubits.unwrap_or(8)),
                                    _ => QuantumAlgorithms::bell_phi_plus(),
                                };

                                match kernel.sys_quantum_exec(&circuit, shots, &token) {
                                    Ok(res) => (200, serde_json::to_string(&ApiResponse {
                                        success: true,
                                        data: Some(serde_json::json!({
                                            "circuit": circuit,
                                            "result": res
                                        })),
                                        error: None,
                                    }).unwrap()),
                                    Err(e) => (400, serde_json::to_string(&ApiResponse::<serde_json::Value> {
                                        success: false,
                                        data: None,
                                        error: Some(e.to_string()),
                                    }).unwrap()),
                                }
                            }
                            Err(e) => (400, serde_json::to_string(&ApiResponse::<serde_json::Value> {
                                success: false,
                                data: None,
                                error: Some(format!("Invalid quantum request: {}", e)),
                            }).unwrap()),
                        }
                    }
                    ("OPTIONS", _) => {
                        (204, String::new())
                    }
                    _ => {
                        (404, serde_json::to_string(&ApiResponse::<serde_json::Value> {
                            success: false,
                            data: None,
                            error: Some("Endpoint not found".to_string()),
                        }).unwrap())
                    }
                };

                let response_headers = format!(
                    "HTTP/1.1 {} OK\r\n\
                    Content-Type: application/json\r\n\
                    Access-Control-Allow-Origin: *\r\n\
                    Access-Control-Allow-Methods: GET, POST, OPTIONS\r\n\
                    Access-Control-Allow-Headers: Content-Type, Authorization\r\n\
                    Content-Length: {}\r\n\
                    Connection: close\r\n\r\n{}",
                    status,
                    response_json.len(),
                    response_json
                );

                let _ = socket.write_all(response_headers.as_bytes()).await;
            });
        }
    }
}
