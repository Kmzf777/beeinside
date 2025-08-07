'use client'

import { useState } from 'react'

interface HeaderProps {
  onMobileMenuToggle: () => void
  sidebarCollapsed: boolean
}

export default function Header({ onMobileMenuToggle, sidebarCollapsed }: HeaderProps) {
  const [searchFocused, setSearchFocused] = useState(false)
  const [notificationsOpen, setNotificationsOpen] = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)

  const notifications = [
    {
      id: 1,
      type: 'alert',
      title: 'Cliente em risco de churn',
      message: 'TechCorp SA não fez login há 7 dias',
      time: '2 min',
      unread: true
    },
    {
      id: 2,
      type: 'success',
      title: 'Automação executada',
      message: 'Follow-up enviado para 12 clientes',
      time: '15 min',
      unread: true
    },
    {
      id: 3,
      type: 'info',
      title: 'Relatório semanal',
      message: 'Seu relatório está pronto para download',
      time: '1 hora',
      unread: false
    }
  ]

  return (
    <header className="h-16 bg-surface/60 backdrop-blur-xl border-b border-lines/20 flex items-center justify-between px-6 sticky top-0 z-40">
      {/* Left Section */}
      <div className="flex items-center gap-4">
        {/* Mobile Menu Button */}
        <button
          onClick={onMobileMenuToggle}
          className="lg:hidden p-2 rounded-lg hover:bg-lines/20 text-textSecondary hover:text-textPrimary transition-colors"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>

        {/* Search */}
        <div className={`relative transition-all duration-300 ${searchFocused ? 'w-80' : 'w-64'} hidden md:block`}>
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <svg className="w-4 h-4 text-textSecondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
          <input
            type="text"
            placeholder="Buscar clientes, métricas, relatórios..."
            className="w-full pl-10 pr-4 py-2 bg-surface/80 border border-lines/30 rounded-lg text-sm text-textPrimary placeholder-textSecondary focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary/30 transition-all"
            onFocus={() => setSearchFocused(true)}
            onBlur={() => setSearchFocused(false)}
          />
          {searchFocused && (
            <div className="absolute top-full mt-2 w-full bg-surface/95 backdrop-blur-xl border border-lines/20 rounded-lg shadow-lg p-4 z-50">
              <div className="text-xs font-medium text-textSecondary uppercase tracking-wider mb-2">Sugestões</div>
              <div className="space-y-2">
                <div className="flex items-center gap-3 p-2 rounded-lg hover:bg-lines/10 cursor-pointer">
                  <div className="w-6 h-6 rounded bg-primary/20 flex items-center justify-center">
                    <svg className="w-3 h-3 text-primary" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
                    </svg>
                  </div>
                  <span className="text-sm text-textPrimary">TechCorp SA</span>
                </div>
                <div className="flex items-center gap-3 p-2 rounded-lg hover:bg-lines/10 cursor-pointer">
                  <div className="w-6 h-6 rounded bg-green-500/20 flex items-center justify-center">
                    <svg className="w-3 h-3 text-green-400" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                    </svg>
                  </div>
                  <span className="text-sm text-textPrimary">Relatório de churn</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-3">
        {/* Quick Actions */}
        <div className="hidden lg:flex items-center gap-2">
          <button className="flex items-center gap-2 px-3 py-1.5 bg-primary/10 text-primary rounded-lg text-sm font-medium hover:bg-primary/20 transition-colors">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
            </svg>
            <span>Nova campanha</span>
          </button>
        </div>

        {/* Notifications */}
        <div className="relative">
          <button
            onClick={() => setNotificationsOpen(!notificationsOpen)}
            className="relative p-2 rounded-lg hover:bg-lines/20 text-textSecondary hover:text-textPrimary transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-5-5 5-5h-5m-6 10v5H9V7h5m-5 5l5 5m-5-5l5-5" />
            </svg>
            <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full text-xs text-white flex items-center justify-center">
              2
            </span>
          </button>

          {notificationsOpen && (
            <div className="absolute top-full right-0 mt-2 w-80 bg-surface/95 backdrop-blur-xl border border-lines/20 rounded-lg shadow-lg z-50">
              <div className="p-4 border-b border-lines/20">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold text-textPrimary">Notificações</h3>
                  <button className="text-xs text-primary hover:text-primary/80">
                    Marcar todas como lidas
                  </button>
                </div>
              </div>
              <div className="max-h-80 overflow-y-auto">
                {notifications.map((notification) => (
                  <div key={notification.id} className={`p-4 border-b border-lines/10 hover:bg-lines/5 cursor-pointer ${
                    notification.unread ? 'bg-primary/5' : ''
                  }`}>
                    <div className="flex items-start gap-3">
                      <div className={`w-2 h-2 rounded-full mt-2 ${
                        notification.type === 'alert' ? 'bg-red-500' :
                        notification.type === 'success' ? 'bg-green-500' : 'bg-blue-500'
                      }`} />
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-medium text-textPrimary">{notification.title}</div>
                        <div className="text-xs text-textSecondary mt-1">{notification.message}</div>
                        <div className="text-xs text-textSecondary mt-2">{notification.time} atrás</div>
                      </div>
                      {notification.unread && (
                        <div className="w-2 h-2 bg-primary rounded-full mt-2" />
                      )}
                    </div>
                  </div>
                ))}
              </div>
              <div className="p-4 border-t border-lines/20">
                <button className="w-full text-center text-sm text-primary hover:text-primary/80">
                  Ver todas as notificações
                </button>
              </div>
            </div>
          )}
        </div>

        {/* User Profile */}
        <div className="relative">
          <button
            onClick={() => setProfileOpen(!profileOpen)}
            className="flex items-center gap-2 p-1.5 rounded-lg hover:bg-lines/20 transition-colors"
          >
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center">
              <span className="text-white text-sm font-semibold">JD</span>
            </div>
            <div className="hidden md:block text-left">
              <div className="text-sm font-medium text-textPrimary">John Doe</div>
              <div className="text-xs text-textSecondary">Admin</div>
            </div>
            <svg className="w-4 h-4 text-textSecondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>

          {profileOpen && (
            <div className="absolute top-full right-0 mt-2 w-48 bg-surface/95 backdrop-blur-xl border border-lines/20 rounded-lg shadow-lg z-50">
              <div className="p-3 border-b border-lines/20">
                <div className="text-sm font-medium text-textPrimary">John Doe</div>
                <div className="text-xs text-textSecondary">john@empresa.com</div>
              </div>
              <div className="p-2">
                <button className="w-full flex items-center gap-2 px-3 py-2 text-sm text-textSecondary hover:text-textPrimary hover:bg-lines/10 rounded-lg transition-colors">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                  Meu perfil
                </button>
                <button className="w-full flex items-center gap-2 px-3 py-2 text-sm text-textSecondary hover:text-textPrimary hover:bg-lines/10 rounded-lg transition-colors">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  Configurações
                </button>
                <hr className="my-2 border-lines/20" />
                <button className="w-full flex items-center gap-2 px-3 py-2 text-sm text-red-400 hover:text-red-300 hover:bg-red-500/10 rounded-lg transition-colors">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                  </svg>
                  Sair
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}
