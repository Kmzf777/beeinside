"use client"
import React, { useEffect, useState } from 'react'

const metricsSequence = [
  { label: 'CAC', value: 'R$ 47' },
  { label: 'LTV', value: 'R$ 890' },
  { label: 'Churn', value: '8.2%' },
]

type HexProps = { index: number }

function Hex({ index }: HexProps) {
  const [tick, setTick] = useState(0)
  useEffect(() => {
    const id = setInterval(() => setTick((t) => t + 1), 2800 + index * 150)
    return () => clearInterval(id)
  }, [index])

  const metric = metricsSequence[(tick + index) % metricsSequence.length]

  return (
    <div className="relative aspect-square w-24 sm:w-28 lg:w-32 transition-transform duration-250 ease-out-quart hover:scale-[1.03]">
      <div className="absolute inset-0 rotate-45 rounded-xl bg-surface/70 shadow-insetLine" />
      <div className="absolute inset-0 rounded-xl" style={{ filter: 'blur(14px)', boxShadow: '0 0 0 1px rgba(51,51,51,0.7), 0 12px 30px rgba(255,215,0,0.08)' }} />
      <div className="relative z-10 flex h-full w-full rotate-45 items-center justify-center rounded-xl">
        <div className="-rotate-45 text-center select-none">
          <div className="text-[10px] uppercase tracking-[0.2em] text-textSecondary/80">{metric.label}</div>
          <div className="font-display text-sm sm:text-base text-primary drop-shadow-[0_0_12px_rgba(255,215,0,0.12)]">{metric.value}</div>
        </div>
      </div>
    </div>
  )
}

export default function HexGrid() {
  return (
    <div className="relative">
      <div className="absolute inset-0 -z-10 opacity-30">
        <svg className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="30" height="30" patternUnits="userSpaceOnUse">
              <path d="M 30 0 L 0 0 0 30" fill="none" stroke="#333" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>
      <div className="grid grid-cols-3 gap-4 sm:gap-5 lg:gap-6">
        {Array.from({ length: 9 }).map((_, i) => (
          <Hex key={i} index={i} />
        ))}
      </div>
    </div>
  )
}
