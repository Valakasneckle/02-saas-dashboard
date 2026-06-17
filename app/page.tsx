import { mockPricingTiers, mockTestimonials } from '@/lib/mock/data'
import { Activity, ArrowRight, BarChart3, Bell, Check, Globe, Shield, Star, TrendingUp, Users, Zap } from 'lucide-react'
import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'MetricPilot — Analytics for Modern SaaS Teams',
  description:
    'Real-time revenue dashboards, user growth analytics, and automated reports for SaaS companies. Start your free trial today.',
}

const features = [
  {
    icon: BarChart3,
    title: 'Real-time Dashboards',
    description:
      'Beautiful, live dashboards that update the moment your data changes. No more stale reports or manual refreshes.',
    color: 'bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400',
  },
  {
    icon: TrendingUp,
    title: 'Revenue Intelligence',
    description:
      'Track MRR, ARR, churn, and expansion revenue with drill-down breakdowns by plan, cohort, or geography.',
    color: 'bg-violet-50 dark:bg-violet-900/20 text-violet-600 dark:text-violet-400',
  },
  {
    icon: Users,
    title: 'User Growth Analytics',
    description:
      'Understand acquisition, activation, and retention at every stage of your funnel with cohort analysis.',
    color: 'bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400',
  },
  {
    icon: Bell,
    title: 'Smart Alerts',
    description:
      'Set threshold alerts on any metric. Get notified by email or Slack when revenue dips or churn spikes.',
    color: 'bg-amber-50 dark:bg-amber-900/20 text-amber-600 dark:text-amber-400',
  },
  {
    icon: Globe,
    title: '100+ Integrations',
    description:
      'Connect Stripe, Mixpanel, HubSpot, Salesforce, and 100+ other tools in minutes with our no-code connectors.',
    color: 'bg-rose-50 dark:bg-rose-900/20 text-rose-600 dark:text-rose-400',
  },
  {
    icon: Shield,
    title: 'Enterprise Security',
    description:
      'SOC 2 Type II certified, GDPR compliant, with SSO, RBAC, and audit logs for full access control.',
    color: 'bg-cyan-50 dark:bg-cyan-900/20 text-cyan-600 dark:text-cyan-400',
  },
]

