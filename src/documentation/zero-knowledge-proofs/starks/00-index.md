---
title: "4.2. Starks - Scalable Transparent Arguments of Knowledge"
author: Development Team
date: 2026-04-15
---

# Starks

Scalable Transparent Arguments of Knowledge.

## Overview

STARKs produce larger proofs (4-16 KB) but require no trusted setup and are believed to be post-quantum secure.

## Characteristics

- **Proof Size:** 4-16 KB (larger than SNARKs)
- **Verification:** 20+ milliseconds (slower than SNARKs)
- **Trusted Setup:** None (transparent)
- **Post-Quantum:** Likely secure (based on hash functions)
- **Maturity:** Newer technology (research ongoing)

## Contents

- [Cairo](./cairo.md) - StarkWare's STARK language

## When to use starks

✅ Don't want trusted setup  
✅ Post-quantum security matters  
✅ Scaling to huge volumes  
✅ Transparency important  

❌ Need very small proofs  
❌ Verification speed critical  
❌ Need battle-tested systems  

## Key Systems

### Cairo
- StarkWare's specialized language for STARKs
- Used in StarkNet (Ethereum scaling)
- Used in StarkEx (trading platform)

## Learning Resources

- [Snarks vs Starks comparison](../03-snarks-vs-starks.md)
- [ZKP Fundamentals](../02-fundamentals.md)

---

**Parent Topic:** [Zero-knowledge proofs](../00-index.md)
