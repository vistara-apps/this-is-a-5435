import React, { useState } from 'react'
import { Send, Paperclip, Mic } from 'lucide-react'

const ChatInput = ({ onSend, variant = 'simple', placeholder = "Type a message..." }) => {
  const [message, setMessage] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (message.trim()) {
      onSend(message.trim())
      setMessage('')
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex items-end space-x-2">
      <div className="flex-1 min-w-0">
        <div className="relative">
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder={placeholder}
            rows="1"
            className="w-full px-4 py-3 input-field rounded-lg resize-none focus:outline-none"
            style={{ minHeight: '48px', maxHeight: '120px' }}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault()
                handleSubmit(e)
              }
            }}
          />
          {variant === 'withAttach' && (
            <div className="absolute right-3 bottom-3 flex items-center space-x-2">
              <button
                type="button"
                className="p-1 text-text-muted hover:text-text-primary transition-colors"
              >
                <Paperclip className="w-4 h-4" />
              </button>
              <button
                type="button"
                className="p-1 text-text-muted hover:text-text-primary transition-colors"
              >
                <Mic className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>
      <button
        type="submit"
        disabled={!message.trim()}
        className="p-3 btn-primary rounded-lg disabled:opacity-50 disabled:cursor-not-allowed"
      >
        <Send className="w-4 h-4" />
      </button>
    </form>
  )
}

export default ChatInput