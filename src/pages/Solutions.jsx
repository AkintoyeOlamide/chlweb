import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import '../App.css'

function Solutions() {
  const [showScrollTop, setShowScrollTop] = useState(false)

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
            <Link to="/#our-solutions">Our Solutions</Link>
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
            <h1>Our Solutions</h1>
            <p className="hero-subtitle">
              Comprehensive logistics solutions tailored to your business needs
            </p>
          </div>
        </div>
      </header>

      <section className="solutions-promo">
        <div className="solutions-promo-shell">
          <div className="solutions-promo-left">
            <h2 className="solutions-promo-headline">
              UNBEATABLE EXPRESS DELIVERIES, GLOBAL FREIGHT FORWARDING &amp; WAREHOUSING.
            </h2>
            <p className="solutions-promo-tagline">
              CHL is a world leading logistic service company providing{' '}
              <span className="highlight-gold">#1 Solutions</span>.
            </p>
          </div>
          <div className="solutions-promo-right">
            <p className="solutions-promo-text">
              CHL is a world leading logistic service company, be it freight transportation, warehousing and distribution, supply chain solutions – we cover it all!
            </p>
            <p className="solutions-promo-text">
              We bring your goods safely to worldwide destinations. We offer LLC and FLC shipments that are fast and effective with no delays.
            </p>
          </div>
        </div>
      </section>

      <section className="freight-services">
        <div className="freight-services-shell">
          <article className="freight-card">
            <div className="freight-card-image">
              <img
                src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=600&h=400&fit=crop"
                alt="Road Freight Forwarding"
              />
            </div>
            <h3 className="freight-card-title">Road Freight Forwarding</h3>
            <p className="freight-card-description">
              Cargo are transported at some stage of their journey along the world's roads where we give you a presence.
            </p>
            <Link to="/service/road-freight" className="freight-card-link">Read More...</Link>
          </article>

          <article className="freight-card">
            <div className="freight-card-image">
              <img
                src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=600&h=400&fit=crop"
                alt="Ocean Freight Forwarding"
              />
            </div>
            <h3 className="freight-card-title">Ocean Freight Forwarding</h3>
            <p className="freight-card-description">
              Ocean Freight plays perhaps the most vital role in most transportation and supply chain solutions.
            </p>
            <Link to="/service/ocean-freight" className="freight-card-link">Read More...</Link>
          </article>

          <article className="freight-card">
            <div className="freight-card-image">
              <img
                src="https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=600&h=400&fit=crop"
                alt="Air Freight Forwarding"
              />
            </div>
            <h3 className="freight-card-title">Air Freight Forwarding</h3>
            <p className="freight-card-description">
              As a leader in global air freight forwarding, OIA Global excels in providing tailored transportation
            </p>
            <Link to="/service/air-freight" className="freight-card-link">Read More...</Link>
          </article>
        </div>
      </section>

      <section className="additional-services">
        <div className="additional-services-shell">
          <article className="service-card-alt">
            <div className="service-card-alt-image">
              <img
                src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=600&h=400&fit=crop"
                alt="Warehousing"
              />
            </div>
            <h3 className="service-card-alt-title">Warehousing</h3>
            <p className="service-card-alt-description">
              Package and store your things effectively and securely to make sure them in storage, have certified warehouse.
            </p>
            <Link to="/service/warehousing" className="service-card-alt-link">Read More...</Link>
          </article>

          <article className="service-card-alt">
            <div className="service-card-alt-image">
              <img
                src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=600&h=400&fit=crop"
                alt="Door to Door Delivery"
              />
              <button className="service-card-alt-button" aria-label="Learn more">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </button>
            </div>
            <h3 className="service-card-alt-title service-card-alt-title-gold">Door to Door Delivery</h3>
            <p className="service-card-alt-description">
              Our expertise in transport management and planning allows us to design a solution. hand over the parcel at your door.
            </p>
            <Link to="/service/door-to-door" className="service-card-alt-link">Read More...</Link>
          </article>
        </div>
      </section>

      <section className="features-section">
        <div className="features-background" />
        <div className="features-shell">
          <article className="feature-card">
            <div className="feature-icon" aria-hidden="true">
              <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="32" cy="32" r="20" />
                <path d="M32 12c-5 0-9 4-9 9M32 52c5 0 9-4 9-9M12 32c0-5 4-9 9-9M52 32c0 5-4 9-9 9" />
              </svg>
            </div>
            <h3 className="feature-title">Fast worldwide delivery</h3>
            <p className="feature-description">
              CHL ensures fast worldwide delivery. Be it Air, Ocean or Road Freight, we got you covered.
            </p>
          </article>

          <article className="feature-card">
            <div className="feature-icon" aria-hidden="true">
              <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M32 8L12 18v20c0 8 8 14 20 18 12-4 20-10 20-18V18L32 8z" />
                <circle cx="32" cy="32" r="8" />
              </svg>
            </div>
            <h3 className="feature-title">Safe and Secure Services</h3>
            <p className="feature-description">
              CHL guarantee's careful delivery of cargo no matter how fragile it might be. Your cargo is secured with the highest level of security.
            </p>
          </article>

          <article className="feature-card">
            <div className="feature-icon" aria-hidden="true">
              <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M20 28c0-6.6 5.4-12 12-12s12 5.4 12 12v8c0 6.6-5.4 12-12 12s-12-5.4-12-12v-8z" />
                <path d="M32 20v-4M32 44v4M20 32h-4M44 32h4" />
                <circle cx="28" cy="30" r="2" />
                <circle cx="36" cy="30" r="2" />
              </svg>
            </div>
            <h3 className="feature-title">24/7 customer support</h3>
            <p className="feature-description">
              Our Customer desk is available Mon-Sun at all hours. Feel free to contact us.
            </p>
          </article>
        </div>
      </section>

      <section className="complete-solution">
        <div className="complete-solution-shell">
          <div className="complete-solution-visual">
            <img
              src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=800&h=600&fit=crop"
              alt="Logistics Solutions"
              className="complete-solution-image"
            />
          </div>
          <div className="complete-solution-content">
            <h2 className="complete-solution-title">THE COMPLETE SOLUTION</h2>
            <div className="complete-solution-underline" aria-hidden="true" />
            <p className="complete-solution-text">
              Our logistics and warehousing services are known nationwide to be reliable, safe and affordable, because we take pride in delivering the best of logistics and freight services, at the most reasonable prices.
            </p>
            <p className="complete-solution-text">
              We meet our customer's demands for a profesional service by offering innovative supply chain solutions.
            </p>
            <a href="#" className="complete-solution-btn">More About Us</a>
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
                {[
                  'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=200&h=150&fit=crop',
                  'https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?w=200&h=150&fit=crop',
                  'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=200&h=150&fit=crop',
                  'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=200&h=150&fit=crop',
                  'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=200&h=150&fit=crop',
                  'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=200&h=150&fit=crop',
                ].map((img, idx) => (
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

export default Solutions

