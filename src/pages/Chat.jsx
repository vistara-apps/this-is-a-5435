import React, { useState, useEffect, useRef } from 'react'
import { Bot, User, Send, Paperclip } from 'lucide-react'
import ChatInput from '../components/ChatInput'

const Chat = () => {
  const [messages, setMessages] = useState([
    {
      id: '1',
      type: 'bot',
      agent: 'AgentFlow Assistant',
      content: 'Hello! I can help you manage your agents, create workflows, or answer questions about your team\'s automation. What would you like to do today?',
      timestamp: new Date(Date.now() - 300000),
      avatar: '🤖'
    },
    {
      id: '2',
      type: 'user',
      content: 'Can you show me a summary of my most active agents?',
      timestamp: new Date(Date.now() - 240000)
    },
    {
      id: '3',
      type: 'bot',
      agent: 'AgentFlow Assistant',
      content: 'Here\'s a summary of your most active agents:\n\n**Email Assistant** - Currently processing 15 emails\n- Status: Active\n- Skills: Email processing, Text generation\n- Last activity: 2 minutes ago\n\n**Meeting Scheduler** - Working on Q4 planning\n- Status: Busy\n- Skills: Calendar integration, Scheduling\n- Last activity: 5 minutes ago\n\n**Project Tracker** - Monitoring 3 active projects\n- Status: Active\n- Skills: Progress tracking, Reporting\n- Last activity: 15 minutes ago\n\nWould you like me to provide more details about any specific agent?',
      timestamp: new Date(Date.now() - 180000),
      avatar: '🤖'
    }
  ])

  const [availableAgents] = useState([
    { id: '1', name: 'Email Assistant', status: 'active', avatar: '📧' },
    { id: '2', name: 'Meeting Scheduler', status: 'busy', avatar: '📅' },
    { id: '3', name: 'Document Analyzer', status: 'inactive', avatar: '📄' },
    { id: '4', name: 'Project Tracker', status: 'active', avatar: '📊' }
  ])

  const [activeAgent, setActiveAgent] = useState(null)
  const messagesEndRef = useRef(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSendMessage = (content) => {
    const userMessage = {
      id: Date.now().toString(),
      type: 'user',
      content,
      timestamp: new Date()
    }

    setMessages(prev => [...prev, userMessage])

    // Simulate AI response
    setTimeout(() => {
      const botResponse = {
        id: (Date.now() + 1).toString(),
        type: 'bot',
        agent: activeAgent ? activeAgent.name : 'AgentFlow Assistant',
        content: generateResponse(content),
        timestamp: new Date(),
        avatar: activeAgent ? activeAgent.avatar : '🤖'
      }
      setMessages(prev => [...prev, botResponse])
    }, 1000)
  }

  const generateResponse = (userInput) => {
    const input = userInput.toLowerCase()
    
    if (input.includes('agent') && input.includes('create')) {
      return 'I can help you create a new agent! To get started, I\'ll need to know:\n\n1. What should the agent be called?\n2. What role will it serve?\n3. What are its primary goals?\n4. What skills should it have?\n\nYou can also navigate to the Agents page to use the visual agent creator.'
    }
    
    if (input.includes('workflow')) {
      return 'I can help you with workflows! Here are some things I can do:\n\n• **Create new workflows** - Build automated processes\n• **Modify existing workflows** - Update or optimize current workflows\n• **Trigger workflows** - Run workflows manually\n• **Monitor workflow performance** - Check execution history\n\nWhat specific workflow task would you like help with?'
    }
    
    if (input.includes('integration')) {
      return 'I can help you manage integrations! Currently you have:\n\n✅ **Google Workspace** - Active\n✅ **Slack** - Active\n❌ **Jira** - Not connected\n\nWould you like me to help you connect a new integration or configure an existing one?'
    }
    
    if (input.includes('help') || input.includes('what can you do')) {
      return 'I can help you with many tasks! Here are my main capabilities:\n\n🤖 **Agent Management**\n• Create, configure, and monitor AI agents\n• Start/stop agents and check their status\n\n⚡ **Workflow Automation**\n• Build and modify automated workflows\n• Trigger workflows and monitor performance\n\n🔗 **Integrations**\n• Connect and manage external services\n• Configure integration settings\n\n📊 **Analytics & Reporting**\n• View performance metrics\n• Generate usage reports\n\nWhat would you like to do?'
    }
    
    return 'I understand you\'re asking about: "' + userInput + '"\n\nI\'m here to help with agent management, workflow automation, and integrations. Could you provide more specific details about what you\'d like to accomplish?'
  }

  const formatTimestamp = (timestamp) => {
    const now = new Date()
    const diff = now - timestamp
    
    if (diff < 60000) return 'Just now'
    if (diff < 3600000) return `${Math.floor(diff / 60000)}m ago`
    if (diff < 86400000) return `${Math.floor(diff / 3600000)}h ago`
    return timestamp.toLocaleDateString()
  }

  const MessageBubble = ({ message }) => (
    <div className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'} mb-4`}>
      <div className={`flex max-w-3xl ${message.type === 'user' ? 'flex-row-reverse' : 'flex-row'} space-x-3`}>
        <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
          message.type === 'user' 
            ? 'bg-primary text-white' 
            : 'bg-surface-light text-text-primary'
        }`}>
          {message.type === 'user' ? (
            <User className="w-4 h-4" />
          ) : (
            <span className="text-sm">{message.avatar}</span>
          )}
        </div>
        
        <div className={`${message.type === 'user' ? 'mr-3' : 'ml-3'}`}>
          {message.type === 'bot' && (
            <div className="text-xs text-text-muted mb-1">{message.agent}</div>
          )}
          <div className={`px-4 py-3 rounded-lg ${
            message.type === 'user'
              ? 'bg-primary text-white'
              : 'bg-surface border border-border text-text-primary'
          }`}>
            <div className="whitespace-pre-wrap text-sm">{message.content}</div>
          </div>
          <div className="text-xs text-text-muted mt-1">
            {formatTimestamp(message.timestamp)}
          </div>
        </div>
      </div>
    </div>
  )

  return (
    <div className="flex h-[calc(100vh-7rem)]">
      {/* Sidebar - Available Agents */}
      <div className="w-64 bg-surface border-r border-border flex flex-col">
        <div className="p-4 border-b border-border">
          <h2 className="text-lg font-semibold text-text-primary">Team Chat</h2>
          <p className="text-sm text-text-secondary">Talk to your AI agents</p>
        </div>

        <div className="flex-1 overflow-y-auto p-4">
          <div className="mb-4">
            <h3 className="text-sm font-medium text-text-primary mb-2">Available Agents</h3>
            <div className="space-y-2">
              <button
                onClick={() => setActiveAgent(null)}
                className={`w-full flex items-center space-x-3 p-3 rounded-lg text-left transition-colors ${
                  !activeAgent
                    ? 'bg-primary text-white'
                    : 'text-text-primary hover:bg-surface-light'
                }`}
              >
                <div className="w-6 h-6 bg-accent rounded-full flex items-center justify-center">
                  <span className="text-sm">🤖</span>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium">AgentFlow Assistant</div>
                  <div className="text-xs opacity-75">General help & management</div>
                </div>
              </button>

              {availableAgents.map((agent) => (
                <button
                  key={agent.id}
                  onClick={() => setActiveAgent(agent)}
                  className={`w-full flex items-center space-x-3 p-3 rounded-lg text-left transition-colors ${
                    activeAgent?.id === agent.id
                      ? 'bg-primary text-white'
                      : 'text-text-primary hover:bg-surface-light'
                  }`}
                >
                  <div className="w-6 h-6 bg-surface-light rounded-full flex items-center justify-center">
                    <span className="text-sm">{agent.avatar}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium">{agent.name}</div>
                    <div className="text-xs opacity-75 capitalize">{agent.status}</div>
                  </div>
                  <div className={`w-2 h-2 rounded-full ${
                    agent.status === 'active' ? 'bg-green-500' :
                    agent.status === 'busy' ? 'bg-yellow-500' : 'bg-gray-500'
                  }`} />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col">
        {/* Chat Header */}
        <div className="p-4 border-b border-border bg-surface">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
              <span className="text-sm text-white">
                {activeAgent ? activeAgent.avatar : '🤖'}
              </span>
            </div>
            <div>
              <h3 className="font-medium text-text-primary">
                {activeAgent ? activeAgent.name : 'AgentFlow Assistant'}
              </h3>
              <p className="text-sm text-text-secondary">
                {activeAgent 
                  ? `Agent status: ${activeAgent.status}`
                  : 'Your AI assistant for managing workflows and agents'
                }
              </p>
            </div>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((message) => (
            <MessageBubble key={message.id} message={message} />
          ))}
          <div ref={messagesEndRef} />
        </div>

        {/* Message Input */}
        <div className="p-4 border-t border-border bg-surface">
          <ChatInput
            onSend={handleSendMessage}
            variant="withAttach"
            placeholder={`Message ${activeAgent ? activeAgent.name : 'AgentFlow Assistant'}...`}
          />
        </div>
      </div>
    </div>
  )
}

export default Chat