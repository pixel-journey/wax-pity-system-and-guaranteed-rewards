# Sources

| Source | Use |
| --- | --- |
| [pinknetworkx/atomicpacks-contract](https://github.com/pinknetworkx/atomicpacks-contract) | Real pack open path (this lab is **not** that) |
| [docs.wax.io AtomicAssets](https://docs.wax.io/build/tutorials/howto_atomicassets) | NFT context |
| [drops / pack opening](https://github.com/pixel-journey/wax-drops-and-pack-opening-experience) | Reveal UX + Atomic claim shapes |
| [advanced drop toolkit](https://github.com/pixel-journey/wax-advanced-drop-mechanics-toolkit) | **Different** curve (`hardPityAt: 0` footgun, unnormalized bonus) |
| [weighted loot CDF](https://github.com/pixel-journey/px-orng-weighted-loot-table-cdf) | Entropy bands, not pity |
| [wharfkit/skill](https://github.com/wharfkit/skill) | SessionKit if a host later claims |
| [atomic-knowledge](https://github.com/atomicassets/atomic-knowledge) | Network before any live AA action |

```bash
git clone https://github.com/wharfkit/skill.git ~/.claude/skills/wharfkit
```

## Product facts locked by tests

- Sample: 5% until 10 misses, +2 points per extra miss, cap 25%, forced after **40**.
- `hardGuaranteeAt` must be **> softStart**.
- Does **not** open a pack or call AtomicAssets.
- Client simulation is not the draw; contract must store the miss counter.

## Portability

Pity arithmetic ports. Drop contract tables and RNG (`orng.wax` is WAX-only) do not.

## Suggested topics

`antelope` `education` `pixel-journey` `nft` `wax`
