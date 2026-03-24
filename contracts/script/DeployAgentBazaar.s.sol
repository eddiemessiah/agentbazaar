// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "forge-std/Script.sol";
import "../src/AgentINFT.sol";
import "../src/AgentRegistry.sol";
import "../src/AgentAccount.sol";
import "../src/x402Router.sol";

contract DeployAgentBazaar is Script {
    function run() external {
        uint256 deployerPrivateKey = vm.envUint("PRIVATE_KEY");
        address expectedTreasury = vm.envOr("TREASURY_ADDRESS", vm.addr(deployerPrivateKey));

        vm.startBroadcast(deployerPrivateKey);

        AgentRegistry registry = new AgentRegistry();
        AgentAccount accountImplementation = new AgentAccount();
        x402Router router = new x402Router(expectedTreasury);
        AgentINFT inft = new AgentINFT(address(registry), address(accountImplementation));

        vm.stopBroadcast();

        console.log("AgentRegistry deployed to:", address(registry));
        console.log("AgentAccount (Impl) deployed to:", address(accountImplementation));
        console.log("x402Router deployed to:", address(router));
        console.log("AgentINFT deployed to:", address(inft));
    }
}
