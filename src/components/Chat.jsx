import { useState, useEffect, useRef } from 'react'
import { useTheme } from '../context/ThemeContext'

const Chat = ({ socket, currentUser }) => {
  const { theme } = useTheme()
  const [messages, setMessages] = useState([])
  const [inputMessage, setInputMessage] = useState('')
  const messagesEndRef = useRef(null)
  const username = currentUser // Use the logged-in user's name

  useEffect(() => {
    if (!socket) return

    const handleChatHistory = (history) => {
      setMessages(history)
    }

    const handleNewMessage = (message) => {
      setMessages(prev => [...prev, message])
    }

    socket.on('chat-history', handleChatHistory)
    socket.on('new-message', handleNewMessage)

    return () => {
      socket.off('chat-history', handleChatHistory)
      socket.off('new-message', handleNewMessage)
    }
  }, [socket])

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const sendMessage = () => {
    if (inputMessage.trim() && socket && username) {
      socket.emit('send-message', {
        username: username,
        text: inputMessage
      })
      setInputMessage('')
    }
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      sendMessage()
    }
  }

  if (!socket) {
    return (
      <div style={{
        background: 'white',
        border: '1px solid #e0e0e0',
        // borderRadius: '8px',
        padding: '40px',
        textAlign: 'center',
        color: '#666'
      }}>
        <p>Connecting...</p>
      </div>
    )
  }

  return (
    <div style={{
      background: theme.card,
      border: `1px solid ${theme.border}`,
      // borderRadius: '8px',
      padding: '24px',
      display: 'flex',
      flexDirection: 'column',
      height: '89.9vh',
      // 'calc(100vh - 0x)'
    }}>
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '16px',
        paddingBottom: '16px',
        borderBottom: `1px solid ${theme.border}`
      }}>
        <h2 style={{ color: theme.text, fontSize: '14px', fontWeight: 500, letterSpacing: '0.5px' }}>Chat</h2>
        <span style={{
          color: theme.textSecondary,
          fontSize: '12px',
          fontWeight: 400
        }}>
          {username}
        </span>
      </div>

      <div style={{
        flex: 1,
        overflowY: 'auto',
        marginBottom: '16px'
      }}>
        {messages.length === 0 && (
          <div style={{ textAlign: 'center', color: theme.textSecondary, fontSize: '13px', padding: '20px' }}>
            No messages yet. Start the conversation!
          </div>
        )}
        {messages.map((message) => (
          <div
            key={message.id}
            style={{
              marginBottom: '12px',
              padding: '12px',
              background: theme.hover,
              borderRadius: '4px',
              border: `1px solid ${theme.border}`
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '6px' }}>
              <span style={{ color: theme.text, fontWeight: 500, fontSize: '13px' }}>
                {message.username}
              </span>
              <span style={{ color: theme.textSecondary, fontSize: '11px' }}>
                {new Date(message.timestamp).toLocaleTimeString()}
              </span>
            </div>
            <div style={{ color: theme.textSecondary, wordBreak: 'break-word', fontSize: '14px', lineHeight: '1.5' }}>
              {message.text}
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

          <div style={{ display: 'flex', gap: '8px', paddingTop: '16px', borderTop: `1px solid ${theme.border}` }}>
        <input
          type="text"
          value={inputMessage}
          onChange={(e) => setInputMessage(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Type a message..."
          style={{
            flex: 1,
            padding: '10px 12px',
            borderRadius: '4px',
            border: `1px solid ${theme.border}`,
            fontSize: '14px',
            fontFamily: 'inherit',
            background: theme.hover,
            color: theme.text
          }}
        />
        <button
          onClick={sendMessage}
          disabled={!inputMessage.trim()}
          style={{
            padding: '10px 20px',
            background: theme.hover,
            color: theme.text,
            border: 'none',
            borderRadius: '4px',
            cursor: inputMessage.trim() ? 'pointer' : 'not-allowed',
            fontSize: '14px',
            fontWeight: 500,
            // opacity: inputMessage.trim() ? 1 : 0.3,
            transition: 'opacity 0.2s'
          }}
        >
          Send
        </button>
      </div>
    </div>
  )
}

export default Chat

