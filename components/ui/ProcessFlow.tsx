"use client"
import React from 'react'

const steps = [
  {
    number: "01",
    title: "Conexão",
    description: "Conectamos com suas ferramentas em 15 minutos",
    icon: "🔗"
  },
  {
    number: "02", 
    title: "Análise",
    description: "IA analisa histórico e identifica padrões ocultos",
    icon: "🧠"
  },
  {
    number: "03",
    title: "Monitoramento",
    description: "Dashboard em tempo real com alertas inteligentes",
    icon: "📊"
  },
  {
    number: "04",
    title: "Ação",
    description: "Follow-ups automáticos no timing perfeito",
    icon: "⚡"
  }
]

export default function ProcessFlow() {
  return (
    <div className="relative">
      {/* Connection lines */}
      <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-px bg-gradient-to-r from-transparent via-lines to-transparent transform -translate-y-1/2 z-0" />
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
        {steps.map((step, index) => (
          <div key={index} className="text-center group">
            {/* Step circle */}
            <div className="relative mb-4">
              <div className="w-16 h-16 mx-auto rounded-full bg-surface border-2 border-lines group-hover:border-primary/60 transition-all duration-300 flex items-center justify-center">
                <span className="text-2xl">{step.icon}</span>
              </div>
              <div className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-primary text-background text-xs font-bold flex items-center justify-center">
                {step.number}
              </div>
            </div>
            
            {/* Step content */}
            <h3 className="font-display text-lg font-semibold text-textPrimary mb-2">
              {step.title}
            </h3>
            <p className="text-textSecondary text-sm leading-relaxed">
              {step.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}
