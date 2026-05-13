import axios from 'axios'
import { API_URL } from './config'

function fileToBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onerror = () => reject(new Error('Failed reading file'))
    reader.onload = () => {
      // reader.result is like 'data:image/png;base64,...'
      const res = reader.result
      const parts = res.split(',')
      resolve({ full: res, base64: parts[1] || '', mime: parts[0].match(/:(.*?);/)?.[1] || file.type })
    }
    reader.readAsDataURL(file)
  })
}

export async function predictImage(file) {
  if (!API_URL) {
    // Fallback mock response so the UI can be tested without a backend.
    const img = await fileToBase64(file)
    // return a sample shaped response similar to the real API
    return new Promise((res) => setTimeout(() => res({
      detection_count: 1,
      detections: [
        { box: [0,0,100,100], label: 'neutral', score: 0.8789 }
      ],
      image: img.base64,
      image_mime: img.mime,
      image_size: Math.min(320, file.size),
      score_threshold: 0.4
    }), 900))
  }

  const form = new FormData()
  form.append('file', file)
  const resp = await axios.post(API_URL, form, {
    timeout: 30000,
  })
  return resp.data
}
