# Vercel Blob Storage Setup Guide

## Why Tracking Numbers Disappear

If tracking numbers disappear after refresh, it means **Vercel Blob storage is not configured**. The serverless function needs persistent storage to save data between requests.

## Step-by-Step Setup

### 1. Go to Vercel Dashboard
- Visit [vercel.com](https://vercel.com)
- Log in to your account
- Select your project

### 2. Navigate to Storage
- Click on your project
- Go to the **"Storage"** tab (in the left sidebar)
- You should see options like "Blob", "KV", "Postgres", etc.

### 3. Create a Blob Store
- Click the **"Create"** button on the **"Blob"** card
- Give it a name (e.g., `shipments-storage`)
- Click **"Create"**

### 4. Verify Setup
- After creating, Vercel automatically sets environment variables:
  - `BLOB_READ_WRITE_TOKEN`
  - `BLOB_STORE_ID`
- These are automatically available to your serverless functions

### 5. Redeploy Your Project
- After creating the Blob store, **redeploy your project**
- You can do this by:
  - Pushing a new commit, OR
  - Going to Deployments > Click the three dots > Redeploy

### 6. Test
- Create a tracking number in the admin
- Check Vercel function logs (Functions tab > View logs)
- You should see: `✅ Successfully saved to Blob: [URL]`
- Reload the page - the tracking number should still be there

## Troubleshooting

### Check Function Logs
1. Go to Vercel Dashboard > Your Project > Functions
2. Click on `api/shipments.js`
3. View the logs
4. Look for error messages like:
   - `❌ Blob save failed: [error]`
   - `⚠️ Blob storage not configured`

### Common Issues

**Issue**: "BLOB_READ_WRITE_TOKEN is not defined"
- **Solution**: Make sure you created the Blob store and redeployed

**Issue**: "No blobs found"
- **Solution**: This is normal on first use. Create a tracking number first, then it will appear.

**Issue**: Data saves but disappears on reload
- **Solution**: Check if Blob store is actually created and environment variables are set

## Verify Blob is Working

After setup, check the function logs when you:
1. Create a tracking number - should see: `✅ Successfully saved to Blob`
2. Reload the page - should see: `✅ Loaded X shipments from Blob`

If you see errors instead, Blob storage is not properly configured.

