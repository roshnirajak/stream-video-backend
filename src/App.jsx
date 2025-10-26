import { useState, useEffect } from 'react'
import { io } from 'socket.io-client'
import { useTheme } from './context/ThemeContext'
import Login from './components/Login'
import VideoPlayer from './components/VideoPlayer'
import Chat from './components/Chat'
import ThemeSelector from './components/ThemeSelector'
import './index.css'

function App() {
  const { theme } = useTheme()
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [currentUser, setCurrentUser] = useState(null)
  const [videos, setVideos] = useState([])
  const [selectedVideo, setSelectedVideo] = useState(null)
  const [error, setError] = useState(null)
  const [socket, setSocket] = useState(null)

  useEffect(() => {
    // Only fetch videos and create socket if authenticated
    if (!isAuthenticated) return

    fetchVideos()
    
    // Create socket connection
    const backendUrl = import.meta.env.VITE_BACKEND_URL || window.location.origin
    const newSocket = io(backendUrl)
    
    newSocket.on('connect', () => {
      console.log('Socket connected:', newSocket.id)
    })
    
    newSocket.on('disconnect', () => {
      console.log('Socket disconnected')
    })
    
    setSocket(newSocket)
    
    return () => {
      newSocket.close()
    }
  }, [isAuthenticated])

  const handleLogin = (username) => {
    setCurrentUser(username)
    setIsAuthenticated(true)
  }

  const handleLogout = () => {
    setIsAuthenticated(false)
    setCurrentUser(null)
    if (socket) {
      socket.close()
      setSocket(null)
    }
  }

  // Show login page if not authenticated
  if (!isAuthenticated) {
    return <Login onLogin={handleLogin} />
  }

  const fetchVideos = async () => {
    try {
      // Use environment variable if set (for production), otherwise use relative path (dev proxy)
      const backendUrl = import.meta.env.VITE_BACKEND_URL || ''
      const apiUrl = backendUrl ? `${backendUrl}/api/videos` : '/api/videos'
      console.log('Fetching videos from:', apiUrl)
      const response = await fetch(apiUrl)
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }
      const data = await response.json()
      console.log('Received videos:', data)
      setVideos(data)
      if (data.length > 0 && !selectedVideo) {
        setSelectedVideo(data[0])
      }
    } catch (err) {
      console.error('Error fetching videos:', err)
      const backendUrl = import.meta.env.VITE_BACKEND_URL || 'http://localhost:3000'
      setError(`Failed to fetch videos. Make sure the backend is running on ${backendUrl}. Error: ${err.message}`)
    }
  }

  return (
    <div className="app-container" style={{ 
      background: theme.background, 
      color: theme.text,
      minHeight: '100vh'
    }}>
      <div className="app-header" style={{ 
        background: theme.card, 
        border: `1px solid ${theme.border}`,
        color: theme.text
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>
          <h1 style={{ color: theme.text }}>Through the Keyhole</h1>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <ThemeSelector />
            <span style={{ color: theme.textSecondary, fontSize: '14px', fontWeight: 400 }}>
              {currentUser}
            </span>
            <button 
              onClick={handleLogout}
              style={{
                padding: '6px 16px',
                background: 'transparent',
                color: theme.textSecondary,
                border: `1px solid ${theme.border}`,
                // borderRadius: '4px',
                cursor: 'pointer',
                fontSize: '13px',
                fontWeight: 400,
                transition: 'all 0.2s ease'
              }}
              onMouseOver={(e) => {
                e.target.style.borderColor = theme.primary
                e.target.style.color = theme.primary
              }}
              onMouseOut={(e) => {
                e.target.style.borderColor = theme.border
                e.target.style.color = theme.textSecondary
              }}
            >
              Logout
            </button>
          </div>
        </div>
      </div>

      {error && (
        <div style={{
          background: '#ffeaea',
          color: '#c41e3a',
          padding: '12px 16px',
          // borderRadius: '4px',
          marginBottom: '24px',
          border: '1px solid #ffcdd2',
          fontSize: '14px'
        }}>
          {error}
        </div>
      )}

      <div className="main-content" style={{ gridTemplateColumns: '1fr 320px' }}>
        <VideoPlayer 
          video={selectedVideo} 
          videos={videos}
          onSelectVideo={setSelectedVideo}
          socket={socket}
        />
        <Chat socket={socket} currentUser={currentUser} />
      </div>
    </div>
  )
}

export default App

