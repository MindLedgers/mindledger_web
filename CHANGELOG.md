# Changelog

All notable changes to MindLedger will be documented in this file.

The format follows [Keep a Changelog](https://keepachangelog.com/en/1.0.0/).
This project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

---

## [Unreleased]

### Added
- DAO & governance integration (in progress)
- Apibara full indexer integration (in progress)

---

## [0.1.0] — 2025-06-06

### Added
- Initial release of MindLedger frontend
- Next.js 15 App Router with nested layouts
- Starknet wallet connection via StarknetKit (Argent X, Braavos)
- TipTap + Monaco rich content editor with live markdown preview
- On-chain tipping system with Special Interest Group routing
- Tip notarization service with server-side proof records
- Email verification recovery with backup codes
- Dark / Light theme toggle with persistence (`next-themes`)
- PWA support — offline mode, service worker, IndexedDB sync queue
- Real-time collaboration via Yjs CRDT + y-websocket
- Internationalization: English, Arabic (RTL), Spanish
- Role-based access control (RBAC) middleware
- Auto-generated QR-verifiable completion certificates
- Leaderboard and gamification system
- Export scheduler with cron-based automation
- Core Web Vitals performance monitoring dashboard
- GraphQL subscriptions for real-time data
- Discord OAuth integration
- SMS notification service (Twilio / SNS / Vonage)
- Docker + Docker Compose for local and production environments
- Kubernetes manifests for production deployment
- GitHub Actions CI pipeline (lint, type-check, test, build)
- Husky pre-commit hooks with lint-staged

### Changed
- Project renamed from TeachLink to MindLedger
- Folder structure standardized — merged duplicate `contexts/`, `featureFlags/` directories
- All component files normalized to PascalCase naming
- Duplicate config files removed from `src/` (belong at root only)
- Misplaced `.tsx` files moved out of `public/` into `src/components/monitoring/`
- `OfflineSyncManager` moved from project root to `src/services/`
- SVG assets moved from `src/public/` to root `public/`
- `infra/` merged into `infrastructure/`
- `package.json` name updated to `mindledger`
