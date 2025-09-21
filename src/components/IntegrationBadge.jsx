import React from 'react'
import { Chrome, MessageSquare, Calendar, FolderOpen } from 'lucide-react'

const IntegrationBadge = ({ integration, variant = 'default' }) => {
  const getIntegrationConfig = () => {
    switch (integration.provider?.toLowerCase()) {
      case 'google':
        return {
          icon: Chrome,
          color: 'bg-blue-500',
          name: 'Google Workspace'
        }
      case 'slack':
        return {
          icon: MessageSquare,
          color: 'bg-purple-500',
          name: 'Slack'
        }
      case 'jira':
        return {
          icon: FolderOpen,
          color: 'bg-blue-600',
          name: 'Jira'
        }
      case 'calendar':
        return {
          icon: Calendar,
          color: 'bg-green-500',
          name: 'Calendar'
        }
      default:
        return {
          icon: Chrome,
          color: 'bg-gray-500',
          name: integration.provider || 'Custom'
        }
    }
  }

  const config = getIntegrationConfig()
  const Icon = config.icon

  if (variant === 'compact') {
    return (
      <div className={`w-6 h-6 ${config.color} rounded flex items-center justify-center`}>
        <Icon className="w-3 h-3 text-white" />
      </div>
    )
  }

  return (
    <div className="flex items-center space-x-2 px-3 py-1 bg-surface-light rounded-full">
      <div className={`w-4 h-4 ${config.color} rounded flex items-center justify-center`}>
        <Icon className="w-2.5 h-2.5 text-white" />
      </div>
      <span className="text-xs text-text-primary">{config.name}</span>
      {integration.isActive && (
        <div className="w-2 h-2 bg-green-500 rounded-full" />
      )}
    </div>
  )
}

export default IntegrationBadge