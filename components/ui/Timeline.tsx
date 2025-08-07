import React from 'react'

export default function Timeline() {
  const items = [
    { label: 'Follow-up em 3 dias', offset: '10%' },
    { label: 'Momento ideal: detectado', offset: '45%' },
    { label: 'Follow-up em 14 dias', offset: '75%' },
  ]

  return (
    <div className="relative h-64">
      <div className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-lines" />
      {items.map((item, idx) => (
        <div key={idx} className="absolute left-1/2 -translate-x-1/2" style={{ top: item.offset }}>
          <div className="h-3 w-3 -translate-x-1/2 rounded-full bg-primary shadow-yellow" />
          <div className="mt-2 -translate-x-1/2 whitespace-nowrap rounded-md border border-lines bg-surface px-2 py-1 text-xs text-textSecondary">
            {item.label}
          </div>
        </div>
      ))}
    </div>
  )
}
