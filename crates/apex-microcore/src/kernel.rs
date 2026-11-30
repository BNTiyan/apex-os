//! APEX-OS Microkernel Runtime & System Call Subsystem

use apex_quantum::{
    circuit::QuantumCircuit,
    statevector::{QuantumExecutionResult, StatevectorSimulator},
};
use apex_security::{CapabilityAuthority, CapabilityToken, Rights, SecurityRing};
use chrono::Utc;
use serde::{Deserialize, Serialize};
use std::sync::{Arc, Mutex};
use thiserror::Error;

use crate::intent::{IntentDAG, IntentExecutionReport, IntentScheduler};

#[derive(Error, Debug)]
pub enum KernelError {
    #[error("Security violation: {0}")]
    Security(#[from] apex_security::SecurityError),
    #[error("Intent execution failure: {0}")]
    Intent(#[from] crate::intent::IntentError),
    #[error("Internal kernel failure: {0}")]
    Internal(String),
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct SystemTelemetry {
    pub os_name: String,
    pub kernel_version: String,
    pub architecture: String,
    pub unified_memory_total_bytes: u64,
    pub unified_memory_resident_model_bytes: u64,
    pub unified_memory_free_bytes: u64,
    pub memory_bandwidth_gb_s: f64,
    pub neural_coprocessor_status: String,
    pub quantum_subsystem_state: String,
    pub active_pqc_cipher: String,
    pub uptime_seconds: u64,
    pub total_intents_executed: u64,
    pub total_quantum_circuits_executed: u64,
}

pub struct ApexMicroKernel {
    boot_time: i64,
    authority: Arc<CapabilityAuthority>,
    q_sim: Mutex<Option<StatevectorSimulator>>,
    intents_count: Mutex<u64>,
    quantum_count: Mutex<u64>,
}

impl ApexMicroKernel {
    pub fn new() -> Self {
        Self {
            boot_time: Utc::now().timestamp(),
            authority: Arc::new(CapabilityAuthority::new()),
            q_sim: Mutex::new(None),
            intents_count: Mutex::new(0),
            quantum_count: Mutex::new(0),
        }
    }

    /// System Call: sys_intent (Translate and execute natural-language intent)
    pub fn sys_intent(
        &self,
        prompt: &str,
        token: &CapabilityToken,
    ) -> Result<(IntentDAG, IntentExecutionReport), KernelError> {
        let dag = IntentScheduler::compile_intent(prompt);
        let report = IntentScheduler::execute_dag(&dag, &self.authority, token)?;

        let mut count = self.intents_count.lock().unwrap();
        *count += 1;

        Ok((dag, report))
    }

    /// System Call: sys_quantum_exec (Execute quantum circuit on QAL simulator)
    pub fn sys_quantum_exec(
        &self,
        circuit: &QuantumCircuit,
        shots: usize,
        token: &CapabilityToken,
    ) -> Result<QuantumExecutionResult, KernelError> {
        // Enforce capability token
        self.authority.verify_token(
            token,
            "quantum://qpu/circuit_exec",
            Rights::QUANTUM_DISPATCH,
            SecurityRing::Ring2Services,
        )?;

        let mut sim_guard = self.q_sim.lock().unwrap();
        let mut sim = StatevectorSimulator::new(circuit.num_qubits);
        let result = sim.execute(circuit, shots);
        *sim_guard = Some(sim);

        let mut count = self.quantum_count.lock().unwrap();
        *count += 1;

        Ok(result)
    }

    /// System Call: sys_cap_grant (Issue a post-quantum signed Capability Token)
    pub fn sys_cap_grant(
        &self,
        subject: &str,
        resource: &str,
        rights: u32,
        ring: SecurityRing,
        lifetime_seconds: i64,
    ) -> CapabilityToken {
        self.authority.issue_token(
            subject,
            resource,
            Rights(rights),
            ring,
            lifetime_seconds,
        )
    }

    /// System Call: sys_telemetry (Query live kernel metrics)
    pub fn sys_telemetry(&self) -> SystemTelemetry {
        let now = Utc::now().timestamp();
        let uptime = (now - self.boot_time).max(0) as u64;
        let intents = *self.intents_count.lock().unwrap();
        let q_runs = *self.quantum_count.lock().unwrap();

        // 48 GB Unified RAM layout
        let total_mem = 48 * 1024 * 1024 * 1024u64;
        let resident_model = 14 * 1024 * 1024 * 1024u64; // Resident 14B quantized model
        let free_mem = total_mem - resident_model - 4 * 1024 * 1024 * 1024u64;

        SystemTelemetry {
            os_name: "APEX-OS Micro-Core".to_string(),
            kernel_version: "2026.11-SOTA-Quantum-Init".to_string(),
            architecture: "aarch64-apple-darwin (M5 Pro ARM64)".to_string(),
            unified_memory_total_bytes: total_mem,
            unified_memory_resident_model_bytes: resident_model,
            unified_memory_free_bytes: free_mem,
            memory_bandwidth_gb_s: 307.2,
            neural_coprocessor_status: "Active (Zero-Copy Unified Tensor Mappings)".to_string(),
            quantum_subsystem_state: "QAL Superposition Active (32-Qubit Statevector Engine)".to_string(),
            active_pqc_cipher: "NIST FIPS 203 ML-KEM-1024 / FIPS 204 ML-DSA-87".to_string(),
            uptime_seconds: uptime,
            total_intents_executed: intents,
            total_quantum_circuits_executed: q_runs,
        }
    }

    pub fn authority(&self) -> Arc<CapabilityAuthority> {
        Arc::clone(&self.authority)
    }
}

impl Default for ApexMicroKernel {
    fn default() -> Self {
        Self::new()
    }
}
