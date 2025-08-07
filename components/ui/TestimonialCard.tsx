"use client"
import React from 'react'

const testimonials = [
  {
    quote: "Churn de 60% para 15% em 90 dias. O ROI se pagou no primeiro mês.",
    author: "Lucas Silva",
    role: "CEO",
    company: "TechCorp",
    metric: "↓ 75% churn",
    avatar: "LS"
  },
  {
    quote: "Descobrimos padrões que nem sabíamos que existiam. Agora prevemos problemas antes que aconteçam.",
    author: "Ana Costa",
    role: "Diretora Comercial",
    company: "Inovax",
    metric: "+40% LTV",
    avatar: "AC"
  },
  {
    quote: "O agente IA é como ter um especialista trabalhando 24/7. Nossos clientes adoram o follow-up personalizado.",
    author: "Pedro Santos",
    role: "Fundador",
    company: "EcoCommerce",
    metric: "+65% NPS",
    avatar: "PS"
  }
]

export default function TestimonialCard() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {testimonials.map((testimonial, index) => (
        <div key={index} className="card-surface p-6 group hover:shadow-yellow transition-all duration-300">
          {/* Quote */}
          <div className="mb-6">
            <div className="text-primary/60 text-2xl mb-2">"</div>
            <p className="text-textSecondary leading-relaxed text-sm">
              {testimonial.quote}
            </p>
          </div>
          
          {/* Author info */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                <span className="text-primary text-xs font-semibold">
                  {testimonial.avatar}
                </span>
              </div>
              <div>
                <div className="text-textPrimary text-sm font-semibold">
                  {testimonial.author}
                </div>
                <div className="text-textSecondary text-xs">
                  {testimonial.role}, {testimonial.company}
                </div>
              </div>
            </div>
            
            {/* Metric */}
            <div className="text-right">
              <div className="text-primary text-sm font-semibold">
                {testimonial.metric}
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
