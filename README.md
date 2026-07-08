# MetricPilot — SaaS Dashboard

**Autor:** [Bohdan Moskalenko](https://github.com/Valakasneckle) · Fullstack Developer (TypeScript, Next.js)

## Opis po polsku

Panel analityczny SaaS zbudowany w **Next.js 16 (App Router)**, **TypeScript**, **Tailwind CSS**, **Recharts** i **Framer Motion**. Projekt pokazuje architekturę aplikacji produktowej: layout z sidebar/topbar, KPI, wykresy przychodów i wzrostu użytkowników, sekcje billing/settings oraz warstwę mock API z typowanymi danymi.

**Co demonstruje:** komponenty wielokrotnego użytku, responsywny UI (desktop + mobile nav), zarządzanie stanem (Zustand, React Query), strukturę folderów pod skalowanie oraz dokumentację architektury w `architecture/` i `docs/`.

**Stack:** Next.js · TypeScript · Tailwind · Recharts · Zustand · TanStack Query

**Uruchomienie:** `pnpm install && pnpm dev` → http://localhost:3000/dashboard

---

A modern SaaS analytics dashboard built with Next.js, TypeScript, Tailwind CSS, Recharts, and Framer Motion.

MetricPilot is a fictional SaaS analytics product for product and business teams that need to monitor revenue, users, product activity, billing usage, and operational metrics from one clean interface.

## Live Demo

**[https://saas-dashboard-website.vercel.app](https://saas-dashboard-website.vercel.app)**

## Screenshots

Add your own screenshots to the `screenshots/` folder before publishing:

| File | Description |
|------|-------------|
| `./screenshots/01-dashboard-desktop.png` | Main dashboard — desktop |
| `./screenshots/02-dashboard-mobile.png` | Main dashboard — mobile |
| `./screenshots/03-analytics-page.png` | Analytics page |
| `./screenshots/04-billing-page.png` | Billing page |
| `./screenshots/05-settings-page.png` | Settings page |
| `./screenshots/06-lighthouse.png` | Lighthouse performance score |

## Project Overview

MetricPilot is a portfolio-grade SaaS dashboard case study. It presents revenue, user growth, product activity, billing usage, team activity, and operational metrics in a single, structured interface designed for B2B software teams.

The project demonstrates how to build a client-ready internal tool or analytics product UI with reusable components, type-safe mock data, and a professional enterprise aesthetic.

## Business Goal

SaaS teams often spread critical metrics across spreadsheets, billing tools, and product analytics platforms. MetricPilot solves this by consolidating the most important business and product signals into one dashboard, helping teams review performance faster and make better decisions.

## Key Features

- Responsive SaaS dashboard layout with sidebar and topbar navigation
- Mobile bottom navigation for small screens
- KPI cards with trend indicators
- Revenue and user growth charts (Recharts)
- Dedicated analytics, billing, and settings pages
- Recent activity table and recent customers section
- Usage progress cards and invoice history
- Team members section and notification panel
- Reusable component architecture
- Type-safe mock data in dedicated `data/` files
- Subtle Framer Motion page and card animations
- Clean B2B SaaS UI with light interface and blue/indigo accents

## Tech Stack

| Technology | Purpose |
|------------|---------|
| [Next.js](https://nextjs.org/) | App Router, routing, layouts |
| [TypeScript](https://www.typescriptlang.org/) | Type safety across components and data |
| [Tailwind CSS](https://tailwindcss.com/) | Utility-first styling |
| [Recharts](https://recharts.org/) | Revenue, growth, and acquisition charts |
| [Framer Motion](https://www.framer.com/motion/) | Subtle UI transitions |
| [Lucide React](https://lucide.dev/) | Icon system |
| [Vercel](https://vercel.com/) | Deployment platform |

## Architecture

- [System Overview](./architecture/system-overview.md)
- [Component Structure](./architecture/component-structure.md)
- [User Flow](./architecture/user-flow.md)
- [Deployment](./architecture/deployment.md)

## What This Project Demonstrates

- Dashboard UI development for SaaS products
- SaaS product interface design and information hierarchy
- Responsive application layout with desktop sidebar and mobile nav
- Chart and data visualization with Recharts
- Reusable component architecture (`layout/`, `dashboard/`, `billing/`, `settings/`, `ui/`)
- Internal-tool style interfaces suitable for client work
- Product-focused frontend architecture with separated mock data
- Client-ready dashboard implementation for portfolio and outreach

## Getting Started

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) for the landing page, or go directly to [http://localhost:3000/dashboard](http://localhost:3000/dashboard).

## Build

```bash
pnpm build
pnpm start
```

## Future Improvements

- Add real backend API
- Add authentication
- Add role-based access control
- Add PostgreSQL database
- Add billing provider integration (Stripe)
- Add exportable reports
- Add real-time notifications
- Add team invitation flow
- Add dark mode toggle
- Add user permissions and audit logs

## Case Study

Read the full product case study: [docs/case-study.md](./docs/case-study.md)

## Repository

**Name:** `02-saas-dashboard`

## License

MIT — see [LICENSE](./LICENSE)
