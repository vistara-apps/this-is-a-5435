import React, { useState } from 'react'
import { Plus, Play, Pause, Edit, Trash2, Clock, Zap } from 'lucide-react'
import WorkflowBuilder from '../components/WorkflowBuilder'
import StatusIndicator from '../components/StatusIndicator'

const Workflows = () => {
  const [workflows, setWorkflows] = useState([
    {
      workflowId: '1',
      name: 'Email Triage & Response',
      triggerEvent: 'new-email',
      status: 'active',
      description: 'Automatically categorize incoming emails and draft appropriate responses',
      steps: [
        { id: 1, title: 'Analyze Email Content', description: 'Extract sentiment and priority level' },
        { id: 2, title: 'Categorize Email', description: 'Sort into predefined categories' },
        { id: 3, title: 'Draft Response', description: 'Generate appropriate response based on content' },
        { id: 4, title: 'Schedule Send', description: 'Queue for review or send automatically' }
      ],
      createdAt: '2024-01-15',
      lastRun: '2 minutes ago',
      runCount: 156
    },
    {
      workflowId: '2',
      name: 'Meeting Follow-up',
      triggerEvent: 'meeting-end',
      status: 'active',
      description: 'Generate meeting summaries and action items automatically',
      steps: [
        { id: 1, title: 'Extract Meeting Notes', description: 'Parse transcript and notes' },
        { id: 2, title: 'Identify Action Items', description: 'Find tasks and assignments' },
        { id: 3, title: 'Generate Summary', description: 'Create comprehensive meeting summary' },
        { id: 4, title: 'Send to Participants', description: 'Distribute summary and action items' }
      ],
      createdAt: '2024-01-12',
      lastRun: '1 hour ago',
      runCount: 89
    },
    {
      workflowId: '3',
      name: 'Document Processing',
      triggerEvent: 'file-upload',
      status: 'draft',
      description: 'Process uploaded documents and extract key information',
      steps: [
        { id: 1, title: 'Scan Document', description: 'OCR and text extraction' },
        { id: 2, title: 'Extract Key Data', description: 'Find important information' },
        { id: 3, title: 'Create Summary', description: 'Generate document summary' }
      ],
      createdAt: '2024-01-10',
      lastRun: 'Never',
      runCount: 0
    }
  ])

  const [showBuilder, setShowBuilder] = useState(false)
  const [editingWorkflow, setEditingWorkflow] = useState(null)

  const handleToggleWorkflow = (workflow) => {
    setWorkflows(workflows.map(w => 
      w.workflowId === workflow.workflowId 
        ? { ...w, status: w.status === 'active' ? 'paused' : 'active' }
        : w
    ))
  }

  const handleEditWorkflow = (workflow) => {
    setEditingWorkflow(workflow)
    setShowBuilder(true)
  }

  const handleSaveWorkflow = (workflowData) => {
    if (editingWorkflow) {
      setWorkflows(workflows.map(w => 
        w.workflowId === editingWorkflow.workflowId
          ? { ...w, ...workflowData }
          : w
      ))
    } else {
      const newWorkflow = {
        workflowId: Date.now().toString(),
        ...workflowData,
        triggerEvent: 'manual',
        createdAt: new Date().toISOString().split('T')[0],
        lastRun: 'Never',
        runCount: 0
      }
      setWorkflows([...workflows, newWorkflow])
    }
    setShowBuilder(false)
    setEditingWorkflow(null)
  }

  const handleDeleteWorkflow = (workflowId) => {
    setWorkflows(workflows.filter(w => w.workflowId !== workflowId))
  }

  const WorkflowCard = ({ workflow }) => (
    <div className="card p-6 card-hover">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="flex items-center space-x-3 mb-2">
            <h3 className="text-lg font-semibold text-text-primary">{workflow.name}</h3>
            <StatusIndicator 
              status={workflow.status === 'active' ? 'success' : workflow.status === 'draft' ? 'neutral' : 'warning'} 
            />
          </div>
          <p className="text-sm text-text-secondary mb-4">{workflow.description}</p>
          
          <div className="flex items-center space-x-6 text-xs text-text-muted mb-4">
            <div className="flex items-center space-x-1">
              <Clock className="w-3 h-3" />
              <span>Last run: {workflow.lastRun}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Zap className="w-3 h-3" />
              <span>{workflow.runCount} executions</span>
            </div>
            <div>
              <span>{workflow.steps.length} steps</span>
            </div>
          </div>

          <div className="text-xs text-text-muted">
            Trigger: <span className="text-text-secondary">{workflow.triggerEvent}</span>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          <button
            onClick={() => handleToggleWorkflow(workflow)}
            className={`p-2 rounded-lg transition-colors ${
              workflow.status === 'active'
                ? 'bg-red-100 text-red-600 hover:bg-red-200'
                : 'bg-green-100 text-green-600 hover:bg-green-200'
            }`}
          >
            {workflow.status === 'active' ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
          </button>
          <button
            onClick={() => handleEditWorkflow(workflow)}
            className="p-2 text-text-muted hover:text-text-primary hover:bg-surface-light rounded-lg transition-colors"
          >
            <Edit className="w-4 h-4" />
          </button>
          <button
            onClick={() => handleDeleteWorkflow(workflow.workflowId)}
            className="p-2 text-text-muted hover:text-red-400 hover:bg-surface-light rounded-lg transition-colors"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  )

  if (showBuilder) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-text-primary">
              {editingWorkflow ? 'Edit Workflow' : 'Create Workflow'}
            </h1>
            <p className="text-text-secondary mt-1">
              {editingWorkflow ? 'Modify your existing workflow' : 'Build a new automated workflow'}
            </p>
          </div>
          <button
            onClick={() => {
              setShowBuilder(false)
              setEditingWorkflow(null)
            }}
            className="btn-secondary px-4 py-2 rounded-lg"
          >
            Back to Workflows
          </button>
        </div>

        <WorkflowBuilder
          workflow={editingWorkflow}
          onSave={handleSaveWorkflow}
          variant="list"
        />
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
        <div>
          <h1 className="text-3xl font-bold text-text-primary">Workflows</h1>
          <p className="text-text-secondary mt-1">
            Automate complex processes with AI-powered workflows
          </p>
        </div>
        <button
          onClick={() => setShowBuilder(true)}
          className="btn-primary px-4 py-2 rounded-lg flex items-center space-x-2"
        >
          <Plus className="w-4 h-4" />
          <span>Create Workflow</span>
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="card p-4">
          <div className="text-2xl font-bold text-text-primary">
            {workflows.filter(w => w.status === 'active').length}
          </div>
          <div className="text-sm text-text-secondary">Active Workflows</div>
        </div>
        <div className="card p-4">
          <div className="text-2xl font-bold text-text-primary">
            {workflows.reduce((sum, w) => sum + w.runCount, 0)}
          </div>
          <div className="text-sm text-text-secondary">Total Executions</div>
        </div>
        <div className="card p-4">
          <div className="text-2xl font-bold text-text-primary">
            {workflows.filter(w => w.status === 'draft').length}
          </div>
          <div className="text-sm text-text-secondary">Draft Workflows</div>
        </div>
      </div>

      {/* Workflows List */}
      <div className="space-y-4">
        {workflows.map((workflow) => (
          <WorkflowCard key={workflow.workflowId} workflow={workflow} />
        ))}
      </div>

      {workflows.length === 0 && (
        <div className="text-center py-12">
          <div className="text-text-muted mb-2">No workflows created yet</div>
          <button
            onClick={() => setShowBuilder(true)}
            className="text-primary hover:text-blue-400 transition-colors"
          >
            Create your first workflow
          </button>
        </div>
      )}
    </div>
  )
}

export default Workflows