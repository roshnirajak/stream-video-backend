import { useState } from 'react'
import CryptoJS from 'crypto-js'
import { useTheme } from '../context/ThemeContext'
import backgroundImage from '../assets/background.jpg'
import './Login.css'

// Define 2 user accounts with MD5 hashed passwords
const USERS = [
  { username: 'watermelon', password: 'c499318d56f025b8602eaa675a504b63'},
  { username: 'mango', password: 'efb011f056964699ae1024c26d23cda6' } // password: password123
]

const Login = ({ onLogin }) => {
  const { theme } = useTheme()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')

    // Hash the entered password with MD5
    const hashedPassword = CryptoJS.MD5(password).toString()

    // Check if username and password match
    const user = USERS.find(
      u => u.username === username && u.password === hashedPassword
    )

    if (user) {
      // Login successful
      onLogin(user.username)
    } else {
      setError('Invalid username or password')
    }
  }

  return (
    <div 
      className="login-container" 
      style={{ 
        backgroundImage: `url(${backgroundImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat'
      }}
    >
      <div className="login-box" >
        <div className="login-header">
          <h1 style={{ color: '#fff' }}>Through the Keyhole</h1>
        </div>

        <form onSubmit={handleSubmit} className="login-form">
          {error && (
            <div className="error-message">
              <span className="error-icon">⚠️</span>
              {error}
            </div>
          )}

          <div className="form-group">
            <label htmlFor="username" style={{ color: '#fff' }}>
              Username
            </label>
            <input
              type="text"
              id="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Enter your username"
              required
              autoFocus
              style={{
                border: `1px solid ${theme.border}`,
                color: theme.text,
                background: theme.card
              }}
            />
          </div>

          <div className="form-group">
            <label htmlFor="password" style={{ color: '#fff' }}>
              Password
            </label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              required
              style={{
                border: `1px solid ${theme.border}`,
              }}
            />
          </div>

          <button 
            type="submit" 
            className="login-button"
            style={{
              background: theme.primary,
              color: '#000'
            }}
          >
            Login
          </button>
        </form>
      </div>
    </div>
  )
}

export default Login

