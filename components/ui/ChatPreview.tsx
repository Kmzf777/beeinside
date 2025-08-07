import React from 'react'

export default function ChatPreview() {
  return (
    <div className="card-surface space-y-3 p-4">
      <div className="flex items-center justify-between">
        <div className="text-sm text-textSecondary">Agente BeeInside</div>
        <div className="text-xs text-primary">online</div>
      </div>
      <div className="space-y-2">
        <div className="max-w-[80%] rounded-lg bg-lines/30 px-3 py-2 text-sm">Olá! Aqui é o agente BeeInside. Como foi sua experiência com o produto?</div>
        <div className="ml-auto max-w-[80%] rounded-lg bg-primary/10 px-3 py-2 text-sm">Gostei bastante, chegou rápido. Só tive dúvida na instalação.</div>
        <div className="flex items-center gap-2 text-xs text-textSecondary">
          <span className="inline-flex h-2 w-2 rounded-full bg-green-400" /> Satisfação coletada
          <span className="inline-flex h-2 w-2 rounded-full bg-yellow-400" /> Issue detectado
        </div>
      </div>
    </div>
  )
}
