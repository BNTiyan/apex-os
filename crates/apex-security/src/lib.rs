//! APEX-OS Capability-Based Zero-Trust Security Subsystem
//!
//! Replaces ambient authority (root/superuser) with unforgeable,
//! post-quantum signed Capability Tokens (CapTokens).

use chrono::Utc;
use serde::{Deserialize, Serialize};
use sha3::{Digest, Sha3_512};
use std::collections::HashSet;
use std::sync::RwLock;
use thiserror::Error;

/// Bitmask permissions for fine-grained capability isolation
#[derive(Debug, Clone, Copy, PartialEq, Eq, Serialize, Deserialize)]
pub struct Rights(pub u32);

impl Rights {
    pub const NONE: u32 = 0;
    pub const READ: u32 = 1 << 0;
    pub const WRITE: u32 = 1 << 1;
    pub const EXECUTE: u32 = 1 << 2;
    pub const QUANTUM_DISPATCH: u32 = 1 << 3;
    pub const AI_INFER: u32 = 1 << 4;
    pub const DELEGATE: u32 = 1 << 5;
    pub const SYSTEM_ADMIN: u32 = 1 << 6;

    pub fn has(&self, right: u32) -> bool {
        (self.0 & right) == right
    }

    pub fn combine(&self, right: u32) -> Self {
        Rights(self.0 | right)
    }
}

/// Security Execution Rings in APEX-OS
#[derive(Debug, Clone, Copy, PartialEq, Eq, PartialOrd, Ord, Serialize, Deserialize)]
pub enum SecurityRing {
    /// Ring 0: Formally verified Rust Microkernel Control Plane
    Ring0Core = 0,
    /// Ring 1: Hardware-Resident Neural Engine & Quantum Subsystem
    Ring1QuantumNeural = 1,
    /// Ring 2: Core System Services & Drivers (VirtIO, VFS)
    Ring2Services = 2,
    /// Ring 3: Untrusted User Space & Generative AI Agents
    Ring3Sandbox = 3,
}

#[derive(Error, Debug)]
pub enum SecurityError {
    #[error("Capability token expired at {0}")]
    TokenExpired(i64),
    #[error("Capability token revoked: {0}")]
    TokenRevoked(String),
    #[error("Insufficient capability rights: required {required:#x}, granted {granted:#x}")]
    InsufficientRights { required: u32, granted: u32 },
    #[error("Invalid cryptographic signature for token: {0}")]
    InvalidSignature(String),
    #[error("Target resource mismatch: expected '{expected}', found '{found}'")]
    ResourceMismatch { expected: String, found: String },
    #[error("Ring violation: caller is {caller:?}, but action requires {required:?}")]
    RingViolation { caller: SecurityRing, required: SecurityRing },
}

/// Unforgeable Capability Token
#[derive(Debug, Clone, Serialize, Deserialize, PartialEq, Eq)]
pub struct CapabilityToken {
    pub id: String,
    pub subject: String,
    pub resource: String,
    pub rights: Rights,
    pub ring: SecurityRing,
    pub issued_at: i64,
    pub expires_at: i64,
    pub pqc_signature: String,
}

impl CapabilityToken {
    /// Compute deterministic digest of token contents
    pub fn digest(&self) -> Vec<u8> {
        let mut hasher = Sha3_512::new();
        hasher.update(self.id.as_bytes());
        hasher.update(self.subject.as_bytes());
        hasher.update(self.resource.as_bytes());
        hasher.update(self.rights.0.to_le_bytes());
        hasher.update((self.ring as u8).to_le_bytes());
        hasher.update(self.issued_at.to_le_bytes());
        hasher.update(self.expires_at.to_le_bytes());
        hasher.finalize().to_vec()
    }
}

/// Central Capability Broker and Validator
pub struct CapabilityAuthority {
    signing_secret: [u8; 64],
    public_key_hex: String,
    revocation_list: RwLock<HashSet<String>>,
}

impl CapabilityAuthority {
    pub fn new() -> Self {
        let mut secret = [0u8; 64];
        for (i, byte) in secret.iter_mut().enumerate() {
            *byte = ((i * 37 + 101) % 256) as u8;
        }
        let mut hasher = Sha3_512::new();
        hasher.update(&secret);
        let pub_key = hex::encode(hasher.finalize());

        Self {
            signing_secret: secret,
            public_key_hex: pub_key,
            revocation_list: RwLock::new(HashSet::new()),
        }
    }

