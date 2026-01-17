import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import '../App.css'

const ADMIN_PASSWORD = 'secura@2025'

function Admin() {
  const navigate = useNavigate()
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [password, setPassword] = useState('')
  const [passwordError, setPasswordError] = useState('')
  const [showScrollTop, setShowScrollTop] = useState(false)
  const [formData, setFormData] = useState({
    originAddress: '',
    destinationAddress: '',
    originCity: '',
    destinationCity: '',
    originState: '',
    destinationState: '',
    originZip: '',
    destinationZip: '',
    originCountry: '',
    destinationCountry: '',
    customerName: '',
    customerEmail: '',
    packageDescription: '',
    weight: '',
    status: 'pending'
  })
  const [trackingNumber, setTrackingNumber] = useState('')
  const [shipments, setShipments] = useState([])
  const [selectedTrackingNumber, setSelectedTrackingNumber] = useState('')
  const [updateStatus, setUpdateStatus] = useState('')
  const [updateLocation, setUpdateLocation] = useState('')
  const [updateDescription, setUpdateDescription] = useState('')
  const [updateProgress, setUpdateProgress] = useState('')

  useEffect(() => {
    // Check if user is already authenticated (session storage)
    const authStatus = sessionStorage.getItem('adminAuthenticated')
    if (authStatus === 'true') {
      setIsAuthenticated(true)
    }
  }, [])

  useEffect(() => {
    // Only load shipments if authenticated
    if (!isAuthenticated) return

    // Load existing shipments from API
    const loadShipments = async () => {
      try {
        const response = await fetch('/api/shipments')
        if (response.ok) {
          const data = await response.json()
          // If API returns data, use it
          if (Array.isArray(data) && data.length > 0) {
            setShipments(data)
            // Also save to localStorage as backup
            localStorage.setItem('shipments', JSON.stringify(data))
          } else {
            // API returned empty, try localStorage
            const savedShipments = localStorage.getItem('shipments')
            if (savedShipments) {
              try {
                const parsed = JSON.parse(savedShipments)
                if (Array.isArray(parsed) && parsed.length > 0) {
                  setShipments(parsed)
                }
              } catch (parseError) {
                console.error('Error parsing localStorage shipments:', parseError)
              }
            }
          }
        } else {
          // API failed, try localStorage
          const savedShipments = localStorage.getItem('shipments')
          if (savedShipments) {
            try {
              const parsed = JSON.parse(savedShipments)
              if (Array.isArray(parsed) && parsed.length > 0) {
                setShipments(parsed)
              }
            } catch (parseError) {
              console.error('Error parsing localStorage shipments:', parseError)
            }
          }
        }
      } catch (error) {
        console.error('Error loading shipments:', error)
        // Fallback to localStorage for backward compatibility
        const savedShipments = localStorage.getItem('shipments')
        if (savedShipments) {
          try {
            const parsed = JSON.parse(savedShipments)
            if (Array.isArray(parsed)) {
              setShipments(parsed)
            }
          } catch (parseError) {
            console.error('Error parsing localStorage shipments:', parseError)
          }
        }
      }
    }
    loadShipments()

    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 300)
    }

    window.addEventListener('scroll', handleScroll)
    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [isAuthenticated])

  const handlePasswordSubmit = (e) => {
    e.preventDefault()
    if (password === ADMIN_PASSWORD) {
      setIsAuthenticated(true)
      sessionStorage.setItem('adminAuthenticated', 'true')
      setPasswordError('')
      setPassword('')
    } else {
      setPasswordError('Incorrect password. Please try again.')
      setPassword('')
    }
  }

  const handleLogout = () => {
    setIsAuthenticated(false)
    sessionStorage.removeItem('adminAuthenticated')
  }

  // Show password form if not authenticated
  if (!isAuthenticated) {
    return (
      <div className="page">
        <div style={{
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'linear-gradient(135deg, #1e40af 0%, #3b82f6 100%)',
          padding: '2rem'
        }}>
          <div style={{
            background: 'white',
            padding: '3rem',
            borderRadius: '12px',
            boxShadow: '0 10px 40px rgba(0,0,0,0.2)',
            maxWidth: '400px',
            width: '100%'
          }}>
            <div style={{
              textAlign: 'center',
              marginBottom: '2rem'
            }}>
              <h1 style={{
                fontSize: '2rem',
                fontWeight: 'bold',
                color: '#1e40af',
                marginBottom: '0.5rem'
              }}>
                Admin Portal
              </h1>
              <p style={{
                color: '#666',
                fontSize: '0.9rem'
              }}>
                Enter password to access
              </p>
            </div>
            <form onSubmit={handlePasswordSubmit}>
              <div style={{ marginBottom: '1.5rem' }}>
                <label htmlFor="admin-password" style={{
                  display: 'block',
                  marginBottom: '0.5rem',
                  color: '#333',
                  fontWeight: '500'
                }}>
                  Password
                </label>
                <input
                  id="admin-password"
                  type="password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value)
                    setPasswordError('')
                  }}
                  placeholder="Enter admin password"
                  required
                  style={{
                    width: '100%',
                    padding: '0.75rem',
                    border: passwordError ? '2px solid #f33d3d' : '2px solid #ddd',
                    borderRadius: '6px',
                    fontSize: '1rem',
                    outline: 'none',
                    transition: 'border-color 0.2s'
                  }}
                  autoFocus
                />
                {passwordError && (
                  <p style={{
                    color: '#f33d3d',
                    fontSize: '0.875rem',
                    marginTop: '0.5rem'
                  }}>
                    {passwordError}
                  </p>
                )}
              </div>
              <button
                type="submit"
                style={{
                  width: '100%',
                  padding: '0.875rem',
                  background: '#1e40af',
                  color: 'white',
                  border: 'none',
                  borderRadius: '6px',
                  fontSize: '1rem',
                  fontWeight: '600',
                  cursor: 'pointer',
                  transition: 'background 0.2s'
                }}
                onMouseOver={(e) => e.target.style.background = '#3b82f6'}
                onMouseOut={(e) => e.target.style.background = '#1e40af'}
              >
                Access Admin Portal
              </button>
            </form>
            <div style={{
              marginTop: '1.5rem',
              textAlign: 'center'
            }}>
              <Link
                to="/"
                style={{
                  color: '#666',
                  textDecoration: 'none',
                  fontSize: '0.875rem'
                }}
              >
                ← Back to Home
              </Link>
            </div>
          </div>
        </div>
      </div>
    )
  }

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const generateTrackingNumber = () => {
    const prefix = 'CHL'
    const randomNum = Math.floor(100000 + Math.random() * 900000)
    return `${prefix}-${randomNum}`
  }


  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    // Check if both addresses are provided
    if (!formData.originAddress || !formData.destinationAddress) {
      alert('Please provide both origin and destination addresses')
      return
    }

    // Generate tracking number
    const newTrackingNumber = generateTrackingNumber()
    setTrackingNumber(newTrackingNumber)

    // Generate mock tracking data
    const origin = {
      address: formData.originAddress,
      city: formData.originCity,
      state: formData.originState,
      zip: formData.originZip,
      country: formData.originCountry
    }
    
    const destination = {
      address: formData.destinationAddress,
      city: formData.destinationCity,
      state: formData.destinationState,
      zip: formData.destinationZip,
      country: formData.destinationCountry
    }

    const createdAt = new Date().toISOString()

    // Create shipment object - start with pending status and no history
    const shipment = {
      trackingNumber: newTrackingNumber,
      ...formData,
      createdAt: createdAt,
      updatedAt: createdAt,
      status: 'pending',
      currentLocation: `${origin.address}, ${origin.city}`,
      progress: 0,
      estimatedDelivery: null,
      origin: origin,
      destination: destination,
      history: [
        {
          status: 'pending',
          location: `${origin.address}, ${origin.city}`,
          timestamp: createdAt,
          description: 'Shipment created and pending pickup',
          progress: 0
        }
      ],
      carrier: 'CHL Logistics',
      serviceType: 'Standard Shipping',
      distance: Math.floor(Math.random() * 2000 + 500) + ' km',
      transitTime: '10-12 hours'
    }

    // Save to API
    try {
      const response = await fetch('/api/shipments', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(shipment),
      })
      
      if (response.ok) {
        // Add shipment to local state immediately (optimistic update)
        const updatedShipments = [...shipments, shipment]
        setShipments(updatedShipments)
        localStorage.setItem('shipments', JSON.stringify(updatedShipments))
        
        // Try to reload from API to get the latest data
        try {
          const reloadResponse = await fetch('/api/shipments')
          if (reloadResponse.ok) {
            const apiShipments = await reloadResponse.json()
            // Only update if API returned data
            if (Array.isArray(apiShipments) && apiShipments.length > 0) {
              setShipments(apiShipments)
              localStorage.setItem('shipments', JSON.stringify(apiShipments))
            }
          }
        } catch (reloadError) {
          console.log('Could not reload from API, using local data:', reloadError)
          // Keep using local data
        }
      } else {
        throw new Error('Failed to save shipment')
      }
    } catch (error) {
      console.error('Error saving shipment:', error)
      // Fallback to localStorage
      const updatedShipments = [...shipments, shipment]
      setShipments(updatedShipments)
      localStorage.setItem('shipments', JSON.stringify(updatedShipments))
      alert('Warning: Saved locally only. Please check your connection.')
    }

    // Reset form
    setFormData({
      originAddress: '',
      destinationAddress: '',
      originCity: '',
      destinationCity: '',
      originState: '',
      destinationState: '',
      originZip: '',
      destinationZip: '',
      originCountry: '',
      destinationCountry: '',
      customerName: '',
      customerEmail: '',
      packageDescription: '',
      weight: '',
      status: 'pending'
    })

    alert(`Tracking number generated: ${newTrackingNumber}`)
  }

  const deleteShipment = async (trackingNum) => {
    try {
      const response = await fetch(`/api/shipments?trackingNumber=${trackingNum}`, {
        method: 'DELETE',
      })
      
      if (response.ok) {
        // Reload shipments from API
        const reloadResponse = await fetch('/api/shipments')
        if (reloadResponse.ok) {
          const updatedShipments = await reloadResponse.json()
          setShipments(updatedShipments)
          localStorage.setItem('shipments', JSON.stringify(updatedShipments))
        } else {
          const updatedShipments = shipments.filter(s => s.trackingNumber !== trackingNum)
          setShipments(updatedShipments)
          localStorage.setItem('shipments', JSON.stringify(updatedShipments))
        }
      } else {
        throw new Error('Failed to delete shipment')
      }
    } catch (error) {
      console.error('Error deleting shipment:', error)
      // Fallback to localStorage
      const updatedShipments = shipments.filter(s => s.trackingNumber !== trackingNum)
      setShipments(updatedShipments)
      localStorage.setItem('shipments', JSON.stringify(updatedShipments))
    }
  }

  const getSelectedShipment = () => {
    return shipments.find(s => s.trackingNumber === selectedTrackingNumber)
  }

  const handleStatusUpdate = async () => {
    if (!selectedTrackingNumber || !updateStatus) {
      alert('Please select a tracking number and status')
      return
    }

    const selectedShipment = getSelectedShipment()
    if (!selectedShipment) return

    const updatedShipment = {
      ...selectedShipment,
      status: updateStatus,
      updatedAt: new Date().toISOString()
    }

    try {
      const response = await fetch('/api/shipments', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(updatedShipment),
      })

      if (response.ok) {
        // Reload shipments from API
        const reloadResponse = await fetch('/api/shipments')
        if (reloadResponse.ok) {
          const updatedShipments = await reloadResponse.json()
          setShipments(updatedShipments)
          localStorage.setItem('shipments', JSON.stringify(updatedShipments))
        } else {
          const updatedShipments = shipments.map(shipment => 
            shipment.trackingNumber === selectedTrackingNumber ? updatedShipment : shipment
          )
          setShipments(updatedShipments)
          localStorage.setItem('shipments', JSON.stringify(updatedShipments))
        }
        setUpdateStatus('')
        alert('Status updated successfully!')
      } else {
        throw new Error('Failed to update status')
      }
    } catch (error) {
      console.error('Error updating status:', error)
      // Fallback to localStorage
      const updatedShipments = shipments.map(shipment => 
        shipment.trackingNumber === selectedTrackingNumber ? updatedShipment : shipment
      )
      setShipments(updatedShipments)
      localStorage.setItem('shipments', JSON.stringify(updatedShipments))
      setUpdateStatus('')
      alert('Status updated locally. Please check your connection.')
    }
  }

  const handleLocationUpdate = async () => {
    if (!selectedTrackingNumber || !updateLocation || !updateStatus) {
      alert('Please fill in all required fields (Tracking Number, Status, and Location)')
      return
    }

    const selectedShipment = getSelectedShipment()
    if (!selectedShipment) {
      alert('Shipment not found')
      return
    }

    // Ensure progress is always a number between 0 and 100
    const progressValue = updateProgress ? Math.max(0, Math.min(100, parseInt(updateProgress) || 0)) : (typeof selectedShipment.progress === 'number' ? selectedShipment.progress : (parseInt(selectedShipment.progress) || 0))
    
    const newHistoryEntry = {
      status: updateStatus,
      location: updateLocation,
      description: updateDescription || `Package ${updateStatus.replace(/-/g, ' ')}`,
      timestamp: new Date().toISOString(),
      progress: progressValue
    }

    const updatedHistory = [...(selectedShipment.history || []), newHistoryEntry]
    const latestEntry = updatedHistory[updatedHistory.length - 1]
    
    // Ensure progress is always a number
    const shipmentProgress = typeof latestEntry.progress === 'number' ? latestEntry.progress : (parseInt(latestEntry.progress) || 0)
    
    const updatedShipment = {
      ...selectedShipment,
      status: updateStatus,
      currentLocation: updateLocation,
      progress: shipmentProgress,
      history: updatedHistory,
      updatedAt: new Date().toISOString()
    }

    try {
      const response = await fetch('/api/shipments', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(updatedShipment),
      })

      if (response.ok) {
        // Reload shipments from API
        const reloadResponse = await fetch('/api/shipments')
        if (reloadResponse.ok) {
          const updatedShipments = await reloadResponse.json()
          setShipments(updatedShipments)
          localStorage.setItem('shipments', JSON.stringify(updatedShipments))
        } else {
          const updatedShipments = shipments.map(shipment => 
            shipment.trackingNumber === selectedTrackingNumber ? updatedShipment : shipment
          )
          setShipments(updatedShipments)
          localStorage.setItem('shipments', JSON.stringify(updatedShipments))
        }
        
        // Reset form
        setUpdateLocation('')
        setUpdateDescription('')
        setUpdateProgress('')
        setUpdateStatus('')
        
        alert('Location update added successfully!')
      } else {
        throw new Error('Failed to update location')
      }
    } catch (error) {
      console.error('Error updating location:', error)
      // Fallback to localStorage
      const updatedShipments = shipments.map(shipment => 
        shipment.trackingNumber === selectedTrackingNumber ? updatedShipment : shipment
      )
      setShipments(updatedShipments)
      localStorage.setItem('shipments', JSON.stringify(updatedShipments))
      
      // Reset form
      setUpdateLocation('')
      setUpdateDescription('')
      setUpdateProgress('')
      setUpdateStatus('')
      
      alert('Location update saved locally. Please check your connection.')
    }
  }

  const galleryImages = [
    'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=200&h=150&fit=crop',
    'https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?w=200&h=150&fit=crop',
    'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=200&h=150&fit=crop',
    'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=200&h=150&fit=crop',
    'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=200&h=150&fit=crop',
    'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=200&h=150&fit=crop',
  ]

  return (
    <div className="page">
      <header
        className="hero"
        style={{ backgroundImage: 'url(/semi-truck-port-sunset.jpg)' }}
      >
        <nav className="site-nav">
          <Link to="/" className="brand">
            <span className="brand-mark" aria-hidden="true">
              CHL
            </span>
            <span className="brand-text">
              <span className="brand-name">CHL</span>
              <span className="brand-tagline">Logistics Services</span>
            </span>
          </Link>

          <div className="nav-links">
            <Link to="/solutions">Our Solutions</Link>
            <Link to="/about-us">About CHL</Link>
            <Link to="/contact">Contact</Link>
            <Link to="/faqs">FAQs</Link>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <button
              onClick={handleLogout}
              style={{
                padding: '0.5rem 1rem',
                background: 'rgba(255,255,255,0.1)',
                color: 'white',
                border: '1px solid rgba(255,255,255,0.3)',
                borderRadius: '6px',
                cursor: 'pointer',
                fontSize: '0.875rem',
                fontWeight: '500',
                transition: 'background 0.2s'
              }}
              onMouseOver={(e) => e.target.style.background = 'rgba(255,255,255,0.2)'}
              onMouseOut={(e) => e.target.style.background = 'rgba(255,255,255,0.1)'}
            >
              Logout
            </button>
            <Link className="nav-cta" to="/track-shipment">
              Track Shipment
            </Link>
          </div>
        </nav>

        <div className="hero-shell">
          <div className="hero-content">
            <span className="hero-eyebrow">Admin Portal</span>
            <h1>Create Tracking Number</h1>
            <p className="hero-subtitle">
              Generate tracking numbers for new shipments
            </p>
          </div>
        </div>
      </header>

      <section className="admin-section">
        <div className="admin-container">
          <div className="admin-header">
            <h2 className="admin-title">CREATE NEW SHIPMENT</h2>
            <div className="admin-underline" />
            <p className="admin-subtitle">
              Enter origin and destination addresses to generate a tracking number
            </p>
          </div>

          <form className="admin-form" onSubmit={handleSubmit}>
            <div className="admin-form-section">
              <h3 className="admin-form-section-title">Origin Address</h3>
              <div className="admin-form-grid">
                <div className="admin-form-group">
                  <label htmlFor="originAddress">Street Address *</label>
                  <input
                    type="text"
                    id="originAddress"
                    name="originAddress"
                    value={formData.originAddress}
                    onChange={handleChange}
                    required
                    placeholder="123 Main Street"
                  />
                </div>

                <div className="admin-form-group">
                  <label htmlFor="originCity">City *</label>
                  <input
                    type="text"
                    id="originCity"
                    name="originCity"
                    value={formData.originCity}
                    onChange={handleChange}
                    required
                    placeholder="New York"
                  />
                </div>

                <div className="admin-form-group">
                  <label htmlFor="originState">State/Province *</label>
                  <input
                    type="text"
                    id="originState"
                    name="originState"
                    value={formData.originState}
                    onChange={handleChange}
                    required
                    placeholder="NY"
                  />
                </div>

                <div className="admin-form-group">
                  <label htmlFor="originZip">ZIP/Postal Code *</label>
                  <input
                    type="text"
                    id="originZip"
                    name="originZip"
                    value={formData.originZip}
                    onChange={handleChange}
                    required
                    placeholder="10001"
                  />
                </div>

                <div className="admin-form-group">
                  <label htmlFor="originCountry">Country *</label>
                  <input
                    type="text"
                    id="originCountry"
                    name="originCountry"
                    value={formData.originCountry}
                    onChange={handleChange}
                    required
                    placeholder="United States"
                  />
                </div>
              </div>
            </div>

            <div className="admin-form-section">
              <h3 className="admin-form-section-title">Destination Address</h3>
              <div className="admin-form-grid">
                <div className="admin-form-group">
                  <label htmlFor="destinationAddress">Street Address *</label>
                  <input
                    type="text"
                    id="destinationAddress"
                    name="destinationAddress"
                    value={formData.destinationAddress}
                    onChange={handleChange}
                    required
                    placeholder="456 Oak Avenue"
                  />
                </div>

                <div className="admin-form-group">
                  <label htmlFor="destinationCity">City *</label>
                  <input
                    type="text"
                    id="destinationCity"
                    name="destinationCity"
                    value={formData.destinationCity}
                    onChange={handleChange}
                    required
                    placeholder="Los Angeles"
                  />
                </div>

                <div className="admin-form-group">
                  <label htmlFor="destinationState">State/Province *</label>
                  <input
                    type="text"
                    id="destinationState"
                    name="destinationState"
                    value={formData.destinationState}
                    onChange={handleChange}
                    required
                    placeholder="CA"
                  />
                </div>

                <div className="admin-form-group">
                  <label htmlFor="destinationZip">ZIP/Postal Code *</label>
                  <input
                    type="text"
                    id="destinationZip"
                    name="destinationZip"
                    value={formData.destinationZip}
                    onChange={handleChange}
                    required
                    placeholder="90001"
                  />
                </div>

                <div className="admin-form-group">
                  <label htmlFor="destinationCountry">Country *</label>
                  <input
                    type="text"
                    id="destinationCountry"
                    name="destinationCountry"
                    value={formData.destinationCountry}
                    onChange={handleChange}
                    required
                    placeholder="United States"
                  />
                </div>
              </div>
            </div>

            <div className="admin-form-section">
              <h3 className="admin-form-section-title">Shipment Details</h3>
              <div className="admin-form-grid">
                <div className="admin-form-group">
                  <label htmlFor="customerName">Customer Name</label>
                  <input
                    type="text"
                    id="customerName"
                    name="customerName"
                    value={formData.customerName}
                    onChange={handleChange}
                    placeholder="John Doe"
                  />
                </div>

                <div className="admin-form-group">
                  <label htmlFor="customerEmail">Customer Email</label>
                  <input
                    type="email"
                    id="customerEmail"
                    name="customerEmail"
                    value={formData.customerEmail}
                    onChange={handleChange}
                    placeholder="john@example.com"
                  />
                </div>

                <div className="admin-form-group">
                  <label htmlFor="packageDescription">Package Description</label>
                  <input
                    type="text"
                    id="packageDescription"
                    name="packageDescription"
                    value={formData.packageDescription}
                    onChange={handleChange}
                    placeholder="Electronics, Documents, etc."
                  />
                </div>

                <div className="admin-form-group">
                  <label htmlFor="weight">Weight (kg)</label>
                  <input
                    type="number"
                    id="weight"
                    name="weight"
                    value={formData.weight}
                    onChange={handleChange}
                    placeholder="5.5"
                    step="0.1"
                  />
                </div>
              </div>
            </div>

            <button type="submit" className="admin-form-submit">
              Generate Tracking Number
            </button>

            {trackingNumber && (
              <div className="admin-tracking-result">
                <div className="admin-tracking-success">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                    <path d="M22 4l-10 10-4-4" />
                  </svg>
                  <div>
                    <h4>Tracking Number Generated!</h4>
                    <p className="admin-tracking-number">{trackingNumber}</p>
                  </div>
                </div>
              </div>
            )}
          </form>

          <div className="admin-update-section">
            <div className="admin-header">
              <h2 className="admin-title">UPDATE SHIPMENT STATUS</h2>
              <div className="admin-underline" />
              <p className="admin-subtitle">
                Select a tracking number and update its status or add location progress
              </p>
            </div>

            <div className="admin-update-form">
              <div className="admin-form-group">
                <label htmlFor="selectTrackingNumber">Select Tracking Number *</label>
                <select
                  id="selectTrackingNumber"
                  value={selectedTrackingNumber}
                  onChange={(e) => setSelectedTrackingNumber(e.target.value)}
                  className="admin-select"
                  required
                >
                  <option value="">-- Select Tracking Number --</option>
                  {shipments.map((shipment) => (
                    <option key={shipment.trackingNumber} value={shipment.trackingNumber}>
                      {shipment.trackingNumber} - {shipment.originCity} to {shipment.destinationCity} ({shipment.status})
                    </option>
                  ))}
                </select>
              </div>

              {selectedTrackingNumber && getSelectedShipment() && (
                <div className="admin-selected-shipment-info">
                  <h4>Current Shipment Info</h4>
                  <div className="admin-shipment-preview">
                    <p><strong>Status:</strong> <span className="admin-shipment-status">{getSelectedShipment().status}</span></p>
                    <p><strong>Current Location:</strong> {getSelectedShipment().currentLocation || 'N/A'}</p>
                    <p><strong>Progress:</strong> {getSelectedShipment().progress || 0}%</p>
                    <p><strong>History Entries:</strong> {(getSelectedShipment().history || []).length}</p>
                  </div>
                </div>
              )}

              <div className="admin-update-forms-grid">
                <div className="admin-update-form-card">
                  <h3 className="admin-update-form-title">Update Status</h3>
                  <div className="admin-form-group">
                    <label htmlFor="updateStatus">New Status *</label>
                    <select
                      id="updateStatus"
                      value={updateStatus}
                      onChange={(e) => setUpdateStatus(e.target.value)}
                      className="admin-select"
                    >
                      <option value="">-- Select Status --</option>
                      <option value="pending">Pending</option>
                      <option value="pickup-scheduled">Pickup Scheduled</option>
                      <option value="in-transit">In Transit</option>
                      <option value="arrived">Arrived at Facility</option>
                      <option value="on-hold">On-Hold</option>
                      <option value="out-for-delivery">Out for Delivery</option>
                      <option value="delivered">Delivered</option>
                    </select>
                  </div>
                  <button
                    type="button"
                    className="admin-update-btn"
                    onClick={handleStatusUpdate}
                    disabled={!selectedTrackingNumber || !updateStatus}
                  >
                    Update Status
                  </button>
                </div>

                <div className="admin-update-form-card">
                  <h3 className="admin-update-form-title">Add Location Progress</h3>
                  <div className="admin-form-group">
                    <label htmlFor="updateStatusLocation">Status *</label>
                    <select
                      id="updateStatusLocation"
                      value={updateStatus}
                      onChange={(e) => setUpdateStatus(e.target.value)}
                      className="admin-select"
                    >
                      <option value="">-- Select Status --</option>
                      <option value="pending">Pending</option>
                      <option value="pickup-scheduled">Pickup Scheduled</option>
                      <option value="in-transit">In Transit</option>
                      <option value="arrived">Arrived at Facility</option>
                      <option value="on-hold">On-Hold</option>
                      <option value="out-for-delivery">Out for Delivery</option>
                      <option value="delivered">Delivered</option>
                    </select>
                  </div>
                  <div className="admin-form-group">
                    <label htmlFor="updateLocation">Location *</label>
                    <input
                      type="text"
                      id="updateLocation"
                      value={updateLocation}
                      onChange={(e) => setUpdateLocation(e.target.value)}
                      placeholder="e.g., New York Distribution Center"
                      className="admin-input"
                    />
                  </div>
                  <div className="admin-form-group">
                    <label htmlFor="updateDescription">Description</label>
                    <input
                      type="text"
                      id="updateDescription"
                      value={updateDescription}
                      onChange={(e) => setUpdateDescription(e.target.value)}
                      placeholder="e.g., Package received at facility"
                      className="admin-input"
                    />
                  </div>
                  <div className="admin-form-group">
                    <label htmlFor="updateProgress">Progress (%)</label>
                    <input
                      type="number"
                      id="updateProgress"
                      value={updateProgress}
                      onChange={(e) => setUpdateProgress(e.target.value)}
                      placeholder="0-100"
                      min="0"
                      max="100"
                      className="admin-input"
                    />
                  </div>
                  <button
                    type="button"
                    className="admin-update-btn"
                    onClick={handleLocationUpdate}
                    disabled={!selectedTrackingNumber || !updateStatus || !updateLocation}
                  >
                    Add Location Update
                  </button>
                </div>
              </div>
            </div>
          </div>

          {shipments.length > 0 && (
            <div className="admin-shipments-list">
              <h3 className="admin-shipments-title">Recent Shipments</h3>
              <div className="admin-shipments-grid">
                {shipments.slice().reverse().map((shipment, index) => (
                  <div key={index} className="admin-shipment-card">
                    <div className="admin-shipment-header">
                      <span className="admin-shipment-tracking">{shipment.trackingNumber}</span>
                      <button
                        className="admin-shipment-delete"
                        onClick={() => deleteShipment(shipment.trackingNumber)}
                        aria-label="Delete shipment"
                      >
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                        </svg>
                      </button>
                    </div>
                    <div className="admin-shipment-info">
                      <p><strong>From:</strong> {shipment.originAddress}, {shipment.originCity}</p>
                      <p><strong>To:</strong> {shipment.destinationAddress}, {shipment.destinationCity}</p>
                      {shipment.customerName && <p><strong>Customer:</strong> {shipment.customerName}</p>}
                      <p><strong>Status:</strong> <span className="admin-shipment-status">{shipment.status}</span></p>
                      <p><strong>Progress:</strong> {shipment.progress || 0}%</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      <footer className="site-footer">
        <div className="footer-background" />
        <div className="footer-shell">
          <div className="footer-header">
            <div className="footer-logo">
              <div className="footer-logo-icon" aria-hidden="true">
                <svg viewBox="0 0 64 64" fill="none">
                  <rect x="16" y="16" width="32" height="32" rx="2" fill="var(--brand-primary)" />
                  <path d="M20 24h24M20 32h24M20 40h24" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </div>
              <div className="footer-logo-text">
                <div className="footer-logo-name">CHL</div>
                <div className="footer-logo-tagline">LOGISTICS SERVICES</div>
              </div>
            </div>
          </div>

          <div className="footer-content">
            <div className="footer-column">
              <h3 className="footer-heading">ABOUT CHL</h3>
              <p className="footer-text">
                CHL Logistics Services is a global supplier of transport and logistics solutions. We have offices in more than 20 countries and an international network of partners and agents.
              </p>
              <div className="footer-social">
                <a href="#" className="social-icon" aria-label="Facebook">
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                  </svg>
                </a>
                <a href="#" className="social-icon" aria-label="Twitter">
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
                  </svg>
                </a>
              </div>
            </div>

            <div className="footer-column">
              <h3 className="footer-heading">USEFUL LINKS</h3>
              <ul className="footer-links">
                <li>
                  <Link to="/solutions">
                    <span className="link-arrow">›</span>
                    Our Solutions
                  </Link>
                </li>
                <li>
                  <Link to="/about-us">
                    <span className="link-arrow">›</span>
                    About CHL
                  </Link>
                </li>
                <li>
                  <Link to="/contact">
                    <span className="link-arrow">›</span>
                    Contact Us
                  </Link>
                </li>
              </ul>
            </div>

            <div className="footer-column">
              <h3 className="footer-heading">PHOTO GALLERY</h3>
              <div className="footer-gallery">
                {galleryImages.map((img, idx) => (
                  <div key={idx} className="gallery-item">
                    <img src={img} alt={`Gallery ${idx + 1}`} />
                  </div>
                ))}
              </div>
            </div>

            <div className="footer-column">
              <h3 className="footer-heading">OUR NEWSLETTER</h3>
              <p className="footer-text">
                Sign up today for tips and latest news and exclusive special offers.
              </p>
              <form
                className="newsletter-form"
                onSubmit={(e) => {
                  e.preventDefault()
                }}
              >
                <input
                  type="email"
                  placeholder="Enter Your Email"
                  className="newsletter-input"
                  required
                />
                <button type="submit" className="newsletter-btn">
                  Sign Up
                </button>
              </form>
            </div>
          </div>

          <div className="footer-bottom">
            <div className="footer-copyright">
              2017 © CHL. All rights reserved.
            </div>
            {showScrollTop && (
              <button
                className="scroll-top-btn"
                onClick={scrollToTop}
                aria-label="Scroll to top"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M18 15l-6-6-6 6" />
                </svg>
              </button>
            )}
          </div>
        </div>
      </footer>
    </div>
  )
}

export default Admin

