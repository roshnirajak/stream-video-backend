import { useState, useEffect, useRef } from 'react'
import { useTheme } from '../context/ThemeContext'

const VideoPlayer = ({ video, videos, onSelectVideo, socket }) => {
  const { theme } = useTheme()
  const videoRef = useRef(null)
  const [videoSrc, setVideoSrc] = useState(null)
  const isReceivingRemoteEvent = useRef(false)

  // Debug: log socket connection status
  useEffect(() => {
    if (socket) {
      console.log('VideoPlayer: Socket connected:', socket.connected, 'ID:', socket.id)
      socket.on('connect', () => {
        console.log('VideoPlayer: Socket connected event')
      })
    }
  }, [socket])

  useEffect(() => {
    if (video) {
      const backendUrl = import.meta.env.VITE_BACKEND_URL || ''
      setVideoSrc(backendUrl ? `${backendUrl}${video.path}` : video.path)
    }
  }, [video])

  // Set up socket event listeners for remote video synchronization
  useEffect(() => {
    if (!socket) return

    const handleRemotePlay = () => {
      if (!videoRef.current) return
      console.log('Remote play event received')
      isReceivingRemoteEvent.current = true
      videoRef.current.play().catch(err => console.error('Play error:', err))
      setTimeout(() => {
        isReceivingRemoteEvent.current = false
      }, 100)
    }

    const handleRemotePause = () => {
      if (!videoRef.current) return
      console.log('Remote pause event received')
      isReceivingRemoteEvent.current = true
      videoRef.current.pause()
      setTimeout(() => {
        isReceivingRemoteEvent.current = false
      }, 100)
    }

    const handleRemoteSeek = ({ time }) => {
      if (!videoRef.current) return
      // Only seek if there's a significant difference to avoid excessive sync
      if (Math.abs(videoRef.current.currentTime - time) > 1) {
        console.log('Remote seek event received:', time)
        isReceivingRemoteEvent.current = true
        videoRef.current.currentTime = time
        setTimeout(() => {
          isReceivingRemoteEvent.current = false
        }, 100)
      }
    }

    socket.on('video-play', handleRemotePlay)
    socket.on('video-pause', handleRemotePause)
    socket.on('video-seek', handleRemoteSeek)

    return () => {
      socket.off('video-play', handleRemotePlay)
      socket.off('video-pause', handleRemotePause)
      socket.off('video-seek', handleRemoteSeek)
    }
  }, [socket])

  // Set up video event listeners to emit synchronization events
  useEffect(() => {
    const videoElement = videoRef.current
    if (!videoElement || !socket) return

    const handlePlay = () => {
      if (!isReceivingRemoteEvent.current) {
        console.log('Emitting video-play')
        socket.emit('video-play')
      }
    }

    const handlePause = () => {
      if (!isReceivingRemoteEvent.current) {
        console.log('Emitting video-pause')
        socket.emit('video-pause')
      }
    }

    const handleSeeking = () => {
      if (!isReceivingRemoteEvent.current && videoElement) {
        console.log('Emitting video-seek:', videoElement.currentTime)
        socket.emit('video-seek', { time: videoElement.currentTime })
      }
    }

    videoElement.addEventListener('play', handlePlay)
    videoElement.addEventListener('pause', handlePause)
    videoElement.addEventListener('seeking', handleSeeking)

    return () => {
      videoElement.removeEventListener('play', handlePlay)
      videoElement.removeEventListener('pause', handlePause)
      videoElement.removeEventListener('seeking', handleSeeking)
    }
  }, [socket, videoSrc])

  if (!socket) {
    return (
      <div style={{
        background: 'white',
        border: '1px solid #e0e0e0',
        borderRadius: '8px',
        padding: '40px',
        textAlign: 'center',
        color: '#666'
      }}>
        <p>Waiting for connection...</p>
      </div>
    )
  }

  if (!video) {
    return (
      <div style={{
        background: 'white',
        border: '1px solid #e0e0e0',
        borderRadius: '8px',
        padding: '40px',
        textAlign: 'center',
        color: '#666'
      }}>
        <p>No video available. Please add a video to the public/videos folder.</p>
      </div>
    )
  }

  return (
      <div style={{
        background: theme.card,
        border: `1px solid ${theme.border}`,
        // borderRadius: '8px',
        padding: '10px'
      }}>
      <div style={{ marginBottom: '0px' }}>
        <video
          ref={videoRef}
          controls
          style={{
            width: '100%',
            backgroundColor: '#000'
          }}
        >
          {videoSrc && <source src={videoSrc} type="video/mp4" />}
        </video>
      </div>

      {/* {videos.length > 1 && (
        <div style={{ marginTop: '20px' }}>
          <h3 style={{ color: theme.text, marginBottom: '12px', fontSize: '14px', fontWeight: 500, letterSpacing: '0.5px' }}>
            Select Another Video
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {videos.map((v) => (
              <button
                key={v.name}
                onClick={() => onSelectVideo(v)}
                style={{
                  padding: '10px 14px',
                  background: video.name === v.name ? theme.hover : theme.card,
                  color: theme.text,
                  border: `1px solid ${theme.border}`,
                  borderRadius: '4px',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                  textAlign: 'left',
                  fontSize: '13px',
                  fontWeight: video.name === v.name ? 500 : 400
                }}
                onMouseOver={(e) => {
                  if (video.name !== v.name) {
                    e.target.style.background = theme.hover
                    e.target.style.borderColor = theme.primary
                  }
                }}
                onMouseOut={(e) => {
                  if (video.name !== v.name) {
                    e.target.style.background = theme.card
                    e.target.style.borderColor = theme.border
                  }
                }}
              >
                {v.name}
              </button>
            ))}
          </div>
        </div>
      )} */}
    </div>
  )
}

export default VideoPlayer
