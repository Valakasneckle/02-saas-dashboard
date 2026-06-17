# Case Study: MetricPilot

## Context

SaaS teams rely on revenue dashboards, product analytics, billing systems, and team management tools — often spread across multiple products. MetricPilot is a fictional analytics dashboard designed to bring those signals into one cohesive interface.

## Problem

Product managers, founders, and growth teams waste time switching between tools to answer basic questions: How is revenue trending? Are users growing? Is billing usage approaching limits? What happened in the product recently?

Fragmented data slows decision-making and makes it harder to present a clear picture to stakeholders.

## Solution

MetricPilot presents revenue, user growth, product activity, billing usage, and team metrics in a single SaaS dashboard. The interface uses a familiar sidebar layout, KPI cards, charts, tables, and dedicated pages for analytics, billing, and settings.

## Business Goal

Help SaaS teams understand product and business performance from one interface and make faster, more confident decisions without assembling reports manually.

## Target Audience

- SaaS founders
- Product managers
- Startup and growth teams
- Operations teams
- B2B software companies
- Teams evaluating internal analytics tools

## Main Features

- **Dashboard** — KPI cards, revenue chart, user growth chart, activity table, usage card, team members, recent customers
- **Analytics** — Revenue analytics, user growth, acquisition sources, conversion funnel
- **Billing** — Plan summary, usage progress, plan comparison, invoice table
- **Settings** — Profile, security, notifications, team management

## Design Decisions

- **Clean B2B SaaS aesthetic** — Light interface, soft borders, rounded cards, spacious layout
- **Structured dashboard layout** — Sidebar navigation for familiar SaaS app feel
- **Clear KPI hierarchy** — Most important metrics visible above the fold
- **Readable charts** — Recharts with restrained color palette and clear labels
- **Responsive layout** — Desktop sidebar + mobile bottom navigation
- **Professional enterprise-style UI** — Suitable for client demos and portfolio presentation

## Technical Decisions

- **Next.js App Router** — File-based routing with per-section layouts
- **TypeScript** — Type-safe props and mock data structures
- **Tailwind CSS** — Consistent spacing, typography, and responsive utilities
- **Recharts** — Area, line, and pie charts for revenue and acquisition data
- **Framer Motion** — Subtle page entrance and staggered card animations
- **Static mock data files** — Maintainable `data/` directory, easy to swap for API later
- **Reusable components** — Scalable folder structure by feature domain

## Component Strategy

Components are organized by responsibility:

- `layout/` — AppShell, Sidebar, Topbar, MobileNav
- `dashboard/` — StatCard, charts, ActivityTable, UsageCard, NotificationPanel, TeamMembers, RecentCustomers
- `billing/` — BillingSummary, PlanCard, InvoiceTable
- `settings/` — ProfileSettings, TeamSettings, NotificationSettings
- `ui/` — Button, Card, Badge, Section, Input, Select, Tabs, Table

## Result

A portfolio-ready SaaS dashboard that demonstrates product thinking, frontend architecture, and client-ready UI quality. The project is suitable for GitHub, LinkedIn, and freelance client outreach as a dashboard case study.

## What I Would Add Next

- Backend API with PostgreSQL for live metrics
- Authentication and role-based access control
- Stripe billing integration
- Real-time notification center
- Exportable PDF/CSV reports
- Custom dashboard builder with saved views
- Dark mode and user permission management
