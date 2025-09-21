import React, { useState } from 'react'
import { Plus, Settings, Check, X, ExternalLink } from 'lucide-react'
import IntegrationBadge from '../components/IntegrationBadge'

const Integrations = () => {
  const [integrations, setIntegrations] = useState([
    {
      integrationId: '1',
      provider: 'google',
      name: 'Google Workspace',
      description: 'Connect Gmail, Calendar, and Drive for comprehensive workflow automation',
      isActive: true,
      features: ['Email processing', 'Calendar management', 'Document access'],
      setupComplexity: 'Easy',
      createdAt: '2024-01-15'
    },
    {
      integrationId: '2',
      provider: 'slack',
      name: 'Slack',
      description: 'Enable AI agents to participate in team communications and provide updates',
      isActive: true,
      features: ['Message posting', 'Channel monitoring', 'Direct messaging'],
      setupComplexity: 'Easy',
      createdAt: '2024-01-12'
    },
    {
      integrationId: '3',
      provider: 'jira',
      name: 'Jira',
      description: 'Automate project management tasks and issue tracking',
      isActive: false,
      features: ['Issue creation', 'Status updates', 'Project tracking'],
      setupComplexity: 'Medium',
      createdAt: null
    }
  ])

  const [availableIntegrations] = useState([
    {
      provider: 'microsoft',
      name: 'Microsoft 365',
      description: 'Connect Outlook, Teams, and OneDrive',
      features: ['Email automation', 'Teams integration', 'File management'],
      setupComplexity: 'Easy'
    },
    {
      provider: 'github',
      name: 'GitHub',
      description: 'Automate code review and project management',
      features: ['PR reviews', 'Issue management', 'Code analysis'],
      setupComplexity: 'Medium'
    },
    {
      provider: 'salesforce',
      name: 'Salesforce',
      description: 'CRM automation and lead management',
      features: ['Lead processing', 'Opportunity tracking', 'Customer insights'],
      setupComplexity: 'Hard'
    },
    {
      provider: 'notion',
      name: 'Notion',
      description: 'Knowledge base and documentation automation',
      features: ['Page creation', 'Content organization', 'Knowledge search'],
      setupComplexity: 'Easy'
    }
  ])

  const handleToggleIntegration = (integrationId) => {
    setIntegrations(integrations.map(integration =>
      integration.integrationId === integrationId
        ? { ...integration, isActive: !integration.isActive }
        : integration
    ))
  }

  const handleAddIntegration = (provider) => {
    const newIntegration = {
      integrationId: Date.now().toString(),
      provider: provider.provider,
      name: provider.name,
      description: provider.description,
      isActive: true,
      features: provider.features,
      setupComplexity: provider.setupComplexity,
      createdAt: new Date().toISOString().split('T')[0]
    }
    setIntegrations([...integrations, newIntegration])
  }

  const getComplexityColor = (complexity) => {
    switch (complexity) {
      case 'Easy': return 'text-green-400'
      case 'Medium': return 'text-yellow-400'
      case 'Hard': return 'text-red-400'
      default: return 'text-text-muted'
    }
  }

  const IntegrationCard = ({ integration, isConnected = false }) => (
    <div className="card p-6 card-hover">
      <div className="flex items-start justify-between">
        <div className="flex items-start space-x-3">
          <IntegrationBadge integration={integration} />
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-text-primary">{integration.name}</h3>
            <p className="text-sm text-text-secondary mt-1">{integration.description}</p>
            
            <div className="mt-3 space-y-2">
              <div className="flex items-center space-x-2 text-xs">
                <span className="text-text-muted">Setup:</span>
                <span className={getComplexityColor(integration.setupComplexity)}>
                  {integration.setupComplexity}
                </span>
              </div>
              
              <div className="flex flex-wrap gap-1">
                {integration.features.map((feature, index) => (
                  <span
                    key={index}
                    className="px-2 py-1 bg-surface-light text-xs text-text-primary rounded"
                  >
                    {feature}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          {isConnected ? (
            <>
              <button
                onClick={() => handleToggleIntegration(integration.integrationId)}
                className={`p-2 rounded-lg transition-colors ${
                  integration.isActive
                    ? 'bg-red-100 text-red-600 hover:bg-red-200'
                    : 'bg-green-100 text-green-600 hover:bg-green-200'
                }`}
              >
                {integration.isActive ? <X className="w-4 h-4" /> : <Check className="w-4 h-4" />}
              </button>
              <button className="p-2 text-text-muted hover:text-text-primary hover:bg-surface-light rounded-lg transition-colors">
                <Settings className="w-4 h-4" />
              </button>
            </>
          ) : (
            <button
              onClick={() => handleAddIntegration(integration)}
              className="btn-primary px-3 py-1 text-sm rounded-md flex items-center space-x-1"
            >
              <Plus className="w-3 h-3" />
              <span>Connect</span>
            </button>
          )}
        </div>
      </div>

      {isConnected && integration.isActive && (
        <div className="mt-4 pt-4 border-t border-border">
          <div className="flex items-center space-x-2 text-xs text-green-400">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            <span>Active and monitoring</span>
          </div>
        </div>
      )}
    </div>
  )

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-text-primary">Integrations</h1>
        <p className="text-text-secondary mt-1">
          Connect your favorite tools to enable cross-platform automation
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="card p-4">
          <div className="text-2xl font-bold text-text-primary">
            {integrations.filter(i => i.isActive).length}
          </div>
          <div className="text-sm text-text-secondary">Active Integrations</div>
        </div>
        <div className="card p-4">
          <div className="text-2xl font-bold text-text-primary">
            {integrations.length}
          </div>
          <div className="text-sm text-text-secondary">Total Connected</div>
        </div>
        <div className="card p-4">
          <div className="text-2xl font-bold text-text-primary">
            {availableIntegrations.length}
          </div>
          <div className="text-sm text-text-secondary">Available</div>
        </div>
      </div>

      {/* Connected Integrations */}
      <div>
        <h2 className="text-xl font-semibold text-text-primary mb-4">Connected Integrations</h2>
        {integrations.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {integrations.map((integration) => (
              <IntegrationCard
                key={integration.integrationId}
                integration={integration}
                isConnected={true}
              />
            ))}
          </div>
        ) : (
          <div className="card p-8 text-center">
            <p className="text-text-muted">No integrations connected yet</p>
            <p className="text-sm text-text-secondary mt-1">
              Connect your first integration below to get started
            </p>
          </div>
        )}
      </div>

      {/* Available Integrations */}
      <div>
        <h2 className="text-xl font-semibold text-text-primary mb-4">Available Integrations</h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {availableIntegrations.map((integration) => (
            <IntegrationCard
              key={integration.provider}
              integration={integration}
              isConnected={false}
            />
          ))}
        </div>
      </div>

      {/* Integration Help */}
      <div className="card p-6">
        <h3 className="text-lg font-semibold text-text-primary mb-3">Need Help?</h3>
        <div className="space-y-3">
          <div className="flex items-start space-x-3">
            <div className="w-2 h-2 bg-primary rounded-full mt-2" />
            <div>
              <p className="text-sm text-text-primary">Integration Setup Guide</p>
              <p className="text-xs text-text-secondary">Step-by-step instructions for each platform</p>
            </div>
          </div>
          <div className="flex items-start space-x-3">
            <div className="w-2 h-2 bg-primary rounded-full mt-2" />
            <div>
              <p className="text-sm text-text-primary">Troubleshooting</p>
              <p className="text-xs text-text-secondary">Common issues and solutions</p>
            </div>
          </div>
          <div className="flex items-start space-x-3">
            <div className="w-2 h-2 bg-primary rounded-full mt-2" />
            <div>
              <p className="text-sm text-text-primary">Custom Integrations</p>
              <p className="text-xs text-text-secondary">Build your own integrations with our API</p>
            </div>
          </div>
        </div>
        <button className="mt-4 text-sm text-primary hover:text-blue-400 transition-colors flex items-center space-x-1">
          <span>View Documentation</span>
          <ExternalLink className="w-3 h-3" />
        </button>
      </div>
    </div>
  )
}

export default Integrations