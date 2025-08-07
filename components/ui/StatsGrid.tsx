"use client"
import React from 'react'

const stats = [
  { value: "73%", label: "dos empresários não sabem\npor que perderam clientes" },
  { value: "60%", label: "de churn reduzido\nem 90 dias" },
  { value: "15min", label: "para configurar\nseu dashboard" },
  { value: "24/7", label: "monitoramento\nautomático" }
]

export default function StatsGrid() {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat, index) => (
        <div key={index} className="group relative">
          <div className="card-surface p-6 h-full text-center hover:bg-surface/80 transition-all duration-300">
            {/* Background accent */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            
            <div className="relative">
              <div className="text-3xl lg:text-4xl font-display font-bold text-primary mb-2">
                {stat.value}
              </div>
              <div className="text-sm text-textSecondary leading-relaxed whitespace-pre-line">
                {stat.label}
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
