'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

interface SidebarProps {
  collapsed: boolean
  mobileOpen: boolean
  onCollapse: (collapsed: boolean) => void
  onMobileToggle: (open: boolean) => void
}

interface NavItem {
  label: string
  href: string
  icon: React.ReactNode
  badge?: string
  submenu?: {
    label: string
    href: string
  }[]
}

const navItems: NavItem[] = [
  {
    label: 'Overview',
    href: '/dashboard',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2H5a2 2 0 00-2-2z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 5a2 2 0 012-2h4a2 2 0 012 2v6H8V5z" />
      </svg>
    )
  },
  {
    label: 'Analytics',
    href: '/dashboard/analytics',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
    submenu: [
      { label: 'Churn Analysis', href: '/dashboard/analytics/churn' },
      { label: 'LTV Tracking', href: '/dashboard/analytics/ltv' },
      { label: 'CAC Monitoring', href: '/dashboard/analytics/cac' }
    ]
  },
  {
    label: 'Customers',
    href: '/dashboard/customers',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
      </svg>
    ),
    badge: '127'
  },
  {
    label: 'Automations',
    href: '/dashboard/automations',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    badge: '3'
  },
  {
    label: 'Reports',
    href: '/dashboard/reports',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    )
  },
  {
    label: 'Settings',
    href: '/dashboard/settings',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    )
  }
]

