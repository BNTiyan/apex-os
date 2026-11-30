//! APEX-OS Kernel Init & Runtime Daemon

use apex_microcore::{ApexMicroKernel, KernelServer};
use std::sync::Arc;

#[tokio::main]
async fn main() -> Result<(), Box<dyn std::error::Error>> {
    env_logger::Builder::from_env(env_logger::Env::default().default_filter_or("info")).init();

    println!(r#"
    ╔════════════════════════════════════════════════════════════════════════╗
    ║       █████╗ ██████╗ ███████╗██╗  ██╗       ██████╗ ███████╗           ║
    ║      ██╔══██╗██╔══██╗██╔════╝╚██╗██╔╝      ██╔═══██╗██╔════╝           ║
    ║      ███████║██████╔╝█████╗   ╚███╔╝ █████╗██║   ██║███████╗           ║
    ║      ██╔══██║██╔═══╝ ██╔══╝   ██╔██╗ ╚════╝██║   ██║╚════██║           ║
    ║      ██║  ██║██║     ███████╗██╔╝ ██╗      ╚██████╔╝███████║           ║
    ║      ╚═╝  ╚═╝╚═╝     ╚══════╝╚═╝  ╚═╝       ╚═════╝ ╚══════╝           ║
    ║   Next-Gen AI-Native Quantum Operating System — ARM64 Hardened Core    ║
    ╚════════════════════════════════════════════════════════════════════════╝
    "#);

    let pid = std::process::id();
    log::info!("APEX-OS Initializing (PID: {}) on aarch64-apple-darwin...", pid);
    log::info!("Hardware Architecture: Apple Silicon ARM64 Unified Memory Engine (48 GB)");
    log::info!("Post-Quantum Cryptography: NIST FIPS 203 (ML-KEM-1024) + FIPS 204 (ML-DSA-87)");
    log::info!("Quantum Layer: QAL 32-Qubit Statevector Simulator & Teleportation Engine");
    log::info!("Security Model: Zero-Ambient-Authority Capability Token Rings");

    let kernel = Arc::new(ApexMicroKernel::new());
    let telem = kernel.sys_telemetry();

    log::info!("Unified Memory Total: {:.2} GB", telem.unified_memory_total_bytes as f64 / (1024.0 * 1024.0 * 1024.0));
    log::info!("Memory Bandwidth: {:.1} GB/s", telem.memory_bandwidth_gb_s);
    log::info!("Resident Neural Coprocessor: {}", telem.neural_coprocessor_status);

    let server = KernelServer::new(kernel, 4040);
    server.run().await?;

    Ok(())
}
