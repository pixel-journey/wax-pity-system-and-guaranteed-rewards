# Security — pity arithmetic

## Closed in tests

| Issue | Behavior |
| --- | --- |
| `misses >= hardGuaranteeAt` | rate **1** (forced) |
| `hardGuaranteeAt <= softStart` | refused |
| Sample policy | 5% → soft step → cap 25% → force at 40 |
| Client seed | Teaching repeatability only |

## Not closed (production)

| Concern | Guidance |
| --- | --- |
| Live pack open | Not performed |
| Contract miss counter | Must be on-contract; browser counter is ignoreable |
| Provably fair claim from UI seed | Forbidden |
| Other pity curve | [advanced drop toolkit](https://github.com/pixel-journey/wax-advanced-drop-mechanics-toolkit) is a **different** policy |

## Attack angles

1. Raising UI odds while the contract still uses base rate.  
2. Calling a seeded client roll the on-chain draw.  
3. Shipping `hardPityAt: 0` from the other toolkit as this policy.  
4. Omitting the force sentence from player-facing copy.

## Honesty limits

Pure rates only. Prefer WharfKit for any later claim path. `orng.wax` is WAX-only when RNG is involved.

| Sibling | Distinction |
| --- | --- |
| [pack opening](https://github.com/pixel-journey/wax-drops-and-pack-opening-experience) | Transfer + claim UX |
| [advanced drop](https://github.com/pixel-journey/wax-advanced-drop-mechanics-toolkit) | Unnormalized bonus; hardPityAt 0 footgun |

[docs.wax.io](https://docs.wax.io/)
