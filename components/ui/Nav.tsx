import Link from 'next/link'

export default function Nav() {
  return (
    <div className="fixed inset-x-0 top-0 z-50">
      <div className="mx-auto mt-4 w-[min(1200px,92%)] rounded-xl border border-lines/60 bg-background/60 backdrop-blur-md shadow-subtle">
        <nav className="flex items-center justify-between px-4 py-3">
          <Link href="/" className="flex items-center gap-2">
            <div className="h-6 w-6 rounded-md bg-primary/20" />
            <span className="font-display text-sm tracking-widest text-textPrimary">BeeInside.ai</span>
          </Link>
          <div className="hidden items-center gap-6 text-sm text-textSecondary md:flex">
            <a href="#solucao" className="hover:text-textPrimary transition-colors">Solução</a>
            <a href="#features" className="hover:text-textPrimary transition-colors">Funcionalidades</a>
            <a href="#demo" className="hover:text-textPrimary transition-colors">Demo</a>
          </div>
          <div>
            <Link href="#demo" className="btn-primary text-sm px-4 py-2">Agendar</Link>
          </div>
        </nav>
      </div>
    </div>
  )
}
