import type { Metadata } from 'next'
import { Orbitron, Poppins } from 'next/font/google'
import './globals.css'

const orbitron = Orbitron({ subsets: ['latin'], variable: '--font-orbitron' })
const poppins = Poppins({ subsets: ['latin'], weight: ['300','400','600'], variable: '--font-poppins' })

export const metadata: Metadata = {
  title: 'BeeInside.ai — Inteligência pós-vendas',
  description: 'Dashboard e agente IA para pós-vendas, follow-up e recuperação de clientes.',
  metadataBase: new URL('https://beeinside.ai'),
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body className={`${orbitron.variable} ${poppins.variable} font-sans bg-background text-textPrimary antialiased`}>
        {children}
      </body>
    </html>
  )
}
