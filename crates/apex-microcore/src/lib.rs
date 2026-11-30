//! APEX-OS Microkernel Core Library

pub mod intent;
pub mod kernel;
pub mod server;

pub use intent::{ActionType, IntentDAG, IntentExecutionReport, IntentScheduler, IntentStep};
pub use kernel::{ApexMicroKernel, KernelError, SystemTelemetry};
pub use server::KernelServer;

#[cfg(test)]
mod tests {
    use super::*;
    use apex_security::{Rights, SecurityRing};

    #[test]
    fn test_kernel_intent_execution() {
        let kernel = ApexMicroKernel::new();
        let token = kernel.sys_cap_grant(
            "test_user",
            "*",
            Rights::READ | Rights::WRITE | Rights::QUANTUM_DISPATCH | Rights::AI_INFER,
            SecurityRing::Ring2Services,
            3600,
        );

        let prompt = "Execute Bell state entanglement and log audit trail";
        let (dag, report) = kernel.sys_intent(prompt, &token).unwrap();

        assert_eq!(dag.steps.len(), 3);
        assert_eq!(report.status, "completed");
        assert_eq!(report.step_results.len(), 3);

        let telem = kernel.sys_telemetry();
        assert_eq!(telem.total_intents_executed, 1);
    }
}
