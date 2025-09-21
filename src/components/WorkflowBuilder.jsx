import React, { useState } from 'react'
import { Plus, ArrowRight, Settings, Play, Save } from 'lucide-react'

const WorkflowBuilder = ({ workflow, onSave, variant = 'canvas' }) => {
  const [steps, setSteps] = useState(workflow?.steps || [])
  const [workflowName, setWorkflowName] = useState(workflow?.name || '')

  const addStep = () => {
    const newStep = {
      id: Date.now(),
      type: 'action',
      title: 'New Step',
      description: '',
      agentId: null,
      config: {}
    }
    setSteps([...steps, newStep])
  }

  const updateStep = (stepId, updates) => {
    setSteps(steps.map(step => 
      step.id === stepId ? { ...step, ...updates } : step
    ))
  }

  const removeStep = (stepId) => {
    setSteps(steps.filter(step => step.id !== stepId))
  }

  const handleSave = () => {
    const workflowData = {
      name: workflowName,
      steps,
      status: 'draft'
    }
    onSave?.(workflowData)
  }

  if (variant === 'list') {
    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <input
            type="text"
            value={workflowName}
            onChange={(e) => setWorkflowName(e.target.value)}
            placeholder="Workflow name"
            className="text-xl font-semibold bg-transparent border-none text-text-primary focus:outline-none focus:ring-0"
          />
          <div className="flex space-x-2">
            <button className="btn-secondary px-3 py-1 text-sm rounded-md">
              <Play className="w-4 h-4 mr-1" />
              Test
            </button>
            <button onClick={handleSave} className="btn-primary px-3 py-1 text-sm rounded-md">
              <Save className="w-4 h-4 mr-1" />
              Save
            </button>
          </div>
        </div>

        <div className="space-y-3">
          {steps.map((step, index) => (
            <div key={step.id} className="flex items-center space-x-3">
              <div className="flex-shrink-0 w-6 h-6 bg-primary rounded-full flex items-center justify-center text-white text-xs font-medium">
                {index + 1}
              </div>
              <div className="flex-1 card p-3">
                <input
                  type="text"
                  value={step.title}
                  onChange={(e) => updateStep(step.id, { title: e.target.value })}
                  className="font-medium bg-transparent border-none text-text-primary focus:outline-none focus:ring-0 w-full"
                />
                <textarea
                  value={step.description}
                  onChange={(e) => updateStep(step.id, { description: e.target.value })}
                  placeholder="Describe what this step should do..."
                  className="w-full mt-1 text-sm bg-transparent border-none text-text-secondary focus:outline-none focus:ring-0 resize-none"
                  rows="2"
                />
              </div>
              <button
                onClick={() => removeStep(step.id)}
                className="text-text-muted hover:text-red-400 transition-colors"
              >
                ×
              </button>
            </div>
          ))}
        </div>

        <button
          onClick={addStep}
          className="w-full p-3 border-2 border-dashed border-border hover:border-primary text-text-muted hover:text-primary transition-colors rounded-lg flex items-center justify-center space-x-2"
        >
          <Plus className="w-4 h-4" />
          <span>Add Step</span>
        </button>
      </div>
    )
  }

  return (
    <div className="bg-surface-light rounded-lg p-6 min-h-96">
      <div className="flex items-center justify-between mb-6">
        <input
          type="text"
          value={workflowName}
          onChange={(e) => setWorkflowName(e.target.value)}
          placeholder="Workflow name"
          className="text-xl font-semibold bg-transparent border-none text-text-primary focus:outline-none focus:ring-0"
        />
        <div className="flex space-x-2">
          <button className="btn-secondary px-3 py-1 text-sm rounded-md">
            <Play className="w-4 h-4 mr-1" />
            Test Run
          </button>
          <button onClick={handleSave} className="btn-primary px-3 py-1 text-sm rounded-md">
            <Save className="w-4 h-4 mr-1" />
            Save Workflow
          </button>
        </div>
      </div>

      <div className="flex items-center space-x-4 overflow-x-auto pb-4">
        {steps.map((step, index) => (
          <React.Fragment key={step.id}>
            <div className="flex-shrink-0 w-48 bg-surface border border-border rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs text-text-muted">Step {index + 1}</span>
                <button
                  onClick={() => removeStep(step.id)}
                  className="text-text-muted hover:text-red-400 transition-colors"
                >
                  <Settings className="w-3 h-3" />
                </button>
              </div>
              <input
                type="text"
                value={step.title}
                onChange={(e) => updateStep(step.id, { title: e.target.value })}
                className="w-full font-medium bg-transparent border-none text-text-primary focus:outline-none focus:ring-0 text-sm"
              />
              <textarea
                value={step.description}
                onChange={(e) => updateStep(step.id, { description: e.target.value })}
                placeholder="What should this step do?"
                className="w-full mt-2 text-xs bg-transparent border-none text-text-secondary focus:outline-none focus:ring-0 resize-none"
                rows="3"
              />
            </div>
            {index < steps.length - 1 && (
              <ArrowRight className="flex-shrink-0 w-6 h-6 text-text-muted" />
            )}
          </React.Fragment>
        ))}
        
        <button
          onClick={addStep}
          className="flex-shrink-0 w-48 h-32 border-2 border-dashed border-border hover:border-primary text-text-muted hover:text-primary transition-colors rounded-lg flex items-center justify-center"
        >
          <Plus className="w-6 h-6" />
        </button>
      </div>
    </div>
  )
}

export default WorkflowBuilder