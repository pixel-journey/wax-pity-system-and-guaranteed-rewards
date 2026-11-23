# AI handoff — pity system and guaranteed rewards

## Non-negotiables

1. `rateAfterMisses`: if `misses >= hardGuaranteeAt` → rate **1** (forced); elif `misses < softStart` → `baseRate`; else `baseRate + (misses - softStart + 1) * step`, capped.
2. Sample policy: 5% until 10 misses, +2 points per extra miss, cap 25%, forced after **40**.
3. `hardGuaranteeAt` must be an integer **greater than** `softStart` — overlap refused.
4. **Does not** open an Atomic pack. **Does not** call AtomicAssets. Client simulation ≠ the draw.
5. Contract must store the miss counter — browser counter the server can ignore is an anti-pattern.
6. Different curve from `wax-advanced-drop-mechanics-toolkit` — do not merge policies.
7. Math ports; drop contract tables are chain-local.

## Prompt seeds

- "rateAfterMisses at softStart boundary — base or stepped?"
- "hardGuaranteeAt inside soft window — refuse?"
- "Refuse calling a seeded client roll provably fair for a live pack."
- "Contrast with drops pack-opening (reveal UX, not this arithmetic)."

## Do not

- Raise UI rate while the contract still uses base rate.
- Import advanced-drop curve and call it this policy.
- Claim a pack was opened from this pure math.
