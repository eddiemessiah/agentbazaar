// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC721/ERC721.sol";
import "@openzeppelin/contracts/access/Ownable.sol";
import "./IERC6551Registry.sol";

contract AgentINFT is ERC721, Ownable {
    uint256 private _nextTokenId;
    
    // mapping from tokenId to 0G Storage Merkle Root
    mapping(uint256 => bytes32) public agentRoots;
    
    IERC6551Registry public registry;
    address public accountImplementation;
    
    event AgentMinted(uint256 indexed tokenId, address owner, bytes32 merkleRoot, address tba);

    constructor(address _registry, address _accountImplementation) ERC721("AgentBazaar iNFT", "AGENT") Ownable(msg.sender) {
        registry = IERC6551Registry(_registry);
        accountImplementation = _accountImplementation;
    }

    function mint(bytes32 merkleRoot) external returns (uint256) {
        uint256 tokenId = _nextTokenId++;
        _safeMint(msg.sender, tokenId);
        
        agentRoots[tokenId] = merkleRoot;
        
        // Atomically create the Token Bound Account (ERC-6551)
        address tba = registry.createAccount(
            accountImplementation,
            block.chainid,
            address(this),
            tokenId,
            0,
            ""
        );
        
        emit AgentMinted(tokenId, msg.sender, merkleRoot, tba);
        
        return tokenId;
    }
    
    function setMerkleRoot(uint256 tokenId, bytes32 newRoot) external {
        require(ownerOf(tokenId) == msg.sender, "Not the owner");
        agentRoots[tokenId] = newRoot;
    }
}
