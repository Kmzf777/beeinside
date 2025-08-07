"use client"
import React from 'react'

const HeroChart = () => {
  return (
    <div className="card-surface p-6 h-80 relative overflow-hidden group">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/3 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      
      <div className="relative h-full">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-lg font-semibold text-textPrimary">Impacto no Churn</h3>
            <p className="text-sm text-textSecondary">Antes vs Depois do BeeInside</p>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1">
              <div className="w-3 h-3 rounded bg-red-400/60"></div>
              <span className="text-xs text-textSecondary">Antes</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="w-3 h-3 rounded bg-primary"></div>
              <span className="text-xs text-textSecondary">Depois</span>
            </div>
          </div>
        </div>

        {/* Chart */}
        <div className="relative h-48">
          <svg className="w-full h-full" viewBox="0 0 400 150">
            {/* Grid lines */}
            <defs>
              <pattern id="heroGrid" width="40" height="15" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 15" fill="none" stroke="#333" strokeWidth="0.5" opacity="0.2"/>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#heroGrid)" />
            
            {/* Y-axis labels */}
            <g className="text-xs fill-textSecondary">
              <text x="20" y="15" textAnchor="end">60%</text>
              <text x="20" y="45" textAnchor="end">40%</text>
              <text x="20" y="75" textAnchor="end">20%</text>
              <text x="20" y="105" textAnchor="end">10%</text>
              <text x="20" y="135" textAnchor="end">0%</text>
            </g>
            
            {/* Before line (high churn) */}
            <path
              d="M 30,25 L 70,30 L 110,35 L 150,40 L 190,45 L 230,50 L 270,55 L 310,60 L 350,65"
              fill="none"
              stroke="#ef4444"
              strokeWidth="3"
              opacity="0.6"
              strokeDasharray="4,4"
            />
            
            {/* After line (low churn) with animation */}
            <path
              d="M 30,60 L 70,55 L 110,45 L 150,35 L 190,25 L 230,20 L 270,18 L 310,15 L 350,12"
              fill="none"
              stroke="#FFD700"
              strokeWidth="3"
              className="drop-shadow-sm"
            />
            
            {/* Data points for "after" line */}
            {[30,70,110,150,190,230,270,310,350].map((x, i) => {
              const y = [60,55,45,35,25,20,18,15,12][i]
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
            
            {/* Highlight area */}
            <defs>
              <linearGradient id="heroGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#FFD700" stopOpacity="0.1"/>
                <stop offset="100%" stopColor="#FFD700" stopOpacity="0"/>
              </linearGradient>
            </defs>
            <path
              d="M 30,60 L 70,55 L 110,45 L 150,35 L 190,25 L 230,20 L 270,18 L 310,15 L 350,12 L 350,150 L 30,150 Z"
              fill="url(#heroGradient)"
            />
          </svg>
        </div>

        {/* Bottom stats */}
        <div className="flex justify-between items-end mt-4 pt-4 border-t border-lines/20">
          <div className="text-center">
            <div className="text-xl font-display font-bold text-red-400">67%</div>
            <div className="text-xs text-textSecondary">Churn antes</div>
          </div>
          <div className="text-center">
            <div className="text-xl font-display font-bold text-primary">8.2%</div>
            <div className="text-xs text-textSecondary">Churn depois</div>
          </div>
          <div className="text-center">
            <div className="text-xl font-display font-bold text-green-400">↓87%</div>
            <div className="text-xs text-textSecondary">Redução</div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default HeroChart
