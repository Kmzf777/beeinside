"use client"
import React from 'react'

interface MetricProps {
  title: string
  value: string
  change: string
  changeType: 'positive' | 'negative' | 'neutral'
  icon: React.ReactNode
}

const Metric = ({ title, value, change, changeType, icon }: MetricProps) => (
  <div className="card-surface p-6 group hover:shadow-yellow transition-all duration-300">
    <div className="flex items-start justify-between mb-4">
      <div className="text-textSecondary text-sm font-medium">{title}</div>
      <div className="text-primary/60 group-hover:text-primary transition-colors">
        {icon}
      </div>
    </div>
    <div className="text-2xl font-display font-bold text-textPrimary mb-2">
      {value}
    </div>
    <div className={`text-sm flex items-center gap-1 ${
      changeType === 'positive' ? 'text-green-400' :
      changeType === 'negative' ? 'text-red-400' : 'text-textSecondary'
    }`}>
      <span className="text-xs">
        {changeType === 'positive' ? '↗' : changeType === 'negative' ? '↘' : '→'}
      </span>
      {change}
    </div>
  </div>
)

const TrendIcon = () => (
  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="22,6 13.5,14.5 8.5,9.5 2,16"></polyline>
    <polyline points="16,6 22,6 22,12"></polyline>
  </svg>
)

const UserIcon = () => (
  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
    <circle cx="12" cy="7" r="4"></circle>
  </svg>
)

const DollarIcon = () => (
  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="12" y1="1" x2="12" y2="23"></line>
    <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>
  </svg>
)

const HeartIcon = () => (
  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
  </svg>
)

export default function MetricsCard() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      <Metric
        title="Churn Rate"
        value="8.2%"
        change="-4.3% vs mês anterior"
        changeType="positive"
        icon={<TrendIcon />}
      />
      <Metric
        title="CAC"
        value="R$ 127"
        change="-12% vs Q anterior"
        changeType="positive"
        icon={<DollarIcon />}
      />
      <Metric
        title="LTV"
        value="R$ 3.2k"
        change="+18% vs Q anterior"
        changeType="positive"
        icon={<UserIcon />}
      />
      <Metric
        title="NPS"
        value="67"
        change="+23 pontos"
        changeType="positive"
        icon={<HeartIcon />}
      />
    </div>
  )
}