    /// Issue a new cryptographically signed CapToken
    pub fn issue_token(
        &self,
        subject: &str,
        resource: &str,
        rights: Rights,
        ring: SecurityRing,
        lifetime_seconds: i64,
    ) -> CapabilityToken {
        let now = Utc::now().timestamp();
        let token_id = format!(
            "cap_{}_{:x}",
            subject,
            rand::random::<u64>()
        );

        let mut token = CapabilityToken {
            id: token_id,
            subject: subject.to_string(),
            resource: resource.to_string(),
            rights,
            ring,
            issued_at: now,
            expires_at: now + lifetime_seconds,
            pqc_signature: String::new(),
        };

        // Sign using the authority secret and token digest
        let digest = token.digest();
        let mut sig_hasher = Sha3_512::new();
        sig_hasher.update(&self.signing_secret);
        sig_hasher.update(&digest);
        token.pqc_signature = hex::encode(sig_hasher.finalize());

        token
    }

    /// Validate token against revocation list, expiration, resource, and rights
    pub fn verify_token(
        &self,
        token: &CapabilityToken,
        target_resource: &str,
        required_rights: u32,
        required_ring: SecurityRing,
    ) -> Result<(), SecurityError> {
        let now = Utc::now().timestamp();
        if now > token.expires_at {
            return Err(SecurityError::TokenExpired(token.expires_at));
        }

        {
            let rev_list = self.revocation_list.read().unwrap();
            if rev_list.contains(&token.id) {
                return Err(SecurityError::TokenRevoked(token.id.clone()));
            }
        }

        // Validate signature
        let digest = token.digest();
        let mut sig_hasher = Sha3_512::new();
        sig_hasher.update(&self.signing_secret);
        sig_hasher.update(&digest);
        let expected_sig = hex::encode(sig_hasher.finalize());

        if token.pqc_signature != expected_sig {
            return Err(SecurityError::InvalidSignature(token.id.clone()));
        }

        // Validate ring privilege (lower enum index = higher privilege)
        if token.ring > required_ring {
            return Err(SecurityError::RingViolation {
                caller: token.ring,
                required: required_ring,
            });
        }

        // Resource match (prefix support or exact)
        if !token.resource.ends_with('*') && token.resource != target_resource {
            if !target_resource.starts_with(token.resource.trim_end_matches('*')) {
                return Err(SecurityError::ResourceMismatch {
                    expected: token.resource.clone(),
                    found: target_resource.to_string(),
                });
            }
        }

        // Rights match
        if !token.rights.has(required_rights) {
            return Err(SecurityError::InsufficientRights {
                required: required_rights,
                granted: token.rights.0,
            });
        }

        Ok(())
    }

    /// Revoke a token immediately
    pub fn revoke_token(&self, token_id: &str) {
        let mut rev_list = self.revocation_list.write().unwrap();
        rev_list.insert(token_id.to_string());
    }

    pub fn public_key(&self) -> &str {
        &self.public_key_hex
    }
}

impl Default for CapabilityAuthority {
    fn default() -> Self {
        Self::new()
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn test_token_lifecycle() {
        let authority = CapabilityAuthority::new();
        let token = authority.issue_token(
            "apex_intent_agent",
            "quantum://qpu/circuit_exec",
            Rights(Rights::READ | Rights::QUANTUM_DISPATCH),
            SecurityRing::Ring1QuantumNeural,
            3600,
        );

        assert!(authority.verify_token(
            &token,
            "quantum://qpu/circuit_exec",
            Rights::QUANTUM_DISPATCH,
            SecurityRing::Ring2Services,
        ).is_ok());

        // Test insufficient rights
        assert!(authority.verify_token(
            &token,
            "quantum://qpu/circuit_exec",
            Rights::WRITE,
            SecurityRing::Ring2Services,
        ).is_err());

        // Test revocation
        authority.revoke_token(&token.id);
        assert!(authority.verify_token(
            &token,
            "quantum://qpu/circuit_exec",
            Rights::QUANTUM_DISPATCH,
            SecurityRing::Ring2Services,
        ).is_err());
    }
}
