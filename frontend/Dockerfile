# Stage 1: Build the application
FROM node:22-alpine AS build

WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy source code and .env file
COPY . .

# Build arguments with hardcoded defaults (FIXED: Added /api to URL)
ARG VITE_API_URL=https://eterna-backend-1028666822877.us-central1.run.app/api
ARG VITE_GEMINI_API_KEY=AIzaSyCTfMnXi5uoCTluX1E_xUF2U8SOjfgvryY

# Set as environment variables for build
ENV VITE_API_URL=$VITE_API_URL
ENV VITE_GEMINI_API_KEY=$VITE_GEMINI_API_KEY

# Build the application
RUN npm run build

# Stage 2: Serve with nginx
FROM nginx:alpine

# Copy built files from build stage
COPY --from=build /app/dist /usr/share/nginx/html

# Copy nginx configuration
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Expose port 8080 (Google Cloud Run requirement)
EXPOSE 8080

# Start nginx
CMD ["nginx", "-g", "daemon off;"]