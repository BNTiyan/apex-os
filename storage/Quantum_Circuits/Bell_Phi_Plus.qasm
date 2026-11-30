OPENQASM 3.0;
// Bell State |Phi+> = 1/sqrt(2)(|00> + |11>)
qubit[2] q;
bit[2] c;

h q[0];
cx q[0], q[1];
c = measure q;
// Entanglement Entropy: 1.0000 bits
