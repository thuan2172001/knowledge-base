---
title: "4.1.1. Groth16 SNARK System"
author: Development Team
date: 2026-04-15
---

# Groth16

## Overview

Groth16 is the most widely-used SNARK protocol. It produces the smallest proofs and is fastest to verify among SNARKs.

## Key Characteristics

- **Creator:** Jens Groth (2016)
- **Proof Size:** ~128 bytes
- **Verification Time:** ~2 milliseconds
- **Setup:** Circuit-specific (not reusable)
- **Security:** Based on pairing-based cryptography

## Usage

Groth16 is used in:
- Zcash (private transactions)
- Ethereum layer 2 rollups
- Many privacy applications

## When to Use Groth16

✅ Smallest proofs needed  
✅ Fastest verification required  
✅ Have resources for circuit-specific setup  

❌ Need setup reusability (use PLONK instead)  
❌ Want universal setup (use PLONK instead)  

## Resources

- [Groth16 Paper](https://eprint.iacr.org/2016/260.pdf)
- [ZKP Fundamentals](../../02-fundamentals.md)
- [SNARKs Overview](./00-index.md)

---

**Parent Topic:** [SNARKs](./00-index.md)
