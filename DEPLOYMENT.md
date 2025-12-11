# Deployment Guide for Render

This guide will help you deploy both the frontend and backend to Render.

## Prerequisites

1. A GitHub account
2. A Render account (sign up at https://render.com)
3. Your code pushed to a GitHub repository

## Step 1: Deploy Backend

1. Log in to Render dashboard
2. Click "New +" and select "Web Service"
3. Connect your GitHub repository
4. Configure the service:
   - **Name**: `forms-lite-backend` (or your preferred name)
   - **Root Directory**: `backend`
   - **Environment**: `Node`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
5. Add Environment Variables:
   - `NODE_ENV` = `production`
   - `PORT` = `3001` (optional, Render will assign one automatically)
6. Click "Create Web Service"
7. Wait for deployment to complete
8. **Copy the service URL** (e.g., `https://forms-lite-backend.onrender.com`)

## Step 2: Deploy Frontend

1. In Render dashboard, click "New +" and select "Web Service"
2. Connect the same GitHub repository
3. Configure the service:
   - **Name**: `forms-lite-frontend` (or your preferred name)
   - **Root Directory**: `frontend`
   - **Environment**: `Node`
   - **Build Command**: `npm install && npm run build`
   - **Start Command**: `npx serve -s build -l 3000`
4. Add Environment Variables:
   - `REACT_APP_API_URL` = `https://your-backend-url.onrender.com` (use the URL from Step 1)
   - `NODE_ENV` = `production`
5. Click "Create Web Service"
6. Wait for deployment to complete

## Step 3: Update Backend CORS (if needed)

If you encounter CORS issues, you may need to update the backend to allow your frontend domain. Edit `backend/server.js` and update the CORS configuration:

```javascript
app.use(cors({
  origin: ['https://your-frontend-url.onrender.com', 'http://localhost:3000']
}));
```

## Alternative: Using render.yaml

You can also use the provided `render.yaml` files for automatic configuration:

1. For backend: Render will automatically detect `backend/render.yaml`
2. For frontend: Render will automatically detect `frontend/render.yaml`

**Note**: Make sure to update the `REACT_APP_API_URL` in `frontend/render.yaml` with your actual backend URL after deployment.

## Troubleshooting

### Backend Issues
- Check logs in Render dashboard
- Ensure `data/` directory permissions allow file creation
- Verify PORT environment variable is set correctly

### Frontend Issues
- Verify `REACT_APP_API_URL` is set correctly
- Check browser console for CORS errors
- Ensure build completes successfully

### CORS Errors
- Update backend CORS configuration to include frontend URL
- Check that API URLs are correct in environment variables

## Testing

After deployment:
1. Visit your frontend URL
2. Fill out and submit the form
3. Navigate to the "View Responses" page
4. Verify responses appear in the table

