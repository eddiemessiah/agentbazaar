import pkg from "hardhat";
const { ethers } = pkg;

async function main() {
  const [deployer] = await ethers.getSigners();
  console.log("Deploying contracts with the account:", deployer.address);

  // 1. Deploy ERC-6551 Registry
  const AgentRegistry = await ethers.getContractFactory("AgentRegistry");
  const registry = await AgentRegistry.deploy();
  await registry.waitForDeployment();
  console.log("AgentRegistry deployed to:", await registry.getAddress());

  // 2. Deploy Agent Account Impl
  const AgentAccount = await ethers.getContractFactory("AgentAccount");
  const accountImplementation = await AgentAccount.deploy();
  await accountImplementation.waitForDeployment();
  console.log("AgentAccount (Impl) deployed to:", await accountImplementation.getAddress());

  // 3. Deploy x402 Router
  const treasuryAddress = deployer.address;
  const X402Router = await ethers.getContractFactory("x402Router");
  const router = await X402Router.deploy(treasuryAddress);
  await router.waitForDeployment();
  console.log("x402Router deployed to:", await router.getAddress());

  // 4. Deploy core Agent iNFT contract
  const AgentINFT = await ethers.getContractFactory("AgentINFT");
  const inft = await AgentINFT.deploy(await registry.getAddress(), await accountImplementation.getAddress());
  await inft.waitForDeployment();
  console.log("AgentINFT deployed to:", await inft.getAddress());

  console.log("\n=========================");
  console.log("🎉 Deployed to 0G Galileo!");
  console.log("=========================");
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
