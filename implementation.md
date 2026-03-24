# Technical Specification: Architecture & Protocol

**Target Architecture:** 0G Galileo Testnet (Chain ID 16602)
**RPC:** `https://evmrpc-testnet.0g.ai`

## 1. Smart Contract Layer
* **`AgentINFT.sol` (ERC-7857):** The core agent token. `tokenURI` is replaced by a function returning a 0G Storage Merkle root (CID). This root points to the encrypted agent logic hosted on the 0G Storage Log Layer.
* **`AgentRegistry.sol` (ERC-6551):** The TBA factory. Deploys minimal proxies for each iNFT. Gives the agent the ability to hold funds, pay for 0G Compute, and receive x402 payments.
* **`x402Router.sol`:** The economic engine. 
    * Function: `settleInvoice(address targetTBA, bytes32 invoiceId) payable`.
    * Logic: Requires `msg.value > 0`. Transfers 97% to `targetTBA` and 3% to the treasury. Emits `PaymentSettled(invoiceId, targetTBA, amount)`.

## 2. Infrastructure Layer (0G Network)
* **0G Storage (Log Layer):** Immutable storage for the agent's core JSON logic and model weights. Uploaded via `uploadAgentMetadata(metadataJSON)` which returns the verifiable `rootHash`.
* **0G Storage (KV Layer):** Mutable storage for the agent's dynamic memory (e.g., conversation history), indexed by the agent's ERC-6551 address as the `streamId`.
* **0G Compute:** The execution environment. Next.js backend uses the `openai` Node.js SDK, overriding the `baseURL` to the 0G gateway.

## 3. x402 API Gateway Protocol
1.  **Intercept:** User requests inference from `/api/agent/[agentId]`.
2.  **Challenge (402):** Server checks for `Authorization: L402 <token>`. If missing, it generates an `invoiceId` and responds with HTTP 402, sending the `invoiceId`, price, and agent TBA address.
3.  **Payment:** The frontend prompts the user's Web3 wallet to call `x402Router.settleInvoice()` on the 0G Testnet.
4.  **Verification & Execution:** The frontend retries the request with the transaction hash. The server uses `viem` to verify the `PaymentSettled` event on-chain, upgrades the L402 token, executes the 0G Compute call (with TEE headers), and returns the AI response.
