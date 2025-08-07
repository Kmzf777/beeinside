import Nav from '@/components/ui/Nav'
import Section from '@/components/ui/Section'
import Reveal from '@/components/ui/Reveal'
import CTAButton from '@/components/ui/CTAButton'
import StatsGrid from '@/components/ui/StatsGrid'
import MetricsCard from '@/components/ui/MetricsCard'
import AdvancedChart from '@/components/ui/AdvancedChart'
import TechStack from '@/components/ui/TechStack'
import TestimonialCard from '@/components/ui/TestimonialCard'
import ProcessFlow from '@/components/ui/ProcessFlow'
import HeroMetrics from '@/components/ui/HeroMetrics'
import HeroChart from '@/components/ui/HeroChart'
import ValueProposition from '@/components/ui/ValueProposition'
import LiveDashboard from '@/components/ui/LiveDashboard'
import ChurnVisualization from '@/components/ui/ChurnVisualization'

export default function Home() {
  return (
    <main>
      <Nav />

      {/* HERO */}
      <section className="relative section overflow-hidden pt-36 pb-24">
        <div className="absolute inset-0 bg-gradient-to-br from-background via-surface/20 to-background" />
        <div className="container-max relative z-10">
          {/* Hero Content */}
          <div className="text-center max-w-5xl mx-auto mb-12">
            <Reveal>
              <div className="space-y-8">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-lines/40 bg-surface/60 backdrop-blur-sm text-sm text-textSecondary mb-6">
                  <div className="w-2 h-2 rounded-full bg-primary animate-pulse"></div>
                  Inteligência pós-vendas em tempo real
                </div>
                <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.1] text-textPrimary">
                  Transforme dados em
                  <br />
                  <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                    receita recorrente
                  </span>
                </h1>
                <p className="text-xl text-textSecondary leading-relaxed max-w-3xl mx-auto">
                  Dashboard de pós-vendas + IA que prediz churn e executa follow-ups no timing perfeito. 
                  <br className="hidden md:block"/>
                  Suas empresas já economizaram <strong className="text-primary">R$ 2.3M em média</strong> por ano.
                </p>
              </div>
            </Reveal>
          </div>

          {/* Hero Metrics Quick View */}
          <Reveal delay={150}>
            <div className="mb-12">
              <HeroMetrics />
            </div>
          </Reveal>

          {/* Value Proposition Cards */}
          <Reveal delay={200}>
            <div className="mb-12">
              <ValueProposition />
            </div>
          </Reveal>

          {/* Split Layout: Chart + Dashboard */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
            <Reveal delay={250}>
              <HeroChart />
            </Reveal>
            <Reveal delay={300}>
              <LiveDashboard />
            </Reveal>
          </div>

          {/* CTA Section */}
          <Reveal delay={350}>
            <div className="text-center space-y-6">
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <CTAButton href="#demo">Ver demonstração gratuita</CTAButton>
                <a href="#metricas" className="flex items-center gap-2 text-textSecondary hover:text-textPrimary transition-colors">
                  <span>Ver como funciona</span>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </a>
              </div>
              <div className="flex items-center justify-center gap-8 text-sm text-textSecondary">
                <div className="flex items-center gap-2">
                  <svg className="w-4 h-4 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span>Setup em 15 minutos</span>
                </div>
                <div className="flex items-center gap-2">
                  <svg className="w-4 h-4 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span>Sem cartão de crédito</span>
                </div>
                <div className="flex items-center gap-2">
                  <svg className="w-4 h-4 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span>200+ empresas ativas</span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* STATS SECTION */}
      <section id="metricas" className="section bg-surface/20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-primary/5 opacity-50" />
        <div className="container-max relative z-10">
          <div className="text-center mb-16">
            <Reveal>
              <div className="space-y-6">
                <div className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
                  Resultados comprovados
                </div>
                <h2 className="font-display text-4xl lg:text-5xl font-bold text-textPrimary mb-6">
                  Por que <span className="text-primary">200+ empresas</span><br className="hidden md:block"/> 
                  escolhem BeeInside
                </h2>
                <p className="text-xl text-textSecondary max-w-3xl mx-auto">
                  Dados reais de clientes que transformaram pós-vendas em sua maior vantagem competitiva. 
                  <br className="hidden md:block"/>
                  Veja o impacto que você pode ter em <strong className="text-primary">apenas 30 dias</strong>.
                </p>
              </div>
            </Reveal>
          </div>

          {/* Enhanced Stats Grid */}
          <Reveal delay={120}>
            <StatsGrid />
          </Reveal>

          {/* Additional impact metrics */}
          <Reveal delay={180}>
            <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="card-surface p-8 group hover:shadow-yellow transition-all duration-300">
                  <div className="text-4xl mb-4">📈</div>
                  <div className="text-3xl font-display font-bold text-primary mb-2">387%</div>
                  <div className="text-sm text-textSecondary">ROI médio no primeiro ano</div>
                  <div className="text-xs text-textSecondary/60 mt-2">vs investimento inicial</div>
                </div>
              </div>
              <div className="text-center">
                <div className="card-surface p-8 group hover:shadow-yellow transition-all duration-300">
                  <div className="text-4xl mb-4">⚡</div>
                  <div className="text-3xl font-display font-bold text-green-400 mb-2">12h</div>
                  <div className="text-sm text-textSecondary">Tempo para primeiros insights</div>
                  <div className="text-xs text-textSecondary/60 mt-2">após implementação</div>
                </div>
              </div>
              <div className="text-center">
                <div className="card-surface p-8 group hover:shadow-yellow transition-all duration-300">
                  <div className="text-4xl mb-4">🎯</div>
                  <div className="text-3xl font-display font-bold text-blue-400 mb-2">96%</div>
                  <div className="text-sm text-textSecondary">Taxa de satisfação dos clientes</div>
                  <div className="text-xs text-textSecondary/60 mt-2">NPS médio: 8.7/10</div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* PROBLEMA */}
      <Section id="problema" align="left">
        <Reveal>
          <div className="space-y-8">
            <div className="space-y-4">
              <div className="inline-block px-3 py-1 rounded-full bg-red-500/10 text-red-400 text-sm font-medium">
                Problema crítico
              </div>
              <h2 className="font-display text-4xl lg:text-5xl font-bold leading-tight text-textPrimary">
                O buraco negro do <br className="hidden md:block"/>
                <span className="text-red-400">pós-vendas</span>
              </h2>
            </div>
            <div className="space-y-4 text-lg">
              <p className="text-textSecondary">
                Você fecha a venda e depois... <strong className="text-textPrimary">silêncio total</strong>. 
                73% dos empresários não sabem por que perderam o último cliente.
              </p>
              <p className="text-textSecondary">
                Sem dados pós-venda, você está navegando no escuro enquanto 
                <strong className="text-red-400"> clientes valiosos escapam silenciosamente</strong>.
              </p>
            </div>
            <div className="flex items-center gap-6 pt-4">
              <CTAButton href="#solucao">Ver a solução</CTAButton>
              <div className="text-sm text-textSecondary">
                <div className="font-semibold text-red-400">R$ 127 mil</div>
                <div>perdidos em média por ano</div>
              </div>
            </div>
          </div>
        </Reveal>
        <Reveal delay={120}>
          <div className="hidden md:block">
            <ChurnVisualization />
          </div>
        </Reveal>
      </Section>

      {/* SOLUÇÃO */}
      <Section id="solucao" align="right">
        <Reveal>
          <div className="hidden md:block">
            <ProcessFlow />
          </div>
        </Reveal>
        <Reveal delay={120}>
          <div className="space-y-8">
            <div className="space-y-4">
              <div className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium">
                Solução inteligente
              </div>
              <h2 className="font-display text-4xl lg:text-5xl font-bold leading-tight text-textPrimary">
                Visibilidade total do <br className="hidden md:block"/>
                <span className="text-primary">seu pós-vendas</span>
              </h2>
            </div>
            <div className="space-y-4 text-lg">
              <p className="text-textSecondary">
                Dashboard que monitora <strong className="text-textPrimary">CAC, LTV, Churn e NPS</strong> em tempo real, 
                com alertas inteligentes que previnem perdas antes que aconteçam.
              </p>
              <p className="text-textSecondary">
                <strong className="text-primary">Dados limpos, insights claros, decisões inteligentes</strong>. 
                Transforme pós-vendas em sua maior vantagem competitiva.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4 pt-4">
              <div className="text-sm">
                <div className="font-semibold text-primary text-xl">15min</div>
                <div className="text-textSecondary">para configurar</div>
              </div>
              <div className="text-sm">
                <div className="font-semibold text-primary text-xl">24/7</div>
                <div className="text-textSecondary">monitoramento</div>
              </div>
            </div>
          </div>
        </Reveal>
      </Section>

      {/* FEATURES / TECNOLOGIA */}
      <section id="features" className="section bg-surface/10">
        <div className="container-max">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <Reveal>
              <div className="space-y-4">
                <div className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium">
                  Tecnologia avançada
                </div>
                <h2 className="font-display text-4xl lg:text-5xl font-bold text-textPrimary">
                  Plataforma que escala <br className="hidden md:block"/>
                  <span className="text-primary">com seu crescimento</span>
                </h2>
                <p className="text-xl text-textSecondary">
                  Integração universal, IA contextual e insights que transformam dados em ação
                </p>
              </div>
            </Reveal>
          </div>
          <Reveal delay={120}>
            <TechStack />
          </Reveal>
        </div>
      </section>

      {/* RESULTADOS / TESTIMONIALS */}
      <Section align="left">
        <Reveal>
          <div className="space-y-8">
            <div className="space-y-4">
              <div className="inline-block px-3 py-1 rounded-full bg-green-500/10 text-green-400 text-sm font-medium">
                Resultados comprovados
              </div>
              <h2 className="font-display text-4xl lg:text-5xl font-bold leading-tight text-textPrimary">
                Empresas que transformaram <br className="hidden md:block"/>
                <span className="text-primary">pós-vendas em receita</span>
              </h2>
            </div>
            <div className="space-y-6">
              <p className="text-xl text-textSecondary">
                Mais de <strong className="text-textPrimary">200 empresas</strong> já reduziram churn em até 
                <strong className="text-green-400"> 75%</strong> usando nossa plataforma.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 py-6">
                <div className="text-center">
                  <div className="text-3xl font-display font-bold text-primary">73%</div>
                  <div className="text-sm text-textSecondary">Redução média de churn</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-display font-bold text-primary">40%</div>
                  <div className="text-sm text-textSecondary">Aumento no LTV</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-display font-bold text-primary">30d</div>
                  <div className="text-sm text-textSecondary">ROI médio</div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
        <Reveal delay={120}>
          <div>
            <TestimonialCard />
          </div>
        </Reveal>
      </Section>

      {/* DEMO / CTA */}
      <section id="demo" className="section bg-gradient-to-br from-surface/30 to-background relative overflow-hidden">
        <div className="absolute inset-0 bg-bee-gradient opacity-30" />
        <div className="container-max relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <Reveal>
              <div className="space-y-8">
                <div className="space-y-4">
                  <div className="inline-block px-3 py-1 rounded-full bg-primary/20 text-primary text-sm font-medium">
                    Demonstração gratuita
                  </div>
                  <h2 className="font-display text-4xl lg:text-6xl font-bold text-textPrimary leading-tight">
                    Veja seus dados <br className="hidden md:block"/>
                    <span className="text-primary">trabalhando para você</span>
                  </h2>
                  <p className="text-xl text-textSecondary max-w-2xl mx-auto">
                    Demo personalizada com seus próprios dados em 15 minutos. 
                    <br className="hidden md:block"/>
                    Sem compromisso, sem cartão de crédito, apenas insights valiosos.
                  </p>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 my-12">
                  <div className="card-surface p-6 text-center">
                    <div className="text-2xl mb-2">📊</div>
                    <div className="font-semibold text-textPrimary">Dashboard personalizado</div>
                    <div className="text-sm text-textSecondary">Com seus dados reais</div>
                  </div>
                  <div className="card-surface p-6 text-center">
                    <div className="text-2xl mb-2">🎯</div>
                    <div className="font-semibold text-textPrimary">Insights imediatos</div>
                    <div className="text-sm text-textSecondary">Oportunidades ocultas</div>
                  </div>
                  <div className="card-surface p-6 text-center">
                    <div className="text-2xl mb-2">⚡</div>
                    <div className="font-semibold text-textPrimary">Setup em 15min</div>
                    <div className="text-sm text-textSecondary">Implementação simples</div>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <CTAButton href="#contato">Agendar demonstração gratuita</CTAButton>
                  <p className="text-sm text-textSecondary">
                    ⭐ Mais de 200 empresas já transformaram pós-vendas em receita
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer id="contato" className="section border-t border-lines/20 bg-surface/10">
        <div className="container-max">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mb-12">
            {/* Logo e descrição */}
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <div className="h-8 w-8 rounded-lg bg-primary/20" />
                <span className="font-display text-xl tracking-widest text-textPrimary">BeeInside.ai</span>
              </div>
              <p className="text-textSecondary">
                Inteligência pós-vendas para empresas que crescem. 
                Transforme dados em receita recorrente.
              </p>
              <div className="flex gap-4">
                <a href="#" className="text-textSecondary hover:text-primary transition-colors">LinkedIn</a>
                <a href="#" className="text-textSecondary hover:text-primary transition-colors">Twitter</a>
                <a href="#" className="text-textSecondary hover:text-primary transition-colors">GitHub</a>
              </div>
            </div>
            
            {/* Links rápidos */}
            <div className="space-y-4">
              <h3 className="font-semibold text-textPrimary">Produto</h3>
              <div className="space-y-2">
                <a href="#solucao" className="block text-textSecondary hover:text-textPrimary transition-colors">Dashboard</a>
                <a href="#features" className="block text-textSecondary hover:text-textPrimary transition-colors">Integrações</a>
                <a href="#demo" className="block text-textSecondary hover:text-textPrimary transition-colors">Demo</a>
                <a href="#" className="block text-textSecondary hover:text-textPrimary transition-colors">Documentação</a>
              </div>
            </div>
            
            {/* Contato */}
            <div className="space-y-4">
              <h3 className="font-semibold text-textPrimary">Contato</h3>
              <div className="space-y-2">
                <div className="text-textSecondary">oi@beeinside.ai</div>
                <div className="text-textSecondary">São Paulo, Brasil</div>
                <div className="text-textSecondary">CNPJ: 00.000.000/0001-00</div>
              </div>
              <CTAButton href="mailto:oi@beeinside.ai">Falar com especialista</CTAButton>
            </div>
          </div>
          
          <div className="border-t border-lines/20 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-textSecondary text-sm">
              © 2025 BeeInside. Todos os direitos reservados. Dados seguros, insights valiosos.
            </div>
            <div className="flex gap-6 text-sm text-textSecondary">
              <a href="#" className="hover:text-textPrimary transition-colors">Privacidade</a>
              <a href="#" className="hover:text-textPrimary transition-colors">Termos</a>
              <a href="#" className="hover:text-textPrimary transition-colors">LGPD</a>
            </div>
          </div>
        </div>
      </footer>
    </main>
  )
}
