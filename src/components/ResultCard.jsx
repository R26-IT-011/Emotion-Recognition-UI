import React from 'react'

const EMOTION_COLORS = {
  happy: '#24C26B',
  sad: '#3B82F6',
  angry: '#F43F5E',
  neutral: '#9CA3AF',
  surprised: '#FBBF24',
}

function Badge({ label }) {
  const color = EMOTION_COLORS[label] || '#6B7280'
  return (
    <span className="badge" style={{ background: color }}>
      {label}
    </span>
  )
}

export default function ResultCard({ data }) {
  if (!data) return null
  const detection = data.detections && data.detections[0]
  const imgSrc = `data:${data.image_mime};base64,${data.image}`
  return (
    <div className="result-card glass">
      <div className="result-left">
        <img src={imgSrc} alt="processed" className="result-image" />
      </div>
      <div className="result-right">
        <h3 className="result-title">Prediction</h3>
        <div className="result-meta">
          <div className="meta-row">
            <strong>Detections:</strong>
            <span>{data.detection_count ?? (data.detections || []).length}</span>
          </div>
          {detection && (
            <>
              <div className="meta-row">
                <strong>Emotion:</strong>
                <Badge label={detection.label} />
              </div>
              <div className="meta-row">
                <strong>Accuracy:</strong>
                <span>{Math.round(detection.score * 100)}%</span>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
