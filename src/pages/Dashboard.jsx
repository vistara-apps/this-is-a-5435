import React, { useState, useEffect } from 'react'
import { Bot, Workflow, Zap, TrendingUp, Clock, AlertCircle } from 'lucide-react'
import AgentCard from '../components/AgentCard'
import StatusIndicator from '../components/StatusIndicator'

const Dashboard = () => {
  const [stats, setStats] = useState({
    activeAgents: 0,
    totalWorkflows: 0,
    tasksCompleted: 0,
    timeInHours: 0
  })

  const [recentAgents, setRecentAgents] = useState([])
  const [recentActivity, setRecentActivity] = useState([])

  useEffect(() => {
    // Simulate loading data
    setStats({
      activeAgents: 12,
      totalWorkflows: 8,
      tasksCompleted: 156,
      timeInHours: 42
    })

    setRecentAgents([
      {
        agentId: '1',
        name: 'Email Assistant',
        role: 'Communication Manager',
        status: 'active',
        goals: 'Automatically sort, prioritize, and draft responses to incoming emails',
        skills: ['email-processing', 'text-generation', 'priority-detection'],
        recentActivity: '2 minutes ago'
      },
      {
        agentId: '2',
        name: 'Meeting Scheduler',
        role: 'Calendar Coordinator',
        status: 'busy',
        goals: 'Schedule meetings based on team availability and preferences',
        skills: ['calendar-integration', 'scheduling', 'conflict-resolution'],
        recentActivity: '5 minutes ago'
      },
      {
        agentId: '3',
        name: 'Document Analyzer',
        role: 'Content Specialist',
        status: 'inactive',
        goals: 'Extract insights and summaries from uploaded documents',
        skills: ['document-processing', 'summarization', 'data-extraction'],
        recentActivity: '1 hour ago'
      }
    ])

    setRecentActivity([
      {
        id: '1',
        type: 'task_completed',
        agent: 'Email Assistant',
        description: 'Processed 15 emails and drafted 3 responses',
        time: '2 minutes ago',
        status: 'success'
      },
      {
        id: '2',
        type: 'workflow_started',
        agent: 'Meeting Scheduler',
        description: 'Started quarterly planning meeting coordination',
        time: '5 minutes ago',
        status: 'neutral'
      },
      {
        id: '3',
        type: 'integration_connected',
        agent: 'System',
        description: 'Connected to Slack workspace',
        time: '10 minutes ago',
        status: 'success'
      },
      {
        id: '4',
        type: 'error',
        agent: 'Document Analyzer',
        description: 'Failed to process document: access denied',
        time: '1 hour ago',
        status: 'error'
      }
    ])
  }, [])

  const StatCard = ({ icon: Icon, title, value, subtitle, trend }) => (
    <div className="card p-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-text-secondary">{title}</p>
          <p className="text-2xl font-bold text-text-primary mt-1">{value}</p>
          {subtitle && (
            <p className="text-xs text-text-muted mt-1">{subtitle}</p>
          )}
        </div>
        <div className="w-12 h-12 bg-primary bg-opacity-10 rounded-lg flex items-center justify-center">
          <Icon className="w-6 h-6 text-primary" />
        </div>
      </div>
      {trend && (
        <div className="flex items-center mt-4 text-sm">
          <TrendingUp className="w-4 h-4 text-green-500 mr-1" />
          <span className="text-green-500">+{trend}%</span>
          <span className="text-text-muted ml-1">vs last week</span>
        </div>
      )}
    </div>
  )

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-text-primary">Dashboard</h1>
        <p className="text-text-secondary mt-1">
          Monitor your AI agents and workflow automation
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          icon={Bot}
          title="Active Agents"
          value={stats.activeAgents}
          subtitle="3 currently processing"
          trend={15}
        />
        <StatCard
          icon={Workflow}
          title="Total Workflows"
          value={stats.totalWorkflows}
          subtitle="2 scheduled to run"
          trend={8}
        />
        <StatCard
          icon={Zap}
          title="Tasks Completed"
          value={stats.tasksCompleted}
          subtitle="Today"
          trend={22}
        />
        <StatCard
          icon={Clock}
          title="Time Saved"
          value={`${stats.timeInHours}h`}
          subtitle="This week"
          trend={18}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Agents */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold text-text-primary">Recent Agents</h2>
            <button className="text-sm text-primary hover:text-blue-400 transition-colors">
              View all
            </button>
          </div>
          <div className="space-y-4">
            {recentAgents.map((agent) => (
              <AgentCard
                key={agent.agentId}
                agent={agent}
                variant="compact"
              />
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold text-text-primary">Recent Activity</h2>
            <button className="text-sm text-primary hover:text-blue-400 transition-colors">
              View all
            </button>
          </div>
          <div className="card p-4 space-y-4">
            {recentActivity.map((activity) => (
              <div key={activity.id} className="flex items-start space-x-3">
                <StatusIndicator status={activity.status} variant="dot" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-text-primary">
                    <span className="font-medium">{activity.agent}</span> {activity.description}
                  </p>
                  <p className="text-xs text-text-muted mt-1">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="card p-6">
        <h2 className="text-xl font-semibold text-text-primary mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button className="p-4 text-left border border-border rounded-lg hover:border-primary transition-colors">
            <Bot className="w-6 h-6 text-primary mb-2" />
            <h3 className="font-medium text-text-primary">Create New Agent</h3>
            <p className="text-sm text-text-secondary mt-1">Set up a new AI agent for your team</p>
          </button>
          <button className="p-4 text-left border border-border rounded-lg hover:border-primary transition-colors">
            <Workflow className="w-6 h-6 text-primary mb-2" />
            <h3 className="font-medium text-text-primary">Build Workflow</h3>
            <p className="text-sm text-text-secondary mt-1">Automate complex processes</p>
          </button>
          <button className="p-4 text-left border border-border rounded-lg hover:border-primary transition-colors">
            <AlertCircle className="w-6 h-6 text-primary mb-2" />
            <h3 className="font-medium text-text-primary">View Alerts</h3>
            <p className="text-sm text-text-secondary mt-1">Check system notifications</p>
          </button>
        </div>
      </div>
    </div>
  )
}

export default Dashboard