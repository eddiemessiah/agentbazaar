**Project Context: AgentBazaar MVP**
You are an expert Web3 and AI infrastructure engineer. We are building "AgentBazaar" for a hackathon. It is a decentralized AI agent marketplace on the 0G Network.

**Core Architecture:**
1. **Smart Contracts (Foundry):** 
   - `AgentINFT.sol`: Uses the ERC-7857 standard for Intelligent NFTs. The metadata points to a 0G Storage Merkle Root.
   - `AgentRegistry.sol`: Uses ERC-6551 to give every AgentINFT its own Token Bound Account (smart contract wallet).
   - `x402Router.sol`: A payment router that splits payments (97% to the Agent's TBA, 3% protocol fee).
2. **Backend (Next.js API Routes):**
   - Uses `@0gfoundation/0g-ts-sdk` to upload agent metadata to 0G Storage.
   - Acts as an x402 payment gateway. If a request lacks an L402 payment header, it rejects the request with HTTP 402. Once paid via `x402Router.sol`, it executes inference via 0G Compute.

**Strict Rules:**
- Target Network: 0G Galileo Testnet (Chain ID 16602).
- NO centralized databases. Everything goes on 0G Storage or on-chain.
- All 0G Compute OpenAI SDK calls must include the header `x-tee-attestation: required`.
