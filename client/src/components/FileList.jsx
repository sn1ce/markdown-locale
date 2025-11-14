import { Link } from 'react-router-dom'
import './FileList.css'

function FileList({ items, currentPath }) {
  const { dirs, files } = items

  return (
    <div className="file-list">
      {dirs.length === 0 && files.length === 0 ? (
        <div className="empty-state">
          <span className="empty-icon">📭</span>
          <p>No files or folders found</p>
        </div>
      ) : (
        <div className="items-grid">
          {dirs.map((dir) => (
            <Link
              key={dir}
              to={`/browse/${currentPath}/${dir}`}
              className="item-card folder-card"
            >
              <span className="item-icon">📁</span>
              <span className="item-name">{dir}</span>
              <span className="item-arrow">→</span>
            </Link>
          ))}
          {files.map((file) => (
            <Link
              key={file}
              to={`/view/${currentPath}/${file}`}
              className="item-card file-card"
            >
              <span className="item-icon">📄</span>
              <span className="item-name">{file.replace('.md', '')}</span>
              <span className="item-badge">.md</span>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}

export default FileList
