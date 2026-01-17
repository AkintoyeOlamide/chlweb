// Vercel Serverless Function to handle shipments
// Uses Vercel Blob for persistent storage

import { put, list } from '@vercel/blob'

const BLOB_KEY = 'shipments.json'

// Get Blob token and store ID from environment variables
const getBlobToken = () => {
  return process.env.BLOB_READ_WRITE_TOKEN
}

const getBlobStoreId = () => {
  return process.env.BLOB_STORE_ID
}

// Store the blob URL after first successful save
let cachedBlobUrl = null

async function getShipments() {
  try {
    console.log('Fetching shipments from Blob storage...')
    
    // First, try using cached URL if available
    if (cachedBlobUrl) {
      try {
        const response = await fetch(cachedBlobUrl, { cache: 'no-store' })
        if (response.ok) {
          const text = await response.text()
          if (text && text.trim()) {
            const data = JSON.parse(text)
            if (Array.isArray(data)) {
              console.log(`✅ Loaded ${data.length} shipments from cached Blob URL`)
              return data
            }
          }
        }
      } catch (cacheError) {
        console.log('Cached URL failed, searching for blob...')
        cachedBlobUrl = null // Clear cache if it fails
      }
    }
    
    // List all blobs to find ours
    console.log(`Searching for blob with key: "${BLOB_KEY}"`)
    
    // Pass token explicitly if available
    const token = getBlobToken()
    console.log(`Token check: ${token ? '✅ Token found' : '❌ Token NOT found'}`)
    
    const listOptions = { limit: 100 }
    if (token) {
      listOptions.token = token
      console.log('Using explicit token for list()')
    } else {
      console.error('⚠️ No token available - will fail!')
    }
    
    const { blobs } = await list(listOptions)
    
    console.log(`Found ${blobs ? blobs.length : 0} total blobs`)
    
    if (blobs && blobs.length > 0) {
      // Log all blob pathnames for debugging
      console.log('Available blobs:', blobs.map(b => b.pathname).slice(0, 5))
      
      // Try multiple matching strategies
      let blob = blobs.find(b => b.pathname === BLOB_KEY)
      if (!blob) {
        blob = blobs.find(b => b.pathname === `/${BLOB_KEY}`)
      }
      if (!blob) {
        blob = blobs.find(b => b.pathname.endsWith(`/${BLOB_KEY}`))
      }
      if (!blob) {
        blob = blobs.find(b => b.pathname.includes(BLOB_KEY))
      }
      if (!blob) {
        // Use the most recent blob as fallback
        blob = blobs[0]
        console.log(`Using first blob as fallback: ${blob.pathname}`)
      }
      
      if (blob && blob.url) {
        console.log(`✅ Found blob: ${blob.pathname}`)
        console.log(`   URL: ${blob.url}`)
        
        // Cache the URL for next time
        cachedBlobUrl = blob.url
        
        // Fetch the blob content
        const response = await fetch(blob.url, {
          cache: 'no-store' // Always get fresh data
        })
        
        if (response.ok) {
          const text = await response.text()
          if (text && text.trim()) {
            try {
              const data = JSON.parse(text)
              if (Array.isArray(data)) {
                console.log(`✅ Loaded ${data.length} shipments from Blob`)
                return data
              } else {
                console.warn('Blob data is not an array:', typeof data)
              }
            } catch (parseError) {
              console.error('Error parsing blob data:', parseError.message)
              console.error('Raw text preview:', text.substring(0, 200))
            }
          } else {
            console.log('Blob content is empty')
          }
        } else {
          console.error('Failed to fetch blob:', response.status, response.statusText)
        }
      }
    } else {
      console.log(`No blobs found in store`)
    }
  } catch (error) {
    console.error('❌ Error fetching from Blob:', error.message)
    console.error('Error details:', error)
    if (error.message.includes('BLOB_READ_WRITE_TOKEN') || error.message.includes('BLOB_STORE_ID')) {
      console.error('⚠️ Blob storage may not be configured properly')
    }
  }
  
  console.log('Returning empty array - no shipments found')
  return []
}

