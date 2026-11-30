//! High-Performance Quantum Statevector Simulator

use crate::circuit::{QuantumCircuit, QuantumGate};
use num_complex::Complex64;
use rand::Rng;
use serde::{Deserialize, Serialize};
use std::collections::BTreeMap;
use std::f64::consts::FRAC_1_SQRT_2;

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct QuantumExecutionResult {
    pub num_qubits: usize,
    pub shots: usize,
    pub measurement_counts: BTreeMap<String, usize>,
    pub probabilities: BTreeMap<String, f64>,
    pub state_amplitudes: Vec<ComplexAmplitude>,
    pub entanglement_entropy: f64,
    pub execution_time_us: u128,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct ComplexAmplitude {
    pub basis_state: String,
    pub real: f64,
    pub imag: f64,
    pub probability: f64,
}

pub struct StatevectorSimulator {
    num_qubits: usize,
    dim: usize,
    state: Vec<Complex64>,
}

impl StatevectorSimulator {
    pub fn new(num_qubits: usize) -> Self {
        assert!(
            num_qubits <= 28,
            "Statevector simulator limited to 28 qubits (2^28 = 268M amplitudes)"
        );
        let dim = 1 << num_qubits;
        let mut state = vec![Complex64::new(0.0, 0.0); dim];
        state[0] = Complex64::new(1.0, 0.0); // Initialize to |0...0>
        Self {
            num_qubits,
            dim,
            state,
        }
    }

    /// Reset statevector to |0...0>
    pub fn reset(&mut self) {
        for s in self.state.iter_mut() {
            *s = Complex64::new(0.0, 0.0);
        }
        self.state[0] = Complex64::new(1.0, 0.0);
    }

    /// Apply an arbitrary single-qubit 2x2 unitary matrix
    pub fn apply_unitary_1q(&mut self, target: usize, u: [[Complex64; 2]; 2]) {
        let step = 1 << target;
        let half_step = step;
        let double_step = step << 1;

        for block in (0..self.dim).step_by(double_step) {
            for i in 0..half_step {
                let idx0 = block + i;
                let idx1 = idx0 + step;

                let a = self.state[idx0];
                let b = self.state[idx1];

                self.state[idx0] = u[0][0] * a + u[0][1] * b;
                self.state[idx1] = u[1][0] * a + u[1][1] * b;
            }
        }
    }

    /// Execute a full quantum circuit and return execution results
    pub fn execute(&mut self, circuit: &QuantumCircuit, shots: usize) -> QuantumExecutionResult {
        let start_time = std::time::Instant::now();
        assert_eq!(
            self.num_qubits, circuit.num_qubits,
            "Circuit qubit count mismatch"
        );
        self.reset();

        for gate in &circuit.gates {
            self.apply_gate(gate);
        }

        // Calculate probabilities
        let mut probabilities = BTreeMap::new();
        let mut amplitudes_report = Vec::new();
        let probs: Vec<f64> = self.state.iter().map(|c| c.norm_sqr()).collect();

        for (idx, &prob) in probs.iter().enumerate() {
            if prob > 1e-7 {
                let bitstr = format!("{:0width$b}", idx, width = self.num_qubits);
                probabilities.insert(bitstr.clone(), prob);
                let amp = self.state[idx];
                amplitudes_report.push(ComplexAmplitude {
                    basis_state: bitstr,
                    real: amp.re,
                    imag: amp.im,
                    probability: prob,
                });
            }
        }

        // Sample shots Monte-Carlo
        let mut rng = rand::thread_rng();
        let mut counts = BTreeMap::new();

        if shots > 0 {
            // Build cumulative distribution
            let mut cum_dist = Vec::with_capacity(self.dim);
            let mut acc = 0.0;
            for &p in &probs {
                acc += p;
                cum_dist.push(acc);
            }

            for _ in 0..shots {
                let sample: f64 = rng.gen();
                let chosen_idx = match cum_dist.binary_search_by(|val| {
                    val.partial_cmp(&sample).unwrap_or(std::cmp::Ordering::Less)
                }) {
                    Ok(idx) => idx,
                    Err(idx) => idx.min(self.dim - 1),
                };
                let bitstr = format!("{:0width$b}", chosen_idx, width = self.num_qubits);
                *counts.entry(bitstr).or_insert(0) += 1;
            }
        }

        let entropy = self.calculate_bipartite_entanglement_entropy();
        let elapsed = start_time.elapsed().as_micros();

        QuantumExecutionResult {
            num_qubits: self.num_qubits,
            shots,
            measurement_counts: counts,
            probabilities,
            state_amplitudes: amplitudes_report,
            entanglement_entropy: entropy,
            execution_time_us: elapsed,
        }
    }

    pub fn apply_gate(&mut self, gate: &QuantumGate) {
        match gate {
            QuantumGate::H(q) => {
                let s = Complex64::new(FRAC_1_SQRT_2, 0.0);
                self.apply_unitary_1q(*q, [[s, s], [s, -s]]);
            }
            QuantumGate::X(q) => {
                let zero = Complex64::new(0.0, 0.0);
                let one = Complex64::new(1.0, 0.0);
                self.apply_unitary_1q(*q, [[zero, one], [one, zero]]);
            }
            QuantumGate::Y(q) => {
                let zero = Complex64::new(0.0, 0.0);
                let neg_i = Complex64::new(0.0, -1.0);
                let pos_i = Complex64::new(0.0, 1.0);
                self.apply_unitary_1q(*q, [[zero, neg_i], [pos_i, zero]]);
            }
            QuantumGate::Z(q) => {
                let zero = Complex64::new(0.0, 0.0);
                let one = Complex64::new(1.0, 0.0);
                self.apply_unitary_1q(*q, [[one, zero], [zero, -one]]);
            }
            QuantumGate::S(q) => {
                let zero = Complex64::new(0.0, 0.0);
                let one = Complex64::new(1.0, 0.0);
                let i = Complex64::new(0.0, 1.0);
                self.apply_unitary_1q(*q, [[one, zero], [zero, i]]);
            }
            QuantumGate::T(q) => {
                let zero = Complex64::new(0.0, 0.0);
                let one = Complex64::new(1.0, 0.0);
                let diag = Complex64::new(FRAC_1_SQRT_2, FRAC_1_SQRT_2);
                self.apply_unitary_1q(*q, [[one, zero], [zero, diag]]);
            }
            QuantumGate::Rx(q, theta) => {
                let half_theta = theta / 2.0;
                let c = Complex64::new(half_theta.cos(), 0.0);
                let neg_i_s = Complex64::new(0.0, -half_theta.sin());
                self.apply_unitary_1q(*q, [[c, neg_i_s], [neg_i_s, c]]);
            }
            QuantumGate::Ry(q, theta) => {
                let half_theta = theta / 2.0;
                let c = Complex64::new(half_theta.cos(), 0.0);
                let s = Complex64::new(half_theta.sin(), 0.0);
                self.apply_unitary_1q(*q, [[c, -s], [s, c]]);
            }
            QuantumGate::Rz(q, theta) => {
                let half_theta = theta / 2.0;
                let exp_neg = Complex64::new(half_theta.cos(), -half_theta.sin());
                let exp_pos = Complex64::new(half_theta.cos(), half_theta.sin());
                let zero = Complex64::new(0.0, 0.0);
                self.apply_unitary_1q(*q, [[exp_neg, zero], [zero, exp_pos]]);
            }
            QuantumGate::CNot(c, t) => {
                let c_mask = 1 << c;
                let t_mask = 1 << t;
                for idx in 0..self.dim {
                    if (idx & c_mask) != 0 && (idx & t_mask) == 0 {
                        let flipped = idx | t_mask;
                        self.state.swap(idx, flipped);
                    }
                }
            }
            QuantumGate::CZ(c, t) => {
                let c_mask = 1 << c;
                let t_mask = 1 << t;
                for idx in 0..self.dim {
                    if (idx & c_mask) != 0 && (idx & t_mask) != 0 {
                        self.state[idx] = -self.state[idx];
                    }
                }
            }
            QuantumGate::Swap(q1, q2) => {
                let m1 = 1 << q1;
                let m2 = 1 << q2;
                for idx in 0..self.dim {
                    let b1 = (idx & m1) != 0;
                    let b2 = (idx & m2) != 0;
                    if b1 && !b2 {
                        let swapped = (idx ^ m1) | m2;
                        self.state.swap(idx, swapped);
                    }
                }
            }
            QuantumGate::Toffoli(c1, c2, t) => {
                let m_c1 = 1 << c1;
                let m_c2 = 1 << c2;
                let m_t = 1 << t;
                for idx in 0..self.dim {
                    if (idx & m_c1) != 0 && (idx & m_c2) != 0 && (idx & m_t) == 0 {
                        let flipped = idx | m_t;
                        self.state.swap(idx, flipped);
                    }
                }
            }
        }
    }

    /// Calculate von Neumann Entanglement Entropy between Qubit 0 and the rest
    /// S(rho_0) = -Tr(rho_0 * log2(rho_0))
    pub fn calculate_bipartite_entanglement_entropy(&self) -> f64 {
        if self.num_qubits < 2 {
            return 0.0;
        }

        // Trace out all qubits except qubit 0 to form 2x2 reduced density matrix rho_0
        let mut rho_00 = 0.0;
        let mut rho_11 = 0.0;
        let mut rho_01 = Complex64::new(0.0, 0.0);

        let half_dim = self.dim / 2;
        for i in 0..half_dim {
            let idx0 = i << 1;
            let idx1 = idx0 | 1;

            let a = self.state[idx0];
            let b = self.state[idx1];

            rho_00 += a.norm_sqr();
            rho_11 += b.norm_sqr();
            rho_01 += a * b.conj();
        }

        // Eigenvalues of 2x2 Hermitian matrix
        let tr = rho_00 + rho_11;
        let det = rho_00 * rho_11 - rho_01.norm_sqr();
        let disc = ((tr * tr) / 4.0 - det).max(0.0).sqrt();

        let lambda1 = ((tr / 2.0) + disc).clamp(0.0, 1.0);
        let lambda2 = ((tr / 2.0) - disc).clamp(0.0, 1.0);

        let mut entropy = 0.0;
        if lambda1 > 1e-12 {
            entropy -= lambda1 * lambda1.log2();
        }
        if lambda2 > 1e-12 {
            entropy -= lambda2 * lambda2.log2();
        }

        entropy
    }
}
