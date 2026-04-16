---
title: "4.1. Snarks - Succinct Non-Interactive Arguments of Knowledge"
author: Development Team
date: 2026-04-15
---

# Snarks

Succinct Non-Interactive Arguments of Knowledge.

## Overview

SNARKs produce small proofs (128-288 bytes) that verify in milliseconds, but require a trusted setup ceremony.

## Characteristics

- **Proof Size:** 128-288 bytes (constant, very small)
- **Verification:** 2-5 milliseconds (fast)
- **Trusted Setup:** Required (potential weakness)
- **Post-Quantum:** Vulnerable (current systems not quantum-safe)
- **Maturity:** Proven in production (Zcash, Ethereum)

## Contents

- [Groth16](./groth16.md) - Most widely used SNARK
- [PLONK](./plonk.md) - Universal SNARK with flexible setup

## When to use snarks

✅ Need small proofs  
✅ Verification speed critical  
✅ Can trust setup ceremony  
✅ Blockchain integration needed  

❌ Don't want trusted setup  
❌ Post-quantum security required  
❌ Scaling to massive volume  

## Key Systems

### Groth16
- Most efficient in terms of proof size
- Requires circuit-specific setup
- Standard choice for many applications

### PLONK
- Universal setup (reusable across circuits)
- Slightly larger proofs than Groth16
- Better for flexibility

## Learning Resources

- [Snarks vs Starks comparison](../03-snarks-vs-starks.md)
- [ZKP Fundamentals](../02-fundamentals.md)

---

**Parent Topic:** [Zero-knowledge proofs](../00-index.md)
