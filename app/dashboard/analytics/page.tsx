'use client'

import { useState } from 'react'
import Link from 'next/link'
import KPIWidget from '@/components/dashboard/widgets/KPIWidget'
import ChartWidget from '@/components/dashboard/widgets/ChartWidget'

export default function Analytics() {
  const [loading, setLoading] = useState(false)
  const [selectedPeriod, setSelectedPeriod] = useState('30d')

  const periods = [
    { label: '7 dias', value: '7d' },
    { label: '30 dias', value: '30d' },
    { label: '90 dias', value: '90d' },
    { label: '1 ano', value: '1y' }
  ]

  const analyticsCards = [
    {
      title: 'Análise de Churn',
      description: 'Identifique padrões e previna a perda de clientes',
      href: '/dashboard/analytics/churn',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 17h8m0 0V9m0 8l-8-8-4 4-6-6" />
        </svg>
      ),
      metrics: {
        value: '2.3%',
        change: '-0.8%',
        changeType: 'positive' as const
      },
      color: 'from-red-500/20 to-red-600/20 border-red-500/30'
    },
    {
      title: 'LTV Tracking',
      description: 'Acompanhe o valor vitalício dos seus clientes',
      href: '/dashboard/analytics/ltv',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
        </svg>
      ),
      metrics: {
        value: 'R$ 8.2K',
        change: '+18.2%',
        changeType: 'positive' as const
      },
      color: 'from-green-500/20 to-green-600/20 border-green-500/30'
    },
    {
      title: 'CAC Monitoring',
      description: 'Otimize o custo de aquisição de clientes',
      href: '/dashboard/analytics/cac',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      ),
      metrics: {
        value: 'R$ 320',
        change: '-5.1%',
        changeType: 'positive' as const
      },
      color: 'from-blue-500/20 to-blue-600/20 border-blue-500/30'
    }
  ]

  const kpiData = {
    totalRevenue: {
      value: 'R$ 1.2M',
      change: '+24.5%',
      changeType: 'positive' as const,
      description: 'receita total',
      trend: [980000, 1050000, 1100000, 1150000, 1180000, 1200000]
    },
    avgRevenue: {
      value: 'R$ 962',
      change: '+8.7%',
      changeType: 'positive' as const,
      description: 'por cliente',
      trend: [820, 850, 890, 920, 940, 962]
    },
    retention: {
      value: '97.7%',
      change: '+2.1%',
      changeType: 'positive' as const,
      description: 'taxa de retenção',
      trend: [95.2, 95.8, 96.1, 96.8, 97.2, 97.7]
    },
    expansion: {
      value: '142%',
      change: '+12%',
      changeType: 'positive' as const,
      description: 'receita expansão',
      trend: [128, 132, 136, 138, 140, 142]
    }
  }

  const chartData = {
    revenueBySegment: [
      { name: 'Enterprise', value: 450, color: '#10B981' },
      { name: 'Startup', value: 320, color: '#3B82F6' },
      { name: 'SMB', value: 280, color: '#8B5CF6' },
      { name: 'Individual', value: 150, color: '#F59E0B' }
    ],
    monthlyGrowth: [
      { name: 'Jan', value: 15 },
      { name: 'Fev', value: 18 },
      { name: 'Mar', value: 22 },
      { name: 'Abr', value: 19 },
      { name: 'Mai', value: 25 },
      { name: 'Jun', value: 28 }
    ],
    cohortAnalysis: [
      { name: 'Mês 1', value: 100 },
      { name: 'Mês 2', value: 95 },
      { name: 'Mês 3', value: 90 },
      { name: 'Mês 4', value: 87 },
      { name: 'Mês 5', value: 85 },
      { name: 'Mês 6', value: 83 }
    ]
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-textPrimary font-display">
            Analytics
          </h1>
          <p className="text-textSecondary mt-2">
            Análises avançadas de performance e insights estratégicos
          </p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex bg-surface/80 rounded-lg p-1">
            {periods.map((period) => (
              <button
                key={period.value}
                onClick={() => setSelectedPeriod(period.value)}
                className={`px-3 py-1.5 text-sm font-medium rounded transition-colors ${
                  selectedPeriod === period.value
                    ? 'bg-primary text-white'
                    : 'text-textSecondary hover:text-textPrimary'
                }`}
              >
                {period.label}
              </button>
            ))}
          </div>
          <button className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
            Exportar relatório
          </button>
        </div>
      </div>

      {/* Analytics Navigation Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {analyticsCards.map((card) => (
          <Link key={card.href} href={card.href}>
            <div className={`bg-gradient-to-br ${card.color} backdrop-blur-sm border rounded-xl p-6 hover:scale-105 transition-all duration-300 group cursor-pointer`}>
              <div className="flex items-start justify-between mb-4">
                <div className="p-3 rounded-lg bg-white/10 text-white">
                  {card.icon}
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-white font-display">
                    {card.metrics.value}
                  </div>
                  <div className={`text-sm font-medium ${
                    card.metrics.changeType === 'positive' ? 'text-green-200' : 'text-red-200'
                  }`}>
                    {card.metrics.change}
                  </div>
                </div>
              </div>
              <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-gray-100 transition-colors">
                {card.title}
              </h3>
              <p className="text-sm text-gray-200 group-hover:text-gray-100 transition-colors">
                {card.description}
              </p>
              <div className="mt-4 flex items-center text-white/80 group-hover:text-white transition-colors">
                <span className="text-sm font-medium">Ver análise completa</span>
                <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* KPI Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <KPIWidget
          title="Receita Total"
          value={kpiData.totalRevenue.value}
          change={kpiData.totalRevenue.change}
          changeType={kpiData.totalRevenue.changeType}
          description={kpiData.totalRevenue.description}
          trend={kpiData.totalRevenue.trend}
          loading={loading}
          icon={
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
            </svg>
          }
        />
        
        <KPIWidget
          title="Receita Média"
          value={kpiData.avgRevenue.value}
          change={kpiData.avgRevenue.change}
          changeType={kpiData.avgRevenue.changeType}
          description={kpiData.avgRevenue.description}
          trend={kpiData.avgRevenue.trend}
          loading={loading}
          icon={
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
            </svg>
          }
        />

        <KPIWidget
          title="Taxa de Retenção"
          value={kpiData.retention.value}
          change={kpiData.retention.change}
          changeType={kpiData.retention.changeType}
          description={kpiData.retention.description}
          trend={kpiData.retention.trend}
          loading={loading}
          icon={
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
          }
        />

        <KPIWidget
          title="Revenue Expansion"
          value={kpiData.expansion.value}
          change={kpiData.expansion.change}
          changeType={kpiData.expansion.changeType}
          description={kpiData.expansion.description}
          trend={kpiData.expansion.trend}
          loading={loading}
          icon={
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 11l5-5m0 0l5 5m-5-5v12" />
            </svg>
          }
        />
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ChartWidget
          title="Receita por Segmento"
          subtitle="Distribuição da receita por tipo de cliente"
          data={chartData.revenueBySegment}
          type="donut"
          height={300}
          loading={loading}
        />
        
        <ChartWidget
          title="Crescimento Mensal"
          subtitle="Taxa de crescimento mês a mês"
          data={chartData.monthlyGrowth}
          type="bar"
          height={300}
          loading={loading}
        />
      </div>

      {/* Cohort Analysis */}
      <ChartWidget
        title="Análise de Coorte"
        subtitle="Retenção de clientes ao longo do tempo"
        data={chartData.cohortAnalysis}
        type="line"
        height={350}
        loading={loading}
        actions={
          <button className="text-sm text-primary hover:text-primary/80 transition-colors">
            Ver detalhes
          </button>
        }
      />

      {/* Insights Section */}
      <div className="bg-surface/60 backdrop-blur-sm border border-lines/20 rounded-xl p-6">
        <h3 className="text-lg font-semibold text-textPrimary mb-4">
          Insights Estratégicos
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="p-4 rounded-lg bg-green-500/10 border border-green-500/20">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-2 h-2 rounded-full bg-green-400" />
              <span className="text-sm font-medium text-green-400">Oportunidade</span>
            </div>
            <p className="text-sm text-textSecondary">
              Clientes Enterprise têm 40% mais LTV que outros segmentos. 
              Considere focar aquisição neste segmento.
            </p>
          </div>
          
          <div className="p-4 rounded-lg bg-yellow-500/10 border border-yellow-500/20">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-2 h-2 rounded-full bg-yellow-400" />
              <span className="text-sm font-medium text-yellow-400">Atenção</span>
            </div>
            <p className="text-sm text-textSecondary">
              Churn de clientes Individual aumentou 15% este mês. 
              Investigar causas e implementar ações.
            </p>
          </div>
          
          <div className="p-4 rounded-lg bg-blue-500/10 border border-blue-500/20">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-2 h-2 rounded-full bg-blue-400" />
              <span className="text-sm font-medium text-blue-400">Tendência</span>
            </div>
            <p className="text-sm text-textSecondary">
              Revenue expansion está crescendo consistentemente. 
              Bom momento para upsell/cross-sell.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
