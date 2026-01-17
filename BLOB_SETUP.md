# Setting Up Blob Storage for Persistent Tracking Data

To ensure tracking numbers persist across page reloads and deployments, you need to set up Vercel Blob storage.

## Steps to Set Up Blob Storage:

1. **Go to your Vercel project dashboard**
   - Navigate to your project on vercel.com

2. **Open the Storage tab**
   - Click on the "Storage" tab in your project dashboard

3. **Create a Blob store**
   - Click the "Create" button on the "Blob" card
   - Give it a name (e.g., "shipments-storage")
   - Vercel will automatically configure the necessary environment variables

4. **Redeploy your project**
   - After creating the Blob store, redeploy your project
   - The environment variables will be automatically available to your serverless functions

## Verify Setup:

After setup, when you create a tracking number:
- It should persist after page reload
- It should be accessible from any device/browser
- It should persist across deployments

## Troubleshooting:

If tracking numbers still disappear after reload:
1. Check Vercel function logs for Blob-related errors
2. Verify the Blob store is created and active
3. Make sure you've redeployed after creating the Blob store
4. Check that `BLOB_READ_WRITE_TOKEN` environment variable is set in your Vercel project

