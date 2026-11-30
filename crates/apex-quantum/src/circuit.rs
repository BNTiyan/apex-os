//! Quantum Circuit and Gate Definitions

use serde::{Deserialize, Serialize};

#[derive(Debug, Clone, PartialEq, Serialize, Deserialize)]
pub enum QuantumGate {
    /// Hadamard Gate (creates equal superposition)
    H(usize),
    /// Pauli-X (Bit-flip / NOT gate)
    X(usize),
    /// Pauli-Y (Bit-and-phase flip)
    Y(usize),
    /// Pauli-Z (Phase-flip gate)
    Z(usize),
    /// S Gate (pi/2 phase gate)
    S(usize),
    /// T Gate (pi/4 phase gate)
    T(usize),
    /// Rotation X gate with angle theta
    Rx(usize, f64),
    /// Rotation Y gate with angle theta
    Ry(usize, f64),
    /// Rotation Z gate with angle theta
    Rz(usize, f64),
    /// Controlled NOT gate (control, target)
    CNot(usize, usize),
    /// Controlled Z gate (control, target)
    CZ(usize, usize),
    /// Swap Gate (qubit_a, qubit_b)
    Swap(usize, usize),
    /// Toffoli Gate / CCNOT (control1, control2, target)
    Toffoli(usize, usize, usize),
}

impl QuantumGate {
    pub fn target_qubits(&self) -> Vec<usize> {
        match self {
            QuantumGate::H(q)
            | QuantumGate::X(q)
            | QuantumGate::Y(q)
            | QuantumGate::Z(q)
            | QuantumGate::S(q)
            | QuantumGate::T(q)
            | QuantumGate::Rx(q, _)
            | QuantumGate::Ry(q, _)
            | QuantumGate::Rz(q, _) => vec![*q],
            QuantumGate::CNot(c, t) | QuantumGate::CZ(c, t) | QuantumGate::Swap(c, t) => {
                vec![*c, *t]
            }
            QuantumGate::Toffoli(c1, c2, t) => vec![*c1, *c2, *t],
        }
    }
}

/// Quantum Circuit Specification
#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct QuantumCircuit {
    pub num_qubits: usize,
    pub gates: Vec<QuantumGate>,
    pub metadata: CircuitMetadata,
}

#[derive(Debug, Clone, Serialize, Deserialize, Default)]
pub struct CircuitMetadata {
    pub name: String,
    pub description: String,
    pub created_at: i64,
}

impl QuantumCircuit {
    pub fn new(num_qubits: usize, name: &str) -> Self {
        Self {
            num_qubits,
            gates: Vec::new(),
            metadata: CircuitMetadata {
                name: name.to_string(),
                description: String::new(),
                created_at: chrono::Utc::now().timestamp(),
            },
        }
    }

    pub fn h(&mut self, qubit: usize) -> &mut Self {
        self.gates.push(QuantumGate::H(qubit));
        self
    }

    pub fn x(&mut self, qubit: usize) -> &mut Self {
        self.gates.push(QuantumGate::X(qubit));
        self
    }

    pub fn y(&mut self, qubit: usize) -> &mut Self {
        self.gates.push(QuantumGate::Y(qubit));
        self
    }

    pub fn z(&mut self, qubit: usize) -> &mut Self {
        self.gates.push(QuantumGate::Z(qubit));
        self
    }

    pub fn s(&mut self, qubit: usize) -> &mut Self {
        self.gates.push(QuantumGate::S(qubit));
        self
    }

    pub fn t(&mut self, qubit: usize) -> &mut Self {
        self.gates.push(QuantumGate::T(qubit));
        self
    }

    pub fn rx(&mut self, qubit: usize, theta: f64) -> &mut Self {
        self.gates.push(QuantumGate::Rx(qubit, theta));
        self
    }

    pub fn ry(&mut self, qubit: usize, theta: f64) -> &mut Self {
        self.gates.push(QuantumGate::Ry(qubit, theta));
        self
    }

    pub fn rz(&mut self, qubit: usize, theta: f64) -> &mut Self {
        self.gates.push(QuantumGate::Rz(qubit, theta));
        self
    }

    pub fn cnot(&mut self, control: usize, target: usize) -> &mut Self {
        self.gates.push(QuantumGate::CNot(control, target));
        self
    }

    pub fn cz(&mut self, control: usize, target: usize) -> &mut Self {
        self.gates.push(QuantumGate::CZ(control, target));
        self
    }

    pub fn swap(&mut self, q1: usize, q2: usize) -> &mut Self {
        self.gates.push(QuantumGate::Swap(q1, q2));
        self
    }

    pub fn toffoli(&mut self, c1: usize, c2: usize, target: usize) -> &mut Self {
        self.gates.push(QuantumGate::Toffoli(c1, c2, target));
        self
    }
}
