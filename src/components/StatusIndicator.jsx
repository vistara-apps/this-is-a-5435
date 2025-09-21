import React from 'react'

const StatusIndicator = ({ status, variant = 'default' }) => {
  const getStatusConfig = () => {
    switch (status) {
      case 'active':
        return {
          color: 'bg-green-500',
          text: 'Active',
          textColor: 'text-green-400'
        }
      case 'busy':
        return {
          color: 'bg-yellow-500',
          text: 'Busy',
          textColor: 'text-yellow-400'
        }
      case 'inactive':
        return {
          color: 'bg-gray-500',
          text: 'Inactive',
          textColor: 'text-gray-400'
        }
      case 'error':
        return {
          color: 'bg-red-500',
          text: 'Error',
          textColor: 'text-red-400'
        }
      default:
        return {
          color: 'bg-gray-500',
          text: 'Unknown',
          textColor: 'text-gray-400'
        }
    }
  }

  const config = getStatusConfig()

  if (variant === 'dot') {
    return (
      <div className={`w-2 h-2 rounded-full ${config.color}`} />
    )
  }

  return (
    <div className="flex items-center space-x-2">
      <div className={`w-2 h-2 rounded-full ${config.color}`} />
      <span className={`text-xs ${config.textColor}`}>{config.text}</span>
    </div>
  )
}

export default StatusIndicator