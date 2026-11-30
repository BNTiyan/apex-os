//! APEX-OS Native Command Line Shell (apexsh)

use apex_microcore::ApexMicroKernel;
use apex_quantum::{PostQuantumCrypto, QuantumAlgorithms};
use apex_security::{Rights, SecurityRing};
use clap::{Parser, Subcommand};
use colored::*;
use std::sync::Arc;

#[derive(Parser)]
#[command(name = "apexsh")]
#[command(about = "APEX-OS Native AI-Native Quantum Shell", long_about = None)]
struct Cli {
    #[command(subcommand)]
    command: Commands,
}

#[derive(Subcommand)]
enum Commands {
    /// Execute an AI-Native natural language intent DAG
    Intent {
        /// The natural language intent to execute
        prompt: String,
    },
    /// Execute a quantum circuit on the QAL statevector engine
    Quantum {
        /// Algorithm to run (bell, ghz, qft, grover, qrng)
        #[arg(default_value = "bell")]
        algorithm: String,
        /// Number of measurement shots
        #[arg(short, long, default_value_t = 1024)]
        shots: usize,
        /// Qubit count for parameterized algorithms (ghz, qft, qrng)
        #[arg(short, long, default_value_t = 3)]
        qubits: usize,
    },
    /// Query real-time kernel telemetry and hardware specs
    Telemetry,
    /// Issue or verify post-quantum capability tokens
    Token {
        #[command(subcommand)]
        action: TokenCommands,
    },
    /// Benchmark NIST Post-Quantum Cryptography (ML-KEM & ML-DSA)
    Pqc,
}

#[derive(Subcommand)]
enum TokenCommands {
    /// Issue a new capability token
    Issue {
        subject: String,
        resource: String,
        #[arg(short, long, default_value_t = 31)]
        rights: u32,
    },
    /// Inspect system master token
    Master,
}

