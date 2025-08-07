'use client'

interface Alert {
  id: string
  type: 'critical' | 'warning' | 'info'
  title: string
  description: string
  timestamp: string
  action?: {
    label: string
    href: string
  }
  dismissible?: boolean
}

interface AlertsWidgetProps {
  alerts: Alert[]
  loading?: boolean
  onDismiss?: (alertId: string) => void
}

const alertStyles = {
  critical: {
    container: 'border-red-500/20 bg-red-500/5',
    icon: 'text-red-400',
    title: 'text-red-300'
  },
  warning: {
    container: 'border-yellow-500/20 bg-yellow-500/5',
    icon: 'text-yellow-400',
    title: 'text-yellow-300'
  },
  info: {
    container: 'border-blue-500/20 bg-blue-500/5',
    icon: 'text-blue-400',
    title: 'text-blue-300'
  }
}

const alertIcons = {
  critical: (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.732-.833-2.464 0L4.35 16.5c-.77.833.192 2.5 1.732 2.5z" />
    </svg>
  ),
  warning: (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.732-.833-2.464 0L4.35 16.5c-.77.833.192 2.5 1.732 2.5z" />
    </svg>
  ),
  info: (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  )
}

export default function AlertsWidget({ alerts, loading = false, onDismiss }: AlertsWidgetProps) {
  if (loading) {
    return (
      <div className="bg-surface/60 backdrop-blur-sm border border-lines/20 rounded-xl p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-textPrimary">Alertas Importantes</h3>
        </div>
        <div className="space-y-4">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="border border-lines/20 rounded-lg p-4">
              <div className="flex items-start gap-3">
                <div className="w-5 h-5 bg-lines/20 rounded animate-pulse" />
                <div className="flex-1 space-y-2">
                  <div className="h-4 bg-lines/20 rounded animate-pulse" />
                  <div className="h-3 bg-lines/20 rounded w-3/4 animate-pulse" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="bg-surface/60 backdrop-blur-sm border border-lines/20 rounded-xl p-6 hover:bg-surface/80 transition-all duration-300">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <h3 className="text-lg font-semibold text-textPrimary">Alertas Importantes</h3>
          {alerts.length > 0 && (
            <span className="px-2 py-1 bg-red-500/20 text-red-400 text-xs rounded-full font-medium">
              {alerts.length}
            </span>
          )}
        </div>
        {alerts.length > 3 && (
          <button className="text-sm text-primary hover:text-primary/80 transition-colors">
            Ver todos
          </button>
        )}
      </div>

      {/* Alerts List */}
      <div className="space-y-4">
        {alerts.slice(0, 5).map((alert) => {
          const styles = alertStyles[alert.type]
          
          return (
            <div
              key={alert.id}
              className={`border rounded-lg p-4 ${styles.container} group hover:bg-opacity-80 transition-all`}
            >
              <div className="flex items-start gap-3">
                {/* Icon */}
                <div className={`${styles.icon} flex-shrink-0 mt-0.5`}>
                  {alertIcons[alert.type]}
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex-1">
                      <h4 className={`text-sm font-medium ${styles.title} mb-1`}>
                        {alert.title}
                      </h4>
                      <p className="text-xs text-textSecondary mb-2 line-clamp-2">
                        {alert.description}
                      </p>
                      
                      {/* Action and timestamp */}
                      <div className="flex items-center justify-between">
                        <div className="text-xs text-textSecondary">
                          {alert.timestamp}
                        </div>
                        {alert.action && (
                          <a
                            href={alert.action.href}
                            className="text-xs text-primary hover:text-primary/80 font-medium transition-colors"
                          >
                            {alert.action.label}
                          </a>
                        )}
                      </div>
                    </div>

                    {/* Dismiss button */}
                    {alert.dismissible && onDismiss && (
                      <button
                        onClick={() => onDismiss(alert.id)}
                        className="text-textSecondary hover:text-textPrimary transition-colors opacity-0 group-hover:opacity-100"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Empty state */}
      {alerts.length === 0 && (
        <div className="text-center py-8">
          <div className="w-12 h-12 mx-auto mb-4 bg-green-500/20 rounded-full flex items-center justify-center">
            <svg className="w-6 h-6 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <p className="text-sm text-textSecondary">Tudo funcionando perfeitamente!</p>
          <p className="text-xs text-textSecondary mt-1">Nenhum alerta no momento</p>
        </div>
      )}

      {/* Quick stats */}
      {alerts.length > 0 && (
        <div className="mt-6 pt-4 border-t border-lines/20">
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <div className="text-lg font-semibold text-red-400">
                {alerts.filter(a => a.type === 'critical').length}
              </div>
              <div className="text-xs text-textSecondary">Críticos</div>
            </div>
            <div>
              <div className="text-lg font-semibold text-yellow-400">
                {alerts.filter(a => a.type === 'warning').length}
              </div>
              <div className="text-xs text-textSecondary">Avisos</div>
            </div>
            <div>
              <div className="text-lg font-semibold text-blue-400">
                {alerts.filter(a => a.type === 'info').length}
              </div>
              <div className="text-xs text-textSecondary">Informativos</div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
