import React from 'react'

type SectionProps = {
  align?: 'left' | 'right'
  children: React.ReactNode
  className?: string
  id?: string
}

export default function Section({ align = 'left', children, className, id }: SectionProps) {
  return (
    <section id={id} className={`section ${className ?? ''}`}>
      <div className={`container-max grid items-center gap-12 lg:gap-16 ${align === 'left' ? 'lg:grid-cols-[1.1fr_0.9fr]' : 'lg:grid-cols-[0.9fr_1.1fr]'}`}>
        {children}
      </div>
    </section>
  )
}
