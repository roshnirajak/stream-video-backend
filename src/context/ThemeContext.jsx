import { createContext, useContext, useState } from 'react'

const ThemeContext = createContext()

export const useTheme = () => {
  const context = useContext(ThemeContext)
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider')
  }
  return context
}

const defaultTheme = {
  primary: '#333',
  background: '#f5f5f5',
  card: 'white',
  text: '#333',
  textSecondary: '#666',
  border: '#e0e0e0',
  hover: '#f5f5f5'
}

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('app-theme')
    return saved ? JSON.parse(saved) : defaultTheme
  })

  const updateTheme = (newTheme) => {
    setTheme(newTheme)
    localStorage.setItem('app-theme', JSON.stringify(newTheme))
  }

  const resetTheme = () => {
    updateTheme(defaultTheme)
  }

  return (
    <ThemeContext.Provider value={{ theme, updateTheme, resetTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}

