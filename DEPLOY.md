# ✅ Deployment Files - Ready to Deploy!

## 📂 Structure Created

```
deployment/
├── frontend/
│   ├── src/
│   │   ├── components/      ✓ (16 files)
│   │   ├── pages/           ✓ (15 files)
│   │   ├── services/        ✓ (geminiService.ts)
│   │   ├── utils/           ✓ (rateLimit.ts)
│   │   ├── data/            ✓ (catalog.ts)
│   │   ├── types/           ✓ (index.ts)
│   │   ├── App.tsx          ✓
│   │   ├── index.tsx        ✓
│   │   └── index.css        ✓
│   ├── index.html           ✓
│   ├── package.json         ✓
│   ├── tsconfig.json        ✓
│   ├── vite.config.ts       ✓
│   ├── Dockerfile           ✓
│   ├── nginx.conf           ✓
│   └── .env                 ✓ (copied from .env.local)
│
└── backend/
    ├── routes/              ✓ (orders.js)
    ├── models/              ✓ (Order.js)
    ├── config/              ✓ (database.js)
    ├── utils/               ✓ (email.js)
    ├── server.js            ✓
    ├── package.json         ✓
    ├── Dockerfile           ✓
    └── .env                 ✓ (copied from server/.env)
```

## 🚀 Ready to Deploy!

Your files are now organized and ready for Google Cloud deployment.

### Quick Test Locally:

**Test Frontend:**
```bash
cd deployment/frontend
npm install
npm run dev
```

**Test Backend:**
```bash
cd deployment/backend
npm install
npm run dev
```

### Deploy to Google Cloud:

**1. Install Google Cloud CLI** (if not installed):
```bash
# Download from: https://cloud.google.com/sdk/docs/install
```

**2. Login and Set Project:**
```bash
gcloud auth login
gcloud config set project YOUR_PROJECT_ID
```

**3. Deploy Backend:**
```bash
cd deployment/backend

# Build and deploy
gcloud run deploy eterna-backend \
  --source . \
  --platform managed \
  --region us-central1 \
  --allow-unauthenticated \
  --set-env-vars PORT=8080

# Note the backend URL from output
```

**4. Update Frontend .env:**
```bash
cd ../frontend
# Edit .env file:
# Set VITE_API_URL to your backend URL from step 3
```

**5. Deploy Frontend:**
```bash
# Build and deploy
gcloud run deploy eterna-frontend \
  --source . \
  --platform managed \
  --region us-central1 \
  --allow-unauthenticated
```

**6. Update Backend CORS:**
```bash
cd ../backend
# Edit .env file:
# Set FRONTEND_URL to your frontend URL from step 5

# Redeploy backend
gcloud run deploy eterna-backend \
  --source . \
  --platform managed \
  --region us-central1 \
  --allow-unauthenticated
```

## ✨ That's It!

Your Eterna Jewelry website should now be live on Google Cloud!

### 📝 Post-Deployment:
- [ ] Test all features (AI generation, orders, admin panel)
- [ ] Verify email notifications work
- [ ] Check payment screenshot uploads
- [ ] Test mobile responsiveness
- [ ] Set up custom domain (optional)

### 🔗 Useful Commands:

**View logs:**
```bash
gcloud run services logs read eterna-backend --region us-central1
gcloud run services logs read eterna-frontend --region us-central1
```

**Update deployment:**
```bash
gcloud run deploy eterna-backend --source . --region us-central1
```

**Delete deployment:**
```bash
gcloud run services delete eterna-backend --region us-central1
gcloud run services delete eterna-frontend --region us-central1
```
