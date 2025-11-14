import { useEffect, useRef } from 'react'
import './ParticleWaves.css'

function ParticleWaves({ accentColor = '#0ea5e9' }) {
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

    const particles = []
    const particleCount = 60

    const hexToRgb = (hex) => {
      const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex)
      return result ? {
        r: parseInt(result[1], 16),
        g: parseInt(result[2], 16),
        b: parseInt(result[3], 16)
      } : { r: 14, g: 165, b: 233 }
    }

    const rgb = hexToRgb(accentColor)

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: (i / particleCount) * canvas.width,
        y: canvas.height / 2,
        baseY: canvas.height / 2,
        radius: Math.random() * 3 + 1,
        angle: Math.random() * Math.PI * 2,
        speed: Math.random() * 0.02 + 0.01,
        amplitude: Math.random() * 100 + 50
      })
    }

    const draw = () => {
      ctx.fillStyle = document.body.classList.contains('dark-mode')
        ? 'rgba(13, 17, 23, 0.1)'
        : 'rgba(255, 255, 255, 0.1)'
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      particles.forEach((particle, i) => {
        particle.angle += particle.speed
        particle.y = particle.baseY + Math.sin(particle.angle) * particle.amplitude

        const opacity = (Math.sin(particle.angle) + 1) / 2 * 0.6 + 0.2

        ctx.beginPath()
        ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${opacity})`
        ctx.fill()

        // Draw connections
        if (i < particles.length - 1) {
          const nextParticle = particles[i + 1]
          ctx.beginPath()
          ctx.moveTo(particle.x, particle.y)
          ctx.lineTo(nextParticle.x, nextParticle.y)
          ctx.strokeStyle = `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, 0.2)`
          ctx.lineWidth = 1
          ctx.stroke()
        }
      })

      requestAnimationFrame(draw)
    }

    draw()

    return () => {
      window.removeEventListener('resize', resizeCanvas)
    }
  }, [accentColor])

  return <canvas ref={canvasRef} className="particle-waves-canvas" />
}

export default ParticleWaves
