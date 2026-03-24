# AgentBazaar Implementation Specification (`spec.md`)

## 1. Project Scaffolding
- **Frontend/Backend:** Next.js 14 (App Router), TailwindCSS, `wagmi`, `viem`.
- **Smart Contracts:** Foundry (`contracts/`).
- **Network:** 0G Galileo Testnet (RPC: `https://evmrpc-testnet.0g.ai`, Chain ID: 16602).

## 2. Directory Structure
```text
agent-bazaar/
├── app/
│   ├── api/agent/[agentId]/route.ts  # x402 Middleware & 0G Compute execution
│   └── page.tsx                      # Main Bazaar UI
├── contracts/
│   ├── src/
│   │   ├── AgentINFT.sol             # ERC-7857 implementation
│   │   ├── AgentRegistry.sol         # ERC-6551 implementation
│   │   └── x402Router.sol            # Payment splitter (3% fee)
│   └── script/DeployAgentBazaar.s.sol # Galileo Testnet deployment script
├── lib/
│   ├── 0g-storage.ts                 # @0gfoundation/0g-ts-sdk integration
│   └── x402-utils.ts                 # L402 Macaroon/JWT generation logic
```

## 3. Execution Sequence (Do this in order)

**Phase 1: Smart Contracts (Foundry)**
1. Write `AgentINFT.sol`, `AgentRegistry.sol`, and `x402Router.sol`.
2. Ensure `x402Router` emits `PaymentSettled(bytes32 indexed invoiceId, address targetTBA, uint256 amount)`.
3. Deploy to Galileo Testnet using: `forge script script/DeployAgentBazaar.s.sol --rpc-url https://evmrpc-testnet.0g.ai --chain-id 16602 --broadcast --legacy`

**Phase 2: Next.js Backend & 0G Storage**
1. Implement `lib/0g-storage.ts` to convert JSON to buffer, build the Merkle tree via 0G SDK, and upload. Return the `rootHash`.
2. Set up the `app/api/agent/[agentId]/route.ts` endpoint. 

**Phase 3: The x402 Middleware Loop**
1. In the API route, implement the 402 challenge if the `L402` header is missing.
2. Implement transaction verification using `viem` pointing to the Galileo RPC to parse the `PaymentSettled` event.
3. Once verified, execute the AI call:
   ```javascript
   import OpenAI from 'openai';
   const openai = new OpenAI({
     baseURL: 'https://compute.0g.ai/v1', // 0G Gateway
     defaultHeaders: { 'x-tee-attestation': 'required' }
   });
   ```

**Phase 4: Frontend Integration**
1. Build a simple UI using `wagmi` to connect the user's wallet.
2. Create a chat interface. When the user sends a message, catch the 402 error, trigger a wallet transaction to `x402Router`, and auto-retry the request upon transaction confirmation.
