"use client"
import React from 'react'

const HeroMetrics = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {/* Metric 1 - Churn Reduction */}
      <div className="card-surface p-4 group hover:shadow-yellow transition-all duration-300 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-green-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        <div className="relative">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-textSecondary font-medium">Redução Churn</span>
            <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></div>
          </div>
          <div className="text-2xl font-display font-bold text-green-400 mb-1">↓ 73%</div>
          <div className="text-xs text-textSecondary">vs período anterior</div>
        </div>
      </div>

      {/* Metric 2 - ROI */}
      <div className="card-surface p-4 group hover:shadow-yellow transition-all duration-300 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        <div className="relative">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-textSecondary font-medium">ROI Médio</span>
            <div className="w-2 h-2 rounded-full bg-primary animate-pulse"></div>
          </div>
          <div className="text-2xl font-display font-bold text-primary mb-1">30 dias</div>
          <div className="text-xs text-textSecondary">para se pagar</div>
        </div>
      </div>

      {/* Metric 3 - LTV Increase */}
      <div className="card-surface p-4 group hover:shadow-yellow transition-all duration-300 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        <div className="relative">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-textSecondary font-medium">Aumento LTV</span>
            <div className="w-2 h-2 rounded-full bg-blue-400 animate-pulse"></div>
          </div>
          <div className="text-2xl font-display font-bold text-blue-400 mb-1">+45%</div>
          <div className="text-xs text-textSecondary">valor médio</div>
        </div>
      </div>

      {/* Metric 4 - Empresas */}
      <div className="card-surface p-4 group hover:shadow-yellow transition-all duration-300 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        <div className="relative">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-textSecondary font-medium">Empresas Ativas</span>
            <div className="w-2 h-2 rounded-full bg-purple-400 animate-pulse"></div>
          </div>
          <div className="text-2xl font-display font-bold text-purple-400 mb-1">200+</div>
          <div className="text-xs text-textSecondary">confiando na IA</div>
        </div>
      </div>
    </div>
  )
}

export default HeroMetrics
