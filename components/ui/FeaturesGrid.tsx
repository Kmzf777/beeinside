import React from 'react'

const features = [
  { title: 'Análise Preditiva', desc: 'IA que antecipa comportamentos de compra e churn', icon: '📈' },
  { title: 'Integração Universal', desc: 'APIs para CRM, ERP e plataformas de vendas', icon: '🔗' },
  { title: 'Relatórios Inteligentes', desc: 'Insights automáticos toda semana no seu email', icon: '🧠' },
  { title: 'Segurança Enterprise', desc: 'LGPD compliant, dados criptografados end-to-end', icon: '🛡️' },
]

export default function FeaturesGrid() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      {features.map((f) => (
        <div key={f.title} className="card-surface group p-5 transition duration-200 ease-out hover:shadow-yellow">
          <div className="text-2xl">{f.icon}</div>
          <div className="mt-3 font-display text-lg text-textPrimary">{f.title}</div>
          <div className="mt-1 text-sm text-textSecondary">{f.desc}</div>
        </div>
      ))}
    </div>
  )
}
