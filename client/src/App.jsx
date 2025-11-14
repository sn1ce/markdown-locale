import { useState, useEffect } from 'react'
import { Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import Browser from './components/Browser'
import Viewer from './components/Viewer'
import ButtonDemo from './components/ButtonDemo'
import LetterGlitch from './components/LetterGlitch'
import DarkVeil from './components/backgrounds/DarkVeil'
import SettingsPanel from './components/SettingsPanel'

// Color themes with both light and dark mode versions
const colorThemes = {
  blue: {
    accent: '#0ea5e9',
    accentHover: '#0284c7',
    accentLightDark: '#075985',
    accentLightLight: '#bae6fd'
  },
  purple: {
    accent: '#a855f7',
    accentHover: '#9333ea',
    accentLightDark: '#581c87',
    accentLightLight: '#e9d5ff'
  },
  pink: {
    accent: '#ec4899',
    accentHover: '#db2777',
    accentLightDark: '#831843',
    accentLightLight: '#fbcfe8'
  },
  green: {
    accent: '#10b981',
    accentHover: '#059669',
    accentLightDark: '#065f46',
    accentLightLight: '#a7f3d0'
  },
  orange: {
    accent: '#f59e0b',
    accentHover: '#d97706',
    accentLightDark: '#78350f',
    accentLightLight: '#fde68a'
  },
  red: {
    accent: '#ef4444',
    accentHover: '#dc2626',
    accentLightDark: '#7f1d1d',
    accentLightLight: '#fecaca'
  },
  cyan: {
    accent: '#06b6d4',
    accentHover: '#0891b2',
    accentLightDark: '#164e63',
    accentLightLight: '#a5f3fc'
  },
  indigo: {
    accent: '#6366f1',
    accentHover: '#4f46e5',
    accentLightDark: '#3730a3',
    accentLightLight: '#c7d2fe'
  }
}

function hexToRgb(hex) {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex)
  return result ? `${parseInt(result[1], 16)}, ${parseInt(result[2], 16)}, ${parseInt(result[3], 16)}` : '14, 165, 233'
}

function App() {
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem('darkmode') === 'on'
  })

  const [background, setBackground] = useState(() => {
    return localStorage.getItem('background') || 'letter-glitch'
  })

  const [accentColor, setAccentColor] = useState(() => {
    return localStorage.getItem('accentColor') || 'blue'
  })

  const [settingsOpen, setSettingsOpen] = useState(false)

  // Update colors whenever theme changes
  const updateColors = () => {
    const theme = colorThemes[accentColor]
    const root = document.documentElement
    const isDark = document.body.classList.contains('dark-mode')
    const accentLight = isDark ? theme.accentLightDark : theme.accentLightLight
    
    root.style.setProperty('--accent', theme.accent)
    root.style.setProperty('--accent-hover', theme.accentHover)
    root.style.setProperty('--accent-light', accentLight)
    root.style.setProperty('--accent-rgb', hexToRgb(theme.accent))
  }

  useEffect(() => {
    if (darkMode) {
      document.body.classList.add('dark-mode')
    } else {
      document.body.classList.remove('dark-mode')
    }
    localStorage.setItem('darkmode', darkMode ? 'on' : 'off')
    
    // Update colors when dark mode changes
    updateColors()
  }, [darkMode, accentColor])

  useEffect(() => {
    localStorage.setItem('background', background)
  }, [background])

  useEffect(() => {
    localStorage.setItem('accentColor', accentColor)
    updateColors()
  }, [accentColor])

  const toggleDarkMode = () => {
    setDarkMode(!darkMode)
  }

  const handleBackgroundChange = (newBg) => {
    setBackground(newBg)
  }

  const handleAccentColorChange = (newColor) => {
    setAccentColor(newColor)
  }

  const currentAccentHex = colorThemes[accentColor].accent

  return (
    <>
      {background === 'letter-glitch' && <LetterGlitch accentColor={currentAccentHex} />}
      {background === 'dark-veil' && <DarkVeil accentColor={currentAccentHex} />}
      
      <div className="app">
        <Header 
          darkMode={darkMode} 
          onToggleDarkMode={toggleDarkMode}
          onOpenSettings={() => setSettingsOpen(true)}
        />
        <Routes>
          <Route path="/" element={<Browser path="" />} />
          <Route path="/browse/*" element={<Browser />} />
          <Route path="/view/*" element={<Viewer />} />
          <Route path="/demo/buttons" element={<ButtonDemo />} />
        </Routes>
        <Footer />
      </div>

      <SettingsPanel
        isOpen={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        background={background}
        onBackgroundChange={handleBackgroundChange}
        accentColor={accentColor}
        onAccentColorChange={handleAccentColorChange}
      />
    </>
  )
}

export default App
