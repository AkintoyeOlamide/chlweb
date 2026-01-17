# Supabase Setup Guide (Easier than Blob!)

Supabase is a free, easy-to-use database that works perfectly with Vercel. Setup takes just 5 minutes!

## Why Supabase?

✅ **Free tier** - 500MB database, 2GB bandwidth  
✅ **Easy setup** - Just create a project and table  
✅ **No complex configuration** - Works immediately  
✅ **Better than Blob** - Designed for structured data  

## Step-by-Step Setup

### 1. Create Supabase Account
- Go to [supabase.com](https://supabase.com)
- Click "Start your project"
- Sign up with GitHub (easiest) or email

### 2. Create a New Project
- Click "New Project"
- Choose an organization (or create one)
- Fill in:
  - **Name**: `shipments-db` (or any name)
  - **Database Password**: Create a strong password (save it!)
  - **Region**: Choose closest to you
- Click "Create new project"
- Wait 2-3 minutes for setup

### 3. Create the Shipments Table
Once your project is ready:

1. Go to **SQL Editor** (left sidebar)
2. Click **"New query"**
3. Paste this SQL:

```sql
-- Create shipments table
CREATE TABLE IF NOT EXISTS shipments (
  id BIGSERIAL PRIMARY KEY,
  "trackingNumber" TEXT UNIQUE NOT NULL,
  "originAddress" TEXT,
  "destinationAddress" TEXT,
  "originCity" TEXT,
  "destinationCity" TEXT,
  "originState" TEXT,
  "destinationState" TEXT,
  "originZip" TEXT,
  "destinationZip" TEXT,
  "originCountry" TEXT,
  "destinationCountry" TEXT,
  "customerName" TEXT,
  "customerEmail" TEXT,
  "packageDescription" TEXT,
  "weight" TEXT,
  "status" TEXT,
  "currentLocation" TEXT,
  "progress" INTEGER,
  "estimatedDelivery" TEXT,
  "origin" JSONB,
  "destination" JSONB,
  "history" JSONB,
  "carrier" TEXT,
  "serviceType" TEXT,
  "distance" TEXT,
  "transitTime" TEXT,
  "createdAt" TIMESTAMPTZ,
  "updatedAt" TIMESTAMPTZ
);

-- Enable Row Level Security (optional, for security)
ALTER TABLE shipments ENABLE ROW LEVEL SECURITY;

-- Create policy to allow all operations (for now)
CREATE POLICY "Allow all operations" ON shipments
  FOR ALL
  USING (true)
  WITH CHECK (true);
```

4. Click **"Run"** (or press Cmd/Ctrl + Enter)
5. You should see "Success. No rows returned"

### 4. Get Your API Keys
1. Go to **Settings** (gear icon, left sidebar)
2. Click **"API"**
3. Copy these two values:
   - **Project URL** (under "Project URL")
   - **anon public** key (under "Project API keys")

### 5. Add to Vercel Environment Variables
1. Go to **Vercel Dashboard** → Your Project
2. Go to **Settings** → **Environment Variables**
3. Add these two variables:

   **Name**: `SUPABASE_URL`  
   **Value**: (paste your Project URL)

   **Name**: `SUPABASE_ANON_KEY`  
   **Value**: (paste your anon public key)

4. Make sure both are set for **Production**, **Preview**, and **Development**
5. Click **"Save"**

### 6. Redeploy Your Project
- Push a new commit, OR
- Go to Deployments → Click three dots → Redeploy

## Verify It's Working

1. Create a tracking number in admin
2. Check Vercel function logs - should see: `✅ Successfully saved X shipments to Supabase`
3. Reload the page - tracking number should still be there!
4. Check Supabase dashboard → Table Editor → shipments table - you should see your data!

## Troubleshooting

**Error: "relation shipments does not exist"**
- Make sure you ran the SQL query to create the table

**Error: "Supabase not configured"**
- Check that environment variables are set in Vercel
- Make sure you redeployed after adding variables

**Data not persisting**
- Check Supabase dashboard → Table Editor to see if data is there
- Check Vercel function logs for errors

## That's It!

Supabase is much easier than Blob storage and works perfectly for this use case. Your tracking numbers will now persist reliably! 🎉

