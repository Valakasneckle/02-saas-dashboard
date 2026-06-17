# System Overview

```mermaid
flowchart TD
    User[User] --> Dashboard[MetricPilot Dashboard]
    Dashboard --> AppShell[AppShell]
    AppShell --> DashboardPage[Dashboard Page]
    AppShell --> AnalyticsPage[Analytics Page]
    AppShell --> BillingPage[Billing Page]
    AppShell --> SettingsPage[Settings Page]

    DashboardPage --> KPICards[KPI Cards]
    DashboardPage --> Charts[Charts]
    DashboardPage --> Activity[Activity]
    DashboardPage --> Notifications[Notifications]

    AnalyticsPage --> RevenueAnalytics[Revenue Analytics]
    AnalyticsPage --> UserGrowth[User Growth]
    AnalyticsPage --> AcquisitionMetrics[Acquisition Metrics]

    BillingPage --> PlanSummary[Plan Summary]
    BillingPage --> Usage[Usage]
    BillingPage --> Invoices[Invoices]

    SettingsPage --> ProfileSettings[Profile Settings]
    SettingsPage --> TeamSettings[Team Settings]
    SettingsPage --> NotificationSettings[Notification Settings]
```

## Explanation

MetricPilot follows a single-shell architecture. Every authenticated page shares the same `AppShell` layout (sidebar, topbar, mobile nav). Each page composes domain-specific widgets that read from typed mock data files in the `data/` directory.

The landing page at `/` is standalone and does not use the AppShell, giving a clear separation between marketing and product UI.
