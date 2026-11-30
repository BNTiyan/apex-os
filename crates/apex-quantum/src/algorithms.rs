//! Canonical Quantum Algorithm Circuits

use crate::circuit::QuantumCircuit;
use std::f64::consts::PI;

pub struct QuantumAlgorithms;

impl QuantumAlgorithms {
    /// Generates Bell state |Phi+> = 1/sqrt(2) (|00> + |11>)
    pub fn bell_phi_plus() -> QuantumCircuit {
        let mut qc = QuantumCircuit::new(2, "Bell State |Phi+>");
        qc.metadata.description = "Maximally entangled 2-qubit EPR pair".to_string();
        qc.h(0);
        qc.cnot(0, 1);
        qc
    }

    /// Generates Greenberger–Horne–Zeilinger (GHZ) state 1/sqrt(2) (|0...0> + |1...1>)
    pub fn ghz_state(num_qubits: usize) -> QuantumCircuit {
        assert!(num_qubits >= 3, "GHZ state requires at least 3 qubits");
        let mut qc = QuantumCircuit::new(num_qubits, "GHZ Maximally Entangled State");
        qc.metadata.description = format!("{}-qubit tripartite entangled state", num_qubits);
        qc.h(0);
        for i in 0..(num_qubits - 1) {
            qc.cnot(i, i + 1);
        }
        qc
    }

    /// Quantum Fourier Transform (QFT) over n qubits
    pub fn quantum_fourier_transform(n: usize) -> QuantumCircuit {
        let mut qc = QuantumCircuit::new(n, "Quantum Fourier Transform");
        qc.metadata.description = format!("{}-qubit discrete quantum Fourier transform", n);

        for j in (0..n).rev() {
            qc.h(j);
            for k in (0..j).rev() {
                let distance = j - k + 1;
                let theta = 2.0 * PI / (1 << distance) as f64;
                qc.rz(k, theta / 2.0);
                qc.cnot(j, k);
                qc.rz(k, -theta / 2.0);
                qc.cnot(j, k);
            }
        }

        // Bit-reversal swap network
        for i in 0..(n / 2) {
            qc.swap(i, n - 1 - i);
        }

        qc
    }

    /// Grover's Quantum Search for a marked item in an unstructured database of size 2^n
    pub fn grovers_search(target_idx: usize, num_qubits: usize) -> QuantumCircuit {
        assert!(num_qubits >= 2, "Grover search requires at least 2 qubits");
        assert!(
            target_idx < (1 << num_qubits),
            "Target index out of Hilbert space range"
        );

        let mut qc = QuantumCircuit::new(num_qubits, "Grover Quantum Search");
        qc.metadata.description = format!(
            "Grover search targeting state |{:0width$b}> out of {} states",
            target_idx,
            1 << num_qubits,
            width = num_qubits
        );

        // Step 1: Equal superposition
        for q in 0..num_qubits {
            qc.h(q);
        }

        // Optimal number of Grover iterations R approx (pi / 4) * sqrt(2^n)
        let num_iterations = ((PI / 4.0) * ((1 << num_qubits) as f64).sqrt()).round() as usize;

        for _ in 0..num_iterations.max(1) {
            // Oracle: Phase flip target state
            // Invert bits where target_idx has 0
            for q in 0..num_qubits {
                if (target_idx & (1 << q)) == 0 {
                    qc.x(q);
                }
            }

            // Multi-controlled Z using H + Toffoli/CNot + H on last qubit
            qc.h(num_qubits - 1);
            if num_qubits == 2 {
                qc.cnot(0, 1);
            } else if num_qubits == 3 {
                qc.toffoli(0, 1, 2);
            } else {
                // Approximate MCX
                for q in 0..(num_qubits - 1) {
                    qc.cnot(q, num_qubits - 1);
                }
            }
            qc.h(num_qubits - 1);

            for q in 0..num_qubits {
                if (target_idx & (1 << q)) == 0 {
                    qc.x(q);
                }
            }

            // Step 3: Diffusion Operator (Inversion about the mean: 2|s><s| - I)
            for q in 0..num_qubits {
                qc.h(q);
                qc.x(q);
            }

            qc.h(num_qubits - 1);
            if num_qubits == 2 {
                qc.cnot(0, 1);
            } else if num_qubits == 3 {
                qc.toffoli(0, 1, 2);
            } else {
                for q in 0..(num_qubits - 1) {
                    qc.cnot(q, num_qubits - 1);
                }
            }
            qc.h(num_qubits - 1);

            for q in 0..num_qubits {
                qc.x(q);
                qc.h(q);
            }
        }

        qc
    }

    /// True Quantum Random Number Generator (QRNG)
    pub fn quantum_rng(num_bits: usize) -> QuantumCircuit {
        let mut qc = QuantumCircuit::new(num_bits, "Quantum Random Number Generator");
        qc.metadata.description = format!("Entropy extraction via {}-qubit Hadamard gates", num_bits);
        for q in 0..num_bits {
            qc.h(q);
        }
        qc
    }
}
