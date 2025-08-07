import React from 'react'

export default function BarChart() {
  const data = [
    { label: 'Churn', before: 60, after: 15 },
    { label: 'ROI', before: 0, after: 120 },
  ]

  return (
    <div className="card-surface p-4">
      <div className="grid grid-cols-2 gap-6">
        {data.map((d) => (
          <div key={d.label} className="space-y-2">
            <div className="text-xs uppercase tracking-widest text-textSecondary">{d.label}</div>
            <div className="flex items-end gap-2">
              <div className="h-24 w-6 bg-lines" style={{ height: `${Math.max(8, d.before / 1.5)}px` }} />
              <div className="h-24 w-6 bg-primary shadow-yellow" style={{ height: `${Math.max(12, d.after)}px` }} />
            </div>
            <div className="text-xs text-textSecondary">Antes vs Depois</div>
          </div>
        ))}
      </div>
    </div>
  )
}
