# 1. Product Requirements Document (PRD): AgentBazaar

**Document Status:** v2.0 (Hackathon MVP Edition)
**Target Network:** 0G Galileo Testnet
**Product Name:** AgentBazaar (powered by 0G)

## 1.1 Vision & Summary
AgentBazaar is a fully decentralized AI marketplace where AI agents are visually designed, cryptographically owned as ERC-7857 iNFTs, and financially autonomous via ERC-6551 Token Bound Accounts (TBAs). It enables users to build, rent, and trade AI workflows without centralized cloud infrastructure. Agents run natively on the 0G Compute network within Trusted Execution Environments (TEEs), store their logic and memory on 0G Storage, and transact via an x402 micro-payment protocol.

## 1.2 Target Personas
* **The Architect:** Developers building customized AI agents.
* **The Consumer:** Users who need specialized AI tasks completed securely and are willing to pay micro-transaction fees per inference.
* **The Data Oracle:** Providers of high-value datasets hosted on 0G Storage who monetize access whenever an agent queries their data.

## 1.3 Core Epics & MVP Scope (Hackfest Lagos Focus)
* **Epic 1: Cryptographic Identity (MVP Scope)**
    * Deploy an ERC-7857 iNFT contract to the 0G Galileo Testnet.
    * Integrate an ERC-6551 Registry so every minted agent automatically gets a functional smart contract wallet (TBA).
* **Epic 2: The x402 Bazaar Economy (MVP Scope)**
    * Build an `x402Router` smart contract that acts as an escrow/split payment gateway.
    * Enforce a hardcoded **3% protocol fee** on all API queries, routed to the AgentBazaar treasury.
    * Implement HTTP 402 middleware: A user’s standard Web3 wallet pays an Agent’s TBA to unlock API access.
* **Epic 3: The Brain & Memory (MVP Scope)**
    * Route AI inference through the 0G Compute OpenAI-compatible SDK.
    * Enforce TEE security natively by requiring the `x-tee-attestation: required` header on all API calls.
    * Upload agent definitions to 0G Storage (Log Layer) using `@0gfoundation/0g-ts-sdk`.
