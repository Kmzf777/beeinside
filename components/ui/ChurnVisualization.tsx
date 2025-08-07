"use client"
import React from 'react'

const ChurnVisualization = () => {
  return (
    <div className="card-surface p-6 relative overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-textPrimary">O Custo Real do Churn</h3>
          <p className="text-sm text-textSecondary">Impacto financeiro por segmento</p>
        </div>
        <div className="text-right">
          <div className="text-sm text-red-400 font-semibold">-R$ 127k/ano</div>
          <div className="text-xs text-textSecondary">perda média</div>
        </div>
      </div>

      {/* Loss visualization */}
      <div className="space-y-4 mb-6">
        {[
          { segment: "Clientes Premium", loss: "R$ 45k", percentage: 87, color: "bg-red-500" },
          { segment: "Clientes Regulares", loss: "R$ 52k", percentage: 73, color: "bg-red-400" },
          { segment: "Novos Clientes", loss: "R$ 30k", percentage: 65, color: "bg-red-300" }
        ].map((item, index) => (
          <div key={index} className="space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-sm text-textSecondary">{item.segment}</span>
              <span className="text-sm font-semibold text-red-400">{item.loss}</span>
            </div>
            <div className="w-full bg-background/50 rounded-full h-2">
              <div 
                className={`h-2 rounded-full ${item.color} transition-all duration-1000 ease-out`}
                style={{ width: `${item.percentage}%` }}
              />
            </div>
          </div>
        ))}
      </div>

      {/* Problem indicators */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="text-center p-3 rounded-lg bg-red-500/10 border border-red-500/20">
          <div className="text-lg font-display font-bold text-red-400">73%</div>
          <div className="text-xs text-textSecondary">não sabem por que perderam clientes</div>
        </div>
        <div className="text-center p-3 rounded-lg bg-orange-500/10 border border-orange-500/20">
          <div className="text-lg font-display font-bold text-orange-400">15 dias</div>
          <div className="text-xs text-textSecondary">tempo médio para detectar problemas</div>
        </div>
      </div>

      {/* Warning indicators */}
      <div className="space-y-3">
        <div className="text-xs font-semibold text-textPrimary mb-2">Sinais de Alerta Ignorados:</div>
        {[
          { alert: "Cliente não responde follow-ups", risk: "Alto", days: "5 dias" },
          { alert: "Redução no uso do produto", risk: "Médio", days: "12 dias" },
          { alert: "Feedback negativo não tratado", risk: "Alto", days: "3 dias" }
        ].map((alert, index) => (
          <div key={index} className="flex items-center justify-between py-2 px-3 rounded bg-background/30 border-l-2 border-red-400/40">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-red-400"></div>
              <span className="text-xs text-textSecondary">{alert.alert}</span>
            </div>
            <div className="text-right">
              <div className={`text-xs font-semibold ${alert.risk === 'Alto' ? 'text-red-400' : 'text-orange-400'}`}>
                {alert.risk}
              </div>
              <div className="text-xs text-textSecondary/60">{alert.days}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Bottom impact */}
      <div className="mt-6 pt-4 border-t border-lines/20 text-center">
        <div className="text-xs text-textSecondary mb-1">Impacto total sem BeeInside:</div>
        <div className="text-xl font-display font-bold text-red-400">-R$ 2.3M/ano</div>
        <div className="text-xs text-textSecondary">em receita perdida</div>
      </div>
    </div>
  )
}

export default ChurnVisualization
