# Vercel Deployment Checklist - Blob Storage

Since everything works locally but storage isn't working on Vercel, follow these steps:

## Step 1: Verify Blob Store Connection

1. Go to **Vercel Dashboard** → Your Project (`securaexpress`)
2. Click **"Storage"** tab
3. Verify your Blob store shows **"Connected"** status
4. If not connected, click **"Connect Project"** button

## Step 2: Check Environment Variables

1. Go to **Settings** → **Environment Variables**
2. Verify these exist:
   - `BLOB_READ_WRITE_TOKEN` ✅
   - `BLOB_STORE_ID` ✅
3. Make sure they're enabled for:
   - ✅ Production
   - ✅ Preview  
   - ✅ Development

## Step 3: Redeploy After Connection

**IMPORTANT:** After connecting the Blob store, you MUST redeploy:

1. Go to **Deployments**
2. Click the **three dots** (⋯) on the latest deployment
3. Click **"Redeploy"**
4. OR push a new commit to trigger redeploy

## Step 4: Test and Check Logs

After redeploying:

1. Create a tracking number in admin
2. Go to **Functions** → `api/shipments.js` → **View Logs**
3. Look for these messages:

**✅ Success:**
```
📦 Attempting to save 1 shipments to Blob...
BLOB_READ_WRITE_TOKEN: ✅ Set
BLOB_STORE_ID: ✅ Set
✅ Successfully saved to Blob!
✅ Verification: Blob is accessible
```

**❌ Error (if not working):**
```
BLOB_READ_WRITE_TOKEN: ❌ Missing
BLOB_STORE_ID: ❌ Missing
❌ Blob environment variables not set!
```

## Step 5: Verify Data Persists

1. Create a tracking number
2. Check Vercel Blob dashboard → **Browser** tab
3. You should see `shipments.json` file
4. Reload the admin page - tracking number should still be there

## Common Issues

### Issue: Environment variables show as "Set" but still not working
**Solution:** 
- Disconnect and reconnect the Blob store
- Redeploy the project

### Issue: "401 Unauthorized" error
**Solution:**
- Blob store is not properly connected
- Go to Blob Store → Click "Connect Project" → Redeploy

### Issue: Data saves but disappears on reload
**Solution:**
- Check if blob is actually being created in Blob dashboard
- Check function logs for read errors
- Verify blob URL is being cached correctly

## Quick Test

After setup, the logs will show:
- ✅ Environment variables status
- ✅ Save success/failure
- ✅ Verification that blob is accessible
- ✅ Exact error messages if something fails

This will help identify exactly what's wrong!

