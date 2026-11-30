OPENQASM 3.0;
// Grover Unstructured Search (Target |011>)
qubit[3] q;
bit[3] c;

// Superposition
h q;
// Phase Oracle
x q[0];
ccx q[0], q[1], q[2];
x q[0];
// Diffusion Inversion
h q;
x q;
ccx q[0], q[1], q[2];
x q;
h q;
c = measure q;
