import { useState, useEffect } from 'react'
import { useLocation, Link, useNavigate } from 'react-router-dom'
import { marked } from 'marked'
import { markedHighlight } from 'marked-highlight'
import hljs from 'highlight.js'
import Button from './ui/Button'
import './Viewer.css'

// Configure marked
marked.use(
  markedHighlight({
    langPrefix: 'hljs language-',
    highlight(code, lang) {
      const language = hljs.getLanguage(lang) ? lang : 'plaintext'
      return hljs.highlight(code, { language }).value
    }
  })
)

marked.setOptions({
  gfm: true,
  breaks: true,
  headerIds: true
})

function Viewer() {
  const location = useLocation()
  const navigate = useNavigate()
  const [content, setContent] = useState('')
  const [editContent, setEditContent] = useState('')
  const [loading, setLoading] = useState(true)
  const [isEditing, setIsEditing] = useState(false)
  const [saving, setSaving] = useState(false)
  const [ws, setWs] = useState(null)
  const [saveMessage, setSaveMessage] = useState('')

  const path = location.pathname.replace('/view/', '')
  const fileName = path.split('/').pop()
  const folderPath = path.split('/').slice(0, -1).join('/')

  useEffect(() => {
    fetchFile()
    setupWebSocket()

    return () => {
      if (ws) ws.close()
    }
  }, [path])

  const fetchFile = async () => {
    setLoading(true)
    try {
      const response = await fetch(`/api/view/${path}`)
      const text = await response.text()
      setContent(text)
      setEditContent(text)
    } catch (error) {
      console.error('Failed to fetch file:', error)
    } finally {
      setLoading(false)
    }
  }

  const setupWebSocket = () => {
    const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:'
    const newWs = new WebSocket(`${protocol}//${window.location.host}?watch=${encodeURIComponent(path)}`)
    
    newWs.onmessage = (event) => {
      const data = JSON.parse(event.data)
      if (data.type === 'reload') {
        fetchFile()
      } else if (data.type === 'deleted') {
        navigate(`/browse/${folderPath}`)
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

  const handleEdit = () => {
    setIsEditing(true)
    setEditContent(content)
  }

  const handleCancel = () => {
    setIsEditing(false)
    setEditContent(content)
    setSaveMessage('')
  }

  const handleSave = async () => {
    setSaving(true)
    setSaveMessage('')
    try {
      const response = await fetch(`/api/save/${path}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ content: editContent }),
      })

      if (response.ok) {
        setContent(editContent)
        setIsEditing(false)
        setSaveMessage('Saved successfully!')
        setTimeout(() => setSaveMessage(''), 3000)
      } else {
        const error = await response.json()
        setSaveMessage(`Error: ${error.error}`)
      }
    } catch (error) {
      console.error('Failed to save file:', error)
      setSaveMessage('Failed to save file')
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="viewer">
      <div className="container">
        <div className="viewer-header">
          <div className="viewer-title-section">
            <h1 className="viewer-title">{fileName?.replace('.md', '')}</h1>
            <div className="viewer-actions">
              <Link to={`/browse/${folderPath}`} style={{ textDecoration: 'none' }}>
                <Button holo size="md">
                  Back to folder
                </Button>
              </Link>
              
              {!isEditing ? (
                <Button holo size="md" onClick={handleEdit}>
                  Edit
                </Button>
              ) : (
                <>
                  <Button holo size="md" onClick={handleCancel}>
                    Cancel
                  </Button>
                  <Button holo size="md" onClick={handleSave} disabled={saving}>
                    {saving ? 'Saving...' : 'Save'}
                  </Button>
                </>
              )}
            </div>
          </div>
          {saveMessage && (
            <div className={`save-message ${saveMessage.includes('Error') ? 'error' : 'success'}`}>
              {saveMessage}
            </div>
          )}
        </div>

        {loading ? (
          <div className="loading">
            <div className="spinner"></div>
            <p>Loading document...</p>
          </div>
        ) : isEditing ? (
          <div className="editor-container">
            <textarea
              className="markdown-editor"
              value={editContent}
              onChange={(e) => setEditContent(e.target.value)}
              placeholder="Write your markdown here..."
            />
            <div className="editor-preview">
              <h3>Preview</h3>
              <div 
                className="markdown-content"
                dangerouslySetInnerHTML={{ __html: marked(editContent) }}
              />
            </div>
          </div>
        ) : (
          <div 
            className="markdown-content"
            dangerouslySetInnerHTML={{ __html: marked(content) }}
          />
        )}
      </div>
    </div>
  )
}

export default Viewer
