import { useRef } from 'react'
import './Button.css'

function Button({ 
  children, 
  variant = 'default', 
  size = 'md', 
  holo = false,
  onClick,
  className = '',
  ...props 
}) {
  const buttonRef = useRef(null)
  
  const variantClass = `btn-${variant}`
  const sizeClass = `btn-${size}`
  const holoClass = holo ? 'btn-holo' : ''

  const handleMouseMove = (e) => {
    if (!holo || !buttonRef.current) return

    const button = buttonRef.current
    const rect = button.getBoundingClientRect()
    
    // Get mouse position relative to button center
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    
    // Calculate rotation angles (max 15 degrees)
    const centerX = rect.width / 2
    const centerY = rect.height / 2
    
    const rotateX = ((y - centerY) / centerY) * -10 // Tilt up/down
    const rotateY = ((x - centerX) / centerX) * 10  // Tilt left/right
    
    // Calculate shine position
    const shineX = (x / rect.width) * 100
    const shineY = (y / rect.height) * 100
    
    button.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px) scale(1.02)`
    
    // Update shine position
    const beforeElement = window.getComputedStyle(button, '::before')
    button.style.setProperty('--shine-x', `${shineX}%`)
    button.style.setProperty('--shine-y', `${shineY}%`)
    
    // Move the glare effect
    if (button.querySelector('.btn-glare')) {
      const glare = button.querySelector('.btn-glare')
      glare.style.background = `radial-gradient(circle at ${shineX}% ${shineY}%, rgba(255,255,255,0.4) 0%, transparent 50%)`
    }
  }

  const handleMouseLeave = () => {
    if (!holo || !buttonRef.current) return
    
    const button = buttonRef.current
    button.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0) scale(1)'
  }
  
  return (
    <button
      ref={buttonRef}
      className={`btn ${variantClass} ${sizeClass} ${holoClass} ${className}`}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      {...props}
    >
      {holo && <span className="btn-glare"></span>}
      <span className="btn-content">{children}</span>
    </button>
  )
}

export default Button
