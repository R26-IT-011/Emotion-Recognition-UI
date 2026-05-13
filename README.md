# Emotion Recognition AI — Frontend

A clean, lightweight React (Vite) frontend for demoing an emotion-recognition API. The app lets users upload a single face image, sends it to a backend prediction endpoint, and displays detected emotion labels and confidence scores.

Key points

- Lightweight React + Vite app with no backend included.
- The backend URL must be provided via the `VITE_API_URL` environment variable.
- If `VITE_API_URL` is not set, the app uses a local mock response so the UI can be tested without a server.

Features

- Drag & drop or file picker image upload (max 6 MB).
- Preview image before upload and remove/retry controls.
- Displays processed image, detected emotion label, and confidence.
- Simple, responsive UI and visual loading state.

Tech stack

- React 18
- Vite (dev server + build)
- Axios for HTTP requests

Getting started

Prerequisites

- Node.js (recommended v16+)
- npm (bundled with Node)

Install dependencies

```bash
npm install
```

Environment

Create a `.env` file in the project root with your backend endpoint:

```text
VITE_API_URL="https://your-api-host/predict"
```

If `VITE_API_URL` is empty or unset the frontend will use a built-in mock response (useful for UI development).

Development

```bash
npm run dev
```

Build for production

```bash
npm run build
npm run preview
```

API contract (what the frontend expects)

The frontend sends a POST request to `VITE_API_URL` with a `FormData` body containing a single file in the `file` field.

- Request: POST to `VITE_API_URL` with `form.append('file', file)`
- Response: JSON with the following shape (the app tolerates extra fields):

```json
{
	"detection_count": 1,
	"detections": [
		{ "box": [x,y,w,h], "label": "neutral", "score": 0.87 }
	],
	"image": "<base64-encoded-image>",
	"image_mime": "image/png",
	"image_size": 12345,
	"score_threshold": 0.4
}
```

Implementation notes

- The API URL constant is read from `src/config.js` (see [src/config.js](src/config.js#L1)).
- The frontend uses `src/api.js` for the upload/predict logic and will return a mock result when no API URL is provided (see [src/api.js](src/api.js#L1)).
- The upload UI and file handling are implemented in `src/components/UploadBox.jsx` and result rendering in `src/components/ResultCard.jsx`.

Tips and troubleshooting

- CORS: ensure your backend allows CORS for the origin serving the frontend, otherwise requests will fail in the browser.
- File size: the UI restricts uploads to 6 MB. Adjust validation in `UploadBox.jsx` if needed.
- Field name: the backend should accept the file under the `file` key in `FormData`.

Contributing

- Fork and open a PR with focused changes. Keep changes small and document them.

License

- This repository does not include an explicit license file. Add one if you plan to publish or share this project.

Contact

- For questions about the frontend, review `src/` files or open an issue in the repository.

