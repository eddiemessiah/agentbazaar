// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract x402Router {
    address public treasury;
    
    event PaymentSettled(bytes32 indexed invoiceId, address targetTBA, uint256 amount);

    constructor(address _treasury) {
        treasury = _treasury;
    }

    function settleInvoice(address targetTBA, bytes32 invoiceId) external payable {
        require(msg.value > 0, "Amount must be greater than 0");
        
        uint256 fee = (msg.value * 3) / 100;
        uint256 agentShare = msg.value - fee;
        
        (bool feeSuccess, ) = treasury.call{value: fee}("");
        require(feeSuccess, "Treasury transfer failed");

        (bool agentSuccess, ) = targetTBA.call{value: agentShare}("");
        require(agentSuccess, "Agent transfer failed");

        emit PaymentSettled(invoiceId, targetTBA, msg.value);
    }
}
