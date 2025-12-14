// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract PropertyRegistry {
    struct Property {
        uint256 id;
        string location;
        address owner;
    }

    mapping(uint256 => Property) public properties;

    event PropertyRegistered(uint256 id, string location, address owner);
    event PropertyTransferred(uint256 id, address from, address to);

    function registerProperty(uint256 _id, string memory _location) public {
        require(properties[_id].id == 0, "Property already exists");

        properties[_id] = Property({
            id: _id,
            location: _location,
            owner: msg.sender
        });

        emit PropertyRegistered(_id, _location, msg.sender);
    }

    function transferProperty(uint256 _id, address _newOwner) public {
        require(properties[_id].id != 0, "Property does not exist");
        require(properties[_id].owner == msg.sender, "Not the owner");

        address previousOwner = properties[_id].owner;
        properties[_id].owner = _newOwner;

        emit PropertyTransferred(_id, previousOwner, _newOwner);
    }

    function getProperty(uint256 _id)
        public
        view
        returns (uint256, string memory, address)
    {
        require(properties[_id].id != 0, "Property not found");
        Property memory p = properties[_id];
        return (p.id, p.location, p.owner);
    }
}
