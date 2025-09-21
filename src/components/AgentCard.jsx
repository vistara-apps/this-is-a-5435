import React from 'react'
import { Bot, Play, Pause, MoreVertical, Zap, Clock } from 'lucide-react'
import StatusIndicator from './StatusIndicator'

const AgentCard = ({ agent, variant = 'default', onToggle, onEdit, onView }) => {
  const isActive = agent.status === 'active'
  const isBusy = agent.status === 'busy'

  return (
    <div className={`card p-6 ${variant === 'compact' ? 'p-4' : ''} card-hover`}>
      <div className="flex items-start justify-between">
        <div className="flex items-start space-x-3">
          <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
            isActive ? 'bg-primary' : isBusy ? 'bg-accent' : 'bg-surface-light'
          }`}>
            <Bot className={`w-5 h-5 ${isActive || isBusy ? 'text-white' : 'text-text-muted'}`} />
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="text-lg font-semibold text-text-primary truncate">
              {agent.name}
            </h3>
            <p className="text-sm text-text-secondary mt-1">{agent.role}</p>
            <div className="flex items-center space-x-4 mt-2">
              <StatusIndicator status={agent.status} />
              <span className="text-xs text-text-muted">
                {agent.skills?.length || 0} skills
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          <button
            onClick={() => onToggle?.(agent)}
            className={`p-2 rounded-lg transition-colors ${
              isActive
                ? 'bg-red-100 text-red-600 hover:bg-red-200'
                : 'bg-green-100 text-green-600 hover:bg-green-200'
            }`}
          >
            {isActive ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
          </button>
          <button className="p-2 text-text-muted hover:text-text-primary hover:bg-surface-light rounded-lg transition-colors">
            <MoreVertical className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="mt-4">
        <p className="text-sm text-text-secondary line-clamp-2">{agent.goals}</p>
      </div>

      {agent.recentActivity && (
        <div className="mt-4 pt-4 border-t border-border">
          <div className="flex items-center space-x-2 text-xs text-text-muted">
            <Clock className="w-3 h-3" />
            <span>Last active: {agent.recentActivity}</span>
          </div>
        </div>
      )}

      {isBusy && (
        <div className="mt-4 pt-4 border-t border-border">
          <div className="flex items-center space-x-2">
            <Zap className="w-4 h-4 text-accent animate-pulse" />
            <span className="text-sm text-accent">Currently processing task...</span>
          </div>
        </div>
      )}

      <div className="mt-4 flex space-x-2">
        <button
          onClick={() => onView?.(agent)}
          className="flex-1 px-3 py-2 text-sm btn-secondary rounded-md"
        >
          View Details
        </button>
        <button
          onClick={() => onEdit?.(agent)}
          className="flex-1 px-3 py-2 text-sm btn-primary rounded-md"
        >
          Configure
        </button>
      </div>
    </div>
  )
}

export default AgentCard