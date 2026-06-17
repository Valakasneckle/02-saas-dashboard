# Component Structure

```mermaid
flowchart TD
    AppLayout[App Layout] --> AppShell[AppShell]
    AppShell --> Sidebar[Sidebar]
    AppShell --> Topbar[Topbar]
    AppShell --> MobileNav[MobileNav]
    AppShell --> MainContent[Main Content]

    MainContent --> DashboardPage[Dashboard Page]
    DashboardPage --> StatCard[StatCard]
    DashboardPage --> RevenueChart[RevenueChart]
    DashboardPage --> UserGrowthChart[UserGrowthChart]
    DashboardPage --> ActivityTable[ActivityTable]
    DashboardPage --> UsageCard[UsageCard]
    DashboardPage --> NotificationPanel[NotificationPanel]
    DashboardPage --> TeamMembers[TeamMembers]
    DashboardPage --> RecentCustomers[RecentCustomers]

    MainContent --> BillingPage[Billing Page]
    BillingPage --> BillingSummary[BillingSummary]
    BillingPage --> PlanCard[PlanCard]
    BillingPage --> InvoiceTable[InvoiceTable]

    MainContent --> SettingsPage[Settings Page]
    SettingsPage --> ProfileSettings[ProfileSettings]
    SettingsPage --> TeamSettings[TeamSettings]
    SettingsPage --> NotificationSettings[NotificationSettings]

    SharedUI[Shared UI] --> Button[Button]
    SharedUI --> Card[Card]
    SharedUI --> Badge[Badge]
    SharedUI --> Input[Input]
    SharedUI --> Select[Select]
    SharedUI --> Tabs[Tabs]
    SharedUI --> Table[Table]
```

## Explanation

Components are grouped by feature domain. Layout components wrap all dashboard pages. Page-specific widgets live in `dashboard/`, `billing/`, and `settings/`. Shared primitives in `ui/` are used across all domains, keeping styling and behavior consistent.
