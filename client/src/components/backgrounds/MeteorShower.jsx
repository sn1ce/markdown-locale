import { useEffect, useRef } from 'react'
import './MeteorShower.css'

function MeteorShower({ accentColor = '#0ea5e9' }) {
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

    const meteors = []

    const hexToRgb = (hex) => {
      const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex)
      return result ? {
        r: parseInt(result[1], 16),
        g: parseInt(result[2], 16),
        b: parseInt(result[3], 16)
      } : { r: 14, g: 165, b: 233 }
    }

    const rgb = hexToRgb(accentColor)

    const createMeteor = () => {
      return {
        x: Math.random() * canvas.width + canvas.width * 0.1,
        y: -50,
        length: Math.random() * 80 + 40,
        speed: Math.random() * 10 + 5,
        opacity: Math.random() * 0.5 + 0.5
      }
    }

    // Create initial meteors
    for (let i = 0; i < 3; i++) {
      meteors.push(createMeteor())
    }

    const draw = () => {
      ctx.fillStyle = document.body.classList.contains('dark-mode')
        ? 'rgba(13, 17, 23, 0.1)'
        : 'rgba(255, 255, 255, 0.1)'
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      meteors.forEach((meteor, index) => {
        // Draw meteor trail
        const gradient = ctx.createLinearGradient(
          meteor.x, meteor.y,
          meteor.x - meteor.length, meteor.y - meteor.length
        )
        gradient.addColorStop(0, `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${meteor.opacity})`)
        gradient.addColorStop(1, `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, 0)`)

        ctx.strokeStyle = gradient
        ctx.lineWidth = 3
        ctx.beginPath()
        ctx.moveTo(meteor.x, meteor.y)
        ctx.lineTo(meteor.x - meteor.length, meteor.y - meteor.length)
        ctx.stroke()

        // Update position
        meteor.x -= meteor.speed
        meteor.y += meteor.speed

        // Remove if off screen and create new one
        if (meteor.y > canvas.height || meteor.x < -100) {
          meteors[index] = createMeteor()
        }
      })

      // Randomly add new meteors
      if (Math.random() < 0.01 && meteors.length < 8) {
        meteors.push(createMeteor())
      }

      requestAnimationFrame(draw)
    }

    draw()

    return () => {
      window.removeEventListener('resize', resizeCanvas)
    }
  }, [accentColor])

  return <canvas ref={canvasRef} className="meteor-shower-canvas" />
}

export default MeteorShower
