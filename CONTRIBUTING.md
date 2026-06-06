# Contributing to MindLedger

Thank you for your interest in contributing. This guide covers everything you need to get up and running.

---

## Table of Contents

- [Code of Conduct](#code-of-conduct)
- [Getting Started](#getting-started)
- [Development Workflow](#development-workflow)
- [Commit Convention](#commit-convention)
- [Pull Request Process](#pull-request-process)
- [Code Standards](#code-standards)
- [Testing Requirements](#testing-requirements)

---

## Code of Conduct

Be respectful, inclusive, and constructive. We do not tolerate harassment or discrimination of any kind.

---

## Getting Started

1. Fork the repo and clone your fork
2. Run `pnpm install` to install dependencies
3. Copy `.env.example` to `.env.local` and fill in the required values
4. Run `pnpm dev` to start the local development server

---

## Development Workflow

```bash
# Create a feature branch
git checkout -b feat/your-feature-name

# Make your changes, then lint and test before committing
pnpm lint
pnpm type-check
pnpm test

# Commit following the conventional commits spec (see below)
git commit -m "feat(editor): add image drag-and-drop support"

# Push and open a PR
git push origin feat/your-feature-name
```

Branch naming:

| Type    | Pattern                  |
| ------- | ------------------------ |
| Feature | `feat/short-description` |
| Bug fix | `fix/short-description`  |
| Docs    | `docs/short-description` |
| Chore   | `chore/short-description`|

---

## Commit Convention

This project follows [Conventional Commits](https://www.conventionalcommits.org/).

```
<type>(<scope>): <short description>

[optional body]

[optional footer — e.g. Closes #123]
```

Common types: `feat`, `fix`, `docs`, `style`, `refactor`, `test`, `chore`, `perf`

Examples:
```
feat(tipping): add SIG routing support
fix(auth): handle expired token redirect correctly
docs(readme): update environment variable table
chore(deps): upgrade next to 15.3.1
```

---

## Pull Request Process

1. Open a PR against the `main` branch
2. Fill in the PR template — include a description and reference the issue (`Closes #123`)
3. Ensure all CI checks pass (lint, type-check, tests)
4. Request a review from a maintainer
5. Address feedback before merging

PRs without an issue reference or failing CI will not be merged.

---

## Code Standards

- **TypeScript** — strict mode, no `any` unless unavoidable and justified
- **Components** — PascalCase filenames, functional components with explicit return types
- **Hooks** — `use` prefix, live in `src/hooks/` or co-located in feature folder
- **Icons** — Lucide React only (no mixing icon libraries)
- **Styling** — Tailwind CSS utility classes; no inline styles unless dynamic values require it
- **Imports** — use `@/` path alias for all `src/` imports
- **Exports** — prefer named exports; avoid default exports for utilities and hooks
- **Wallet/Web3** — follow Starknet best practices; never store private keys client-side

---

## Testing Requirements

- New features should include unit tests in a co-located `__tests__/` folder
- Bug fixes should include a regression test
- E2E tests live in `e2e/` and use Playwright
- Run the full test suite before opening a PR:

```bash
pnpm test
pnpm test:e2e
```
