'use client'

import { useState } from 'react'
import KPIWidget from '@/components/dashboard/widgets/KPIWidget'
import ChartWidget from '@/components/dashboard/widgets/ChartWidget'
import ActivityFeed from '@/components/dashboard/widgets/ActivityFeed'
import AlertsWidget from '@/components/dashboard/widgets/AlertsWidget'

export default function Dashboard() {
  const [loading, setLoading] = useState(false)

  // Sample data - replace with real API calls
  const kpiData = {
    totalCustomers: {
      value: '1,247',
      change: '+12.5%',
      changeType: 'positive' as const,
      description: 'vs mês anterior',
      trend: [1100, 1150, 1180, 1200, 1220, 1247]
    },
    churnRate: {
      value: '2.3%',
      change: '-0.8%',
      changeType: 'positive' as const,
      description: 'vs mês anterior',
      trend: [3.1, 3.0, 2.8, 2.5, 2.4, 2.3]
    },
    ltv: {
      value: 'R$ 8.2K',
      change: '+18.2%',
      changeType: 'positive' as const,
      description: 'valor médio',
      trend: [6800, 7200, 7500, 7800, 8000, 8200]
    },
    cac: {
      value: 'R$ 320',
      change: '-5.1%',
      changeType: 'positive' as const,
      description: 'custo por cliente',
      trend: [380, 370, 350, 340, 330, 320]
    },
    revenue: {
      value: 'R$ 284K',
      change: '+22.4%',
      changeType: 'positive' as const,
      description: 'receita este mês',
      trend: [220000, 235000, 250000, 265000, 275000, 284000]
    },
    nps: {
      value: '8.7',
      change: '+0.3',
      changeType: 'positive' as const,
      description: 'score médio',
      trend: [8.1, 8.2, 8.4, 8.5, 8.6, 8.7]
    }
  }

  const chartData = {
    revenue: [
      { name: 'Jan', value: 220 },
      { name: 'Fev', value: 235 },
      { name: 'Mar', value: 250 },
      { name: 'Abr', value: 265 },
      { name: 'Mai', value: 275 },
      { name: 'Jun', value: 284 }
    ],
    churn: [
      { name: 'Churn evitado', value: 73, color: '#10B981' },
      { name: 'Churn ocorrido', value: 27, color: '#EF4444' }
    ],
    segments: [
      { name: 'Enterprise', value: 45 },
      { name: 'Startup', value: 35 },
      { name: 'SMB', value: 28 },
      { name: 'Individual', value: 12 }
    ]
  }

  const activities = [
    {
      id: '1',
      type: 'automation' as const,
      title: 'Campanha de reativação executada',
      description: 'Follow-up automático enviado para 24 clientes em risco',
      timestamp: '2 min',
      metadata: {
        campaign: 'Reativação Q1'
      }
    },
    {
      id: '2',
      type: 'user_action' as const,
      title: 'Novo cliente adicionado',
      description: 'TechCorp SA foi registrado no sistema',
      timestamp: '15 min',
      user: {
        name: 'João Silva'
      },
      metadata: {
        customerName: 'TechCorp SA',
        amount: 'R$ 2.4K/mês'
      }
    },
    {
      id: '3',
      type: 'system_alert' as const,
      title: 'Cliente em risco detectado',
      description: 'StartupX não fez login há 7 dias',
      timestamp: '1 hora',
      metadata: {
        customerName: 'StartupX'
      }
    },
    {
      id: '4',
      type: 'integration' as const,
      title: 'Sincronização com HubSpot',
      description: 'Dados de 156 contatos atualizados',
      timestamp: '2 horas'
    },
    {
      id: '5',
      type: 'automation' as const,
      title: 'Relatório semanal gerado',
      description: 'Relatório de performance está disponível',
      timestamp: '3 horas'
    }
  ]

  const alerts = [
    {
      id: '1',
      type: 'critical' as const,
      title: 'Cliente de alto valor em risco',
      description: 'TechCorp SA (R$ 12K/mês) não fez login há 5 dias e cancelou último meeting',
      timestamp: 'há 30 min',
      action: {
        label: 'Intervir agora',
        href: '/dashboard/customers/techcorp'
      },
      dismissible: true
    },
    {
      id: '2',
      type: 'warning' as const,
      title: '3 clientes com baixo NPS',
      description: 'Clientes com score abaixo de 6 precisam de atenção',
      timestamp: 'há 2 horas',
      action: {
        label: 'Ver lista',
        href: '/dashboard/customers?filter=low_nps'
      },
      dismissible: true
    },
    {
      id: '3',
      type: 'info' as const,
      title: 'Meta de retenção atingida',
      description: 'Parabéns! 97.7% dos clientes foram retidos este mês',
      timestamp: 'há 1 dia',
      dismissible: true
    }
  ]

  const handleDismissAlert = (alertId: string) => {
    // Handle alert dismissal
    console.log('Dismissing alert:', alertId)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-textPrimary font-display">
            Dashboard Overview
          </h1>
          <p className="text-textSecondary mt-2">
            Acompanhe métricas em tempo real e insights de pós-vendas
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-2 bg-surface/80 border border-lines/30 rounded-lg text-sm font-medium text-textSecondary hover:text-textPrimary hover:bg-surface transition-colors">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
            Exportar
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
            Atualizar
          </button>
        </div>
      </div>

      {/* KPI Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6">
        <KPIWidget
          title="Total de Clientes"
          value={kpiData.totalCustomers.value}
          change={kpiData.totalCustomers.change}
          changeType={kpiData.totalCustomers.changeType}
          description={kpiData.totalCustomers.description}
          trend={kpiData.totalCustomers.trend}
          loading={loading}
          icon={
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
            </svg>
          }
        />
        
        <KPIWidget
          title="Taxa de Churn"
          value={kpiData.churnRate.value}
          change={kpiData.churnRate.change}
          changeType={kpiData.churnRate.changeType}
          description={kpiData.churnRate.description}
          trend={kpiData.churnRate.trend}
          loading={loading}
          icon={
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 17h8m0 0V9m0 8l-8-8-4 4-6-6" />
            </svg>
          }
        />

        <KPIWidget
          title="LTV Médio"
          value={kpiData.ltv.value}
          change={kpiData.ltv.change}
          changeType={kpiData.ltv.changeType}
          description={kpiData.ltv.description}
          trend={kpiData.ltv.trend}
          loading={loading}
          icon={
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
            </svg>
          }
        />

        <KPIWidget
          title="CAC Médio"
          value={kpiData.cac.value}
          change={kpiData.cac.change}
          changeType={kpiData.cac.changeType}
          description={kpiData.cac.description}
          trend={kpiData.cac.trend}
          loading={loading}
          icon={
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
          }
        />

        <KPIWidget
          title="Receita Mensal"
          value={kpiData.revenue.value}
          change={kpiData.revenue.change}
          changeType={kpiData.revenue.changeType}
          description={kpiData.revenue.description}
          trend={kpiData.revenue.trend}
          loading={loading}
          icon={
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
            </svg>
          }
        />

        <KPIWidget
          title="NPS Score"
          value={kpiData.nps.value}
          change={kpiData.nps.change}
          changeType={kpiData.nps.changeType}
          description={kpiData.nps.description}
          trend={kpiData.nps.trend}
          loading={loading}
          icon={
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
            </svg>
          }
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2">
          <ChartWidget
            title="Receita Mensal"
            subtitle="Evolução da receita nos últimos 6 meses"
            data={chartData.revenue}
            type="line"
            height={300}
            loading={loading}
          />
        </div>
        
        <ChartWidget
          title="Distribuição de Churn"
          subtitle="Clientes salvos vs perdidos"
          data={chartData.churn}
          type="donut"
          height={300}
          loading={loading}
        />
      </div>

      {/* Analytics and Activity Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        <ChartWidget
          title="Segmentos de Clientes"
          subtitle="Distribuição por tipo de empresa"
          data={chartData.segments}
          type="bar"
          height={280}
          loading={loading}
        />
        
        <div className="xl:col-span-2">
          <ActivityFeed
            activities={activities}
            loading={loading}
          />
        </div>
      </div>

      {/* Alerts Section */}
      <AlertsWidget
        alerts={alerts}
        loading={loading}
        onDismiss={handleDismissAlert}
      />
    </div>
  )
}
