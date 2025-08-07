"use client"
import React from 'react'

const techFeatures = [
  {
    icon: "🔗",
    title: "Integração Universal",
    description: "Conecta com CRM, ERP e ferramentas existentes via API",
    details: "WhatsApp, Hubspot, Pipedrive, RD Station"
  },
  {
    icon: "🧠",
    title: "IA Contextual",
    description: "Machine Learning adaptado ao seu negócio",
    details: "Aprende padrões únicos dos seus clientes"
  },
  {
    icon: "⚡",
    title: "Deploy Rápido",
    description: "Configuração completa em menos de 15 minutos",
    details: "Sem código, sem complexidade"
  },
  {
    icon: "🔒",
    title: "Dados Seguros",
    description: "Criptografia end-to-end e compliance LGPD",
    details: "Seus dados nunca saem do Brasil"
  },
  {
    icon: "📊",
    title: "Analytics Avançado",
    description: "Dashboards personalizáveis com métricas acionáveis",
    details: "CAC, LTV, Churn, NPS em tempo real"
  },
  {
    icon: "🎯",
    title: "Automação Inteligente",
    description: "Follow-ups no timing perfeito para cada cliente",
    details: "Sem spam, apenas inteligência"
  }
]

export default function TechStack() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {techFeatures.map((feature, index) => (
        <div key={index} className="group relative">
          <div className="card-surface p-6 h-full hover:shadow-yellow transition-all duration-300">
            {/* Hover gradient */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary/3 to-transparent rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            
            <div className="relative">
              <div className="text-3xl mb-4">{feature.icon}</div>
              <h3 className="font-display text-lg font-semibold text-textPrimary mb-2">
                {feature.title}
              </h3>
              <p className="text-textSecondary text-sm mb-3 leading-relaxed">
                {feature.description}
              </p>
              <div className="text-xs text-primary/80 font-medium">
                {feature.details}
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
