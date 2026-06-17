# Technical Notes

## Frontend Architecture

MetricPilot uses Next.js App Router with a shared `AppShell` layout wrapping all authenticated dashboard routes. Public landing page lives at `/`. Dashboard routes (`/dashboard`, `/analytics`, `/billing`, `/settings`) each have their own `layout.tsx` that wraps content in the shell.

## App Routing

```
app/
├── page.tsx              # Landing page
├── layout.tsx            # Root layout
├── globals.css
├── dashboard/
│   ├── layout.tsx        # AppShell wrapper
│   └── page.tsx
├── analytics/
│   ├── layout.tsx
│   └── page.tsx
├── billing/
│   ├── layout.tsx
│   └── page.tsx
└── settings/
    ├── layout.tsx
    └── page.tsx
```

## Data Structure

Mock data is stored in typed TypeScript files:

```
data/
├── metrics.ts        # KPI cards and plan usage
├── chart-data.ts     # Revenue, user growth, traffic, funnel
├── activity.ts       # Recent product activity
├── customers.ts      # Recent customers
├── invoices.ts       # Invoices and billing plans
├── team.ts           # Team members
└── notifications.ts  # Product notifications
```

Components import data directly. Swapping for a real API requires replacing imports with fetch calls or a data service layer.

## Dashboard Layout

`AppShell` composes:

- **Sidebar** — Desktop navigation with active state
- **Topbar** — Page title, search, theme toggle, notifications
- **MobileNav** — Fixed bottom navigation on small screens
- **Main content** — Scrollable area with max-width container

## Charts and Visualization

Recharts powers:

- Revenue area chart (revenue + profit)
- User growth multi-line chart (users, net, churn)
- Acquisition sources pie/donut chart
- Conversion funnel progress bars

Charts use a restrained blue/indigo/emerald palette for readability.

## Styling

- Tailwind CSS v4 with custom brand colors
- `cn()` utility (`clsx` + `tailwind-merge`) for conditional classes
- Card-based layout with `rounded-2xl` and soft shadows
- Responsive grid: 1 → 2 → 3/4 columns at breakpoints

## Responsiveness

- Mobile-first CSS
- Sidebar hidden below `lg`, replaced by drawer + bottom nav
- Tables scroll horizontally on small screens
- KPI grid stacks on mobile

## Deployment

Built for Vercel with zero-config Next.js deployment. See [architecture/deployment.md](../architecture/deployment.md).
