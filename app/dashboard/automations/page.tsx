'use client'

import { useState } from 'react'

interface Automation {
  id: string
  name: string
  type: 'email' | 'sms' | 'webhook' | 'slack'
  status: 'active' | 'paused' | 'draft'
  trigger: string
  description: string
  lastRun: string
  successRate: number
  totalRuns: number
  createdAt: string
}

export default function Automations() {
  const [selectedStatus, setSelectedStatus] = useState('all')

  const automations: Automation[] = [
    {
      id: '1',
      name: 'Follow-up Churn Prevention',
      type: 'email',
      status: 'active',
      trigger: 'Cliente não faz login há 7 dias',
      description: 'Envia email personalizado para clientes em risco de churn',
      lastRun: '2 horas atrás',
      successRate: 89,
      totalRuns: 245,
      createdAt: '2023-10-15'
    },
    {
      id: '2',
      name: 'Onboarding Welcome Series',
      type: 'email',
      status: 'active',
      trigger: 'Novo cliente se registra',
      description: 'Série de 5 emails de boas-vindas para novos clientes',
      lastRun: '30 min atrás',
      successRate: 94,
      totalRuns: 156,
      createdAt: '2023-09-20'
    },
    {
      id: '3',
      name: 'NPS Low Score Alert',
      type: 'slack',
      status: 'active',
      trigger: 'NPS < 6',
      description: 'Notifica equipe quando cliente dá NPS baixo',
      lastRun: '1 dia atrás',
      successRate: 100,
      totalRuns: 23,
      createdAt: '2023-11-01'
    },
    {
      id: '4',
      name: 'Upsell Campaign',
      type: 'email',
      status: 'paused',
      trigger: 'Cliente ativo há 90 dias',
      description: 'Campanha de upsell para clientes ativos',
      lastRun: '1 semana atrás',
      successRate: 67,
      totalRuns: 89,
      createdAt: '2023-08-10'
    }
  ]

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'email':
        return (
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 7.89a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
          </svg>
        )
      case 'sms':
        return (
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
          </svg>
        )
      case 'webhook':
        return (
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z" />
          </svg>
        )
      case 'slack':
        return (
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.618 5.984A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
          </svg>
        )
      default:
        return null
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'text-green-400 bg-green-500/20'
      case 'paused': return 'text-yellow-400 bg-yellow-500/20'
      case 'draft': return 'text-gray-400 bg-gray-500/20'
      default: return 'text-textSecondary bg-lines/20'
    }
  }

  const filteredAutomations = selectedStatus === 'all' 
    ? automations 
    : automations.filter(auto => auto.status === selectedStatus)

  const stats = {
    total: automations.length,
    active: automations.filter(a => a.status === 'active').length,
    avgSuccessRate: Math.round(automations.reduce((sum, a) => sum + a.successRate, 0) / automations.length),
    totalRuns: automations.reduce((sum, a) => sum + a.totalRuns, 0)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-textPrimary font-display">
            Automações
          </h1>
          <p className="text-textSecondary mt-2">
            Gerencie workflows automáticos e campanhas inteligentes
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-2 bg-surface/80 border border-lines/30 rounded-lg text-sm font-medium text-textSecondary hover:text-textPrimary hover:bg-surface transition-colors">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
            Importar template
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
            </svg>
            Nova automação
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-surface/60 backdrop-blur-sm border border-lines/20 rounded-xl p-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 rounded-lg bg-blue-500/20 text-blue-400">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <div>
              <div className="text-2xl font-bold text-textPrimary font-display">{stats.total}</div>
              <div className="text-sm text-textSecondary">Total de automações</div>
            </div>
          </div>
        </div>

        <div className="bg-surface/60 backdrop-blur-sm border border-lines/20 rounded-xl p-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 rounded-lg bg-green-500/20 text-green-400">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div>
              <div className="text-2xl font-bold text-textPrimary font-display">{stats.active}</div>
              <div className="text-sm text-textSecondary">Automações ativas</div>
            </div>
          </div>
        </div>

        <div className="bg-surface/60 backdrop-blur-sm border border-lines/20 rounded-xl p-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 rounded-lg bg-primary/20 text-primary">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
              </svg>
            </div>
            <div>
              <div className="text-2xl font-bold text-textPrimary font-display">{stats.avgSuccessRate}%</div>
              <div className="text-sm text-textSecondary">Taxa de sucesso</div>
            </div>
          </div>
        </div>

        <div className="bg-surface/60 backdrop-blur-sm border border-lines/20 rounded-xl p-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 rounded-lg bg-purple-500/20 text-purple-400">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
            </div>
            <div>
              <div className="text-2xl font-bold text-textPrimary font-display">{stats.totalRuns}</div>
              <div className="text-sm text-textSecondary">Execuções totais</div>
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-surface/60 backdrop-blur-sm border border-lines/20 rounded-xl p-6">
        <div className="flex items-center gap-3">
          <span className="text-sm font-medium text-textSecondary">Filtrar por status:</span>
          <div className="flex bg-surface/80 rounded-lg p-1">
            {[
              { label: 'Todos', value: 'all' },
              { label: 'Ativas', value: 'active' },
              { label: 'Pausadas', value: 'paused' },
              { label: 'Rascunhos', value: 'draft' }
            ].map((status) => (
              <button
                key={status.value}
                onClick={() => setSelectedStatus(status.value)}
                className={`px-3 py-1.5 text-sm font-medium rounded transition-colors ${
                  selectedStatus === status.value
                    ? 'bg-primary text-white'
                    : 'text-textSecondary hover:text-textPrimary'
                }`}
              >
                {status.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Automations Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredAutomations.map((automation) => (
          <div key={automation.id} className="bg-surface/60 backdrop-blur-sm border border-lines/20 rounded-xl p-6 hover:bg-surface/80 transition-all duration-300 group">
            {/* Header */}
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-primary/20 text-primary">
                  {getTypeIcon(automation.type)}
                </div>
                <div>
                  <h3 className="font-semibold text-textPrimary group-hover:text-primary transition-colors">
                    {automation.name}
                  </h3>
                  <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium mt-1 ${getStatusColor(automation.status)}`}>
                    {automation.status === 'active' ? 'Ativa' :
                     automation.status === 'paused' ? 'Pausada' : 'Rascunho'}
                  </span>
                </div>
              </div>
              
              <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <button className="p-1.5 text-textSecondary hover:text-primary transition-colors">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                  </svg>
                </button>
                <button className="p-1.5 text-textSecondary hover:text-green-400 transition-colors">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h1m4 0h1m-6 4h.01M19 10a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </button>
                <button className="p-1.5 text-textSecondary hover:text-red-400 transition-colors">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Description */}
            <p className="text-sm text-textSecondary mb-4">{automation.description}</p>

            {/* Trigger */}
            <div className="mb-4">
              <div className="text-xs font-medium text-textSecondary uppercase tracking-wider mb-1">
                Gatilho
              </div>
              <div className="text-sm text-textPrimary bg-background/50 rounded-lg p-2 border border-lines/20">
                {automation.trigger}
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 mb-4">
              <div className="text-center">
                <div className="text-lg font-bold text-textPrimary font-display">
                  {automation.successRate}%
                </div>
                <div className="text-xs text-textSecondary">Taxa de sucesso</div>
              </div>
              <div className="text-center">
                <div className="text-lg font-bold text-textPrimary font-display">
                  {automation.totalRuns}
                </div>
                <div className="text-xs text-textSecondary">Execuções</div>
              </div>
              <div className="text-center">
                <div className="text-sm font-medium text-textPrimary">
                  {automation.lastRun}
                </div>
                <div className="text-xs text-textSecondary">Última execução</div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center justify-between pt-4 border-t border-lines/20">
              <div className="text-xs text-textSecondary">
                Criada em {new Date(automation.createdAt).toLocaleDateString('pt-BR')}
              </div>
              <div className="flex items-center gap-2">
                <button className="text-xs text-primary hover:text-primary/80 font-medium">
                  Ver histórico
                </button>
                <button className="text-xs text-primary hover:text-primary/80 font-medium">
                  Configurar
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Empty state */}
      {filteredAutomations.length === 0 && (
        <div className="bg-surface/60 backdrop-blur-sm border border-lines/20 rounded-xl p-12 text-center">
          <div className="w-16 h-16 mx-auto mb-4 bg-lines/20 rounded-full flex items-center justify-center">
            <svg className="w-8 h-8 text-textSecondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <p className="text-lg font-medium text-textPrimary mb-2">
            Nenhuma automação encontrada
          </p>
          <p className="text-sm text-textSecondary mb-6">
            Crie sua primeira automação para começar
          </p>
          <button className="bg-primary text-white px-6 py-2 rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors">
            Criar automação
          </button>
        </div>
      )}
    </div>
  )
}
