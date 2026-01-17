import { useEffect, useState, useRef } from 'react'

import { Routes, Route, Link, useNavigate } from 'react-router-dom'
import './App.css'
import Solutions from './pages/Solutions'
import Process from './pages/Process'
import ServicePage from './pages/ServicePage'
import TrackShipment from './pages/TrackShipment'
import AboutUs from './pages/AboutUs'
import Contact from './pages/Contact'
import FAQs from './pages/FAQs'
import Admin from './pages/Admin'
import CityAccess from './pages/CityAccess'

function App() {
  return (
    <Routes>
      <Route path="/solutions" element={<Solutions />} />
      <Route path="/process" element={<Process />} />
      <Route path="/service/:serviceName" element={<ServicePage />} />
      <Route path="/track-shipment" element={<TrackShipment />} />
      <Route path="/about-us" element={<AboutUs />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/faqs" element={<FAQs />} />
      <Route path="/admin" element={<Admin />} />
      <Route path="/city-access" element={<CityAccess />} />
      <Route path="/" element={<HomePage />} />
    </Routes>
  )
}

function HomePage() {
  const industriesRef = useRef(null)

  const scrollIndustries = (direction) => {
    if (industriesRef.current) {
      const scrollAmount = 400
      industriesRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      })
    }
  }

  const navigate = useNavigate()
  const navLinks = [
    'Our Solutions',
    'About CHL',
    'Contact',
    'FAQs',
  ]
  const [navOpen, setNavOpen] = useState(false)
  const [showScrollTop, setShowScrollTop] = useState(false)
  const [trackingId, setTrackingId] = useState('')

  const handleNavToggle = () => {
    setNavOpen((previous) => !previous)
  }

  const closeNav = () => setNavOpen(false)

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 540) {
        setNavOpen(false)
      }
    }

    window.addEventListener('resize', handleResize)
    return () => {
      window.removeEventListener('resize', handleResize)
    }
  }, [])

  useEffect(() => {
    if (navOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }

    return () => {
      document.body.style.overflow = ''
    }
  }, [navOpen])

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 300)
    }

    window.addEventListener('scroll', handleScroll)
    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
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
      <header className="hero">
        <nav className={`site-nav ${navOpen ? 'is-open' : ''}`}>
          <Link to="/" className="brand">
            <span className="brand-name">CHL</span>
          </Link>

          <div className="nav-links">
            <Link to="/about-us" onClick={closeNav}>ABOUT US</Link>
            <Link to="/#our-solutions" onClick={closeNav} className="nav-link-active">SERVICES</Link>
            <Link to="/#our-clients" onClick={closeNav}>OUR CLIENTS</Link>
            <Link to="/contact" onClick={closeNav}>CONTACT</Link>
          </div>

          <button
            className="nav-menu"
            type="button"
            aria-label="Toggle navigation menu"
            aria-expanded={navOpen}
            onClick={handleNavToggle}
          >
            <span />
            <span />
            <span />
          </button>

          <Link className="nav-cta" to="/contact" onClick={closeNav}>
            BOOK FROM US
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M6 12l4-4-4-4" />
            </svg>
          </Link>
        </nav>

        {navOpen && <div className="nav-overlay" onClick={closeNav} />}

        <div className="hero-shell">
          <div className="hero-content">
            <h1>Fast &amp; Reliable</h1>
            <h2 className="hero-subheading">Logistic Services</h2>
            <p className="hero-subtitle">
              We deliver your package in no time &amp; it has grown into one of the world's leading logistics providers.
            </p>
          </div>

          <div className="hero-truck-bg" aria-hidden="true">
            <svg viewBox="0 0 400 300" fill="none" opacity="0.3">
              <path d="M50 200h300M80 200v-80h200v80M280 120h60v80h-60M100 220h200M120 240h160" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
              <circle cx="120" cy="250" r="20" stroke="currentColor" strokeWidth="3" />
              <circle cx="320" cy="250" r="20" stroke="currentColor" strokeWidth="3" />
            </svg>
          </div>

          <div className="hero-bottom-section">
            <div className="hero-service-cards">
              <div className="hero-service-card">
                <Link to="/city-access" style={{ textDecoration: 'none', color: 'inherit', display: 'contents' }}>
                  <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="8" y="20" width="48" height="28" rx="2" />
                    <path d="M16 20V12a4 4 0 0 1 4-4h24a4 4 0 0 1 4 4v8" />
                    <circle cx="16" cy="52" r="6" />
                    <circle cx="48" cy="52" r="6" />
                    <path d="M24 28h16M24 34h16" />
                  </svg>
                  <div>
                    <h3>City Access</h3>
                    <p>Executive car hire &amp; premium transport</p>
                  </div>
                  <div className="hero-card-arrow" aria-label="Learn more">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                  </div>
                </Link>
              </div>
              <div className="hero-service-card">
                <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="20" cy="40" r="8" />
                  <circle cx="44" cy="40" r="8" />
                  <path d="M12 40h8M44 40h8M20 32v-8a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v8" />
                  <path d="M28 24h8" />
                </svg>
                <div>
                  <h3>City Run</h3>
                  <p>Eco-friendly bicycle dispatch service</p>
                </div>
                <a href="#products" className="hero-card-arrow" aria-label="Learn more">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </a>
              </div>
              <div className="hero-service-card">
                <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="8" y="16" width="48" height="32" rx="2" />
                  <path d="M16 16V8a4 4 0 0 1 4-4h24a4 4 0 0 1 4 4v8" />
                  <path d="M12 24h40M12 32h40M12 40h40" />
                  <circle cx="16" cy="52" r="6" />
                  <circle cx="48" cy="52" r="6" />
                </svg>
                <div>
                  <h3>City Move</h3>
                  <p>Haulage &amp; cargo for bulk goods</p>
                </div>
                <a href="#products" className="hero-card-arrow" aria-label="Learn more">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </a>
              </div>
            </div>

            <div className="hero-social-links">
              <span className="social-links-label">SOCIAL LINKS</span>
              <div className="social-icons">
                <a href="#" aria-label="Facebook" className="social-icon">
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                  </svg>
                </a>
                <a href="#" aria-label="Twitter" className="social-icon">
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
                  </svg>
                </a>
                <a href="#" aria-label="LinkedIn" className="social-icon">
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>

          <div className="hero-scroll-indicator">
            <span>SCROLL DOWN</span>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M6 9l6 6 6-6" />
            </svg>
          </div>
        </div>
      </header>

      <section className="price-check-section">
        <div className="price-check-container">
          <div className="price-check-form">
            <div className="price-check-field">
              <label htmlFor="origin-input">Origin</label>
              <div className="price-check-input-wrapper">
                <svg className="price-check-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                <input
                  id="origin-input"
                  type="text"
                  placeholder="Enter Location"
                  className="price-check-input"
                />
              </div>
            </div>
            <div className="price-check-field">
              <label htmlFor="destination-input">Destination</label>
              <div className="price-check-input-wrapper">
                <svg className="price-check-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                <input
                  id="destination-input"
                  type="text"
                  placeholder="Enter Location"
                  className="price-check-input"
                />
              </div>
            </div>
            <div className="price-check-field">
              <label htmlFor="weight-input">Weight</label>
              <div className="price-check-input-wrapper">
                <svg className="price-check-icon price-check-icon-weight" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="2" y="7" width="20" height="14" rx="2" />
                  <path d="M6 7V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v2" />
                  <path d="M8 13h8" />
                </svg>
                <input
                  id="weight-input"
                  type="text"
                  placeholder="Weight (KGO)"
                  className="price-check-input"
                />
              </div>
            </div>
            <button type="button" className="price-check-button">
              Check Price
            </button>
          </div>
        </div>
      </section>

      <section className="how-it-works">
        <div className="how-shell">
          <header className="how-header">
            <div className="how-header-main">
              <span className="section-eyebrow how-eyebrow">How it works</span>
              <h2>Affordable, streamlined shipping – made simple</h2>
            </div>
            <p className="how-header-aside">
              Get reliable shipping rates while simplifying your logistics process for faster, easier and
              more cost-effective deliveries.
            </p>
          </header>

          <div className="how-grid">
            <article className="how-card">
              <div className="how-card-icon" aria-hidden="true">
                <span>1</span>
              </div>
              <h3>Import orders easily</h3>
              <p>
                Connect your sales channels and bring orders into CHL in a few clicks so every shipment
                starts from one simple dashboard.
              </p>
            </article>

            <article className="how-card">
              <div className="how-card-icon" aria-hidden="true">
                <span>2</span>
              </div>
              <h3>Unlock better rates</h3>
              <p>
                Compare trusted carriers side by side and apply negotiated discounts automatically on
                every label you create.
              </p>
            </article>

            <article className="how-card how-card-highlight">
              <div className="how-card-icon" aria-hidden="true">
                <span>3</span>
              </div>
              <h3>Simplify management</h3>
              <p>
                Use bulk updates, saved workflows and automation rules to keep daily shipping operations
                moving without manual work.
              </p>
            </article>

            <article className="how-card">
              <div className="how-card-icon" aria-hidden="true">
                <span>4</span>
              </div>
              <h3>Track in real time</h3>
              <p>
                Give customers live shipment status and proactive notifications so everyone stays informed
                from pickup to delivery.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="services" id="our-solutions">
        <div className="services-header">
          <span className="section-eyebrow">Our Solutions</span>
          <h2>
            Welcome to <span>CHL</span>
          </h2>
          <div className="section-divider" aria-hidden="true" />
          <p className="services-intro">
            Excellence. Simply delivered. International express deliveries;
            global freight forwarding by air, sea, road and rail; warehousing
            solutions from packaging, to repairs, to storage; mail deliveries
            worldwide; and other customized logistics services – with everything
            CHL does, we help secure supply chains and improve the way
            people connect.
          </p>
        </div>

        <div className="services-grid">
          <article className="service-card">
            <div className="icon-wrapper" aria-hidden="true">
              <svg viewBox="0 0 64 64">
                <path d="M7 40.5c-.5-2 .7-4 2.6-4.6l18-5.4 11.6-17c1-1.5 3-2 4.5-.9l1.4 1c1.6 1.1 1.9 3.3.7 4.8L36.8 34.4l18.6 2.7c2 .3 3.4 2.1 3 4.1l-.3 1.6c-.3 1.4-1.4 2.4-2.8 2.7l-20 3.8-7.8 7.4c-.9.9-2.4 1-3.4.1l-1.4-1.1c-1.2-1-1.6-2.7-.9-4l4.6-8.7-18.3-2.9c-1.7-.3-3.1-1.5-3.5-3.1Z" />
              </svg>
            </div>
            <h3>Express Services</h3>
            <p>
              Express delivery services for parcels and envelopes led by
              specialists in international shipping and customs clearance.
            </p>
          </article>

          <article className="service-card">
            <div className="icon-wrapper" aria-hidden="true">
              <svg viewBox="0 0 64 64">
                <path d="M9.5 39c0-2.4 1.6-4.5 3.8-5.2l31.5-10.6 9.7-8.2A3.9 3.9 0 0 1 59 18l-.9 19.1a4.3 4.3 0 0 1-2.7 3.8l-31.9 12c-3.4 1.3-7.2-.6-8.2-4L14 44.5l-2.8-.4c-1.5-.2-2.7-1.5-2.7-3Z" />
                <path d="M5 44.7c0-1.6 1.6-2.8 3.1-2.3l8.7 3.1 3.3 11.2c.4 1.5-.8 3-2.3 3h-3.5c-1 0-2-.6-2.4-1.6l-6.5-11.8c-.3-.6-.4-1.2-.4-1.6Z" />
              </svg>
            </div>
            <h3>Parcel &amp; eCommerce</h3>
            <p>
              Domestic and international parcel pickup, delivery, returns, and
              fulfillment tailored for agile eCommerce businesses with
              CHL Parcel.
            </p>
          </article>

          <article className="service-card">
            <div className="icon-wrapper" aria-hidden="true">
              <svg viewBox="0 0 64 64">
                <path d="M6 24.5c0-2 1.6-3.5 3.5-3.5h27.6c1.5 0 2.9.8 3.6 2.2l4.3 8.5h7.2c1.5 0 2.9.8 3.6 2.2l4 8.1c1.2 2.3-.5 5-3 5H6.5A3.5 3.5 0 0 1 3 43.5v-9c0-5.5 4.5-10 10-10H6Z" />
                <path d="M14 46a4 4 0 1 1 0 8 4 4 0 0 1 0-8Zm32 0a4 4 0 1 1 0 8 4 4 0 0 1 0-8Z" />
              </svg>
            </div>
            <h3>Logistics</h3>
            <p>
              Freight transportation, warehousing, customs brokerage and supply
              chain optimization that keeps every shipment on schedule.
            </p>
          </article>
        </div>
      </section>

      <section className="our-products" id="products">
        <div className="our-products-shell">
          <div className="our-products-header">
            <span className="section-eyebrow">Our Products</span>
            <h2>Core Solutions</h2>
            <div className="section-divider" aria-hidden="true" />
            <p className="our-products-intro">
              Innovative logistics solutions designed to meet diverse transportation needs
            </p>
          </div>

          <div className="products-grid">
            <article className="product-card product-card-city-run">
              <div className="product-card-image">
                <img src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=400&fit=crop" alt="City Run - Electric bicycle delivery" />
              </div>
              <div className="product-card-content">
                <h3>City Run</h3>
                <p>Eco-friendly electric bicycle dispatch service for fast, affordable deliveries.</p>
              </div>
            </article>

            <article className="product-card product-card-city-access">
              <div className="product-card-image">
                <img src="https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=600&h=400&fit=crop" alt="City Access - Executive car service" />
              </div>
              <div className="product-card-content">
                <h3>City Access</h3>
                <p>Premium executive car hire and charter service for corporate transport.</p>
              </div>
            </article>

            <article className="product-card product-card-city-move">
              <div className="product-card-image">
                <img src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=600&h=400&fit=crop" alt="City Move - Haulage and cargo transport" />
              </div>
              <div className="product-card-content">
                <h3>City Move</h3>
                <p>Dynamic haulage and cargo solution for bulk goods and industrial transport.</p>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="industries">
        <div className="industries-shell">
          <div className="industries-header">
            <span className="section-eyebrow">Industries We Serve</span>
            <h2>Expert Logistics Across Sectors</h2>
            <div className="section-divider" aria-hidden="true" />
            <p className="industries-intro">
              Tailored logistics solutions for diverse industries, ensuring efficient supply chain management
            </p>
          </div>
          <div className="industries-wrapper">
            <button
              className="industries-nav-btn prev"
              onClick={() => scrollIndustries('left')}
              aria-label="Scroll left"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                <path d="M15 18l-6-6 6-6" />
              </svg>
            </button>
            <div className="industries-grid" ref={industriesRef}>
              <div className="industry-item">
                <div className="industry-image">
                  <img src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=400&fit=crop" alt="E-Commerce logistics" />
                </div>
                <h3>E-Commerce</h3>
                <p>Fast fulfillment and last-mile delivery for online retailers</p>
              </div>
              <div className="industry-item">
                <div className="industry-image">
                  <img src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=600&h=400&fit=crop" alt="Manufacturing logistics" />
                </div>
                <h3>Manufacturing</h3>
                <p>Raw materials and finished goods transportation</p>
              </div>
              <div className="industry-item">
                <div className="industry-image">
                  <img src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=600&h=400&fit=crop" alt="Healthcare logistics" />
                </div>
                <h3>Healthcare</h3>
                <p>Temperature-controlled transport for medical supplies</p>
              </div>
              <div className="industry-item">
                <div className="industry-image">
                  <img src="https://images.unsplash.com/photo-1604719312566-8912e8297a78?w=600&h=400&fit=crop" alt="Retail logistics" />
                </div>
                <h3>Retail</h3>
                <p>Distribution and inventory management solutions</p>
              </div>
              <div className="industry-item">
                <div className="industry-image">
                  <img src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=600&h=400&fit=crop" alt="Automotive logistics" />
                </div>
                <h3>Automotive</h3>
                <p>Parts and components logistics for automotive industry</p>
              </div>
              <div className="industry-item">
                <div className="industry-image">
                  <img src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=600&h=400&fit=crop" alt="Food & Beverage logistics" />
                </div>
                <h3>Food & Beverage</h3>
                <p>Cold chain logistics for perishable goods</p>
              </div>
            </div>
            <button
              className="industries-nav-btn next"
              onClick={() => scrollIndustries('right')}
              aria-label="Scroll right"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                <path d="M9 6l6 6-6 6" />
              </svg>
            </button>
          </div>
        </div>
      </section>

      <section className="global-coverage">
        <div className="global-coverage-shell">
          <div className="global-coverage-content">
            <span className="section-eyebrow">Global Network</span>
            <h2>Worldwide Coverage</h2>
            <div className="section-divider" aria-hidden="true" />
            <p>
              With operations spanning across continents, CHL connects businesses to markets worldwide. Our extensive network ensures your shipments reach their destination efficiently, no matter where they're headed.
            </p>
            <div className="coverage-stats">
              <div className="coverage-stat">
                <span className="coverage-number">110+</span>
                <span className="coverage-label">Countries</span>
              </div>
              <div className="coverage-stat">
                <span className="coverage-number">500+</span>
                <span className="coverage-label">Cities</span>
              </div>
              <div className="coverage-stat">
                <span className="coverage-number">24/7</span>
                <span className="coverage-label">Support</span>
              </div>
            </div>
          </div>
          <div className="global-coverage-visual">
            <div className="coverage-map">
              <svg viewBox="0 0 400 300" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M50 150 Q100 100 150 150 T250 150 T350 150" stroke="rgba(148, 163, 184, 0.85)" />
                <circle cx="100" cy="120" r="8" fill="#0f172a" />
                <circle cx="200" cy="150" r="8" fill="#0f172a" />
                <circle cx="300" cy="180" r="8" fill="#0f172a" />
                <circle cx="150" cy="200" r="8" fill="#0f172a" />
                <circle cx="250" cy="100" r="8" fill="#0f172a" />
              </svg>
            </div>
          </div>
        </div>
      </section>

      <section className="cta-grid">
        <div className="cta-grid-shell">
          <div className="cta-benefits">
            <span className="section-eyebrow">Why Choose CHL?</span>
            <h2>Trusted global logistics with people-first support</h2>
            <ul className="benefits-list">
              <li>
                <div className="benefit-icon" aria-hidden="true">
                  <svg viewBox="0 0 64 64">
                    <path d="M10 45.5V20.1c0-1 .5-2.1 1.4-2.7l19.4-12.5a3.4 3.4 0 0 1 3.6 0L53.8 17.4c.9.6 1.4 1.6 1.4 2.7v25.4M10 45.5h44" />
                    <path d="M22 45.5V32.7c0-1.1.9-2 2-2h16c1.1 0 2 .9 2 2v12.8" />
                  </svg>
                </div>
                <div className="benefit-copy">
                  <h3>Global Supply Chain Solutions</h3>
                  <p>
                    Strategic fulfillment, customs brokerage, and multimodal
                    transport delivered where you need it, anywhere in the world.
                  </p>
                </div>
              </li>
              <li>
                <div className="benefit-icon" aria-hidden="true">
                  <svg viewBox="0 0 64 64">
                    <path d="M32 6c14.4 0 26 11.6 26 26S46.4 58 32 58 6 46.4 6 32 17.6 6 32 6Z" />
                    <path d="M20.5 39.8c3.7-1.7 6.5-1.7 10.1 1 3.6-3 6.7-3 10.1-1" />
                    <path d="M24 24.5a4 4 0 1 1 0-8 4 4 0 0 1 0 8Zm16 0a4 4 0 1 1 0-8 4 4 0 0 1 0 8Z" />
                  </svg>
                </div>
                <div className="benefit-copy">
                  <h3>Expertise Support</h3>
                  <p>
                    Dedicated specialists keep shipments on schedule while you
                    stay focused on scaling your business.
                  </p>
                </div>
              </li>
              <li>
                <div className="benefit-icon" aria-hidden="true">
                  <svg viewBox="0 0 64 64">
                    <path d="M12 12h22v22H12z" />
                    <path d="M30 30 52 52" />
                    <path d="M46 12a6 6 0 1 1 0 12 6 6 0 0 1 0-12ZM12 46a6 6 0 1 1 12 0 6 6 0 0 1-12 0Z" />
                  </svg>
                </div>
                <div className="benefit-copy">
                  <h3>Monitor Shipment &amp; Setup Alerts</h3>
                  <p>
                    Real-time tracking, automated notifications, and predictive
                    analytics give your teams full visibility.
                  </p>
                </div>
              </li>
            </ul>
          </div>

          <div className="cta-form">
            <div className="form-card">
              <span className="form-eyebrow">Request a Quote</span>
              <h3>Let’s move your next shipment</h3>
              <form
                className="quote-form"
                onSubmit={(event) => event.preventDefault()}
              >
                <div className="form-row">
                  <label className="visually-hidden" htmlFor="service-select">
                    Services
                  </label>
                  <select id="service-select" defaultValue="">
                    <option value="" disabled>
                      Services
                    </option>
                    <option>Express Shipping</option>
                    <option>Freight Forwarding</option>
                    <option>Customs Brokerage</option>
                    <option>Warehousing</option>
                  </select>
                  <label className="visually-hidden" htmlFor="weight-input">
                    Weight
                  </label>
                  <input id="weight-input" type="text" placeholder="Weight*" />
                </div>

                <div className="form-row">
                  <label className="visually-hidden" htmlFor="origin-input">
                    Cargo Origin
                  </label>
                  <input
                    id="origin-input"
                    type="text"
                    placeholder="Cargo Origin*"
                    required
                  />
                  <label className="visually-hidden" htmlFor="destination-input">
                    Cargo Destination
                  </label>
                  <input
                    id="destination-input"
                    type="text"
                    placeholder="Cargo Destination*"
                    required
                  />
                </div>

                <div className="form-row">
                  <label className="visually-hidden" htmlFor="name-input">
                    Name
                  </label>
                  <input
                    id="name-input"
                    type="text"
                    placeholder="Name*"
                    required
                  />
                  <label className="visually-hidden" htmlFor="email-input">
                    Email
                  </label>
                  <input
                    id="email-input"
                    type="email"
                    placeholder="Email*"
                    required
                  />
                </div>

                <label className="visually-hidden" htmlFor="message-input">
                  Message
                </label>
                <textarea
                  id="message-input"
                  placeholder="Message*"
                  rows={4}
                  required
                />

                <button type="submit" className="submit-btn">
                  Submit
                </button>
              </form>
            </div>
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
                  <rect x="16" y="16" width="32" height="32" rx="2" fill="#f33d3d" />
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
                  <a href="#our-solutions">
                    <span className="link-arrow">›</span>
                    Our Solutions
                  </a>
                </li>
                <li>
                  <a href="#about-chl">
                    <span className="link-arrow">›</span>
                    About CHL
                  </a>
                </li>
                <li>
                  <a href="#contact">
                    <span className="link-arrow">›</span>
                    Contact Us
                  </a>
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
                  // Handle newsletter signup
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
    </div >
  )
}

export default App
