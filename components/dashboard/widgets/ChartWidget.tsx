'use client'

import { useState } from 'react'

interface ChartWidgetProps {
  title: string
  subtitle?: string
  data: Array<{
    name: string
    value: number
    color?: string
  }>
  type?: 'line' | 'bar' | 'area' | 'donut'
  height?: number
  loading?: boolean
  actions?: React.ReactNode
}

export default function ChartWidget({ 
  title, 
  subtitle,
  data, 
  type = 'line',
  height = 300,
  loading = false,
  actions
}: ChartWidgetProps) {
  const [selectedPeriod, setSelectedPeriod] = useState('30d')

  const periods = [
    { label: '7D', value: '7d' },
    { label: '30D', value: '30d' },
    { label: '90D', value: '90d' },
    { label: '1A', value: '1y' }
  ]

  const maxValue = Math.max(...data.map(d => d.value))

  const renderLineChart = () => (
    <svg viewBox="0 0 400 200" className="w-full h-full">
      <defs>
        <linearGradient id="gradient" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="rgb(var(--primary))" stopOpacity="0.3" />
          <stop offset="100%" stopColor="rgb(var(--primary))" stopOpacity="0" />
        </linearGradient>
      </defs>
      
      {/* Grid lines */}
      {[0, 1, 2, 3, 4].map(i => (
        <line
          key={i}
          x1="40"
          y1={40 + (i * 32)}
          x2="380"
          y2={40 + (i * 32)}
          stroke="currentColor"
          strokeOpacity="0.1"
          className="text-lines"
        />
      ))}
      
      {/* Area */}
      <path
        d={`M 40 ${200 - ((data[0]?.value / maxValue) * 120)} ${data.map((point, index) => 
          `L ${40 + (index * (340 / (data.length - 1)))} ${200 - ((point.value / maxValue) * 120)}`
        ).join(' ')} L 380 200 L 40 200 Z`}
        fill="url(#gradient)"
      />
      
      {/* Line */}
      <polyline
        fill="none"
        stroke="rgb(var(--primary))"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        points={data.map((point, index) => 
          `${40 + (index * (340 / (data.length - 1)))},${200 - ((point.value / maxValue) * 120)}`
        ).join(' ')}
      />
      
      {/* Points */}
      {data.map((point, index) => (
        <circle
          key={index}
          cx={40 + (index * (340 / (data.length - 1)))}
          cy={200 - ((point.value / maxValue) * 120)}
          r="4"
          fill="rgb(var(--primary))"
          className="drop-shadow-sm"
        />
      ))}
    </svg>
  )

  const renderBarChart = () => (
    <svg viewBox="0 0 400 200" className="w-full h-full">
      {/* Grid lines */}
      {[0, 1, 2, 3, 4].map(i => (
        <line
          key={i}
          x1="40"
          y1={40 + (i * 32)}
          x2="380"
          y2={40 + (i * 32)}
          stroke="currentColor"
          strokeOpacity="0.1"
          className="text-lines"
        />
      ))}
      
      {/* Bars */}
      {data.map((point, index) => {
        const barWidth = (340 / data.length) * 0.6
        const barHeight = (point.value / maxValue) * 120
        const x = 40 + (index * (340 / data.length)) + ((340 / data.length) - barWidth) / 2
        const y = 200 - barHeight
        
        return (
          <rect
            key={index}
            x={x}
            y={y}
            width={barWidth}
            height={barHeight}
            fill={point.color || "rgb(var(--primary))"}
            rx="4"
            className="drop-shadow-sm"
          />
        )
      })}
    </svg>
  )

  const renderDonutChart = () => {
    const total = data.reduce((sum, item) => sum + item.value, 0)
    let currentAngle = -90
    
    return (
      <div className="flex items-center justify-center h-full">
        <div className="relative">
          <svg width="160" height="160" viewBox="0 0 160 160">
            {data.map((item, index) => {
              const percentage = (item.value / total) * 100
              const angle = (percentage / 100) * 360
              const radius = 60
              const centerX = 80
              const centerY = 80
              
              const startAngle = currentAngle
              const endAngle = currentAngle + angle
              currentAngle += angle
              
              const startX = centerX + radius * Math.cos((startAngle * Math.PI) / 180)
              const startY = centerY + radius * Math.sin((startAngle * Math.PI) / 180)
              const endX = centerX + radius * Math.cos((endAngle * Math.PI) / 180)
              const endY = centerY + radius * Math.sin((endAngle * Math.PI) / 180)
              
              const largeArcFlag = angle > 180 ? 1 : 0
              
              return (
                <path
                  key={index}
                  d={`M ${centerX} ${centerY} L ${startX} ${startY} A ${radius} ${radius} 0 ${largeArcFlag} 1 ${endX} ${endY} Z`}
                  fill={item.color || `hsl(${index * 60}, 70%, 60%)`}
                  className="drop-shadow-sm"
                />
              )
            })}
            <circle
              cx="80"
              cy="80"
              r="35"
              fill="rgb(var(--surface))"
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <div className="text-2xl font-bold text-textPrimary">{total}</div>
              <div className="text-xs text-textSecondary">Total</div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-surface/60 backdrop-blur-sm border border-lines/20 rounded-xl p-6 hover:bg-surface/80 transition-all duration-300">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-textPrimary mb-1">{title}</h3>
          {subtitle && (
            <p className="text-sm text-textSecondary">{subtitle}</p>
          )}
        </div>
        <div className="flex items-center gap-3">
          {type !== 'donut' && (
            <div className="flex bg-surface/80 rounded-lg p-1">
              {periods.map((period) => (
                <button
                  key={period.value}
                  onClick={() => setSelectedPeriod(period.value)}
                  className={`px-3 py-1 text-xs font-medium rounded transition-colors ${
                    selectedPeriod === period.value
                      ? 'bg-primary text-white'
                      : 'text-textSecondary hover:text-textPrimary'
                  }`}
                >
                  {period.label}
                </button>
              ))}
            </div>
          )}
          {actions}
        </div>
      </div>

      {/* Chart */}
      <div style={{ height: `${height}px` }} className="relative">
        {loading ? (
          <div className="w-full h-full bg-lines/20 rounded animate-pulse" />
        ) : (
          <>
            {type === 'line' && renderLineChart()}
            {type === 'area' && renderLineChart()}
            {type === 'bar' && renderBarChart()}
            {type === 'donut' && renderDonutChart()}
          </>
        )}
      </div>

      {/* Legend for donut chart */}
      {type === 'donut' && !loading && (
        <div className="mt-4 flex flex-wrap gap-3">
          {data.map((item, index) => (
            <div key={index} className="flex items-center gap-2">
              <div 
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: item.color || `hsl(${index * 60}, 70%, 60%)` }}
              />
              <span className="text-sm text-textSecondary">{item.name}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
