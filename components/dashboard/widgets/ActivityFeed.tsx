'use client'

interface Activity {
  id: string
  type: 'user_action' | 'system_alert' | 'automation' | 'integration'
  title: string
  description: string
  timestamp: string
  user?: {
    name: string
    avatar?: string
  }
  metadata?: {
    customerName?: string
    amount?: string
    campaign?: string
  }
}

interface ActivityFeedProps {
  activities: Activity[]
  loading?: boolean
}

const activityIcons = {
  user_action: (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
    </svg>
  ),
  system_alert: (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.732-.833-2.464 0L4.35 16.5c-.77.833.192 2.5 1.732 2.5z" />
    </svg>
  ),
  automation: (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
    </svg>
  ),
  integration: (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z" />
    </svg>
  )
}

const activityColors = {
  user_action: 'bg-blue-500/20 text-blue-400',
  system_alert: 'bg-yellow-500/20 text-yellow-400',
  automation: 'bg-green-500/20 text-green-400',
  integration: 'bg-purple-500/20 text-purple-400'
}

export default function ActivityFeed({ activities, loading = false }: ActivityFeedProps) {
  if (loading) {
    return (
      <div className="bg-surface/60 backdrop-blur-sm border border-lines/20 rounded-xl p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-textPrimary">Atividade Recente</h3>
        </div>
        <div className="space-y-4">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="flex items-start gap-4">
              <div className="w-8 h-8 bg-lines/20 rounded-full animate-pulse" />
              <div className="flex-1 space-y-2">
                <div className="h-4 bg-lines/20 rounded animate-pulse" />
                <div className="h-3 bg-lines/20 rounded w-2/3 animate-pulse" />
              </div>
              <div className="w-16 h-3 bg-lines/20 rounded animate-pulse" />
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
        <h3 className="text-lg font-semibold text-textPrimary">Atividade Recente</h3>
        <button className="text-sm text-primary hover:text-primary/80 transition-colors">
          Ver todas
        </button>
      </div>

      {/* Activities List */}
      <div className="space-y-4 max-h-80 overflow-y-auto">
        {activities.map((activity) => (
          <div key={activity.id} className="flex items-start gap-4 group">
            {/* Icon */}
            <div className={`p-2 rounded-full ${activityColors[activity.type]} flex-shrink-0`}>
              {activityIcons[activity.type]}
            </div>

            {/* Content */}
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between gap-2">
                <div className="flex-1">
                  <h4 className="text-sm font-medium text-textPrimary group-hover:text-primary transition-colors">
                    {activity.title}
                  </h4>
                  <p className="text-xs text-textSecondary mt-1 line-clamp-2">
                    {activity.description}
                  </p>
                  
                  {/* Metadata */}
                  {activity.metadata && (
                    <div className="flex items-center gap-3 mt-2 text-xs text-textSecondary">
                      {activity.metadata.customerName && (
                        <span className="flex items-center gap-1">
                          <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                          </svg>
                          {activity.metadata.customerName}
                        </span>
                      )}
                      {activity.metadata.amount && (
                        <span className="flex items-center gap-1 text-green-400">
                          <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                          </svg>
                          {activity.metadata.amount}
                        </span>
                      )}
                      {activity.metadata.campaign && (
                        <span className="flex items-center gap-1">
                          <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 4V2a1 1 0 011-1h8a1 1 0 011 1v2M7 4h10M7 4l-2 15h14l-2-15" />
                          </svg>
                          {activity.metadata.campaign}
                        </span>
                      )}
                    </div>
                  )}
                </div>
                
                <div className="text-xs text-textSecondary flex-shrink-0">
                  {activity.timestamp}
                </div>
              </div>
              
              {/* User info */}
              {activity.user && (
                <div className="flex items-center gap-2 mt-2">
                  <div className="w-5 h-5 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                    <span className="text-white text-xs font-semibold">
                      {activity.user.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                    </span>
                  </div>
                  <span className="text-xs text-textSecondary">{activity.user.name}</span>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Empty state */}
      {activities.length === 0 && (
        <div className="text-center py-8">
          <div className="w-12 h-12 mx-auto mb-4 bg-lines/20 rounded-full flex items-center justify-center">
            <svg className="w-6 h-6 text-textSecondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <p className="text-sm text-textSecondary">Nenhuma atividade recente</p>
        </div>
      )}
    </div>
  )
}
