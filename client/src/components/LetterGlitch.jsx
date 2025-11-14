import { useEffect, useRef } from 'react'
import './LetterGlitch.css'

function LetterGlitch({ accentColor = '#0ea5e9' }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    
    // Set canvas size
    const resizeCanvas = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
      // Initialize with proper background color
      ctx.fillStyle = getBackgroundColor()
      ctx.fillRect(0, 0, canvas.width, canvas.height)
    }
    
    // ============================================
    // 🎨 CUSTOMIZATION SETTINGS
    // ============================================
    
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%^&*()'.split('')
    const fontSize = 16
    const letterOpacityDark = 0.3
    const letterOpacityLight = 0.2
    const trailFadeSpeed = 0.3
    const animationSpeed = 50
    
    // ============================================
    
    // Colors based on theme
    const getBackgroundColor = () => {
      const isDark = document.body.classList.contains('dark-mode')
      return isDark ? '#0d1117' : '#ffffff'
    }
    
    const getTextColor = () => {
      const isDark = document.body.classList.contains('dark-mode')
      const opacity = isDark ? letterOpacityDark : letterOpacityLight
      
      // Convert hex to rgba with custom opacity
      const hex = accentColor.replace('#', '')
      const r = parseInt(hex.substr(0, 2), 16)
      const g = parseInt(hex.substr(2, 2), 16)
      const b = parseInt(hex.substr(4, 2), 16)
      
      return `rgba(${r}, ${g}, ${b}, ${opacity})`
    }

    resizeCanvas()
    window.addEventListener('resize', resizeCanvas)
    
    const columns = Math.floor(canvas.width / fontSize)
    
    // Randomize initial positions so letters don't all start at top
    const drops = Array(columns).fill(0).map(() => Math.floor(Math.random() * canvas.height / fontSize))

    const draw = () => {
      // Create trail effect by semi-transparent clear
      ctx.fillStyle = getBackgroundColor()
      ctx.globalAlpha = trailFadeSpeed
      ctx.fillRect(0, 0, canvas.width, canvas.height)
      
      // Draw the letters
      ctx.globalAlpha = 1
      ctx.fillStyle = getTextColor()
      ctx.font = `${fontSize}px monospace`
      
      for (let i = 0; i < drops.length; i++) {
        const text = chars[Math.floor(Math.random() * chars.length)]
        ctx.fillText(text, i * fontSize, drops[i] * fontSize)
        
        // Reset drop randomly
        if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
          drops[i] = 0
        }
        drops[i]++
      }
    }

    const interval = setInterval(draw, animationSpeed)

    return () => {
      clearInterval(interval)
      window.removeEventListener('resize', resizeCanvas)
    }
  }, [accentColor])

  return <canvas ref={canvasRef} className="letter-glitch-canvas" />
}

export default LetterGlitch
