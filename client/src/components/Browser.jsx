import { useState, useEffect, useRef } from 'react'
import { useLocation, Link, useNavigate } from 'react-router-dom'
import Button from './ui/Button'
import './Browser.css'

function Browser() {
  const location = useLocation()
  const navigate = useNavigate()
  const [items, setItems] = useState({ dirs: [], files: [] })
  const [loading, setLoading] = useState(true)
  const [ws, setWs] = useState(null)
  const [selectedFolder, setSelectedFolder] = useState(null)
  const [folderFiles, setFolderFiles] = useState([])

  const path = location.pathname.replace('/browse/', '').replace('/browse', '')

  useEffect(() => {
    fetchDirectory()
    setupWebSocket()

    return () => {
      if (ws) ws.close()
    }
  }, [path])

  const fetchDirectory = async () => {
    setLoading(true)
    try {
      const response = await fetch(`/api/browse/${path}`)
      const data = await response.json()
      setItems(data)
      setSelectedFolder(null)
      setFolderFiles([])
    } catch (error) {
      console.error('Failed to fetch directory:', error)
    } finally {
      setLoading(false)
    }
  }

  const fetchFolderContents = async (folderName) => {
    try {
      const folderPath = path ? `${path}/${folderName}` : folderName
      const response = await fetch(`/api/browse/${folderPath}`)
      const data = await response.json()
      setSelectedFolder(folderName)
      setFolderFiles(data.files)
    } catch (error) {
      console.error('Failed to fetch folder contents:', error)
    }
  }

  const handleFolderClick = (folderName) => {
    if (selectedFolder === folderName) {
      const folderPath = path ? `${path}/${folderName}` : folderName
      navigate(`/browse/${folderPath}`)
    } else {
      fetchFolderContents(folderName)
    }
  }

  const handleMouseMove = (e) => {
    const card = e.currentTarget
    const rect = card.getBoundingClientRect()
    
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    
    const centerX = rect.width / 2
    const centerY = rect.height / 2
    
    const rotateX = ((y - centerY) / centerY) * -8
    const rotateY = ((x - centerX) / centerX) * 8
    
    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`
    
    const shineX = (x / rect.width) * 100
    const shineY = (y / rect.height) * 100
    
    const afterElement = card.querySelector('::after')
    card.style.setProperty('--shine-x', `${shineX}%`)
    card.style.setProperty('--shine-y', `${shineY}%`)
  }

  const handleMouseLeave = (e) => {
    const card = e.currentTarget
    card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0)'
  }

  const setupWebSocket = () => {
    const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:'
    const newWs = new WebSocket(`${protocol}//${window.location.host}?watch=${encodeURIComponent(path)}`)
    
    newWs.onmessage = (event) => {
      const data = JSON.parse(event.data)
      if (data.type === 'reload') {
        fetchDirectory()
        if (selectedFolder) {
          fetchFolderContents(selectedFolder)
        }
      }
    }

    newWs.onerror = (error) => {
      console.error('WebSocket error:', error)
    }

    newWs.onclose = () => {
      console.log('WebSocket closed, reconnecting...')
      setTimeout(setupWebSocket, 3000)
    }

    setWs(newWs)
  }

  const parentPath = path.split('/').slice(0, -1).join('/')

  if (loading) {
    return (
      <div className="browser">
        <div className="container">
          <div className="loading">
            <div className="spinner"></div>
            <p>Loading...</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="browser">
      <div className="container">
        {path && (
          <nav className="breadcrumb">
            <Link to={`/browse/${parentPath}`} style={{ textDecoration: 'none' }}>
              <Button holo size="md">
                <span className="back-arrow">←</span>
                Back
              </Button>
            </Link>
          </nav>
        )}

        <div className="browser-layout">
          {/* Left side - Folders */}
          <div className="folders-panel">
            <h2 className="panel-title">Folders</h2>
            {items.dirs.length === 0 ? (
              <div className="empty-panel">
                <span className="empty-icon">📁</span>
                <p>No folders</p>
              </div>
            ) : (
              <div className="folder-list">
                {items.dirs.map((dir) => (
                  <div
                    key={dir}
                    className={`folder-item ${selectedFolder === dir ? 'selected' : ''}`}
                    onClick={() => handleFolderClick(dir)}
                    onDoubleClick={() => {
                      const folderPath = path ? `${path}/${dir}` : dir
                      navigate(`/browse/${folderPath}`)
                    }}
                    onMouseMove={handleMouseMove}
                    onMouseLeave={handleMouseLeave}
                  >
                    <span className="folder-icon">📁</span>
                    <span className="folder-name">{dir}</span>
                    {selectedFolder === dir && <span className="selected-indicator">→</span>}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Right side - Files */}
          <div className="files-panel">
            <h2 className="panel-title">
              {selectedFolder ? `Files in ${selectedFolder}` : 'Files'}
            </h2>
            {selectedFolder ? (
              folderFiles.length === 0 ? (
                <div className="empty-panel">
                  <span className="empty-icon">📄</span>
                  <p>No markdown files</p>
                </div>
              ) : (
                <div className="file-list-grid">
                  {folderFiles.map((file) => {
                    const filePath = path ? `${path}/${selectedFolder}/${file}` : `${selectedFolder}/${file}`
                    return (
                      <Link
                        key={file}
                        to={`/view/${filePath}`}
                        className="file-item"
                        onMouseMove={handleMouseMove}
                        onMouseLeave={handleMouseLeave}
                      >
                        <span className="file-icon">📄</span>
                        <span className="file-name">{file.replace('.md', '')}</span>
                        <span className="file-badge">.md</span>
                      </Link>
                    )
                  })}
                </div>
              )
            ) : items.files.length === 0 ? (
              <div className="empty-panel">
                <span className="empty-icon">📄</span>
                <p>No markdown files</p>
              </div>
            ) : (
              <div className="file-list-grid">
                {items.files.map((file) => {
                  const filePath = path ? `${path}/${file}` : file
                  return (
                    <Link
                      key={file}
                      to={`/view/${filePath}`}
                      className="file-item"
                      onMouseMove={handleMouseMove}
                      onMouseLeave={handleMouseLeave}
                    >
                      <span className="file-icon">📄</span>
                      <span className="file-name">{file.replace('.md', '')}</span>
                      <span className="file-badge">.md</span>
                    </Link>
                  )
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Browser
