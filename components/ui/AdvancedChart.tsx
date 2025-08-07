"use client"
import React from 'react'

export default function AdvancedChart() {
  return (
    <div className="card-surface p-6 h-96">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-textPrimary">Tendência de Churn</h3>
          <p className="text-sm text-textSecondary">Últimos 12 meses</p>
        </div>
        <div className="flex gap-2">
          <div className="flex items-center gap-2 text-xs">
            <div className="w-3 h-3 rounded bg-primary"></div>
            <span className="text-textSecondary">Atual</span>
          </div>
          <div className="flex items-center gap-2 text-xs">
            <div className="w-3 h-3 rounded bg-textSecondary/40"></div>
            <span className="text-textSecondary">Anterior</span>
          </div>
        </div>
      </div>
      
      {/* Chart visualization */}
      <div className="relative h-64">
        <svg className="w-full h-full" viewBox="0 0 400 200">
          {/* Grid lines */}
          <defs>
            <pattern id="grid" width="40" height="20" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 20" fill="none" stroke="#333" strokeWidth="0.5" opacity="0.3"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
          
          {/* Y-axis labels */}
          <g className="text-xs fill-textSecondary">
            <text x="25" y="15" textAnchor="end">60%</text>
            <text x="25" y="55" textAnchor="end">40%</text>
            <text x="25" y="95" textAnchor="end">20%</text>
            <text x="25" y="135" textAnchor="end">10%</text>
            <text x="25" y="175" textAnchor="end">0%</text>
          </g>
          
          {/* Previous year line */}
          <path
            d="M 40,40 L 70,50 L 100,60 L 130,65 L 160,70 L 190,75 L 220,80 L 250,85 L 280,90 L 310,95 L 340,100 L 370,105"
            fill="none"
            stroke="#666"
            strokeWidth="2"
            opacity="0.5"
            strokeDasharray="4,4"
          />
          
          {/* Current year line with gradient */}
          <defs>
            <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#FFD700" stopOpacity="0.8"/>
              <stop offset="100%" stopColor="#FFD700" stopOpacity="1"/>
            </linearGradient>
          </defs>
          <path
            d="M 40,90 L 70,85 L 100,80 L 130,70 L 160,60 L 190,50 L 220,40 L 250,35 L 280,30 L 310,25 L 340,22 L 370,20"
            fill="none"
            stroke="url(#lineGradient)"
            strokeWidth="3"
          />
          
          {/* Data points */}
          {[40,70,100,130,160,190,220,250,280,310,340,370].map((x, i) => {
            const y = [90,85,80,70,60,50,40,35,30,25,22,20][i]
            return (
              <circle
                key={i}
                cx={x}
                cy={y}
                r="4"
                fill="#FFD700"
                className="drop-shadow-sm"
              />
            )
          })}
          
          {/* Hover areas */}
          {[40,70,100,130,160,190,220,250,280,310,340,370].map((x, i) => (
            <rect
              key={i}
              x={x-15}
              y="0"
              width="30"
              height="200"
              fill="transparent"
              className="cursor-pointer hover:fill-primary/5"
            />
          ))}
        </svg>
        
        {/* Tooltip (example for last point) */}
        <div className="absolute top-4 right-4 bg-surface border border-lines rounded-lg p-3 text-xs shadow-yellow">
          <div className="text-textSecondary">Dezembro 2024</div>
          <div className="text-primary font-semibold">8.2% churn</div>
          <div className="text-green-400">↓ 73% redução</div>
        </div>
      </div>
      
      {/* Bottom legend */}
      <div className="flex justify-between text-xs text-textSecondary mt-4 px-2">
        <span>Jan</span>
        <span>Mar</span>
        <span>Mai</span>
        <span>Jul</span>
        <span>Set</span>
        <span>Nov</span>
      </div>
    </div>
  )
}
