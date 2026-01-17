import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import '../App.css'

function ServicePage() {
  const { serviceName } = useParams()
  const [showScrollTop, setShowScrollTop] = useState(false)

  const serviceInfo = {
    'road-freight': {
      title: 'Road Freight Forwarding',
      bannerImage: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=1200&h=400&fit=crop',
      description: 'When goods have to be delivered to your customer\'s door, road freight is still indispensable. And will remain so in future. In recent years, CHL Logistics has expanded the options for European distribution by road freight by adding dozens of lanes. We make up our own daily schedules for packed product lines. This applies both to full and part truck loads.',
      transportTitle1: 'Best Transport Solutions',
      transportText1: 'CHL Logistics is the number one logistics supply chain director with a maritime character. In addition to overseas import, export and warehousing activities, we also handle the distribution of your goods to and from any destination in the World. For more than 30 years, our business locations situated at inland road, rail and water terminals have been the foundation of our operations. Our logistics services would not be complete without a rapid and efficient transport service that is perfectly in line with these terminals and which allow us to deliver goods right to your customer\'s door.',
      transportTitle2: 'Quality and Reliability',
      transportText2: 'Your business needs the right goods in the right place at the right time. In other words: delivery reliability. That\'s why our efforts are registered in KPIs. Thanks to our modern tracking & tracing systems, we measure and evaluate these indicators per shipment. Our modern information techniques allow us to analyse your shipment precisely. Our logistics engineers use this information to:',
      transportBullets: [
        'check the order intake processing.',
        'measure and evaluate KPIs continually.',
        'optimise your logistics process proactively.'
      ],
      testimonial: 'These guys are just the coolest company ever! They took care of our logistics as well as complex transport services.',
      testimonialAuthor: 'Magdelana Donowan',
      testimonialTitle: 'CFD Engineer'
    },
    'ocean-freight': {
      title: 'Ocean Freight Forwarding',
      bannerImage: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=1200&h=400&fit=crop',
      description: 'Ocean freight plays perhaps the most vital role in most transportation and supply chain solutions. CHL Logistics provides comprehensive ocean freight services connecting global markets. Our extensive network of shipping partners ensures reliable and cost-effective transportation of your cargo across international waters.',
      transportTitle1: 'Global Shipping Network',
      transportText1: 'CHL Logistics operates a comprehensive ocean freight network spanning major ports worldwide. We handle everything from containerized cargo to bulk shipments, ensuring your goods reach their destination safely and on time. Our partnerships with leading shipping lines give us access to competitive rates and priority booking.',
      transportTitle2: 'Container Solutions',
      transportText2: 'We offer flexible container solutions including FCL (Full Container Load) and LCL (Less than Container Load) services. Our team manages the entire shipping process from port to port, including documentation, customs clearance, and final delivery. Our advanced tracking systems provide real-time visibility of your shipments.',
      transportBullets: [
        'FCL and LCL container services.',
        'Global port coverage and connections.',
        'Customs clearance and documentation support.'
      ],
      testimonial: 'Outstanding ocean freight services! They handled our complex international shipment with professionalism and care.',
      testimonialAuthor: 'James Mitchell',
      testimonialTitle: 'Supply Chain Director'
    },
    'air-freight': {
      title: 'Air Freight Forwarding',
      bannerImage: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=1200&h=400&fit=crop',
      description: 'As a leader in global air freight forwarding, CHL excels in providing tailored transportation solutions. We understand that time-sensitive shipments require speed and precision. Our air freight services connect you to over 200 countries worldwide with same-day and next-day delivery options.',
      transportTitle1: 'Express Air Services',
      transportText1: 'CHL Logistics offers premium air freight services designed for urgent and time-critical shipments. We work with major airlines and cargo carriers to provide the fastest transit times available. Whether you need express delivery or standard air freight, we have solutions that fit your timeline and budget.',
      transportTitle2: 'Global Reach',
      transportText2: 'Our air freight network spans all major airports and cargo hubs worldwide. We provide door-to-door air freight services with seamless ground transportation connections. Our team ensures proper handling of sensitive, high-value, or perishable goods with specialized packaging and temperature-controlled options when needed.',
      transportBullets: [
        'Express and standard air freight options.',
        'Worldwide airport coverage.',
        'Specialized handling for sensitive cargo.'
      ],
      testimonial: 'Fast, reliable, and professional! Our time-sensitive shipments always arrive on schedule.',
      testimonialAuthor: 'Sarah Chen',
      testimonialTitle: 'Operations Manager'
    },
    'warehousing': {
      title: 'Warehousing',
      bannerImage: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=1200&h=400&fit=crop',
      description: 'Package and store your things effectively and securely to make sure them in storage, have certified warehouse. CHL Logistics provides state-of-the-art warehousing facilities with advanced inventory management systems. Our warehouses are strategically located to optimize your supply chain efficiency.',
      transportTitle1: 'Modern Storage Facilities',
      transportText1: 'CHL Logistics operates certified warehouses equipped with the latest technology for inventory management and security. Our facilities feature climate control, advanced security systems, and automated handling equipment. We offer both shared and dedicated storage solutions tailored to your business needs.',
      transportTitle2: 'Inventory Management',
      transportText2: 'Our warehouse management systems provide real-time visibility of your inventory. We handle receiving, storage, picking, packing, and shipping with precision and efficiency. Our team ensures accurate inventory counts and fast order fulfillment to keep your supply chain running smoothly.',
      transportBullets: [
        'Certified and secure storage facilities.',
        'Real-time inventory tracking.',
        'Fast order fulfillment and distribution.'
      ],
      testimonial: 'Excellent warehousing services! Their facilities are modern and their team is highly professional.',
      testimonialAuthor: 'Robert Thompson',
      testimonialTitle: 'Logistics Coordinator'
    },
    'door-to-door': {
      title: 'Door to Door Delivery',
      bannerImage: 'https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?w=1200&h=400&fit=crop',
      description: 'Our expertise in transport management and planning allows us to design a solution. hand over the parcel at your door. CHL Logistics provides comprehensive door-to-door delivery services, handling every step of the journey from pickup to final delivery. We ensure your packages arrive safely and on time, anywhere in the world.',
      transportTitle1: 'End-to-End Delivery',
      transportText1: 'CHL Logistics offers complete door-to-door delivery solutions that simplify your shipping process. We handle pickup, transportation, customs clearance, and final delivery - all with a single point of contact. Our integrated services eliminate the complexity of managing multiple carriers and ensure seamless delivery.',
      transportTitle2: 'Customer Convenience',
      transportText2: 'We understand that convenience matters. Our door-to-door service includes flexible scheduling, delivery notifications, and proof of delivery. Whether you\'re shipping documents, parcels, or larger items, we provide reliable service that meets your specific requirements. Our tracking system keeps you informed every step of the way.',
      transportBullets: [
        'Complete pickup to delivery service.',
        'Flexible scheduling and notifications.',
        'Real-time tracking and delivery confirmation.'
      ],
      testimonial: 'Perfect door-to-door service! They made shipping so easy and convenient for our business.',
      testimonialAuthor: 'Emily Rodriguez',
      testimonialTitle: 'Business Owner'
    },
  }

  const service = serviceInfo[serviceName] || serviceInfo['road-freight']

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

  const services = [
    { name: 'All Services', path: '/solutions', active: false },
    { name: 'Road Freight Forwarding', path: '/service/road-freight', active: serviceName === 'road-freight' },
    { name: 'Ocean Freight Forwarding', path: '/service/ocean-freight', active: serviceName === 'ocean-freight' },
    { name: 'Air Freight Forwarding', path: '/service/air-freight', active: serviceName === 'air-freight' },
    { name: 'Warehousing', path: '/service/warehousing', active: serviceName === 'warehousing' },
    { name: 'Door to Door Delivery', path: '/service/door-to-door', active: serviceName === 'door-to-door' },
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
            <h1>{service.title}</h1>
            <p className="hero-subtitle">
              Comprehensive logistics solutions tailored to your business needs
            </p>
          </div>
        </div>
      </header>

      <section className="service-page-layout">
        <div className="service-page-container">
          <aside className="service-sidebar">
            <div className="sidebar-section">
              <h3 className="sidebar-heading">OUR SOLUTIONS</h3>
              <ul className="sidebar-links">
                {services.map((item) => (
                  <li key={item.path}>
                    <Link
                      to={item.path}
                      className={item.active ? 'sidebar-link active' : 'sidebar-link'}
                    >
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="sidebar-section">
              <h3 className="sidebar-heading sidebar-heading-underline">OUR BROCHURES</h3>
              <ul className="sidebar-links">
                <li>
                  <a href="#" className="sidebar-link sidebar-link-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                      <path d="M14 2v6h6M16 13H8M16 17H8M10 9H8" />
                    </svg>
                    Service Brochure.Pdf
                  </a>
                </li>
                <li>
                  <a href="#" className="sidebar-link sidebar-link-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                      <path d="M14 2v6h6M16 13H8M16 17H8M10 9H8" />
                    </svg>
                    About Company.Doc
                  </a>
                </li>
              </ul>
            </div>

            <div className="sidebar-section">
              <h3 className="sidebar-heading sidebar-heading-underline">QUICK LINK</h3>
              <ul className="sidebar-links">
                <li>
                  <a href="#" className="sidebar-link">Get Quote</a>
                </li>
                <li>
                  <Link to="/track-shipment" className="sidebar-link">Tracking</Link>
                </li>
              </ul>
            </div>

            <div className="sidebar-section">
              <h3 className="sidebar-heading sidebar-heading-underline">CONTACT US</h3>
              <div className="sidebar-contact">
                <svg viewBox="0 0 24 24" fill="currentColor" className="contact-icon">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                  <path d="M22 6l-10 7L2 6" stroke="white" strokeWidth="2" fill="none" />
                </svg>
                <p className="contact-label">Mail Us at</p>
                <a href="mailto:support@chl.com" className="contact-email">
                  support@chl.com
                </a>
              </div>
            </div>
          </aside>

          <main className="service-main-content">
            <div className="service-banner">
              <img src={service.bannerImage} alt={service.title} />
            </div>

            <div className="service-content-section">
              <h2 className="service-content-title">{service.title.toUpperCase()} SERVICES</h2>
              <div className="service-content-underline" />
              <p className="service-content-description">
                {service.description}
              </p>
            </div>

            <div className="service-content-section">
              <h2 className="service-content-title">TRANSPORT</h2>
              <div className="service-content-underline" />
              <div className="transport-cards">
                <article className="transport-card">
                  <div className="transport-card-icon">
                    <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="8" y="32" width="48" height="24" rx="2" />
                      <rect x="12" y="20" width="20" height="16" rx="2" />
                      <circle cx="18" cy="48" r="4" />
                      <circle cx="46" cy="48" r="4" />
                      <path d="M32 20v12" />
                    </svg>
                  </div>
                  <h3 className="transport-card-title">{service.transportTitle1}</h3>
                  <p className="transport-card-company">CHL</p>
                  <p className="transport-card-text">
                    {service.transportText1}
                  </p>
                </article>

                <article className="transport-card">
                  <div className="transport-card-icon">
                    <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="8" y="32" width="48" height="24" rx="2" />
                      <rect x="12" y="20" width="20" height="16" rx="2" />
                      <circle cx="18" cy="48" r="4" />
                      <circle cx="46" cy="48" r="4" />
                      <path d="M32 20v12" />
                    </svg>
                  </div>
                  <h3 className="transport-card-title">{service.transportTitle2}</h3>
                  <p className="transport-card-company">CHL</p>
                  <p className="transport-card-text">
                    {service.transportText2}
                  </p>
                  <ul className="transport-card-bullets">
                    {service.transportBullets.map((bullet, idx) => (
                      <li key={idx}>{bullet}</li>
                    ))}
                  </ul>
                </article>
              </div>
            </div>

            <div className="service-content-section">
              <h2 className="service-content-title">WORDS FROM PARTNERS</h2>
              <div className="service-content-underline" />
              <div className="testimonial-section">
                <div className="testimonial-quote-icon">"</div>
                <div className="testimonial-content">
                  <div className="testimonial-stars">
                    {[...Array(5)].map((_, i) => (
                      <svg key={i} viewBox="0 0 24 24" fill="var(--brand-gold)">
                        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                      </svg>
                    ))}
                  </div>
                  <p className="testimonial-text">
                    {service.testimonial}
                  </p>
                  <p className="testimonial-author">{service.testimonialAuthor}</p>
                  <p className="testimonial-title">{service.testimonialTitle}</p>
                </div>
                <div className="testimonial-partners">
                  <div className="partner-logo-small">
                    <img src="https://logo.clearbit.com/caterpillar.com" alt="Partner" onError={(e) => {
                      e.target.src = `https://via.placeholder.com/120x60/FFFFFF/0c1a3c?text=Partner`
                    }} />
                  </div>
                  <div className="partner-logo-small">
                    <img src="https://logo.clearbit.com/boeing.com" alt="Partner" onError={(e) => {
                      e.target.src = `https://via.placeholder.com/120x60/FFFFFF/0c1a3c?text=Partner`
                    }} />
                  </div>
                </div>
              </div>
            </div>
          </main>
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

export default ServicePage
