# Application Criticality Assessment

A tool for assessing the criticality level of banking applications based on **32 parameters** across **8 risk categories**, aligned with ISO 22301, ISO/IEC 27001, and Indonesia's Personal Data Protection Law (UU PDP).

## About

This tool helps organizations determine risk management priorities, Business Continuity Plan (BCP) requirements, and Disaster Recovery (DR) strategies for each application they own.

### Assessment Categories

| Category | Weight |
|---|---|
| ISO 22301 – Business Impact Analysis (BIA) | 25% |
| ISO 27001 – CIA Triad | 20% |
| Business Dependency | 15% |
| Recovery Requirement (BCP / DR) | 15% |
| Regulatory / Compliance | 10% |
| Cybersecurity Risk | 10% |
| Transaction Volume | 3% |
| Technology Risk | 2% |

### Criticality Scale

The final score (scale 1–5) maps to the following criticality levels:

| Score | Level |
|---|---|
| 1.0 – 1.5 | Low |
| 1.6 – 2.0 | Low to Medium |
| 2.1 – 2.5 | Medium |
| 2.6 – 3.0 | Medium to High |
| 3.1 – 3.5 | High |
| 3.6 – 4.0 | High to Critical |
| 4.1 – 4.5 | Critical |
| 4.6 – 5.0 | Extremely Critical |

## Tech Stack

- **Framework**: Next.js 16 (App Router) + React 19
- **Monorepo**: Turborepo + npm workspaces
- **UI**: shadcn/ui + Tailwind CSS v4
- **Language**: TypeScript
- **Export**: jsPDF

## Project Structure

```
Analytics/
├── apps/
│   └── web/          # Main Next.js application
├── packages/
│   ├── ui/           # Shared UI components (shadcn/ui)
│   ├── eslint-config/
│   └── typescript-config/
```

## Getting Started

Requires Node.js >= 20.

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

App runs at `http://localhost:3000`.

```bash
npm run build     # Production build
npm run typecheck # Type checking
npm run lint      # Lint
```

## Adding UI Components

To add shadcn/ui components, run from the monorepo root:

```bash
npx shadcn@latest add <component> -c apps/web
```

Components are placed in `packages/ui/src/components/` and can be imported as:

```tsx
import { Button } from "@workspace/ui/components/button"
```