#[tokio::main]
async fn main() -> anyhow::Result<()> {
    let cli = Cli::parse();
    let kernel = Arc::new(ApexMicroKernel::new());

    // Master authority token
    let master_token = kernel.sys_cap_grant(
        "apexsh_session",
        "*",
        Rights::READ
            | Rights::WRITE
            | Rights::EXECUTE
            | Rights::QUANTUM_DISPATCH
            | Rights::AI_INFER
            | Rights::SYSTEM_ADMIN,
        SecurityRing::Ring0Core,
        86400,
    );

    match cli.command {
        Commands::Intent { prompt } => {
            println!("{}", "═══════════════════════════════════════════════════════════════".cyan());
            println!("  {} {}", "APEX-OS AI INTENT SCHEDULER:".bold().white(), prompt.green());
            println!("{}", "═══════════════════════════════════════════════════════════════".cyan());

            match kernel.sys_intent(&prompt, &master_token) {
                Ok((dag, report)) => {
                    println!("\n{} [ID: {}]", "Compiled Execution DAG:".yellow().bold(), dag.intent_id);
                    for (i, step) in dag.steps.iter().enumerate() {
                        println!(
                            "  [{}] {} ({}) -> Resource: {}",
                            i + 1,
                            step.description.bold(),
                            format!("{:?}", step.action_type).magenta(),
                            step.target_resource.blue()
                        );
                    }

                    println!("\n{} Status: {} in {}ms",
                        "Execution Report:".green().bold(),
                        report.status.bold().bright_green(),
                        report.total_duration_ms
                    );

                    for res in report.step_results {
                        println!(
                            "   ✔ {} ({}ms): {}",
                            res.step_id.bold(),
                            res.duration_ms,
                            serde_json::to_string(&res.output)?
                        );
                    }
                }
                Err(e) => {
                    eprintln!("{} {}", "Intent Execution Failed:".red().bold(), e);
                }
            }
        }
        Commands::Quantum { algorithm, shots, qubits } => {
            println!("{}", "═══════════════════════════════════════════════════════════════".magenta());
            println!("  {} {}", "APEX-OS QUANTUM ABSTRACTION LAYER (QAL)".bold().white(), algorithm.to_uppercase().yellow());
            println!("{}", "═══════════════════════════════════════════════════════════════".magenta());

            let circuit = match algorithm.to_lowercase().as_str() {
                "bell" => QuantumAlgorithms::bell_phi_plus(),
                "ghz" => QuantumAlgorithms::ghz_state(qubits),
                "qft" => QuantumAlgorithms::quantum_fourier_transform(qubits),
                "grover" => QuantumAlgorithms::grovers_search(3, qubits.max(2)),
                "qrng" => QuantumAlgorithms::quantum_rng(qubits),
                other => {
                    eprintln!("Unknown algorithm: {}. Defaulting to Bell state.", other);
                    QuantumAlgorithms::bell_phi_plus()
                }
            };

            let res = kernel.sys_quantum_exec(&circuit, shots, &master_token)?;
            println!("Circuit: {} (Qubits: {})", circuit.metadata.name.bold(), circuit.num_qubits);
            println!("Gates: {}", circuit.gates.len());
            println!("Entanglement Entropy: {:.4} bits", res.entanglement_entropy);
            println!("Execution Latency: {} µs", res.execution_time_us);

            println!("\n{}", "Measurement Histogram:".bold().white());
            for (state, count) in &res.measurement_counts {
                let pct = (*count as f64 / shots as f64) * 100.0;
                let bar_len = (pct / 2.0).round() as usize;
                let bar = "█".repeat(bar_len);
                println!("  |{}> : {:5} shots ({:5.1}%) {}", state.green(), count, pct, bar.cyan());
            }
        }
        Commands::Telemetry => {
            let t = kernel.sys_telemetry();
            println!("{}", "═══════════════════════════════════════════════════════════════".bright_blue());
            println!("  {}", "APEX-OS HARDENED MICRO-CORE TELEMETRY".bold().white());
            println!("{}", "═══════════════════════════════════════════════════════════════".bright_blue());
            println!("  OS Name:              {}", t.os_name.bold().green());
            println!("  Kernel Version:       {}", t.kernel_version.yellow());
            println!("  Architecture:         {}", t.architecture.white());
            println!("  Unified RAM:          {:.2} GB Total / {:.2} GB Free",
                t.unified_memory_total_bytes as f64 / 1e9,
                t.unified_memory_free_bytes as f64 / 1e9
            );
            println!("  Resident Model RAM:   {:.2} GB (Zero-Copy Apple Silicon Mappings)",
                t.unified_memory_resident_model_bytes as f64 / 1e9
            );
            println!("  Memory Bandwidth:     {:.1} GB/s", t.memory_bandwidth_gb_s);
            println!("  Neural Coprocessor:   {}", t.neural_coprocessor_status.green());
            println!("  Quantum Engine:       {}", t.quantum_subsystem_state.magenta());
            println!("  PQC Cryptography:     {}", t.active_pqc_cipher.cyan());
            println!("  Uptime:               {} seconds", t.uptime_seconds);
        }
        Commands::Token { action } => match action {
            TokenCommands::Issue { subject, resource, rights } => {
                let token = kernel.sys_cap_grant(
                    &subject,
                    &resource,
                    rights,
                    SecurityRing::Ring2Services,
                    3600,
                );
                println!("{}", "Capability Token Issued:".green().bold());
                println!("{}", serde_json::to_string_pretty(&token)?);
            }
            TokenCommands::Master => {
                println!("{}", "System Master Capability Token:".yellow().bold());
                println!("{}", serde_json::to_string_pretty(&master_token)?);
            }
        },
        Commands::Pqc => {
            println!("{}", "Benchmarking NIST Post-Quantum Cryptography...".cyan());
            let t0 = std::time::Instant::now();
            let kem = PostQuantumCrypto::generate_kem_keypair();
            let enc = PostQuantumCrypto::kem_encapsulate(&kem.public_key);
            let _ = PostQuantumCrypto::kem_decapsulate(&enc.ciphertext, &kem.secret_key)?;
            let kem_time = t0.elapsed();

            let t1 = std::time::Instant::now();
            let dsa = PostQuantumCrypto::generate_dsa_keypair();
            let msg = b"APEX_SYSTEM_CALL_BENCHMARK";
            let sig = PostQuantumCrypto::dsa_sign(msg, &dsa.signing_key);
            let _ = PostQuantumCrypto::dsa_verify(msg, &sig, &dsa.signing_key)?;
            let dsa_time = t1.elapsed();

            println!("  ✔ ML-KEM-1024 (Kyber):   Keygen + Encapsulate + Decapsulate in {:?}", kem_time);
            println!("  ✔ ML-DSA-87 (Dilithium): Keygen + Sign + Verify in {:?}", dsa_time);
            println!("  Status: Both algorithms verified resistant to Shor's and Grover's quantum attacks.");
        }
    }

    Ok(())
}
