# Fix: BLOB_READ_WRITE_TOKEN Not Found

## The Error
```
Vercel Blob: No token found. Either configure the `BLOB_READ_WRITE_TOKEN` environment variable, or pass a `token` option to your calls.
```

## What This Means
The Blob store is connected, but the environment variable isn't available to your serverless function. This happens when:
1. Environment variables aren't set in Vercel
2. The project wasn't redeployed after connecting the Blob store
3. Environment variables aren't enabled for the right environments

## Quick Fix (3 Steps)

### Step 1: Verify Environment Variables
1. Go to **Vercel Dashboard** → Your Project (`securaexpress`)
2. Go to **Settings** → **Environment Variables**
3. Look for:
   - `BLOB_READ_WRITE_TOKEN` 
   - `BLOB_STORE_ID`
4. If they're missing, the Blob store isn't properly connected

### Step 2: Reconnect Blob Store (if needed)
1. Go to **Storage** tab
2. Click on your Blob store
3. Click **"Connect Project"** button (top right)
4. Select your project if prompted
5. This will automatically set the environment variables

### Step 3: Redeploy (CRITICAL!)
**You MUST redeploy after connecting:**

1. Go to **Deployments**
2. Click the **three dots** (⋯) on the latest deployment
3. Click **"Redeploy"**
4. Wait for deployment to complete

OR

Push a new commit to trigger automatic redeploy:
```bash
git add .
git commit -m "Fix blob storage"
git push
```

## Verify It's Fixed

After redeploying:

1. Create a tracking number in admin
2. Check **Functions** → `api/shipments.js` → **Logs**
3. You should now see:
   ```
   BLOB_READ_WRITE_TOKEN: ✅ Set
   BLOB_STORE_ID: ✅ Set
   ✅ Successfully saved to Blob!
   ```

Instead of the error message.

## Why This Happens

When you connect a Blob store to a project, Vercel sets environment variables. However, **existing deployments don't automatically get these variables**. You need to redeploy for the function to access them.

## Alternative: Manual Environment Variable Setup

If reconnecting doesn't work:

1. Go to **Storage** → Your Blob Store
2. Go to **Settings** tab
3. Copy the **Read/Write Token**
4. Go to **Project Settings** → **Environment Variables**
5. Add:
   - **Name**: `BLOB_READ_WRITE_TOKEN`
   - **Value**: (paste the token)
   - **Environments**: Select all (Production, Preview, Development)
6. Add:
   - **Name**: `BLOB_STORE_ID`  
   - **Value**: (your store ID - shown in Blob store settings)
   - **Environments**: Select all
7. **Redeploy** the project

The code has been updated to pass the token explicitly if available, which should help, but you still need the environment variables set in Vercel!

