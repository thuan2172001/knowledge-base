---
title: "1. Zero-knowledge proofs"
author: Development Team
date: 2026-04-15
---

# Zero-knowledge proofs

Cryptographic methods for proving statements without revealing the information itself.

## Quick Overview

A zero-knowledge proof allows you to prove something is true without revealing the proof. For example:
- Prove you know a password without telling it
- Prove you have $1M without showing your balance
- Prove a transaction is valid without revealing amounts

## Contents

1. [Getting Started](./01-getting-started.md) - Introduction for beginners
2. [Fundamentals](./02-fundamentals.md) - Complete guide covering theory to advanced
3. [Snarks vs Starks](./03-snarks-vs-starks.md) - When to use which system
4. [Snarks](./snarks/00-index.md) - Small proofs, fast verification, require trusted setup
5. [Starks](./starks/00-index.md) - Larger proofs, no trusted setup, post-quantum safe

## Learning Path

**For Beginners:**
1. [Getting Started](./01-getting-started.md)
2. [Fundamentals](./02-fundamentals.md) - Read sections 1-3
3. [SNARKs vs STARKs](./03-snarks-vs-starks.md)

**For Intermediate:**
1. [Fundamentals](./02-fundamentals.md) - Full read
2. [Snarks](./snarks/00-index.md)
3. [Starks](./starks/00-index.md)

**For Advanced:**
1. Study specific implementations (Groth16, PLONK, Cairo)
2. Read academic papers
3. Build projects

## Key Concepts

**Completeness** - If true, the prover can always convince the verifier

**Soundness** - If false, a dishonest prover cannot convince the verifier

**Zero-Knowledge** - The verifier learns nothing except the statement is true

## Applications

- Privacy - Private transactions on blockchain
- Scaling - Compress thousands of transactions into one proof
- Authentication - Prove credentials without revealing identity
- Verification - Verify computation without re-computing

## Next Steps

1. Start with [Getting Started](./01-getting-started.md)
2. Read [Fundamentals](./02-fundamentals.md)
3. Compare [SNARKs vs STARKs](./03-snarks-vs-starks.md)
4. Explore [Snarks](./snarks/) or [Starks](./starks/)
5. Check external resources in fundamentals

---

**Back to:** [All Topics](../index.md)
