# 🚀 Eterna Jewelry - Deployment Package

This folder contains your restructured application ready for Google Cloud deployment.

## 📁 Structure

```
deployment/
├── frontend/          # React + Vite frontend
│   ├── src/
│   ├── Dockerfile
│   ├── nginx.conf
│   └── .env.template
│
└── backend/           # Node.js + Express backend
    ├── routes/
    ├── models/
    ├── config/
    ├── utils/
    ├── Dockerfile
    └── .env.template
```

## ⚠️ YOUR INPUT NEEDED

### 1. Copy Files to Deployment Folder

Run this PowerShell script from the root directory:
```powershell
# Frontend files
xcopy /E /I /Y components deployment\frontend\src\components
xcopy /E /I /Y pages deployment\frontend\src\pages
xcopy /E /I /Y services deployment\frontend\src\services
xcopy /E /I /Y utils deployment\frontend\src\utils
xcopy /E /I /Y data deployment\frontend\src\data
xcopy /E /I /Y types deployment\frontend\src\types
copy App.tsx deployment\frontend\src\
copy index.tsx deployment\frontend\src\
copy index.css deployment\frontend\src\
copy index.html deployment\frontend\
copy package.json deployment\frontend\
copy tsconfig.json deployment\frontend\
copy vite.config.ts deployment\frontend\

# Backend files
xcopy /E /I /Y server\routes deployment\backend\routes
xcopy /E /I /Y server\models deployment\backend\models
xcopy /E /I /Y server\config deployment\backend\config
xcopy /E /I /Y server\utils deployment\backend\utils
copy server\server.js deployment\backend\
copy server\package.json deployment\backend\
```

### 2. Create Environment Files

**Frontend (.env):**
```bash
cd deployment/frontend
copy .env.template .env
# Edit .env and fill in:
# - VITE_API_URL (backend URL after deployment)
# - VITE_GEMINI_API_KEY (your Gemini API key)
```

**Backend (.env):**
```bash
cd deployment/backend
copy .env.template .env
# Edit .env and fill in:
# - MONGODB_URI (your MongoDB connection string)
# - EMAIL_USER (your Gmail)
# - EMAIL_PASS (Gmail app password)
# - FRONTEND_URL (frontend URL after deployment)
```

### 3. Test Locally

**Frontend:**
```bash
cd deployment/frontend
npm install
npm run dev
```

**Backend:**
```bash
cd deployment/backend
npm install
npm run dev
```

### 4. Deploy to Google Cloud

**Install Google Cloud CLI:**
```bash
# Download from: https://cloud.google.com/sdk/docs/install
```

**Deploy Backend:**
```bash
cd deployment/backend
gcloud builds submit --tag gcr.io/YOUR_PROJECT_ID/eterna-backend
gcloud run deploy eterna-backend \
  --image gcr.io/YOUR_PROJECT_ID/eterna-backend \
  --platform managed \
  --region us-central1 \
  --allow-unauthenticated \
  --set-env-vars="$(cat .env | grep -v '^#' | xargs)"
```

**Deploy Frontend:**
```bash
cd deployment/frontend
gcloud builds submit --tag gcr.io/YOUR_PROJECT_ID/eterna-frontend
gcloud run deploy eterna-frontend \
  --image gcr.io/YOUR_PROJECT_ID/eterna-frontend \
  --platform managed \
  --region us-central1 \
  --allow-unauthenticated
```

### 5. Update Environment Variables

After deployment, update:
- Frontend `.env`: Set `VITE_API_URL` to your backend URL
- Backend `.env`: Set `FRONTEND_URL` to your frontend URL

Then rebuild and redeploy both services.

## 📝 Checklist

- [ ] Copy all files to deployment folder
- [ ] Create .env files from templates
- [ ] Fill in MongoDB connection string
- [ ] Fill in email credentials
- [ ] Fill in Gemini API key
- [ ] Test locally
- [ ] Deploy backend to Google Cloud
- [ ] Deploy frontend to Google Cloud
- [ ] Update environment variables with deployed URLs
- [ ] Redeploy with updated URLs
- [ ] Test production deployment

## 🆘 Need Help?

Check the deployment_guide.md in the brain folder for detailed instructions!
