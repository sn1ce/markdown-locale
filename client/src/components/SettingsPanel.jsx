import { useState } from 'react'
import './SettingsPanel.css'

function SettingsPanel({ 
  isOpen, 
  onClose, 
  background, 
  onBackgroundChange,
  accentColor,
  onAccentColorChange 
}) {
  const backgrounds = [
    { id: 'letter-glitch', name: 'Letter Glitch', emoji: '💻' },
    { id: 'dark-veil', name: 'Dark Veil', emoji: '🌌' },
    { id: 'none', name: 'None', emoji: '🚫' }
  ]

  const colors = [
    { id: 'blue', name: 'Light Blue', hex: '#0ea5e9' },
    { id: 'purple', name: 'Purple', hex: '#a855f7' },
    { id: 'pink', name: 'Pink', hex: '#ec4899' },
    { id: 'green', name: 'Green', hex: '#10b981' },
    { id: 'orange', name: 'Orange', hex: '#f59e0b' },
    { id: 'red', name: 'Red', hex: '#ef4444' },
    { id: 'cyan', name: 'Cyan', hex: '#06b6d4' },
    { id: 'indigo', name: 'Indigo', hex: '#6366f1' }
  ]

  if (!isOpen) return null

  return (
    <>
      <div className="settings-overlay" onClick={onClose}></div>
      <div className="settings-panel">
        <div className="settings-header">
          <h2>Settings</h2>
          <button className="settings-close" onClick={onClose}>×</button>
        </div>

        <div className="settings-content">
          {/* Background Selection */}
          <section className="settings-section">
            <h3>Background Effect</h3>
            <div className="background-grid">
              {backgrounds.map(bg => (
                <button
                  key={bg.id}
                  className={`background-option ${background === bg.id ? 'active' : ''}`}
                  onClick={() => onBackgroundChange(bg.id)}
                >
                  <span className="background-emoji">{bg.emoji}</span>
                  <span className="background-name">{bg.name}</span>
                  {background === bg.id && <span className="active-indicator">✓</span>}
                </button>
              ))}
            </div>
          </section>

          {/* Color Theme Selection */}
          <section className="settings-section">
            <h3>Accent Color</h3>
            <div className="color-grid">
              {colors.map(color => (
                <button
                  key={color.id}
                  className={`color-option ${accentColor === color.id ? 'active' : ''}`}
                  onClick={() => onAccentColorChange(color.id)}
                  style={{ '--color': color.hex }}
                >
                  <span className="color-swatch" style={{ background: color.hex }}></span>
                  <span className="color-name">{color.name}</span>
                  {accentColor === color.id && <span className="active-indicator">✓</span>}
                </button>
              ))}
            </div>
          </section>
        </div>
      </div>
    </>
  )
}

export default SettingsPanel
