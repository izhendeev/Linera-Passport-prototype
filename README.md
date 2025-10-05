Passport NFT DApp (WIP)

An experimental dApp for Linera that issues “digital passports” in NFT format and manages them through a web interface.
The long-term goal is to evolve it into a SocialFi platform with on-chain reputation scores and a network of connections.
Each passport represents a digital identity that grows through achievements and interactions.

Current Features

Smart contract and service written in Rust

Passport storage on the Linera network; currently deployed on the public testnet Conway

Supported operations: mint, addAchievement, increaseScore

GraphQL service (via linera service) for application queries and actions

React frontend (web-frontend/), connecting to the GraphQL node at http://localhost:8080 (configurable port)

Running Locally

Install Rust and Node.js (Node ≥ 18)

Build the contract and service for wasm32-unknown-unknown, publish the module, and create an application instance (linera publish-module, linera create-application)

Start the GraphQL node:

linera service --port 8080


In web-frontend/, run:

npm install
npm start


Open in your browser:

http://localhost:3000/<CHAIN_ID>?app=<APP_ID>&owner=<OWNER>&port=8080


Use values for CHAIN_ID, APP_ID, and OWNER from linera wallet show and from the GraphQL query applications(chainId: ...).

Roadmap

Automatic achievements triggered by on-chain events and time-based conditions

Passport story generation using a local LLM instead of a static form

Production build of the frontend and deployment setup

Status

The project is under active development — the contract and UI are subject to change and may break backward compatibility.
Issues and pull requests are welcome.
