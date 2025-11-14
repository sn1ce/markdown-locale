import { useEffect, useRef } from 'react'
import './RippleEffect.css'

function RippleEffect({ accentColor = '#0ea5e9' }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    
    const resizeCanvas = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resizeCanvas()
    window.addEventListener('resize', resizeCanvas)

    const ripples = []

    const hexToRgb = (hex) => {
      const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex)
      return result ? {
        r: parseInt(result[1], 16),
        g: parseInt(result[2], 16),
        b: parseInt(result[3], 16)
      } : { r: 14, g: 165, b: 233 }
    }

    const rgb = hexToRgb(accentColor)

    const createRipple = (x, y) => {
      ripples.push({
        x,
        y,
        radius: 0,
        maxRadius: Math.random() * 200 + 150,
        speed: Math.random() * 2 + 1,
        opacity: 1
      })
    }

    // Create initial ripples
    for (let i = 0; i < 3; i++) {
      createRipple(
        Math.random() * canvas.width,
        Math.random() * canvas.height
      )
    }

    const draw = () => {
      ctx.fillStyle = document.body.classList.contains('dark-mode')
        ? 'rgba(13, 17, 23, 0.1)'
        : 'rgba(255, 255, 255, 0.1)'
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      ripples.forEach((ripple, index) => {
        ripple.radius += ripple.speed
        ripple.opacity = 1 - ripple.radius / ripple.maxRadius

        if (ripple.opacity <= 0) {
          ripples.splice(index, 1)
          return
        }

        ctx.strokeStyle = `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${ripple.opacity * 0.5})`
        ctx.lineWidth = 2
        ctx.beginPath()
        ctx.arc(ripple.x, ripple.y, ripple.radius, 0, Math.PI * 2)
        ctx.stroke()
      })

      // Create new ripples randomly
      if (Math.random() < 0.02 && ripples.length < 10) {
        createRipple(
          Math.random() * canvas.width,
          Math.random() * canvas.height
        )
      }

      requestAnimationFrame(draw)
    }

    draw()

    return () => {
      window.removeEventListener('resize', resizeCanvas)
    }
  }, [accentColor])

  return <canvas ref={canvasRef} className="ripple-effect-canvas" />
}

export default RippleEffect
