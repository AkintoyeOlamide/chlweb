# Verify Blob Store Connection

Based on your Blob store page, here's what to check:

## What I See:
- ✅ Blob store exists: "secura-express"
- ✅ Created 24h ago
- ❌ Storage: 0 B (no data saved yet)
- ✅ Resource: "secura-express" is listed

## Step 1: Verify Project Connection

1. On the Blob store page, look for:
   - A "Connect Project" button (top right)
   - Or check if it shows "Connected" status
   
2. If you see "Connect Project":
   - Click it
   - Select your project
   - This sets the environment variables automatically

## Step 2: Check Environment Variables

1. Go to **Vercel Dashboard** → Your Project (`securaexpress`)
2. Go to **Settings** → **Environment Variables**
3. Look for these two variables:
   - `BLOB_READ_WRITE_TOKEN` 
   - `BLOB_STORE_ID`

4. If they're missing:
   - Go back to Blob store
   - Click "Connect Project" 
   - Or go to Blob store Settings tab to get the token manually

## Step 3: Get Token Manually (if needed)

If environment variables aren't auto-set:

1. On Blob store page, click **"Settings"** (left sidebar)
2. Find **"Read/Write Token"**
3. Copy the token
4. Go to **Project Settings** → **Environment Variables**
5. Add:
   - **Name**: `BLOB_READ_WRITE_TOKEN`
   - **Value**: (paste token)
   - **Environments**: ✅ Production ✅ Preview ✅ Development
6. Add:
   - **Name**: `BLOB_STORE_ID`
   - **Value**: (your store ID - shown in Settings)
   - **Environments**: ✅ All

## Step 4: Redeploy (CRITICAL!)

After setting environment variables:

1. Go to **Deployments**
2. Click **three dots** (⋯) → **Redeploy**
3. Wait for deployment

OR push a commit:
```bash
git add .
git commit -m "Add blob environment variables"
git push
```

## Step 5: Test

After redeploying:

1. Create a tracking number in admin
2. Go back to Blob store → **Browser** tab
3. You should see `shipments.json` appear!
4. Storage should show > 0 B

## Quick Check

After redeploy, check function logs:
- Should see: `BLOB_READ_WRITE_TOKEN: ✅ Set`
- Should see: `✅ Successfully saved to Blob!`

If you still see the token error, the environment variables aren't being passed to the function - you need to redeploy!