async function saveShipments(shipments) {
  const dataToSave = Array.isArray(shipments) ? shipments : []
  const data = JSON.stringify(dataToSave, null, 2)
  
  // Check if Blob environment variables are set
  const hasBlobToken = !!process.env.BLOB_READ_WRITE_TOKEN
  const hasBlobStoreId = !!process.env.BLOB_STORE_ID
  
  console.log(`📦 Attempting to save ${dataToSave.length} shipments to Blob...`)
  console.log(`   Data size: ${data.length} bytes`)
  console.log(`   BLOB_READ_WRITE_TOKEN: ${hasBlobToken ? '✅ Set' : '❌ Missing'}`)
  console.log(`   BLOB_STORE_ID: ${hasBlobStoreId ? '✅ Set' : '❌ Missing'}`)
  
  if (!hasBlobToken || !hasBlobStoreId) {
    console.error('❌ Blob environment variables not set!')
    console.error('   Please ensure Blob store is connected to your Vercel project')
    console.error('   Go to: Vercel Dashboard > Your Project > Storage > Blob Store > Connect Project')
    return false
  }
  
  try {
    // Save to Blob - put will create or overwrite
    // Pass token explicitly if available
    const token = getBlobToken()
    const putOptions = {
      access: 'public',
      contentType: 'application/json',
      addRandomSuffix: false, // Keep same filename
    }
    if (token) {
      putOptions.token = token
    }
    
    const blob = await put(BLOB_KEY, data, putOptions)
    
    if (!blob || !blob.url) {
      console.error('❌ Blob save returned no URL!')
      console.error('   Blob response:', JSON.stringify(blob, null, 2))
      return false
    }
    
    console.log(`✅ Successfully saved to Blob!`)
    console.log(`   URL: ${blob.url}`)
    console.log(`   Pathname: ${blob.pathname}`)
    console.log(`   Shipments count: ${dataToSave.length}`)
    
    // Cache the URL for faster reads
    cachedBlobUrl = blob.url
    
    // Verify it was saved by trying to read it back immediately
    try {
      const verifyResponse = await fetch(blob.url, { 
        cache: 'no-store',
        headers: {
          'Cache-Control': 'no-cache'
        }
      })
      if (verifyResponse.ok) {
        const verifyText = await verifyResponse.text()
        const verifyData = JSON.parse(verifyText)
        console.log(`✅ Verification: Blob is accessible, size: ${verifyText.length} bytes`)
        console.log(`   Verified shipments count: ${Array.isArray(verifyData) ? verifyData.length : 'N/A'}`)
      } else {
        console.warn(`⚠️ Warning: Blob saved but verification fetch failed: ${verifyResponse.status}`)
        console.warn(`   Response: ${await verifyResponse.text()}`)
      }
    } catch (verifyError) {
      console.warn(`⚠️ Warning: Could not verify blob save: ${verifyError.message}`)
    }
    
    return true
  } catch (error) {
    console.error('❌ CRITICAL: Error saving to Blob!')
    console.error(`   Error message: ${error.message}`)
    console.error(`   Error name: ${error.name}`)
    if (error.stack) {
      console.error(`   Error stack: ${error.stack}`)
    }
    
    // Check for specific error types
    if (error.message.includes('BLOB_READ_WRITE_TOKEN') || error.message.includes('BLOB_STORE_ID')) {
      console.error('⚠️ Blob storage environment variables not configured')
      console.error('   Check: Vercel Dashboard > Storage > Blob Store')
      console.error('   Make sure the Blob store is connected to your project')
    }
    
    if (error.message.includes('token') || error.message.includes('unauthorized') || error.message.includes('401')) {
      console.error('⚠️ Authentication issue - Blob store may not be connected to project')
      console.error('   Solution: Go to Blob Store > Click "Connect Project" > Redeploy')
    }
    
    if (error.message.includes('403') || error.message.includes('forbidden')) {
      console.error('⚠️ Permission denied - Check Blob store access settings')
    }
    
    return false
  }
}

