# Passport NFT

Soulbound passport prototype built on the Linera blockchain. Each user can mint a single non-transferable NFT passport that stores metadata links, a list of achievements, and a score. The project ships with a Rust smart contract + service, and a React web client to interact with the Conway testnet deployment.

## Current Features
- Rust smart contract/service compiled to Wasm and deployed on Conway (app id ).
- One-passport-per-owner enforcement; updates (achievements/score) require the authenticated signer and surface clear error messages.
- React frontend () that lists passports, mints a new one, and manages achievements/score over GraphQL.
- Soulbound design: no transfer operation, owner validation on every mutation.

## Quick Start
1. Build the Wasm artefacts:
   
2. Publish module + create application on Conway:
   
3. Run a local GraphQL service for your wallet:
   
4. Start the web client:
   
5. Open
   
   replacing placeholders with values from ╭──────────────────────────────────────────────────────────────────┬────────────────────────────────────────────────────────────────────────────────────────╮
│ Chain ID                                                         ┆ Latest Block                                                                           │
╞══════════════════════════════════════════════════════════════════╪════════════════════════════════════════════════════════════════════════════════════════╡
│ 7692d78aa6b0b4981ed587e173e4d1eb91edb279e480c6b92116ee2c4e0c2ad9 ┆ AccountOwner:       0x1f04fdfe3ce269ac627bf9a8ba0aa2b9d8785eca8d0575aff7c475692df1f900 │
│                                                                  ┆ Block Hash:         b5a672d70bcd7317de5576de3e277b179b37e7e6aac4aebc7c5a457957d83e72   │
│                                                                  ┆ Timestamp:          2025-10-04 19:37:18.941755                                         │
│                                                                  ┆ Next Block Height:  13                                                                 │
│                                                                  ┆ Epoch:              13                                                                 │
├╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌┼╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌┤
│ f7ebbdd68ad4fd2daf192575ad10c27bd7089d5e0a30facaf507f9bc22b9c6fe ┆ AccountOwner:       0xa2e5ed5897babe63f5220523e8502cd7093dac1972658ea29e0bac3c42aaff74 │
│                                                                  ┆ Block Hash:         799c648adaa1effe37e1dcc33de75fd1e79f331efd3bb0a5be184eb31d692f87   │
│                                                                  ┆ Timestamp:          2025-10-05 13:09:47.033404                                         │
│                                                                  ┆ Next Block Height:  73                                                                 │
│                                                                  ┆ Epoch:              13                                                                 │
╰──────────────────────────────────────────────────────────────────┴────────────────────────────────────────────────────────────────────────────────────────╯.

## Next Steps
- Improve frontend error handling (display contract messages instead of HTTP 500).
- Extend passport metadata and auto-achievements.
- Explore multi-chain workflows and add deployment scripts.

## Status
Hackathon prototype: APIs may change, security hardening continues. Contributions and feedback are welcome.
