import React, { useState } from 'react'
import UploadBox from './components/UploadBox'
import ResultCard from './components/ResultCard'
import Loader from './components/Loader'
import { predictImage } from './api'

function Toast({ message, type, onClose }) {
  if (!message) return null
  return (
    <div className={`toast ${type || 'info'}`} onClick={onClose}>
      {message}
    </div>
  )
}

export default function App() {
  const [file, setFile] = useState(null)
  const [uploading, setUploading] = useState(false)
  const [result, setResult] = useState(null)
  const [toast, setToast] = useState(null)
  const [toastType, setToastType] = useState('')

  async function handleSubmit() {
    if (!file) { setToast('Please select an image first'); setToastType('error'); return }
    setUploading(true)
    setToast(null)
    try {
      const data = await predictImage(file)
      setResult(data)
      setToast('Prediction received')
      setToastType('success')
    } catch (err) {
      console.error(err)
      setToast(err?.message || 'Prediction failed')
      setToastType('error')
    } finally {
      setUploading(false)
    }
  }

  return (
    <div className="app-root">
      <div className="bg-gradient" />
      <div className="container">
        <header className="header glass">
          <div>
            <h1>Emotion Recognition AI</h1>
            <p className="subtitle">Upload a face image to detect emotion labels and confidence scores.</p>
          </div>
        </header>

        <main className="main">
          <section className="left">
            <UploadBox onSubmit={handleSubmit} uploading={uploading} setFile={setFile} />
          </section>
          <section className="right">
            {uploading && <Loader />}
            {result ? <ResultCard data={result} /> : (
              <div className="info-card glass">
                <h3>Awaiting image</h3>
                <p className="muted">Upload an image to see the processed result and emotion details here.</p>
              </div>
            )}
          </section>
        </main>

        <footer className="footer muted">© {new Date().getFullYear()} Emotion Recognition AI</footer>
      </div>

      <Toast message={toast} type={toastType} onClose={() => setToast(null)} />
    </div>
  )
}
