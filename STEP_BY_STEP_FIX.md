# Step-by-Step Fix: BLOB_READ_WRITE_TOKEN Error

## The Problem
Your function can't find `BLOB_READ_WRITE_TOKEN`. This means the environment variable isn't set in Vercel.

## Solution: Two Options

---

## OPTION 1: Auto-Connect (Easiest) ⭐

### Step 1: Go to Blob Store
1. Open **Vercel Dashboard**
2. Click **"Storage"** tab (left sidebar)
3. Click on your **Blob store** (`secura-express`)

### Step 2: Connect to Project
1. Look for **"Connect Project"** button (top right, next to "Open in Observability")
2. Click **"Connect Project"**
3. A modal will open
4. Select your project: **"securaexpress"** (or whatever your project name is)
5. Click **"Connect"** or **"Save"**

### Step 3: Verify Environment Variables Were Set
1. Go to **Settings** → **Environment Variables** (in your project, not Blob store)
2. You should now see:
   - ✅ `BLOB_READ_WRITE_TOKEN` 
   - ✅ `BLOB_STORE_ID`
3. If you see them, proceed to Step 4
4. If you DON'T see them, use **OPTION 2** below

### Step 4: Redeploy (MANDATORY!)
1. Go to **Deployments** tab
2. Find your latest deployment
3. Click the **three dots** (⋯) on the right
4. Click **"Redeploy"**
5. Wait for deployment to finish (1-2 minutes)

### Step 5: Test
1. Create a tracking number in admin
2. Check **Functions** → `api/shipments.js` → **Logs**
3. You should see:
   ```
   BLOB_READ_WRITE_TOKEN: ✅ Set
   ✅ Successfully saved to Blob!
   ```

---

## OPTION 2: Manual Setup (If Auto-Connect Doesn't Work)

### Step 1: Get the Token from Blob Store
1. Go to **Vercel Dashboard** → **Storage**
2. Click on your **Blob store**
3. Click **"Settings"** tab (left sidebar)
4. Find **"Read/Write Token"** section
5. Click **"Show"** or **"Copy"** to reveal the token
6. **Copy the token** (it's a long string)

### Step 2: Get the Store ID
1. Still in Blob store **Settings** tab
2. Look for **"Store ID"** or check the URL - it might show the ID
3. Copy the Store ID (usually a short string)

### Step 3: Add Environment Variables to Project
1. Go to **Vercel Dashboard** → Your Project (`securaexpress`)
2. Click **"Settings"** tab
3. Click **"Environment Variables"** (left sidebar)
4. Click **"Add New"** button

5. Add First Variable:
   - **Name**: `BLOB_READ_WRITE_TOKEN`
   - **Value**: (paste the token you copied)
   - **Environments**: 
     - ✅ Production
     - ✅ Preview
     - ✅ Development
   - Click **"Save"**

6. Add Second Variable:
   - Click **"Add New"** again
   - **Name**: `BLOB_STORE_ID`
   - **Value**: (paste the store ID)
   - **Environments**: 
     - ✅ Production
     - ✅ Preview
     - ✅ Development
   - Click **"Save"**

### Step 4: Redeploy (MANDATORY!)
1. Go to **Deployments** tab
2. Click **three dots** (⋯) on latest deployment
3. Click **"Redeploy"**
4. Wait for deployment to finish

### Step 5: Test
1. Create a tracking number
2. Check logs - should see success messages

---

## How to Verify It's Working

### Check 1: Environment Variables
- Go to **Settings** → **Environment Variables**
- Should see both variables listed

### Check 2: Function Logs
After redeploying and creating a tracking number:
- Go to **Functions** → `api/shipments.js` → **View Logs**
- Should see:
  ```
  BLOB_READ_WRITE_TOKEN: ✅ Set
  BLOB_STORE_ID: ✅ Set
  ✅ Successfully saved to Blob!
  ```

### Check 3: Blob Store Browser
1. Go to **Storage** → Your Blob Store → **Browser** tab
2. After creating a tracking number, you should see:
   - `shipments.json` file appear
   - Storage should show > 0 B

---

## Common Issues

### "I connected but still getting error"
→ **You must redeploy!** Environment variables only work after redeploy.

### "I don't see Connect Project button"
→ The store might already be connected. Check Settings → Environment Variables instead.

### "Environment variables exist but still not working"
→ Make sure they're enabled for **all environments** (Production, Preview, Development)

### "Still getting token error after redeploy"
→ Double-check the token value is correct (no extra spaces, complete token)

---

## Quick Checklist

- [ ] Blob store exists
- [ ] Connected to project (or manually set env vars)
- [ ] Environment variables visible in Settings
- [ ] Variables enabled for all environments
- [ ] **Redeployed after setting variables** ⚠️ CRITICAL
- [ ] Checked logs - see ✅ Set messages
- [ ] Created test tracking number
- [ ] Verified in Blob Browser tab

---

## Still Not Working?

If you've done all steps and still get the error:

1. **Double-check token value:**
   - Go to Blob Store → Settings
   - Copy token again
   - Go to Project → Environment Variables
   - Delete old `BLOB_READ_WRITE_TOKEN`
   - Add new one with fresh token
   - Redeploy

2. **Check deployment logs:**
   - Go to Deployments
   - Click on the deployment
   - Check if there are any build errors

3. **Try disconnecting and reconnecting:**
   - Go to Blob Store
   - Disconnect from project (if option exists)
   - Reconnect to project
   - Redeploy

The key is: **Environment variables only work after redeploy!** 🚀

