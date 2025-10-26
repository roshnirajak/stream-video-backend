import { useState, useRef, useEffect } from 'react'
import { useTheme } from '../context/ThemeContext'

const ThemeSelector = () => {
  const { theme, updateTheme } = useTheme()
  const [isOpen, setIsOpen] = useState(false)
  const [customColor, setCustomColor] = useState(theme.primary)
  const menuRef = useRef(null)

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setIsOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const predefinedThemes = {
    minimal: { primary: '#333', name: 'Minimal Black' },
    blue: { primary: '#2563eb', name: 'Ocean Blue' },
    purple: { primary: '#7c3aed', name: 'Royal Purple' },
    green: { primary: '#059669', name: 'Forest Green' },
    red: { primary: '#dc2626', name: 'Cherry Red' },
    orange: { primary: '#ea580c', name: 'Sunset Orange' },
    pink: { primary: '#db2777', name: 'Rose Pink' },
    teal: { primary: '#0d9488', name: 'Turquoise' }
  }

  const applyTheme = (primaryColor) => {
    // Determine if color is dark or light
    const hex = primaryColor.replace('#', '')
    const r = parseInt(hex.substr(0, 2), 16)
    const g = parseInt(hex.substr(2, 2), 16)
    const b = parseInt(hex.substr(4, 2), 16)
    const brightness = (r * 299 + g * 587 + b * 114) / 1000

    const isDark = brightness < 128

    // Convert primary color to a lighter version for background
    const lightenColor = (hex, percent) => {
      const num = parseInt(hex, 16)
      const r = Math.min(255, Math.round((num >> 16) + (255 - (num >> 16)) * percent))
      const g = Math.min(255, Math.round(((num >> 8) & 0x00FF) + (255 - ((num >> 8) & 0x00FF)) * percent))
      const b = Math.min(255, Math.round((num & 0x0000FF) + (255 - (num & 0x0000FF)) * percent))
      return `#${(r << 16 | g << 8 | b).toString(16).padStart(6, '0')}`
    }

    // Generate lighter version for background
    const bgColor = lightenColor(hex, 0.85)
    
    // Darker version for card
    const darkenColor = (hex, percent) => {
      const num = parseInt(hex, 16)
      const r = Math.max(0, Math.round((num >> 16) * (1 - percent)))
      const g = Math.max(0, Math.round(((num >> 8) & 0x00FF) * (1 - percent)))
      const b = Math.max(0, Math.round((num & 0x0000FF) * (1 - percent)))
      return `#${(r << 16 | g << 8 | b).toString(16).padStart(6, '0')}`
    }
    
    const cardColor = darkenColor(hex, 0.15)
    const hoverColor = lightenColor(hex, 0.70)

    const newTheme = {
      primary: primaryColor,
      background: bgColor,
      card: isDark ? darkenColor(hex, 0.3).toUpperCase() : cardColor.toUpperCase(),
      text: isDark ? '#e5e5e5' : '#333',
      textSecondary: isDark ? '#999' : '#666',
      border: isDark ? '#404040' : lightenColor(hex, 0.5).toUpperCase(),
      hover: isDark ? darkenColor(hex, 0.2).toUpperCase() : hoverColor.toUpperCase()
    }

    updateTheme(newTheme)
    setCustomColor(primaryColor)
  }

  const handleCustomColor = (e) => {
    const color = e.target.value
    setCustomColor(color)
    applyTheme(color)
  }

  return (
    <div style={{ position: 'relative' }} ref={menuRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        style={{
          padding: '6px 12px',
          background: theme.primary,
          color: 'white',
          border: `1px solid ${theme.primary}`,
          borderRadius: '4px',
          cursor: 'pointer',
          fontSize: '13px',
          fontWeight: 500,
          display: 'flex',
          alignItems: 'center',
          gap: '6px'
        }}
      >
        <span>🎨</span>
        Theme
      </button>

      {isOpen && (
        <div style={{
          position: 'absolute',
          top: '100%',
          right: 0,
          marginTop: '8px',
          background: theme.card,
          border: `1px solid ${theme.border}`,
          borderRadius: '8px',
          padding: '16px',
          minWidth: '200px',
          boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
          zIndex: 1000
        }}>
          {/* <div style={{ marginBottom: '12px', fontSize: '12px', fontWeight: 500, color: theme.text, textTransform: 'uppercase', letterSpacing: '0.5px' }}>
            Preset Themes
          </div>

          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(4, 1fr)', 
            gap: '8px',
            marginBottom: '20px'
          }}>
            {Object.entries(predefinedThemes).map(([key, themeOption]) => (
              <button
                key={key}
                onClick={() => applyTheme(themeOption.primary)}
                style={{
                  width: '36px',
                  height: '36px',
                  background: themeOption.primary,
                  border: theme.primary === themeOption.primary ? `3px solid ${theme.border}` : `2px solid ${theme.border}`,
                  borderRadius: '4px',
                  cursor: 'pointer',
                  transition: 'all 0.2s'
                }}
                title={themeOption.name}
              />
            ))}
          </div> */}

          <div style={{ marginBottom: '8px', fontSize: '12px', fontWeight: 500, color: theme.text, textTransform: 'uppercase', letterSpacing: '0.5px' }}>
            Custom Color
          </div>

          <input
            type="color"
            value={customColor}
            onChange={handleCustomColor}
            style={{
              width: '100%',
              height: '40px',
              border: `1px solid ${theme.border}`,
              borderRadius: '4px',
              cursor: 'pointer'
            }}
          />
        </div>
      )}
    </div>
  )
}

export default ThemeSelector

