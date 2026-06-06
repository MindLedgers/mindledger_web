# MindLedger

[![CI](https://github.com/mindledger/frontend/actions/workflows/ci.yml/badge.svg)](https://github.com/mindledger/frontend/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Next.js](https://img.shields.io/badge/Next.js-15-black?logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8-blue?logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.0-38bdf8?logo=tailwindcss)](https://tailwindcss.com/)
[![Starknet](https://img.shields.io/badge/Starknet-Web3-blueviolet)](https://starknet.io/)

**MindLedger** is a decentralized platform where technocrats **share, analyze, and monetize knowledge** through collaborative content, blockchain-based tipping, and gamified reputation.

Built with **Next.js 15 App Router**, **Tailwind CSS**, and **Starknet** — delivering a seamless Web2.5 experience where wallets, credentials, and on-chain tipping meet intuitive UX.

---

## Table of Contents

- [Overview](#overview)
- [Tech Stack](#tech-stack)
- [Features](#features)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Environment Variables](#environment-variables)
- [Available Scripts](#available-scripts)
- [Testing](#testing)
- [Contributing](#contributing)
- [Roadmap](#roadmap)
- [License](#license)

---

## Overview

MindLedger empowers users to:

- Share knowledge, tutorials, and insights with a rich markdown editor
- Engage in discussions and collaborative real-time learning
- Earn through on-chain tipping via Starknet smart contracts
- Build reputation with verifiable Web3 credentials
- Access courses, quizzes, leaderboards, and study groups

The platform bridges Web2 familiarity with Web3 ownership — no crypto expertise required to get started.

---

## Tech Stack

| Layer           | Technology                          |
| --------------- | ----------------------------------- |
| Framework       | Next.js 15 (App Router)             |
| Language        | TypeScript 5.8                      |
| Styling         | Tailwind CSS 4                      |
| Web3            | Starknet.js, StarknetKit            |
| State           | Zustand + React Context             |
| Forms           | React Hook Form + Zod               |
| Editor          | TipTap + Monaco Editor              |
| Animations      | Framer Motion                       |
| Charts          | Recharts                            |
| Real-time       | Socket.io, GraphQL Subscriptions    |
| Collaboration   | Yjs + y-websocket (CRDT)            |
| i18n            | i18next + react-i18next             |
| Testing         | Vitest + Playwright + Testing Library |
| Package Manager | pnpm (workspaces)                   |
| CI/CD           | GitHub Actions                      |
| Containerization| Docker + Docker Compose             |
| Wallets         | Argent X, Braavos                   |

---

## Features

- **Starknet Wallet Integration** — Login and interact using Starknet-compatible wallets
- **Rich Content Editor** — TipTap + Monaco-powered post creation with live markdown preview
- **On-chain Tipping** — Send and receive tips via smart contracts with Special Interest Group routing
- **Tip Notarization** — Proof-backed tip transactions with server-side notarization records
- **Email Verification** — Durable verification, resend, and restore flows with backup codes
- **Dark / Light Theme** — Accessible theming with persistent preference
- **Offline Mode** — PWA-ready with service worker, offline sync queue, and IndexedDB caching
- **Real-time Collaboration** — Yjs CRDT-powered shared editing and whiteboard
- **Adaptive Navigation** — Mobile-first with gesture support and responsive layout
- **Internationalization** — English, Arabic (RTL), and Spanish; extensible via locale files
- **Role-based Access** — RBAC middleware with admin, instructor, and learner roles
- **Certificates** — Auto-generated, QR-verifiable completion certificates
- **Leaderboard & Gamification** — Points, badges, and competitive learning incentives
- **Export Scheduler** — Automated data exports with cron-based scheduling
- **Performance Monitoring** — Core Web Vitals tracking with real-time dashboard

---

## Project Structure

```
mindledger/
├── src/
│   ├── app/                    # Next.js App Router (pages, layouts, API routes)
│   │   ├── (auth)/             # Auth route group (login, signup, verify-email)
│   │   ├── api/                # API route handlers
│   │   ├── dashboard/          # Dashboard page
│   │   ├── courses/            # Course pages
│   │   ├── profile/            # User profile pages
│   │   └── ...                 # Other feature pages
│   ├── components/             # Shared UI components
│   │   ├── ui/                 # Base design system (Button, Modal, Toast, etc.)
│   │   ├── layout/             # Header, Footer
│   │   ├── forms/              # Form primitives
│   │   └── ...                 # Feature-specific components
│   ├── hooks/                  # Custom React hooks
│   ├── lib/                    # Core utilities and integrations
│   │   ├── auth/               # Auth helpers and ACL
│   │   ├── db/                 # Database pool / queries
│   │   ├── email/              # Email provider + templates
│   │   ├── sms/                # SMS provider abstraction
│   │   ├── logging/            # Structured logging (pino)
│   │   └── ...
│   ├── context/                # React context providers
│   ├── providers/              # App-level providers (wallet, root, notifications)
│   ├── services/               # Business logic services
│   ├── store/                  # Zustand state stores
│   ├── schemas/                # Zod validation schemas
│   ├── types/                  # TypeScript type definitions
│   ├── utils/                  # Pure utility functions
│   ├── middleware/             # Next.js middleware (RBAC, CSP, redirect)
│   ├── locales/                # i18n translation files (en, ar, es)
│   ├── workers/                # Web workers (SMS cluster)
│   └── styles/                 # Global CSS and animations
├── e2e/                        # Playwright end-to-end tests
├── infrastructure/             # Kubernetes + DB deployment configs
├── k8s/                        # Kubernetes manifests
├── packages/
│   └── tooling/                # Shared ESLint + TypeScript config
├── public/                     # Static assets
├── scripts/                    # Build and validation scripts
├── docs/                       # Extended documentation
├── .github/                    # CI workflows and PR templates
├── .husky/                     # Git hooks
├── next.config.ts
├── tailwind.config.js
├── tsconfig.json
├── vitest.config.ts
├── playwright.config.ts
└── docker-compose.yml
```

---

## Getting Started

### Prerequisites

- Node.js 20+
- pnpm 10+ (`npm install -g pnpm`)
- Git

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/mindledger/frontend.git
cd frontend

# 2. Install dependencies
pnpm install

# 3. Set up environment variables
cp .env.example .env.local
# Edit .env.local with your values (see Environment Variables section)

# 4. Start the development server
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Docker (alternative)

```bash
# Development
docker compose -f docker-compose.dev.yml up

# Production
docker compose up
```

---

## Environment Variables

Copy `.env.example` to `.env.local` and fill in the required values.

| Variable                           | Required | Description                                  |
| ---------------------------------- | -------- | -------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL`             | ✅       | Public site URL                              |
| `NEXT_PUBLIC_STARKNET_NETWORK`     | ✅       | `goerli-alpha` or `mainnet-alpha`            |
| `DATABASE_URL`                     | ✅       | PostgreSQL connection string                 |
| `NEXT_PUBLIC_INDEXER_API_URL`      | ⬜       | Apibara indexer endpoint                     |
| `SMS_PROVIDER`                     | ⬜       | `twilio` \| `sns` \| `vonage`                |
| `DISCORD_CLIENT_ID`                | ⬜       | Discord OAuth app client ID                  |
| `NEXT_PUBLIC_ENABLE_PERF_ANALYTICS`| ⬜       | Enable performance analytics (`true`/`false`)|

See `.env.example` for the full list with comments.

---

## Available Scripts

```bash
pnpm dev              # Start development server (Turbopack)
pnpm build            # Production build
pnpm start            # Start production server
pnpm lint             # Lint with zero warnings policy
pnpm lint:fix         # Auto-fix lint issues
pnpm format           # Format with Prettier
pnpm type-check       # TypeScript type checking
pnpm test             # Run unit tests (Vitest)
pnpm test:coverage    # Run tests with coverage report
pnpm test:e2e         # Run E2E tests (Playwright)
pnpm validate         # Run all validators (UI + Web3)
pnpm generate:sitemap # Generate sitemap.xml
```

---

## Testing

The project uses a three-layer testing strategy:

| Layer       | Tool                | Location          |
| ----------- | ------------------- | ----------------- |
| Unit        | Vitest              | `src/**/__tests__`|
| Integration | Vitest + jsdom      | `src/testing/`    |
| E2E         | Playwright          | `e2e/`            |

```bash
# Run all unit tests
pnpm test

# Run with coverage
pnpm test:coverage

# Run E2E tests (requires running dev server)
pnpm test:e2e

# Interactive UI test runner
pnpm test:ui
```

---

## Contributing

We welcome contributions from the community.

1. **Fork** the repository and create a feature branch from `main`
2. Follow the [conventional commits](https://www.conventionalcommits.org/) spec for commit messages
3. Ensure your branch passes all CI checks before opening a PR
4. Reference the related issue in your PR description (`Closes #123`)
5. All merges to protected branches require at least one approval + passing CI

**PR checklist:**
- [ ] Feature aligns with roadmap / issue description
- [ ] Working UI with no console errors
- [ ] Uses Lucide icons for consistency
- [ ] Follows Starknet best practices for wallet/contract interactions
- [ ] Tailwind CSS with responsive design
- [ ] PR title references the issue number

See [CONTRIBUTING.md](CONTRIBUTING.md) for full guidelines.

---

## Roadmap

| Status | Milestone                              |
| ------ | -------------------------------------- |
| ✅     | Tailwind CSS integration               |
| ✅     | App Router with nested layouts         |
| ✅     | Wallet connection via StarknetKit      |
| ✅     | Dark/Light theme with persistence      |
| ✅     | Markdown editor with live preview      |
| ✅     | On-chain tipping + notarization        |
| ✅     | Offline mode + PWA                     |
| ✅     | i18n (EN / AR / ES)                    |
| ✅     | RBAC middleware                        |
| ✅     | Certificate generation + QR verify     |
| 🚧     | DAO & governance integration           |
| 🚧     | Apibara full indexer integration       |
| 🔜     | Mobile app (React Native)              |
| 🔜     | AI-powered learning recommendations   |

---

## Community

- [Telegram](https://t.me/mindledgerOD) — discussions and support

---

## License

MIT © 2025 MindLedger DAO
