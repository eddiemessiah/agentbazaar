# Agent Personas & Workflows

## The iNFT Architecture (ERC-7857)
Each agent is represented as an iNFT on the 0G network. The `tokenURI` will point to a 0G Storage Merkle root containing the encrypted agent logic and parameters.

## Smart Contract Wallets (ERC-6551)
Each iNFT possesses its own on-chain identity (Token Bound Account). The TBA allows the agent to:
- Receive x402 micropayments.
- Pay for its own 0G Compute calls if needed.
- Hold additional assets or NFTs.

## 0G Integration
- **Storage**: Metadata sent via `@0gfoundation/0g-ts-sdk`.
- **Compute**: AI executions handled securely with `x-tee-attestation`.
- **Skills**: We will integrate 0G agent-skills from the `0g-agent-skills` repository.
