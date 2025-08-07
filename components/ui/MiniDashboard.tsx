import React from 'react'

function KpiCard({ title, value }: { title: string; value: string }) {
  return (
    <div className="card-surface rounded-xl p-5">
      <div className="text-[11px] uppercase tracking-[0.18em] text-textSecondary">{title}</div>
      <div className="mt-1 font-display text-2xl text-primary drop-shadow-[0_0_12px_rgba(255,215,0,0.12)]">{value}</div>
    </div>
  )
}

function LineChart() {
  return (
    <div className="card-surface h-28 w-full overflow-hidden rounded-xl p-2">
      <div className="h-full w-full bg-[linear-gradient(135deg,rgba(255,215,0,0.08)_0%,rgba(255,215,0,0.04)_100%)]">
        <svg viewBox="0 0 100 30" className="h-full w-full">
          <polyline fill="none" stroke="#FFD700" strokeWidth="1.5" points="0,25 10,20 20,22 30,15 40,18 50,10 60,12 70,8 80,12 90,10 100,6" />
        </svg>
      </div>
    </div>
  )
}

export default function MiniDashboard() {
  return (
    <div className="grid w-full gap-4">
      <div className="grid grid-cols-3 gap-4">
        <KpiCard title="CAC" value="R$ 47" />
        <KpiCard title="LTV" value="R$ 890" />
        <KpiCard title="Churn" value="8.2%" />
      </div>
      <LineChart />
    </div>
  )
}
