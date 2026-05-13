import React, { useRef, useState, useEffect } from 'react'

export default function UploadBox({ onSubmit, uploading, setFile }) {
  const inputRef = useRef(null)
  const [dragActive, setDragActive] = useState(false)
  const [preview, setPreview] = useState(null)

  useEffect(() => {
    return () => {
      if (preview) URL.revokeObjectURL(preview)
    }
  }, [preview])

  function handleFiles(file) {
    if (!file) return
    if (!file.type.startsWith('image/')) {
      alert('Please select an image file')
      return
    }
    if (file.size > 6 * 1024 * 1024) {
      alert('Image too large (max 6MB)')
      return
    }
    setFile(file)
    const url = URL.createObjectURL(file)
    setPreview(url)
  }

  function onInputChange(e) {
    const f = e.target.files && e.target.files[0]
    handleFiles(f)
  }

  function onDrop(e) {
    e.preventDefault()
    setDragActive(false)
    const f = e.dataTransfer.files && e.dataTransfer.files[0]
    handleFiles(f)
  }

  return (
    <div className="upload-wrap">
      <div
        className={`dropzone ${dragActive ? 'drag' : ''} glass`}
        onDragOver={(e) => { e.preventDefault(); e.stopPropagation(); setDragActive(true) }}
        onDragEnter={(e) => { e.preventDefault(); e.stopPropagation(); setDragActive(true) }}
        onDragLeave={(e) => { e.preventDefault(); e.stopPropagation(); setDragActive(false) }}
        onDrop={(e) => { e.preventDefault(); e.stopPropagation(); onDrop(e) }}
        onClick={(e) => {
          // Only open file dialog when clicking the empty dropzone area (not child buttons)
          if (e.target === e.currentTarget) {
            inputRef.current && inputRef.current.click()
          }
        }}
      >
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          onChange={onInputChange}
          style={{ display: 'none' }}
        />
        <div className="drop-content">
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" className="icon">
            <path d="M12 3v10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M7 10l5-5 5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <p className="muted">Drag & drop an image here, or click to select</p>
          <button className="btn-primary" type="button" onClick={(e) => { e.stopPropagation(); inputRef.current && inputRef.current.click() }} disabled={uploading}>
            Choose Image
          </button>
        </div>
      </div>

      <div className="preview-wrap">
        {preview ? (
          <div className="preview-card glass">
            <img src={preview} alt="preview" className="preview-img" />
            <div className="preview-actions">
              <button className="btn" onClick={(e) => { e.stopPropagation(); setPreview(null); setFile(null) }}>
                Remove
              </button>
              <button className="btn-primary" onClick={(e) => { e.stopPropagation(); onSubmit() }} disabled={uploading}>
                Upload & Predict
              </button>
            </div>
          </div>
        ) : (
          <div className="preview-placeholder muted">No image selected</div>
        )}
      </div>
    </div>
  )
}
