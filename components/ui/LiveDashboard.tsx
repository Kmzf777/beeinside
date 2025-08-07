"use client"
import React from 'react'

const LiveDashboard = () => {
  return (
    <div className="card-surface p-6 relative overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-textPrimary">Dashboard em Tempo Real</h3>
          <p className="text-sm text-textSecondary">Últimas 24 horas</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></div>
          <span className="text-xs text-green-400 font-medium">LIVE</span>
        </div>
      </div>

      {/* Main metrics grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <div className="text-center p-3 rounded-lg bg-background/50">
          <div className="text-lg font-display font-bold text-primary">127</div>
          <div className="text-xs text-textSecondary">Novos clientes</div>
        </div>
        <div className="text-center p-3 rounded-lg bg-background/50">
          <div className="text-lg font-display font-bold text-green-400">3.2k</div>
          <div className="text-xs text-textSecondary">Follow-ups sent</div>
        </div>
        <div className="text-center p-3 rounded-lg bg-background/50">
          <div className="text-lg font-display font-bold text-blue-400">89%</div>
          <div className="text-xs text-textSecondary">Response rate</div>
        </div>
        <div className="text-center p-3 rounded-lg bg-background/50">
          <div className="text-lg font-display font-bold text-purple-400">R$ 45k</div>
          <div className="text-xs text-textSecondary">Revenue saved</div>
        </div>
      </div>

      {/* Mini chart visualization */}
      <div className="relative h-32 mb-4">
        <svg className="w-full h-full" viewBox="0 0 300 100">
          {/* Background bars (activity) */}
          {Array.from({length: 24}, (_, i) => {
            const height = Math.random() * 60 + 20
            const x = i * 12 + 10
            return (
              <rect
                key={i}
                x={x}
                y={100 - height}
                width="8"
                height={height}
                fill="#333"
                opacity="0.3"
                rx="2"
              />
            )
          })}
          
          {/* Highlighted bars (recent activity) */}
          {Array.from({length: 6}, (_, i) => {
            const height = [75, 85, 90, 80, 95, 88][i]
            const x = (18 + i) * 12 + 10
            return (
              <rect
                key={i}
                x={x}
                y={100 - height}
                width="8"
                height={height}
                fill="#FFD700"
                opacity="0.8"
                rx="2"
                className="animate-pulse"
              />
            )
          })}
        </svg>
        
        {/* Time labels */}
        <div className="flex justify-between text-xs text-textSecondary mt-2">
          <span>00:00</span>
          <span>06:00</span>
          <span>12:00</span>
          <span>18:00</span>
          <span>Agora</span>
        </div>
      </div>

      {/* Recent activity */}
      <div className="space-y-2">
        <div className="text-xs font-semibold text-textPrimary mb-3">Atividade Recente</div>
        {[
          { action: "Cliente em risco detectado", time: "2min", status: "alert" },
          { action: "Follow-up automático enviado", time: "5min", status: "success" },
          { action: "Feedback positivo recebido", time: "8min", status: "success" },
          { action: "Nova integração conectada", time: "12min", status: "info" }
        ].map((activity, index) => (
          <div key={index} className="flex items-center justify-between py-2 px-3 rounded bg-background/30">
            <div className="flex items-center gap-2">
              <div className={`w-2 h-2 rounded-full ${
                activity.status === 'alert' ? 'bg-red-400' :
                activity.status === 'success' ? 'bg-green-400' : 'bg-blue-400'
              }`}></div>
              <span className="text-xs text-textSecondary">{activity.action}</span>
            </div>
            <span className="text-xs text-textSecondary/60">{activity.time}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

export default LiveDashboard
