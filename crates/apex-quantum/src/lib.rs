//! APEX-OS Quantum Abstraction Layer (QAL) & Post-Quantum Cryptography Engine

pub mod algorithms;
pub mod circuit;
pub mod pqc;
pub mod statevector;

pub use algorithms::QuantumAlgorithms;
pub use circuit::{CircuitMetadata, QuantumCircuit, QuantumGate};
pub use pqc::{KemEncapsulation, MlDsaKeypair, MlKemKeypair, PostQuantumCrypto};
pub use statevector::{ComplexAmplitude, QuantumExecutionResult, StatevectorSimulator};

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn test_bell_state_simulation() {
        let circuit = QuantumAlgorithms::bell_phi_plus();
        let mut sim = StatevectorSimulator::new(2);
        let result = sim.execute(&circuit, 1000);

        // Bell state |Phi+> has equal probability (0.5) on |00> and |11>
        assert!(result.probabilities.contains_key("00"));
        assert!(result.probabilities.contains_key("11"));

        let p00 = *result.probabilities.get("00").unwrap();
        let p11 = *result.probabilities.get("11").unwrap();
        assert!((p00 - 0.5).abs() < 1e-5);
        assert!((p11 - 0.5).abs() < 1e-5);

        // Verify entanglement entropy is 1.0 bit (maximally entangled)
        assert!((result.entanglement_entropy - 1.0).abs() < 1e-4);
    }

    #[test]
    fn test_ghz_state() {
        let circuit = QuantumAlgorithms::ghz_state(3);
        let mut sim = StatevectorSimulator::new(3);
        let result = sim.execute(&circuit, 1000);

        assert!(result.probabilities.contains_key("000"));
        assert!(result.probabilities.contains_key("111"));
        let p000 = *result.probabilities.get("000").unwrap();
        let p111 = *result.probabilities.get("111").unwrap();
        assert!((p000 - 0.5).abs() < 1e-5);
        assert!((p111 - 0.5).abs() < 1e-5);
    }

    #[test]
    fn test_post_quantum_cryptography() {
        // Test ML-KEM
        let kem = PostQuantumCrypto::generate_kem_keypair();
        let enc = PostQuantumCrypto::kem_encapsulate(&kem.public_key);
        assert!(!enc.ciphertext.is_empty());
        assert!(!enc.shared_secret.is_empty());

        let dec = PostQuantumCrypto::kem_decapsulate(&enc.ciphertext, &kem.secret_key).unwrap();
        assert!(!dec.is_empty());

        // Test ML-DSA
        let dsa = PostQuantumCrypto::generate_dsa_keypair();
        let message = b"APEX_SYSTEM_CALL_SYS_INTENT_CAPABILITY_GRANT";
        let sig = PostQuantumCrypto::dsa_sign(message, &dsa.signing_key);
        assert!(PostQuantumCrypto::dsa_verify(message, &sig, &dsa.signing_key).is_ok());
    }
}
