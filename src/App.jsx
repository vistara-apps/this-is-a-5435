import React, { useState } from 'react'
import AppShell from './components/AppShell'
import Dashboard from './pages/Dashboard'
import Agents from './pages/Agents'
import Workflows from './pages/Workflows'
import Integrations from './pages/Integrations'
import Chat from './pages/Chat'

function App() {
  const [currentPage, setCurrentPage] = useState('dashboard')
  const [user] = useState({
    userId: '1',
    name: 'Alex Chen',
    email: 'alex@company.com',
    subscriptionTier: 'pro'
  })

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard />
      case 'agents':
        return <Agents />
      case 'workflows':
        return <Workflows />
      case 'integrations':
        return <Integrations />
      case 'chat':
        return <Chat />
      default:
        return <Dashboard />
    }
  }

  return (
    <AppShell 
      currentPage={currentPage} 
      onPageChange={setCurrentPage}
      user={user}
    >
      {renderPage()}
    </AppShell>
  )
}

export default App