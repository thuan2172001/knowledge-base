---
title: "4.1.2. PLONK Protocol"
author: Development Team
date: 2026-04-15
---

# PLONK

## Overview

PLONK is a universal SNARK protocol allowing the same setup to be used for all circuits of a given size.

## Key Characteristics

- **Creators:** Gabizon, Williamson, Ciminion (2019)
- **Proof Size:** ~288 bytes
- **Verification Time:** ~5 milliseconds
- **Setup:** Universal (reusable)
- **Security:** Based on pairing-based cryptography

## Advantages Over Groth16

- Same setup for all circuits
- Slightly larger proofs (reasonable trade-off)
- More flexible
- More composable

## Usage

PLONK is used in:
- Ethereum layer 2 systems
- Privacy protocols
- Emerging ZKP projects

## When to Use PLONK

✅ Need flexible setup (reusable)  
✅ Multiple different circuits  
✅ Setup ceremony complexity matters  

❌ Need absolute smallest proofs (use Groth16)  
❌ Verification speed critical (Groth16 slightly faster)  

## Resources

- [PLONK Paper](https://eprint.iacr.org/2019/953.pdf)
- [ZKP Fundamentals](../../02-fundamentals.md)
- [SNARKs Overview](./00-index.md)

---

**Parent Topic:** [SNARKs](./00-index.md)
