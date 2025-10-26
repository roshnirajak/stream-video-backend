# Frontend Environment Configuration

## Environment Variables

Create a `.env` file in the `frontend` directory to configure the backend URL.

### Setup

1. **Copy the example file:**
   ```bash
   cd frontend
   cp .env.example .env
   ```

2. **Edit `.env` based on your setup:**

   **For Local Development (Recommended):**
   ```env
   VITE_BACKEND_URL=
   ```
   Leave it empty to use Vite's proxy (automatically proxies to `http://localhost:3000`)

   **For Production:**
   ```env
   VITE_BACKEND_URL=https://your-backend.railway.app
   ```
   Replace with your actual deployed backend URL.

### Examples

- **Netlify deployment:** `VITE_BACKEND_URL=https://your-app.railway.app`
- **Render deployment:** `VITE_BACKEND_URL=https://your-app.onrender.com`
- **Heroku deployment:** `VITE_BACKEND_URL=https://your-app.herokuapp.com`
- **Custom domain:** `VITE_BACKEND_URL=https://api.yourdomain.com`

### Important Notes

- Variables prefixed with `VITE_` are exposed to the frontend code
- Never commit `.env` files with sensitive data
- The `.env.example` file is safe to commit (contains example values only)
- After changing `.env`, restart the dev server: `npm run dev`

## Development

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

The built files will be in the `dist` folder.

