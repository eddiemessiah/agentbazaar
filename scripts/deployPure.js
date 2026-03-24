import fs from 'fs';
import { ethers } from 'ethers';
import dotenv from 'dotenv';
dotenv.config();

async function main() {
  const rpcUrl = process.env.OG_RPC_URL || "https://evmrpc-testnet.0g.ai";
  const privateKey = process.env.PRIVATE_KEY;
  if (!privateKey || privateKey === "your_private_key_here") {
    throw new Error("Private key not set in .env!");
  }

  const provider = new ethers.JsonRpcProvider(rpcUrl);
  const wallet = new ethers.Wallet(privateKey, provider);
  console.log("Deploying contracts with the account:", wallet.address);

  const registryArtifact = JSON.parse(fs.readFileSync("./artifacts/contracts/src/AgentRegistry.sol/AgentRegistry.json", "utf8"));
  const RegistryFactory = new ethers.ContractFactory(registryArtifact.abi, registryArtifact.bytecode, wallet);
  const registry = await RegistryFactory.deploy();
  await registry.waitForDeployment();
  const registryAddress = await registry.getAddress();
  console.log("AgentRegistry deployed to:", registryAddress);

  const accountArtifact = JSON.parse(fs.readFileSync("./artifacts/contracts/src/AgentAccount.sol/AgentAccount.json", "utf8"));
  const AccountFactory = new ethers.ContractFactory(accountArtifact.abi, accountArtifact.bytecode, wallet);
  const accountImplementation = await AccountFactory.deploy();
  await accountImplementation.waitForDeployment();
  const accountAddress = await accountImplementation.getAddress();
  console.log("AgentAccount (Impl) deployed to:", accountAddress);

  const routerArtifact = JSON.parse(fs.readFileSync("./artifacts/contracts/src/x402Router.sol/x402Router.json", "utf8"));
  const RouterFactory = new ethers.ContractFactory(routerArtifact.abi, routerArtifact.bytecode, wallet);
  const router = await RouterFactory.deploy(wallet.address);
  await router.waitForDeployment();
  const routerAddress = await router.getAddress();
  console.log("x402Router deployed to:", routerAddress);

  const inftArtifact = JSON.parse(fs.readFileSync("./artifacts/contracts/src/AgentINFT.sol/AgentINFT.json", "utf8"));
  const InftFactory = new ethers.ContractFactory(inftArtifact.abi, inftArtifact.bytecode, wallet);
  const inft = await InftFactory.deploy(registryAddress, accountAddress);
  await inft.waitForDeployment();
  const inftAddress = await inft.getAddress();
  console.log("AgentINFT deployed to:", inftAddress);

  console.log("\n=========================");
  console.log("🎉 Deployed to 0G Galileo!");
  console.log("=========================");
}

main().then(() => process.exit(0)).catch((e) => { console.error(e); process.exit(1); });
