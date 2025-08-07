"use client"
import React from 'react'

const ValueProposition = () => {
  const values = [
    {
      icon: "💰",
      title: "R$ 2.3M",
      subtitle: "economia anual média",
      description: "Valor médio economizado por empresas que implementaram nossa solução"
    },
    {
      icon: "⚡",
      title: "15min",
      subtitle: "implementação completa",
      description: "Do zero à primeira insight. Mais rápido que fazer um café"
    },
    {
      icon: "🎯",
      title: "94%",
      subtitle: "precisão nas previsões",
      description: "Nossa IA identifica clientes em risco com precisão cirúrgica"
    }
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {values.map((value, index) => (
        <div key={index} className="text-center group">
          <div className="card-surface p-8 h-full hover:shadow-yellow transition-all duration-300 relative overflow-hidden">
            {/* Background effect */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            
            <div className="relative">
              {/* Icon */}
              <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">
                {value.icon}
              </div>
              
              {/* Main value */}
              <div className="text-3xl lg:text-4xl font-display font-bold text-primary mb-2 group-hover:text-accent transition-colors duration-300">
                {value.title}
              </div>
              
              {/* Subtitle */}
              <div className="text-sm font-semibold text-textPrimary mb-3">
                {value.subtitle}
              </div>
              
              {/* Description */}
              <div className="text-xs text-textSecondary leading-relaxed">
                {value.description}
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}

export default ValueProposition
