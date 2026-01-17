import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import '../App.css'

function TrackShipment() {
  const [searchParams] = useSearchParams()
  const [trackingCode, setTrackingCode] = useState('')
  const [showScrollTop, setShowScrollTop] = useState(false)
  const [shipment, setShipment] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 300)
    }

    window.addEventListener('scroll', handleScroll)
    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  const handleSearch = async (code) => {
    setError('')
    setShipment(null)

    if (!code || !code.trim()) {
      setError('Please enter a tracking number')
      return
    }

    // Try to fetch from API first
    try {
      const response = await fetch(`/api/shipments?trackingNumber=${encodeURIComponent(code.trim())}`)
      if (response.ok) {
        const foundShipment = await response.json()
        // Normalize data: ensure progress is a number and history is sorted
        if (foundShipment) {
          // Ensure progress is a number (default to 0 if not set)
          foundShipment.progress = typeof foundShipment.progress === 'number' ? foundShipment.progress : (parseInt(foundShipment.progress) || 0)
          
          // Ensure history exists and is sorted chronologically (oldest first)
          if (foundShipment.history && Array.isArray(foundShipment.history)) {
            foundShipment.history = foundShipment.history.sort((a, b) => {
              const timeA = new Date(a.timestamp || 0).getTime()
              const timeB = new Date(b.timestamp || 0).getTime()
              return timeA - timeB
            })
          } else {
            foundShipment.history = []
          }
        }
        setShipment(foundShipment)
        return
      } else if (response.status === 404) {
        // Not found in API, try localStorage as fallback
        const savedShipments = localStorage.getItem('shipments')
        if (savedShipments) {
          const shipments = JSON.parse(savedShipments)
          const foundShipment = shipments.find(
            s => s.trackingNumber.toUpperCase() === code.trim().toUpperCase()
          )
          if (foundShipment) {
            // Normalize data: ensure progress is a number and history is sorted
            foundShipment.progress = typeof foundShipment.progress === 'number' ? foundShipment.progress : (parseInt(foundShipment.progress) || 0)
            if (foundShipment.history && Array.isArray(foundShipment.history)) {
              foundShipment.history = foundShipment.history.sort((a, b) => {
                const timeA = new Date(a.timestamp || 0).getTime()
                const timeB = new Date(b.timestamp || 0).getTime()
                return timeA - timeB
              })
            } else {
              foundShipment.history = []
            }
            setShipment(foundShipment)
            return
          }
        }
        setError('Invalid tracking number')
        return
      }
    } catch (error) {
      console.error('Error fetching shipment:', error)
      // Fallback to localStorage
      const savedShipments = localStorage.getItem('shipments')
      if (savedShipments) {
        const shipments = JSON.parse(savedShipments)
        const foundShipment = shipments.find(
          s => s.trackingNumber.toUpperCase() === code.trim().toUpperCase()
        )
        if (foundShipment) {
          // Normalize data: ensure progress is a number and history is sorted
          foundShipment.progress = typeof foundShipment.progress === 'number' ? foundShipment.progress : (parseInt(foundShipment.progress) || 0)
          if (foundShipment.history && Array.isArray(foundShipment.history)) {
            foundShipment.history = foundShipment.history.sort((a, b) => {
              const timeA = new Date(a.timestamp || 0).getTime()
              const timeB = new Date(b.timestamp || 0).getTime()
              return timeA - timeB
            })
          } else {
            foundShipment.history = []
          }
          setShipment(foundShipment)
          return
        }
      }
      setError('Invalid tracking number')
    }
  }

  useEffect(() => {
    // Check if tracking number is in URL
    const trackingParam = searchParams.get('tracking')
    if (trackingParam) {
      setTrackingCode(trackingParam)
      // Auto-search for the tracking number
      handleSearch(trackingParam)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    handleSearch(trackingCode)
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
              SE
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

          <Link className="nav-cta" to="/track-shipment">
            Track Shipment
          </Link>
        </nav>

        <div className="hero-shell">
          <div className="hero-content">
            <span className="hero-eyebrow">Excellence. Simply Delivered.</span>
            <h1>Track Your Shipment</h1>
            <p className="hero-subtitle">
              Real-time tracking and updates for all your shipments
            </p>
          </div>
        </div>
      </header>

      <section className="track-shipment-section">
        <div className="track-shipment-container">
          <div className="track-shipment-layout">
            <div className="track-shipment-left">
              <div className="track-search-header">
                <div className="track-search-bar">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="11" cy="11" r="8" />
                    <path d="M21 21l-4.35-4.35" />
                  </svg>
                  <input
                    type="text"
                    placeholder="Search Shipments"
                    className="track-search-input"
                  />
                </div>
                <Link to="/admin" className="track-new-load-btn">
                  + New Load
                </Link>
              </div>

              <div className="track-shipment-form-card">
                <h2 className="track-form-card-title">Track Shipment</h2>
                <form className="track-shipment-form" onSubmit={handleSubmit}>
                  <div className="track-input-wrapper">
                    <label htmlFor="tracking-code" className="visually-hidden">
                      Tracking Code
                    </label>
                    <input
                      id="tracking-code"
                      type="text"
                      value={trackingCode}
                      onChange={(e) => setTrackingCode(e.target.value)}
                      placeholder="Enter Tracking Code"
                      className="track-input"
                      required
                    />
                  </div>

                  <button type="submit" className="track-button">
                    Track Now
                  </button>
                </form>

                {error && (
                  <div className="track-error">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="12" cy="12" r="10" />
                      <path d="M12 8v4M12 16h.01" />
                    </svg>
                    <p>{error}</p>
                  </div>
                )}

                {shipment && (
                  <div className="track-load-card">
                    <div className="track-load-header">
                      <span className="track-load-id">Load ID: #{shipment.trackingNumber}</span>
                      <span className={`track-load-status track-load-status-${shipment.status || 'pending'}`}>
                        {shipment.status ? shipment.status.replace(/-/g, ' ').split(' ').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ') : 'Pending'}
                      </span>
                    </div>

                    <div className="track-load-route">
                      <div className="track-load-route-item">
                        <div className="track-load-route-dot track-load-route-dot-filled" />
                        <div className="track-load-route-content">
                          <div className="track-load-route-address">
                            <p className="track-load-route-city">
                              {shipment.origin?.city || shipment.originCity}, {shipment.origin?.state || shipment.originState} {shipment.origin?.zip || shipment.originZip}
                            </p>
                            <p className="track-load-route-street">{shipment.origin?.address || shipment.originAddress}</p>
                          </div>
                          <div className="track-load-route-time">
                            <p className="track-load-route-date">
                              {shipment.history && shipment.history[0] ? new Date(shipment.history[0].timestamp).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' }) : 'N/A'}
                            </p>
                            <p className="track-load-route-hour">
                              {shipment.history && shipment.history[0] ? new Date(shipment.history[0].timestamp).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }) : 'N/A'}
                            </p>
                          </div>
                        </div>
                      </div>

                      <div className="track-load-route-line" />

                      <div className="track-load-route-item">
                        <div className="track-load-route-dot track-load-route-dot-empty" />
                        <div className="track-load-route-content">
                          <div className="track-load-route-address">
                            <p className="track-load-route-city">
                              {shipment.destination?.city || shipment.destinationCity}, {shipment.destination?.state || shipment.destinationState} {shipment.destination?.zip || shipment.destinationZip}
                            </p>
                            <p className="track-load-route-street">{shipment.destination?.address || shipment.destinationAddress}</p>
                          </div>
                          <div className="track-load-route-time">
                            <p className="track-load-route-date">
                              {shipment.estimatedDelivery ? new Date(shipment.estimatedDelivery).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' }) : 'N/A'}
                            </p>
                            <p className="track-load-route-hour">
                              {shipment.estimatedDelivery ? new Date(shipment.estimatedDelivery).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }) : 'N/A'}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="track-load-progress">
                      <div 
                        className="track-load-progress-fill" 
                        style={{ width: `${typeof shipment.progress === 'number' ? shipment.progress : (parseInt(shipment.progress) || 0)}%` }}
                      />
                    </div>
                  </div>
                )}
              </div>
            </div>

            {shipment && (
              <div className="track-shipment-right">
                <div className="track-overview">
                  <h2 className="track-overview-title">Overview</h2>
                  
                  <div className="track-map-container">
                    <div className="track-map-placeholder">
                      <img
                        src="https://images.unsplash.com/photo-1524661135-423995f22d0b?w=800&h=600&fit=crop"
                        alt="Route Map"
                        className="track-map-image"
                      />
                      <div className="track-map-overlay">
                        <div className="track-map-route">
                          <div className="track-map-marker track-map-marker-origin" />
                          <div className="track-map-route-line">
                            <div className="track-map-plane">
                              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z" />
                              </svg>
                            </div>
                          </div>
                          <div className="track-map-marker track-map-marker-destination" />
                        </div>
                      </div>
                    </div>
                  </div>

                  {shipment.customerName && (
                    <div className="track-overview-section">
                      <div className="track-overview-section-header">
                        <h3 className="track-overview-section-title">Customer</h3>
                        <button className="track-overview-edit-btn" aria-label="Edit">
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                            <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                          </svg>
                        </button>
                      </div>
                      <div className="track-overview-profile">
                        <div className="track-overview-avatar">
                          {shipment.customerName.charAt(0).toUpperCase()}
                        </div>
                        <div className="track-overview-profile-info">
                          <p className="track-overview-profile-name">{shipment.customerName}</p>
                          {shipment.customerEmail && (
                            <p className="track-overview-profile-email">{shipment.customerEmail}</p>
                          )}
                        </div>
                        <div className="track-overview-profile-actions">
                          <button className="track-overview-action-btn" aria-label="Chat">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                            </svg>
                          </button>
                          <button className="track-overview-action-btn" aria-label="Call">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                            </svg>
                          </button>
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="track-overview-section">
                    <div className="track-overview-section-header">
                      <h3 className="track-overview-section-title">Equipment</h3>
                      <button className="track-overview-edit-btn" aria-label="Edit">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                          <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                        </svg>
                      </button>
                    </div>
                    <div className="track-overview-equipment">
                      <div className="track-equipment-item">
                        <span className="track-equipment-label">Type:</span>
                        <span className="track-equipment-value">{shipment.serviceType || 'Standard Truck'}</span>
                      </div>
                      {shipment.weight && (
                        <div className="track-equipment-item">
                          <span className="track-equipment-label">Weight:</span>
                          <span className="track-equipment-value">{shipment.weight} kg</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {shipment.history && Array.isArray(shipment.history) && shipment.history.length > 0 && (
                    <div className="track-overview-section">
                      <h3 className="track-overview-section-title">Tracking History</h3>
                      <div className="track-overview-history">
                        {(() => {
                          // Sort history chronologically (oldest first), then reverse to show newest first, limit to 5
                          const sortedHistory = [...shipment.history].sort((a, b) => {
                            const timeA = new Date(a.timestamp || 0).getTime()
                            const timeB = new Date(b.timestamp || 0).getTime()
                            return timeA - timeB
                          }).reverse().slice(0, 5)
                          
                          return sortedHistory.map((event, index) => {
                            const colorClass = index % 3 === 0 ? 'green' : index % 3 === 1 ? 'red' : 'orange'
                            return (
                              <div key={`${event.timestamp}-${index}`} className={`track-overview-history-item track-overview-history-${colorClass}`}>
                                <div className={`track-overview-history-dot track-overview-history-dot-${colorClass}`} />
                                <div className="track-overview-history-content">
                                  <p className="track-overview-history-status">
                                    {event.status ? event.status.replace(/-/g, ' ').split(' ').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ') : 'Unknown Status'}
                                  </p>
                                  <p className="track-overview-history-location">{event.location || 'Location not specified'}</p>
                                  {event.description && (
                                    <p className="track-overview-history-description">{event.description}</p>
                                  )}
                                  <p className="track-overview-history-time">
                                    {event.timestamp ? new Date(event.timestamp).toLocaleString('en-US', {
                                      month: 'short',
                                      day: 'numeric',
                                      hour: '2-digit',
                                      minute: '2-digit'
                                    }) : 'Date not available'}
                                  </p>
                                </div>
                              </div>
                            )
                          })
                        })()}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <div className="footer-background" />
        <div className="footer-shell">
          <div className="footer-header">
            <div className="footer-logo">
              <div className="footer-logo-icon" aria-hidden="true">
                <svg viewBox="0 0 64 64" fill="none">
                  <rect x="16" y="16" width="32" height="32" rx="2" fill="var(--brand-gold)" />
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
                  <Link to="/#about-chl">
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

export default TrackShipment

