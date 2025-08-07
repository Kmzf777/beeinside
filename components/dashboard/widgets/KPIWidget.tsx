'use client'

interface KPIWidgetProps {
  title: string
  value: string | number
  change?: string
  changeType?: 'positive' | 'negative' | 'neutral'
  icon?: React.ReactNode
  description?: string
  trend?: number[]
  loading?: boolean
}

export default function KPIWidget({ 
  title, 
  value, 
  change, 
  changeType = 'neutral',
  icon,
  description,
  trend,
  loading = false
}: KPIWidgetProps) {
  
  const changeColor = {
    positive: 'text-green-400',
    negative: 'text-red-400',
    neutral: 'text-textSecondary'
  }[changeType]

  const changeIcon = {
    positive: (
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 17l10-10M17 7l-10 10" />
      </svg>
    ),
    negative: (
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17l-10-10M7 7l10 10" />
      </svg>
    ),
    neutral: null
  }[changeType]

  return (
    <div className="bg-surface/60 backdrop-blur-sm border border-lines/20 rounded-xl p-6 hover:bg-surface/80 transition-all duration-300 group">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          {icon && (
            <div className="p-2 rounded-lg bg-primary/10 text-primary">
              {icon}
            </div>
          )}
          <h3 className="text-sm font-medium text-textSecondary">{title}</h3>
        </div>
        {trend && (
          <div className="w-16 h-8">
            <svg viewBox="0 0 64 32" className="w-full h-full">
              <polyline
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className={changeType === 'positive' ? 'text-green-400' : changeType === 'negative' ? 'text-red-400' : 'text-primary'}
                points={trend.map((value, index) => `${(index / (trend.length - 1)) * 64},${32 - (value / Math.max(...trend)) * 32}`).join(' ')}
              />
            </svg>
          </div>
        )}
      </div>

      {/* Value */}
      <div className="mb-2">
        {loading ? (
          <div className="h-8 bg-lines/20 rounded animate-pulse" />
        ) : (
          <div className="text-2xl lg:text-3xl font-bold text-textPrimary font-display">
            {value}
          </div>
        )}
      </div>

      {/* Change & Description */}
      <div className="flex items-center justify-between">
        <div>
          {change && (
            <div className={`flex items-center gap-1 text-sm font-medium ${changeColor}`}>
              {changeIcon}
              <span>{change}</span>
            </div>
          )}
          {description && (
            <div className="text-xs text-textSecondary mt-1">
              {description}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
