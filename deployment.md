# Deployment Guide

## 0G Galileo Testnet Configuration
* **Network Name:** 0G-Galileo-Testnet
* **RPC URL:** `https://evmrpc-testnet.0g.ai`
* **Chain ID:** `16602`
* **Currency Symbol:** `0G`
* **Block Explorer:** `https://chainscan-galileo.0g.ai`
* **Faucet:** `https://faucet.0g.ai`

## Foundry Deployment Command
Use the following command to deploy the AgentBazaar smart contracts to the 0G Galileo Testnet:

```bash
forge script script/DeployAgentBazaar.s.sol --rpc-url https://evmrpc-testnet.0g.ai --chain-id 16602 --broadcast --legacy --evm-version cancun
```
