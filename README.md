# AI API Network

A decentralized marketplace on Binance Smart Chain (BSC) for AI model developers to monetize their APIs and for AI consumers to access specialized AI functionalities with secure, transparent, and gas-efficient micro-transactions.

## Features

- **Developer API Publishing**: List AI models as APIs, set pricing, and manage access
- **Consumer API Discovery**: Browse and integrate specialized AI APIs
- **Zero-Gas Fee Transactions**: B402 gasless payments for seamless micro-transactions
- **On-Chain Usage Tracking**: Transparent recording and automated payouts

## Tech Stack

- Next.js 15+ with App Router
- React 19
- RainbowKit for wallet connection
- Wagmi v2 + Viem v2 + Ethers v6
- B402 for gasless payments on BSC
- Tailwind CSS

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## B402 Gasless Payments

This dApp uses B402 to provide zero-gas fee transactions for users on BSC. The facilitator pays all gas costs, enabling true pay-per-use micro-transactions for AI API calls.

## Smart Contract Integration

The dApp is designed to work with smart contracts that handle:
- API registration and management
- Usage tracking and payment processing
- Meta-transaction relaying for zero-gas experience
- Automated developer payouts

## License

MIT