const stats = [
  { value: '12,000+', label: 'Companies trust MetricPilot' },
  { value: '$4.2B', label: 'Revenue tracked monthly' },
  { value: '99.99%', label: 'Uptime SLA' },
  { value: '< 2s', label: 'Average load time' },
]

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100">
      {/* Nav */}
      <header className="sticky top-0 z-50 bg-white/80 dark:bg-slate-950/80 backdrop-blur-md border-b border-slate-100 dark:border-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center">
              <Zap className="w-4 h-4 text-white" strokeWidth={2.5} />
            </div>
            <span className="font-semibold text-[15px]">MetricPilot</span>
          </Link>
          <nav className="hidden md:flex items-center gap-6 text-sm text-slate-600 dark:text-slate-400">
            <a href="#features" className="hover:text-slate-900 dark:hover:text-white transition-colors">Features</a>
            <a href="#pricing" className="hover:text-slate-900 dark:hover:text-white transition-colors">Pricing</a>
            <a href="#testimonials" className="hover:text-slate-900 dark:hover:text-white transition-colors">Customers</a>
          </nav>
          <div className="flex items-center gap-3">
            <Link
              href="/login"
              className="text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"
            >
              Sign in
            </Link>
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-1.5 h-9 px-4 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition-colors"
            >
              Get started
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden pt-20 pb-32 px-4 sm:px-6">
        <div className="absolute inset-0 -z-10 overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[600px] rounded-full bg-gradient-to-br from-blue-100 to-violet-100 dark:from-blue-950/40 dark:to-violet-950/40 blur-3xl opacity-60" />
        </div>
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-50 dark:bg-blue-900/30 border border-blue-100 dark:border-blue-800 text-blue-700 dark:text-blue-300 text-xs font-medium mb-6">
            <Activity className="w-3 h-3" />
            Trusted by 12,000+ SaaS companies
          </div>
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-slate-900 dark:text-white tracking-tight leading-[1.1] mb-6">
            Analytics that{' '}
            <span className="text-blue-600 dark:text-blue-400">actually</span>
            <br className="hidden sm:block" /> move the needle
          </h1>
          <p className="text-xl text-slate-500 dark:text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed">
            MetricPilot gives your team real-time dashboards, revenue intelligence, and
            growth analytics — all in one beautifully designed platform.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-2 h-12 px-6 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl transition-colors shadow-lg shadow-blue-200 dark:shadow-blue-900/40 text-base"
            >
              Start free 14-day trial
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-2 h-12 px-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-medium rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors text-base"
            >
              View live demo
            </Link>
          </div>
          <p className="text-sm text-slate-400 dark:text-slate-500 mt-4">
            No credit card required · Free forever plan available
          </p>
        </div>

        {/* Dashboard preview */}
        <div className="mt-16 max-w-6xl mx-auto">
          <div className="relative rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-2xl shadow-slate-200/50 dark:shadow-black/50 bg-slate-50 dark:bg-slate-900">
            <div className="flex items-center gap-1.5 px-4 py-3 bg-slate-100/80 dark:bg-slate-800/80 border-b border-slate-200 dark:border-slate-700">
              <span className="w-3 h-3 rounded-full bg-red-400" />
              <span className="w-3 h-3 rounded-full bg-amber-400" />
              <span className="w-3 h-3 rounded-full bg-emerald-400" />
              <div className="ml-3 flex-1 max-w-sm">
                <div className="h-5 rounded bg-slate-200 dark:bg-slate-700 flex items-center justify-center">
                  <span className="text-[10px] text-slate-400 dark:text-slate-500">app.metricpilot.io/dashboard</span>
                </div>
              </div>
            </div>
            <div className="p-6 grid grid-cols-2 sm:grid-cols-4 gap-4">
              {[
                { label: 'Revenue', value: '$128,420', change: '+12.5%', color: 'text-blue-600' },
                { label: 'Users', value: '24,891', change: '+8.2%', color: 'text-violet-600' },
                { label: 'Churn Rate', value: '2.4%', change: '-0.3%', color: 'text-emerald-600' },
                { label: 'Sessions', value: '1,284', change: '+3.1%', color: 'text-amber-600' },
              ].map((kpi) => (
                <div key={kpi.label} className="bg-white dark:bg-slate-800 rounded-xl p-4 border border-slate-100 dark:border-slate-700">
                  <p className="text-xs text-slate-400 mb-1">{kpi.label}</p>
                  <p className="text-lg font-bold text-slate-900 dark:text-white">{kpi.value}</p>
                  <p className={`text-xs font-medium ${kpi.color}`}>{kpi.change}</p>
                </div>
              ))}
            </div>
            <div className="px-6 pb-6">
              <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-100 dark:border-slate-700 p-4 h-32 flex items-end gap-1">
                {[40, 55, 48, 70, 60, 80, 72, 88, 84, 95, 90, 100].map((h, i) => (
                  <div
                    key={i}
                    className="flex-1 bg-gradient-to-t from-blue-500 to-blue-400 rounded-sm opacity-80 hover:opacity-100 transition-opacity"
                    style={{ height: `${h}%` }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-slate-50 dark:bg-slate-900/50 border-y border-slate-100 dark:border-slate-800">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-3xl font-bold text-slate-900 dark:text-white mb-1">{stat.value}</p>
                <p className="text-sm text-slate-500 dark:text-slate-400">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-24 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mb-4">
              Everything your team needs
            </h2>
            <p className="text-lg text-slate-500 dark:text-slate-400 max-w-xl mx-auto">
              One platform to track, analyze, and act on all your SaaS metrics.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature) => {
              const Icon = feature.icon
              return (
                <div
                  key={feature.title}
                  className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 hover:border-slate-200 dark:hover:border-slate-700 hover:shadow-card-hover transition-all duration-200 group"
                >
                  <div className={`w-11 h-11 rounded-xl flex items-center justify-center mb-4 ${feature.color}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-semibold text-slate-900 dark:text-white mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-24 px-4 sm:px-6 bg-slate-50 dark:bg-slate-900/50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mb-4">
              Loved by growth teams
            </h2>
            <p className="text-lg text-slate-500 dark:text-slate-400">
              Join thousands of teams already making smarter decisions.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {mockTestimonials.map((t) => (
              <div
                key={t.id}
                className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 flex flex-col"
              >
                <div className="flex items-center gap-1 mb-4">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed flex-1 mb-5">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-blue-500 flex items-center justify-center text-white text-sm font-semibold">
                    {t.avatar}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">{t.name}</p>
                    <p className="text-xs text-slate-400 dark:text-slate-500">{t.role} · {t.company}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-24 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mb-4">
              Simple, transparent pricing
            </h2>
            <p className="text-lg text-slate-500 dark:text-slate-400">
              Start free. Upgrade when you&apos;re ready. Cancel anytime.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {mockPricingTiers.map((tier) => (
              <div
                key={tier.name}
                className={`relative rounded-2xl p-6 flex flex-col ${tier.popular
                    ? 'bg-blue-600 text-white border border-blue-500 shadow-xl shadow-blue-200 dark:shadow-blue-900/40'
                    : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800'
                  }`}
              >
                {tier.badge && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-amber-400 text-slate-900 text-xs font-semibold">
                    {tier.badge}
                  </div>
                )}
                <div className="mb-6">
                  <h3 className={`text-base font-semibold mb-1 ${tier.popular ? 'text-white' : 'text-slate-900 dark:text-white'}`}>
                    {tier.name}
                  </h3>
                  <p className={`text-xs mb-4 ${tier.popular ? 'text-blue-200' : 'text-slate-500 dark:text-slate-400'}`}>
                    {tier.description}
                  </p>
                  <div className="flex items-baseline gap-1">
                    <span className={`text-4xl font-bold ${tier.popular ? 'text-white' : 'text-slate-900 dark:text-white'}`}>
                      ${tier.price}
                    </span>
                    <span className={`text-sm ${tier.popular ? 'text-blue-200' : 'text-slate-400'}`}>/mo</span>
                  </div>
                </div>
                <ul className="space-y-2.5 flex-1 mb-8">
                  {tier.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm">
                      <Check className={`w-4 h-4 mt-0.5 shrink-0 ${tier.popular ? 'text-blue-200' : 'text-emerald-500'}`} />
                      <span className={tier.popular ? 'text-blue-100' : 'text-slate-600 dark:text-slate-400'}>{f}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  href="/dashboard"
                  className={`w-full inline-flex items-center justify-center h-10 px-4 rounded-lg text-sm font-medium transition-colors ${tier.popular
                      ? 'bg-white text-blue-600 hover:bg-blue-50'
                      : 'bg-slate-900 dark:bg-white text-white dark:text-slate-900 hover:bg-slate-800 dark:hover:bg-slate-100'
                    }`}
                >
                  {tier.cta}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-4 sm:px-6 bg-slate-900 dark:bg-slate-950">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Ready to pilot your metrics?
          </h2>
          <p className="text-lg text-slate-400 mb-8">
            Join 12,000+ SaaS teams that use MetricPilot to make faster, smarter decisions.
          </p>
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-2 h-12 px-8 bg-blue-600 hover:bg-blue-500 text-white font-semibold rounded-xl transition-colors text-base shadow-lg shadow-blue-900/50"
          >
            Start free trial — no card required
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 dark:bg-slate-950 border-t border-slate-800 py-12 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row items-start justify-between gap-8 mb-10">
            <div>
              <Link href="/" className="flex items-center gap-2 mb-3">
                <div className="w-7 h-7 rounded-lg bg-blue-600 flex items-center justify-center">
                  <Zap className="w-3.5 h-3.5 text-white" />
                </div>
                <span className="font-semibold text-white text-sm">MetricPilot</span>
              </Link>
              <p className="text-sm text-slate-500 max-w-xs">
                Analytics and revenue intelligence for modern SaaS teams.
              </p>
            </div>
            <div className="grid grid-cols-3 gap-8 text-sm">
              {[
                { title: 'Product', links: ['Features', 'Pricing', 'Changelog', 'Roadmap'] },
                { title: 'Company', links: ['About', 'Blog', 'Careers', 'Press'] },
                { title: 'Legal', links: ['Privacy', 'Terms', 'Security', 'GDPR'] },
              ].map((col) => (
                <div key={col.title}>
                  <p className="font-medium text-slate-300 mb-3">{col.title}</p>
                  <ul className="space-y-2">
                    {col.links.map((link) => (
                      <li key={link}>
                        <a href="#" className="text-slate-500 hover:text-slate-300 transition-colors">
                          {link}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
          <div className="border-t border-slate-800 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
            <p className="text-xs text-slate-600">© 2024 MetricPilot, Inc. All rights reserved.</p>
            <p className="text-xs text-slate-600">Built for the modern SaaS stack</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
