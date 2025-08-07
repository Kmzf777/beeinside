'use client'

import { useState } from 'react'

interface Customer {
  id: string
  name: string
  email: string
  segment: 'Enterprise' | 'Startup' | 'SMB' | 'Individual'
  mrr: number
  ltv: number
  churnRisk: 'low' | 'medium' | 'high'
  lastActivity: string
  npsScore: number
  status: 'active' | 'trial' | 'churned' | 'at_risk'
  joinDate: string
}

export default function Customers() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedSegment, setSelectedSegment] = useState('all')
  const [selectedRisk, setSelectedRisk] = useState('all')
  const [sortBy, setSortBy] = useState('name')
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc')

  // Sample data
  const customers: Customer[] = [
    {
      id: '1',
      name: 'TechCorp SA',
      email: 'contato@techcorp.com',
      segment: 'Enterprise',
      mrr: 12000,
      ltv: 144000,
      churnRisk: 'high',
      lastActivity: '5 dias atrás',
      npsScore: 4,
      status: 'at_risk',
      joinDate: '2023-01-15'
    },
    {
      id: '2',
      name: 'StartupX',
      email: 'team@startupx.com',
      segment: 'Startup',
      mrr: 2400,
      ltv: 28800,
      churnRisk: 'medium',
      lastActivity: '2 dias atrás',
      npsScore: 7,
      status: 'active',
      joinDate: '2023-06-20'
    },
    {
      id: '3',
      name: 'Digital Solutions',
      email: 'admin@digitalsol.com',
      segment: 'SMB',
      mrr: 890,
      ltv: 10680,
      churnRisk: 'low',
      lastActivity: '1 dia atrás',
      npsScore: 9,
      status: 'active',
      joinDate: '2023-03-10'
    },
    {
      id: '4',
      name: 'InnovateLab',
      email: 'hello@innovatelab.com',
      segment: 'Startup',
      mrr: 1200,
      ltv: 14400,
      churnRisk: 'low',
      lastActivity: 'hoje',
      npsScore: 8,
      status: 'active',
      joinDate: '2023-08-05'
    },
    {
      id: '5',
      name: 'MegaCorp Inc',
      email: 'contact@megacorp.com',
      segment: 'Enterprise',
      mrr: 25000,
      ltv: 300000,
      churnRisk: 'low',
      lastActivity: 'hoje',
      npsScore: 9,
      status: 'active',
      joinDate: '2022-11-30'
    }
  ]

  const segments = [
    { label: 'Todos', value: 'all' },
    { label: 'Enterprise', value: 'Enterprise' },
    { label: 'Startup', value: 'Startup' },
    { label: 'SMB', value: 'SMB' },
    { label: 'Individual', value: 'Individual' }
  ]

  const riskLevels = [
    { label: 'Todos', value: 'all' },
    { label: 'Baixo risco', value: 'low' },
    { label: 'Médio risco', value: 'medium' },
    { label: 'Alto risco', value: 'high' }
  ]

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case 'low': return 'text-green-400 bg-green-500/20'
      case 'medium': return 'text-yellow-400 bg-yellow-500/20'
      case 'high': return 'text-red-400 bg-red-500/20'
      default: return 'text-textSecondary bg-lines/20'
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'text-green-400 bg-green-500/20'
      case 'trial': return 'text-blue-400 bg-blue-500/20'
      case 'at_risk': return 'text-yellow-400 bg-yellow-500/20'
      case 'churned': return 'text-red-400 bg-red-500/20'
      default: return 'text-textSecondary bg-lines/20'
    }
  }

  const getSegmentColor = (segment: string) => {
    switch (segment) {
      case 'Enterprise': return 'text-purple-400 bg-purple-500/20'
      case 'Startup': return 'text-blue-400 bg-blue-500/20'
      case 'SMB': return 'text-green-400 bg-green-500/20'
      case 'Individual': return 'text-orange-400 bg-orange-500/20'
      default: return 'text-textSecondary bg-lines/20'
    }
  }

  const filteredCustomers = customers.filter(customer => {
    const matchesSearch = customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         customer.email.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesSegment = selectedSegment === 'all' || customer.segment === selectedSegment
    const matchesRisk = selectedRisk === 'all' || customer.churnRisk === selectedRisk
    
    return matchesSearch && matchesSegment && matchesRisk
  })

  const sortedCustomers = [...filteredCustomers].sort((a, b) => {
    let aValue: any = a[sortBy as keyof Customer]
    let bValue: any = b[sortBy as keyof Customer]
    
    if (typeof aValue === 'string') {
      aValue = aValue.toLowerCase()
      bValue = bValue.toLowerCase()
    }
    
    if (sortOrder === 'asc') {
      return aValue < bValue ? -1 : aValue > bValue ? 1 : 0
    } else {
      return aValue > bValue ? -1 : aValue < bValue ? 1 : 0
    }
  })

  const stats = {
    total: customers.length,
    active: customers.filter(c => c.status === 'active').length,
    atRisk: customers.filter(c => c.churnRisk === 'high').length,
    avgMrr: customers.reduce((sum, c) => sum + c.mrr, 0) / customers.length
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-textPrimary font-display">
            Gestão de Clientes
          </h1>
          <p className="text-textSecondary mt-2">
            Monitore e gerencie sua base de clientes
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
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
            </svg>
            Adicionar cliente
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-surface/60 backdrop-blur-sm border border-lines/20 rounded-xl p-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 rounded-lg bg-blue-500/20 text-blue-400">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
              </svg>
            </div>
            <div>
              <div className="text-2xl font-bold text-textPrimary font-display">{stats.total}</div>
              <div className="text-sm text-textSecondary">Total de clientes</div>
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
              <div className="text-sm text-textSecondary">Clientes ativos</div>
            </div>
          </div>
        </div>

        <div className="bg-surface/60 backdrop-blur-sm border border-lines/20 rounded-xl p-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 rounded-lg bg-red-500/20 text-red-400">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.732-.833-2.464 0L4.35 16.5c-.77.833.192 2.5 1.732 2.5z" />
              </svg>
            </div>
            <div>
              <div className="text-2xl font-bold text-textPrimary font-display">{stats.atRisk}</div>
              <div className="text-sm text-textSecondary">Em risco</div>
            </div>
          </div>
        </div>

        <div className="bg-surface/60 backdrop-blur-sm border border-lines/20 rounded-xl p-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 rounded-lg bg-primary/20 text-primary">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
              </svg>
            </div>
            <div>
              <div className="text-2xl font-bold text-textPrimary font-display">
                R$ {Math.round(stats.avgMrr).toLocaleString()}
              </div>
              <div className="text-sm text-textSecondary">MRR médio</div>
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-surface/60 backdrop-blur-sm border border-lines/20 rounded-xl p-6">
        <div className="flex flex-col lg:flex-row gap-4">
          {/* Search */}
          <div className="flex-1">
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <svg className="w-4 h-4 text-textSecondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
              <input
                type="text"
                placeholder="Buscar por nome ou email..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-background border border-lines/30 rounded-lg text-sm text-textPrimary placeholder-textSecondary focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary/30 transition-all"
              />
            </div>
          </div>

          {/* Filters */}
          <div className="flex gap-3">
            <select
              value={selectedSegment}
              onChange={(e) => setSelectedSegment(e.target.value)}
              className="px-3 py-2 bg-background border border-lines/30 rounded-lg text-sm text-textPrimary focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary/30 transition-all"
            >
              {segments.map(segment => (
                <option key={segment.value} value={segment.value}>
                  {segment.label}
                </option>
              ))}
            </select>

            <select
              value={selectedRisk}
              onChange={(e) => setSelectedRisk(e.target.value)}
              className="px-3 py-2 bg-background border border-lines/30 rounded-lg text-sm text-textPrimary focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary/30 transition-all"
            >
              {riskLevels.map(risk => (
                <option key={risk.value} value={risk.value}>
                  {risk.label}
                </option>
              ))}
            </select>

            <select
              value={`${sortBy}-${sortOrder}`}
              onChange={(e) => {
                const [field, order] = e.target.value.split('-')
                setSortBy(field)
                setSortOrder(order as 'asc' | 'desc')
              }}
              className="px-3 py-2 bg-background border border-lines/30 rounded-lg text-sm text-textPrimary focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary/30 transition-all"
            >
              <option value="name-asc">Nome A-Z</option>
              <option value="name-desc">Nome Z-A</option>
              <option value="mrr-desc">MRR maior</option>
              <option value="mrr-asc">MRR menor</option>
              <option value="ltv-desc">LTV maior</option>
              <option value="ltv-asc">LTV menor</option>
            </select>
          </div>
        </div>
      </div>

      {/* Customers Table */}
      <div className="bg-surface/60 backdrop-blur-sm border border-lines/20 rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="border-b border-lines/20">
              <tr>
                <th className="text-left p-4 text-sm font-medium text-textSecondary">Cliente</th>
                <th className="text-left p-4 text-sm font-medium text-textSecondary">Segmento</th>
                <th className="text-left p-4 text-sm font-medium text-textSecondary">MRR</th>
                <th className="text-left p-4 text-sm font-medium text-textSecondary">LTV</th>
                <th className="text-left p-4 text-sm font-medium text-textSecondary">Risco</th>
                <th className="text-left p-4 text-sm font-medium text-textSecondary">NPS</th>
                <th className="text-left p-4 text-sm font-medium text-textSecondary">Status</th>
                <th className="text-left p-4 text-sm font-medium text-textSecondary">Última atividade</th>
                <th className="text-left p-4 text-sm font-medium text-textSecondary">Ações</th>
              </tr>
            </thead>
            <tbody>
              {sortedCustomers.map((customer) => (
                <tr key={customer.id} className="border-b border-lines/10 hover:bg-lines/5 transition-colors">
                  <td className="p-4">
                    <div>
                      <div className="font-medium text-textPrimary">{customer.name}</div>
                      <div className="text-sm text-textSecondary">{customer.email}</div>
                    </div>
                  </td>
                  <td className="p-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getSegmentColor(customer.segment)}`}>
                      {customer.segment}
                    </span>
                  </td>
                  <td className="p-4">
                    <div className="font-medium text-textPrimary">
                      R$ {customer.mrr.toLocaleString()}
                    </div>
                  </td>
                  <td className="p-4">
                    <div className="font-medium text-textPrimary">
                      R$ {customer.ltv.toLocaleString()}
                    </div>
                  </td>
                  <td className="p-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getRiskColor(customer.churnRisk)}`}>
                      {customer.churnRisk === 'low' ? 'Baixo' : 
                       customer.churnRisk === 'medium' ? 'Médio' : 'Alto'}
                    </span>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-textPrimary">{customer.npsScore}</span>
                      <div className={`w-2 h-2 rounded-full ${
                        customer.npsScore >= 8 ? 'bg-green-400' :
                        customer.npsScore >= 6 ? 'bg-yellow-400' : 'bg-red-400'
                      }`} />
                    </div>
                  </td>
                  <td className="p-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(customer.status)}`}>
                      {customer.status === 'active' ? 'Ativo' :
                       customer.status === 'trial' ? 'Trial' :
                       customer.status === 'at_risk' ? 'Em risco' : 'Churned'}
                    </span>
                  </td>
                  <td className="p-4">
                    <div className="text-sm text-textSecondary">{customer.lastActivity}</div>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center gap-2">
                      <button className="p-1 text-textSecondary hover:text-primary transition-colors">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                        </svg>
                      </button>
                      <button className="p-1 text-textSecondary hover:text-primary transition-colors">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                        </svg>
                      </button>
                      <button className="p-1 text-textSecondary hover:text-red-400 transition-colors">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        {/* Empty state */}
        {sortedCustomers.length === 0 && (
          <div className="text-center py-12">
            <div className="w-12 h-12 mx-auto mb-4 bg-lines/20 rounded-full flex items-center justify-center">
              <svg className="w-6 h-6 text-textSecondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
              </svg>
            </div>
            <p className="text-sm text-textSecondary">Nenhum cliente encontrado</p>
            <p className="text-xs text-textSecondary mt-1">Tente ajustar os filtros de busca</p>
          </div>
        )}
      </div>
    </div>
  )
}
