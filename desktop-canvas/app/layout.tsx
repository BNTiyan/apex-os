import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "APEX-OS — AI-Native Quantum Operating System",
  description: "Next-Generation Operating System with Resident Neural Coprocessor, Post-Quantum Cryptography, and Quantum Abstraction Layer.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="antialiased min-h-screen flex flex-col select-none">
        {children}
      </body>
    </html>
  );
}
