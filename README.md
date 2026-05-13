# Emotion Recognition AI — Frontend

This is a modern React frontend (Vite) for an Emotion Recognition AI demo. It is purely frontend — the API endpoint must be provided via environment variable and is not shown anywhere in the UI.

Quick start

1. Install dependencies

```bash
cd "d:/!SLIIT UNI/!Notes/4th year/Research/!Project/frontend"
npm install
```

2. Create a `.env` file in the project root with your API URL (no localhost shown in UI):

```
VITE_API_URL="http://your-api-host/predict"
```

3. Run the dev server

```bash
npm run dev
```

Notes
- The API URL is read from `src/config.js` which pulls `import.meta.env.VITE_API_URL`.
- The frontend uploads a single image using the `image` field in `FormData`.