export default function Sidebar({ collapsed, mobileOpen, onCollapse, onMobileToggle }: SidebarProps) {
  const pathname = usePathname()
  const [expandedItems, setExpandedItems] = useState<string[]>([])

  const toggleSubmenu = (href: string) => {
    setExpandedItems(prev => 
      prev.includes(href) 
        ? prev.filter(item => item !== href)
        : [...prev, href]
    )
  }

  const isActive = (href: string) => {
    if (href === '/dashboard') {
      return pathname === href
    }
    return pathname.startsWith(href)
  }

  return (
    <>
      {/* Desktop Sidebar */}
      <div 
        className={`fixed top-0 left-0 h-full bg-surface/80 backdrop-blur-xl border-r border-lines/20 transition-all duration-300 z-50 ${
          collapsed ? 'w-16 hover:w-64' : 'w-64'
        } hidden lg:block group overflow-hidden hover:overflow-visible`}
      >
        
        {/* Logo */}
        <div className="h-16 flex items-center justify-between px-4 border-b border-lines/20">
          <Link href="/dashboard" className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center flex-shrink-0">
              <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
              </svg>
            </div>
            <span className={`font-display text-lg font-bold text-textPrimary transition-all duration-300 ${
              collapsed ? 'opacity-0 w-0 group-hover:opacity-100 group-hover:w-auto' : 'opacity-100'
            }`}>
              BeeInside
            </span>
          </Link>
          <button 
            onClick={() => onCollapse(!collapsed)}
            className={`p-1.5 rounded-lg hover:bg-lines/20 text-textSecondary hover:text-textPrimary transition-all duration-300 ${
              collapsed ? 'opacity-0 group-hover:opacity-100' : 'opacity-100'
            }`}
          >
            <svg className={`w-4 h-4 transition-transform duration-300 ${collapsed ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 19l-7-7 7-7m8 14l-7-7 7-7" />
            </svg>
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-2">
          {navItems.map((item) => (
            <div key={item.href}>
              <div className="relative">
                {item.submenu ? (
                  <button
                    onClick={() => toggleSubmenu(item.href)}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all group ${
                      isActive(item.href)
                        ? 'bg-primary/10 text-primary border border-primary/20'
                        : 'text-textSecondary hover:text-textPrimary hover:bg-lines/10'
                    }`}
                  >
                    <span className={`transition-colors ${isActive(item.href) ? 'text-primary' : 'group-hover:text-textPrimary'}`}>
                      {item.icon}
                    </span>
                    <span className={`flex-1 text-left transition-all duration-300 ${
                      collapsed ? 'opacity-0 w-0 group-hover:opacity-100 group-hover:w-auto' : 'opacity-100'
                    }`}>
                      {item.label}
                    </span>
                    <svg 
                      className={`w-4 h-4 transition-all duration-300 ${
                        expandedItems.includes(item.href) ? 'rotate-90' : ''
                      } ${
                        collapsed ? 'opacity-0 group-hover:opacity-100' : 'opacity-100'
                      }`} 
                      fill="none" 
                      stroke="currentColor" 
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                ) : (
                  <Link
                    href={item.href}
                    className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all group ${
                      isActive(item.href)
                        ? 'bg-primary/10 text-primary border border-primary/20'
                        : 'text-textSecondary hover:text-textPrimary hover:bg-lines/10'
                    }`}
                  >
                    <span className={`transition-colors ${isActive(item.href) ? 'text-primary' : 'group-hover:text-textPrimary'}`}>
                      {item.icon}
                    </span>
                    <span className={`flex-1 transition-all duration-300 ${
                      collapsed ? 'opacity-0 w-0 group-hover:opacity-100 group-hover:w-auto' : 'opacity-100'
                    }`}>
                      {item.label}
                    </span>
                    {item.badge && (
                      <span className={`px-2 py-0.5 bg-primary/20 text-primary text-xs rounded-full transition-all duration-300 ${
                        collapsed ? 'opacity-0 group-hover:opacity-100' : 'opacity-100'
                      }`}>
                        {item.badge}
                      </span>
                    )}
                  </Link>
                )}
              </div>

              {/* Submenu */}
              {item.submenu && (!collapsed || expandedItems.includes(item.href)) && expandedItems.includes(item.href) && (
                <div className={`mt-2 ml-8 space-y-1 transition-all duration-300 ${
                  collapsed ? 'opacity-0 group-hover:opacity-100' : 'opacity-100'
                }`}>
                  {item.submenu.map((subItem) => (
                    <Link
                      key={subItem.href}
                      href={subItem.href}
                      className={`block px-3 py-2 text-sm rounded-lg transition-colors ${
                        pathname === subItem.href
                          ? 'text-primary bg-primary/5'
                          : 'text-textSecondary hover:text-textPrimary hover:bg-lines/10'
                      }`}
                    >
                      {subItem.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>

        {/* User Profile */}
        <div className="p-4 border-t border-lines/20">
          <div className="flex items-center gap-3 p-3 rounded-lg bg-surface/50 hover:bg-surface/80 transition-colors cursor-pointer">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center flex-shrink-0">
              <span className="text-white text-sm font-semibold">JD</span>
            </div>
            <div className={`flex-1 min-w-0 transition-all duration-300 ${
              collapsed ? 'opacity-0 w-0 group-hover:opacity-100 group-hover:w-auto' : 'opacity-100'
            }`}>
              <div className="text-sm font-medium text-textPrimary truncate">John Doe</div>
              <div className="text-xs text-textSecondary truncate">Admin</div>
            </div>
            <svg className={`w-4 h-4 text-textSecondary transition-all duration-300 ${
              collapsed ? 'opacity-0 group-hover:opacity-100' : 'opacity-100'
            }`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h.01M12 12h.01M19 12h.01" />
            </svg>
          </div>
        </div>
      </div>

      {/* Mobile Sidebar */}
      <div className={`fixed top-0 left-0 h-full w-64 bg-surface/95 backdrop-blur-xl border-r border-lines/20 transition-transform duration-300 z-50 lg:hidden ${
        mobileOpen ? 'translate-x-0' : '-translate-x-full'
      }`}>
        
        {/* Logo */}
        <div className="h-16 flex items-center justify-between px-4 border-b border-lines/20">
          <Link href="/dashboard" className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
              <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
              </svg>
            </div>
            <span className="font-display text-lg font-bold text-textPrimary">BeeInside</span>
          </Link>
          <button 
            onClick={() => onMobileToggle(false)}
            className="p-1.5 rounded-lg hover:bg-lines/20 text-textSecondary hover:text-textPrimary transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Navigation - Mobile */}
        <nav className="flex-1 p-4 space-y-2">
          {navItems.map((item) => (
            <div key={item.href}>
              <div className="relative">
                {item.submenu ? (
                  <button
                    onClick={() => toggleSubmenu(item.href)}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all group ${
                      isActive(item.href)
                        ? 'bg-primary/10 text-primary border border-primary/20'
                        : 'text-textSecondary hover:text-textPrimary hover:bg-lines/10'
                    }`}
                  >
                    <span className={`transition-colors ${isActive(item.href) ? 'text-primary' : 'group-hover:text-textPrimary'}`}>
                      {item.icon}
                    </span>
                    <span className="flex-1 text-left">{item.label}</span>
                    <svg 
                      className={`w-4 h-4 transition-transform ${expandedItems.includes(item.href) ? 'rotate-90' : ''}`} 
                      fill="none" 
                      stroke="currentColor" 
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                ) : (
                  <Link
                    href={item.href}
                    onClick={() => onMobileToggle(false)}
                    className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all group ${
                      isActive(item.href)
                        ? 'bg-primary/10 text-primary border border-primary/20'
                        : 'text-textSecondary hover:text-textPrimary hover:bg-lines/10'
                    }`}
                  >
                    <span className={`transition-colors ${isActive(item.href) ? 'text-primary' : 'group-hover:text-textPrimary'}`}>
                      {item.icon}
                    </span>
                    <span className="flex-1">{item.label}</span>
                    {item.badge && (
                      <span className="px-2 py-0.5 bg-primary/20 text-primary text-xs rounded-full">
                        {item.badge}
                      </span>
                    )}
                  </Link>
                )}
              </div>

              {/* Submenu - Mobile */}
              {item.submenu && expandedItems.includes(item.href) && (
                <div className="mt-2 ml-8 space-y-1">
                  {item.submenu.map((subItem) => (
                    <Link
                      key={subItem.href}
                      href={subItem.href}
                      onClick={() => onMobileToggle(false)}
                      className={`block px-3 py-2 text-sm rounded-lg transition-colors ${
                        pathname === subItem.href
                          ? 'text-primary bg-primary/5'
                          : 'text-textSecondary hover:text-textPrimary hover:bg-lines/10'
                      }`}
                    >
                      {subItem.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>
      </div>
    </>
  )
}