export default async function handler(req, res) {
  // Enable CORS
  res.setHeader('Access-Control-Allow-Credentials', true)
  res.setHeader('Access-Control-Allow-Origin', '*')
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,PATCH,DELETE,POST,PUT')
  res.setHeader('Access-Control-Allow-Headers', 'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version')

  if (req.method === 'OPTIONS') {
    res.status(200).end()
    return
  }

  if (req.method === 'GET') {
    // Get all shipments or a specific one
    const { trackingNumber } = req.query
    console.log('📤 GET request received', trackingNumber ? `for tracking: ${trackingNumber}` : 'for all shipments')
    
    const shipments = await getShipments()
    console.log(`   Found ${shipments.length} shipments in storage`)
    
    if (trackingNumber) {
      const searchTracking = trackingNumber.toUpperCase().trim()
      console.log(`   Searching for: "${searchTracking}"`)
      
      const shipment = shipments.find(s => 
        s.trackingNumber && s.trackingNumber.toUpperCase() === searchTracking
      )
      
      if (shipment) {
        console.log(`✅ Found shipment: ${shipment.trackingNumber}`)
        return res.status(200).json(shipment)
      } else {
        console.log(`❌ Shipment not found: "${searchTracking}"`)
        console.log(`   Available tracking numbers:`, shipments.map(s => s.trackingNumber).slice(0, 5))
        return res.status(404).json({ error: 'Shipment not found' })
      }
    }
    
    console.log(`✅ Returning ${shipments.length} shipments`)
    return res.status(200).json(shipments)
  }

  if (req.method === 'POST') {
    // Create or update a shipment
    const shipment = req.body
    console.log('📥 POST request received for shipment:', shipment.trackingNumber)
    
    let shipments = await getShipments()
    console.log(`   Current shipments in storage: ${shipments.length}`)
    
    // Ensure shipments is an array
    if (!Array.isArray(shipments)) {
      console.warn('   Shipments is not an array, resetting to empty array')
      shipments = []
    }
    
    const existingIndex = shipments.findIndex(s => 
      s.trackingNumber.toUpperCase() === shipment.trackingNumber.toUpperCase()
    )
    
    if (existingIndex >= 0) {
      // Update existing
      console.log(`   Updating existing shipment at index ${existingIndex}`)
      shipments[existingIndex] = { ...shipments[existingIndex], ...shipment, updatedAt: new Date().toISOString() }
    } else {
      // Create new
      console.log(`   Creating new shipment: ${shipment.trackingNumber}`)
      const newShipment = { ...shipment, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() }
      shipments.push(newShipment)
    }
    
    console.log(`   Total shipments after update: ${shipments.length}`)
    
    // Save to Blob
    const saved = await saveShipments(shipments)
    
    if (!saved) {
      console.error('❌ CRITICAL: Failed to save to Blob storage!')
      console.error('   The shipment will be returned but may not persist after reload.')
      console.error('   Check Vercel function logs for detailed error messages.')
    }
    
    // Always return the shipment data, even if Blob save failed
    // This ensures the client gets the data immediately
    const responseShipment = existingIndex >= 0 ? shipments[existingIndex] : shipments[shipments.length - 1]
    console.log(`✅ Returning shipment: ${responseShipment.trackingNumber}`)
    
    if (existingIndex >= 0) {
      return res.status(200).json(responseShipment)
    } else {
      return res.status(201).json(responseShipment)
    }
  }

  if (req.method === 'PUT') {
    // Update a shipment
    const shipment = req.body
    const shipments = await getShipments()
    const existingIndex = shipments.findIndex(s => 
      s.trackingNumber.toUpperCase() === shipment.trackingNumber.toUpperCase()
    )
    
    if (existingIndex >= 0) {
      shipments[existingIndex] = { ...shipments[existingIndex], ...shipment, updatedAt: new Date().toISOString() }
      await saveShipments(shipments)
      return res.status(200).json(shipments[existingIndex])
    } else {
      return res.status(404).json({ error: 'Shipment not found' })
    }
  }

  if (req.method === 'DELETE') {
    // Delete a shipment
    const { trackingNumber } = req.query
    const shipments = await getShipments()
    const existingIndex = shipments.findIndex(s => 
      s.trackingNumber.toUpperCase() === trackingNumber.toUpperCase()
    )
    
    if (existingIndex >= 0) {
      shipments.splice(existingIndex, 1)
      await saveShipments(shipments)
      return res.status(200).json({ message: 'Shipment deleted' })
    } else {
      return res.status(404).json({ error: 'Shipment not found' })
    }
  }

  res.status(405).json({ error: 'Method not allowed' })
}

