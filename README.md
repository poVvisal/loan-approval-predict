# Loan Approval Predictor

Decoupled monorepo for the 4-model Loan Approval Stacking classifier:

- `frontend/`: Vanilla Vite web app styled with PVS Blueprint Cobalt (`#1D4ED8` / `#38BDF8` / `#0F172A`), ready for **Vercel**.
- `backend/`: FastAPI inference service serving the Stacking Meta-Classifier plus 3 base tree models (`backend/model/`), ready for **Render (Free Web Service)**.

## Local Development

### 1. Start the FastAPI backend

```powershell
cd backend
pip install -r requirements.txt
uvicorn app:app --reload --port 8000
```

Interactive API docs: `http://127.0.0.1:8000/docs`

Run backend tests:

```powershell
cd backend
pip install -r requirements-dev.txt
pytest -v test_api_errors.py test_webapp.py
```

### 2. Start the Vite frontend

```powershell
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173`. Vite proxies `/health`, `/api`, `/predict`, `/docs`, and `/model-info` to `http://127.0.0.1:8000` automatically.

## Free Production Deployment (Render + Vercel)

### Step 1: Deploy the backend on Render (Free)

1. Push `loan-prediction/` to a GitHub repository.
2. In Render, click **New -> Blueprint** and select the repo.
3. Render reads `render.yaml` (`rootDir: backend`, `plan: free`, single `uvicorn` worker).
4. Wait for the build to finish and copy your service URL (for example, `https://loan-prediction-api.onrender.com`).
5. Confirm `GET /health` returns `"model_loaded": true`.

> Note: Render free instances sleep after 15 minutes of inactivity and take 30 to 60 seconds to wake. The frontend status pill automatically polls `/health` (`Waking API...`) and scores once the backend is ready.

### Step 2: Deploy the frontend on Vercel (Free)

1. In Vercel, click **Add New -> Project** and import the same GitHub repository.
2. Set **Root Directory** to `frontend`.
3. Add the environment variable:
   - `VITE_API_BASE_URL` = `https://loan-prediction-api.onrender.com` (your Render URL, no trailing slash)
4. Click **Deploy**.

### Step 3: Lock down CORS (optional)

Once Vercel gives you a production domain (for example, `https://loan-prediction.vercel.app`), update `ALLOWED_ORIGINS` in your Render service environment variables to that exact URL.
