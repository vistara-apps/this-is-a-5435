import React, { useState } from 'react'
import { Plus, Filter, Search } from 'lucide-react'
import AgentCard from '../components/AgentCard'

const Agents = () => {
  const [agents, setAgents] = useState([
    {
      agentId: '1',
      name: 'Email Assistant',
      role: 'Communication Manager',
      status: 'active',
      goals: 'Automatically sort, prioritize, and draft responses to incoming emails based on urgency and content analysis',
      skills: ['email-processing', 'text-generation', 'priority-detection', 'sentiment-analysis'],
      triggers: ['new-email', 'high-priority-detection'],
      recentActivity: '2 minutes ago'
    },
    {
      agentId: '2',
      name: 'Meeting Scheduler',
      role: 'Calendar Coordinator',
      status: 'busy',
      goals: 'Schedule meetings based on team availability, preferences, and meeting importance while avoiding conflicts',
      skills: ['calendar-integration', 'scheduling', 'conflict-resolution', 'time-optimization'],
      triggers: ['meeting-request', 'calendar-update'],
      recentActivity: '5 minutes ago'
    },
    {
      agentId: '3',
      name: 'Document Analyzer',
      role: 'Content Specialist',
      status: 'inactive',
      goals: 'Extract insights, summaries, and key information from uploaded documents and research materials',
      skills: ['document-processing', 'summarization', 'data-extraction', 'research-analysis'],
      triggers: ['file-upload', 'document-request'],
      recentActivity: '1 hour ago'
    },
    {
      agentId: '4',
      name: 'Project Tracker',
      role: 'Project Manager',
      status: 'active',
      goals: 'Monitor project progress, identify bottlenecks, and provide status updates to stakeholders',
      skills: ['project-management', 'progress-tracking', 'bottleneck-detection', 'reporting'],
      triggers: ['task-completion', 'deadline-approaching'],
      recentActivity: '15 minutes ago'
    },
    {
      agentId: '5',
      name: 'Customer Support',
      role: 'Support Specialist',
      status: 'active',
      goals: 'Provide first-line customer support, route complex issues, and maintain customer satisfaction',
      skills: ['customer-service', 'issue-routing', 'knowledge-base-search', 'escalation-management'],
      triggers: ['customer-inquiry', 'support-ticket'],
      recentActivity: '3 minutes ago'
    },
    {
      agentId: '6',
      name: 'Code Reviewer',
      role: 'Development Assistant',
      status: 'inactive',
      goals: 'Review code changes, suggest improvements, and ensure code quality standards are met',
      skills: ['code-analysis', 'quality-assurance', 'security-review', 'best-practices'],
      triggers: ['pull-request', 'code-commit'],
      recentActivity: '2 hours ago'
    }
  ])

  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatus, setFilterStatus] = useState('all')
  const [showCreateModal, setShowCreateModal] = useState(false)

  const filteredAgents = agents.filter(agent => {
    const matchesSearch = agent.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         agent.role.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = filterStatus === 'all' || agent.status === filterStatus
    return matchesSearch && matchesStatus
  })

  const handleToggleAgent = (agent) => {
    setAgents(agents.map(a => 
      a.agentId === agent.agentId 
        ? { ...a, status: a.status === 'active' ? 'inactive' : 'active' }
        : a
    ))
  }

  const CreateAgentModal = () => {
    const [newAgent, setNewAgent] = useState({
      name: '',
      role: '',
      goals: '',
      skills: [],
      triggers: []
    })

    const handleSubmit = (e) => {
      e.preventDefault()
      const agent = {
        agentId: Date.now().toString(),
        ...newAgent,
        status: 'inactive',
        recentActivity: 'Just created'
      }
      setAgents([...agents, agent])
      setShowCreateModal(false)
      setNewAgent({ name: '', role: '', goals: '', skills: [], triggers: [] })
    }

    if (!showCreateModal) return null

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <div className="bg-surface rounded-lg p-6 w-full max-w-2xl mx-4">
          <h2 className="text-xl font-semibold text-text-primary mb-4">Create New Agent</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-text-primary mb-1">Agent Name</label>
              <input
                type="text"
                required
                value={newAgent.name}
                onChange={(e) => setNewAgent({ ...newAgent, name: e.target.value })}
                className="w-full px-3 py-2 input-field rounded-md"
                placeholder="e.g., Sales Assistant"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-text-primary mb-1">Role</label>
              <input
                type="text"
                required
                value={newAgent.role}
                onChange={(e) => setNewAgent({ ...newAgent, role: e.target.value })}
                className="w-full px-3 py-2 input-field rounded-md"
                placeholder="e.g., Lead Qualification Specialist"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-text-primary mb-1">Primary Goals</label>
              <textarea
                required
                value={newAgent.goals}
                onChange={(e) => setNewAgent({ ...newAgent, goals: e.target.value })}
                className="w-full px-3 py-2 input-field rounded-md"
                rows="3"
                placeholder="Describe what this agent should accomplish..."
              />
            </div>
            <div className="flex justify-end space-x-3">
              <button
                type="button"
                onClick={() => setShowCreateModal(false)}
                className="px-4 py-2 btn-secondary rounded-md"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 btn-primary rounded-md"
              >
                Create Agent
              </button>
            </div>
          </form>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
        <div>
          <h1 className="text-3xl font-bold text-text-primary">AI Agents</h1>
          <p className="text-text-secondary mt-1">
            Manage your AI team members and their capabilities
          </p>
        </div>
        <button
          onClick={() => setShowCreateModal(true)}
          className="btn-primary px-4 py-2 rounded-lg flex items-center space-x-2"
        >
          <Plus className="w-4 h-4" />
          <span>Create Agent</span>
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-text-muted" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search agents..."
            className="w-full pl-10 pr-4 py-2 input-field rounded-lg"
          />
        </div>
        <div className="flex items-center space-x-2">
          <Filter className="w-4 h-4 text-text-muted" />
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="px-3 py-2 input-field rounded-lg"
          >
            <option value="all">All Status</option>
            <option value="active">Active</option>
            <option value="busy">Busy</option>
            <option value="inactive">Inactive</option>
          </select>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="card p-4">
          <div className="text-2xl font-bold text-text-primary">
            {agents.filter(a => a.status === 'active').length}
          </div>
          <div className="text-sm text-text-secondary">Active Agents</div>
        </div>
        <div className="card p-4">
          <div className="text-2xl font-bold text-text-primary">
            {agents.filter(a => a.status === 'busy').length}
          </div>
          <div className="text-sm text-text-secondary">Currently Busy</div>
        </div>
        <div className="card p-4">
          <div className="text-2xl font-bold text-text-primary">
            {agents.length}
          </div>
          <div className="text-sm text-text-secondary">Total Agents</div>
        </div>
      </div>

      {/* Agents Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredAgents.map((agent) => (
          <AgentCard
            key={agent.agentId}
            agent={agent}
            onToggle={handleToggleAgent}
            onEdit={(agent) => console.log('Edit agent:', agent)}
            onView={(agent) => console.log('View agent:', agent)}
          />
        ))}
      </div>

      {filteredAgents.length === 0 && (
        <div className="text-center py-12">
          <div className="text-text-muted mb-2">No agents found</div>
          <button
            onClick={() => setShowCreateModal(true)}
            className="text-primary hover:text-blue-400 transition-colors"
          >
            Create your first agent
          </button>
        </div>
      )}

      <CreateAgentModal />
    </div>
  )
}

export default Agents