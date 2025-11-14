import { Link } from 'react-router-dom'
import SearchBar from './SearchBar'
import './Header.css'

function Header({ darkMode, onToggleDarkMode, onOpenSettings }) {
  return (
    <header className="header">
      <div className="container">
        <div className="header-content">
          <Link to="/" className="logo">
            <span className="logo-text">Markdown Viewer</span>
          </Link>
          
          <div className="header-search">
            <SearchBar />
          </div>
          
          <div className="header-controls">
            <button 
              className="header-button" 
              onClick={onOpenSettings}
              aria-label="Settings"
              title="Settings"
            >
              <span className="header-icon">⚙️</span>
            </button>
            <button 
              className="theme-toggle" 
              onClick={onToggleDarkMode}
              aria-label="Toggle dark mode"
              title="Toggle dark mode"
            >
              <span className="theme-icon">{darkMode ? '◐' : '◑'}</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header
