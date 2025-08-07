import React from 'react'

type CTAButtonProps = {
  href: string
  children: React.ReactNode
  className?: string
}

export default function CTAButton({ href, children, className }: CTAButtonProps) {
  return (
    <a
      href={href}
      className={`relative inline-flex items-center justify-center rounded-xl px-6 py-3 font-semibold text-background transition-transform duration-250 ease-out-quart hover:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-primary/30 shadow-yellow ${className ?? ''}`}
      style={{ backgroundImage: 'linear-gradient(135deg, rgba(255, 215, 0, 0.18) 0%, rgba(255, 215, 0, 0.10) 100%)', backgroundColor: '#FFD700' }}
    >
      <span className="relative z-10">{children}</span>
      <span className="absolute inset-0 rounded-xl bg-white/0" style={{ boxShadow: 'inset 0 0 0 1px rgba(0,0,0,0.06)' }} />
    </a>
  )
}
