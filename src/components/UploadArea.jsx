import { useRef, useState } from 'react'
import './UploadArea.css'

function UploadArea({ onFileSelect, error }) {
  const fileInputRef = useRef(null)
  const [isDragging, setIsDragging] = useState(false)

  const handleClick = () => {
    fileInputRef.current?.click()
  }

  const handleFileChange = (e) => {
    const file = e.target.files?.[0]
    if (file) {
      onFileSelect(file)
    }
    // 清空input，以便重复选择同一文件
    e.target.value = ''
  }

  const handleDragOver = (e) => {
    e.preventDefault()
    e.stopPropagation()
    setIsDragging(true)
  }

  const handleDragLeave = (e) => {
    e.preventDefault()
    e.stopPropagation()
    setIsDragging(false)
  }

  const handleDrop = (e) => {
    e.preventDefault()
    e.stopPropagation()
    setIsDragging(false)

    const file = e.dataTransfer.files?.[0]
    if (file) {
      onFileSelect(file)
    }
  }

  return (
    <div className="upload-area-wrapper">
      <div
        className={`upload-area ${isDragging ? 'drag-over' : ''}`}
        onClick={handleClick}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept="image/jpeg,image/jpg,image/png"
          onChange={handleFileChange}
          style={{ display: 'none' }}
        />
        
        <div className="camera-icon">
          <svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="8" y="20" width="48" height="36" rx="4" stroke="currentColor" strokeWidth="2" fill="white"/>
            <path d="M24 20 L24 14 L40 14 L40 20" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            <circle cx="32" cy="38" r="8" stroke="currentColor" strokeWidth="2" fill="white"/>
            <circle cx="32" cy="38" r="4" fill="currentColor"/>
            <circle cx="50" cy="26" r="3" fill="#ff4444"/>
          </svg>
        </div>
        
        <p className="upload-text">点击或拖拽上传照片</p>
        <p className="upload-hint">支持JPG、PNG格式，文件大小不超过5MB</p>
      </div>
      
      {error && (
        <div className="error-message">
          {error}
        </div>
      )}
    </div>
  )
}

export default UploadArea