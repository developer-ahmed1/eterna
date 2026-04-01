@echo off
echo Deploying Frontend to Google Cloud Run...
echo.

cd /d C:\Users\Ahmed\Downloads\eterna-ai-jewelry-designer\deployment\frontend

echo Building and deploying with environment variables...
gcloud builds submit ^
  --tag gcr.io/gen-lang-client-0907466762/eterna-frontend ^
  --build-arg VITE_API_URL=https://eterna-backend-1028666822877.us-central1.run.app ^
  --build-arg VITE_GEMINI_API_KEY=AIzaSyCTfMnXi5uoCTluX1E_xUF2U8SOjfgvryY

echo.
echo Deploying to Cloud Run...
gcloud run deploy eterna-frontend ^
  --image gcr.io/gen-lang-client-0907466762/eterna-frontend ^
  --platform managed ^
  --region us-central1 ^
  --allow-unauthenticated

echo.
echo Done!
echo Your frontend URL: https://eterna-frontend-1028666822877.us-central1.run.app
