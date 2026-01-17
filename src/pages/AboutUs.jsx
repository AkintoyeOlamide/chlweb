import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import '../App.css'

function AboutUs() {
  const [showScrollTop, setShowScrollTop] = useState(false)
  const [teamIndex, setTeamIndex] = useState(0)

  const teamMembers = [
    {
      name: 'Michal Wincent',
      title: 'Accountant',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop'
    },
    {
      name: 'Vena Georgeyo',
      title: 'Chairman',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&h=300&fit=crop'
    },
    {
      name: 'Johny Zabrila',
      title: 'Co-Ordinator',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop'
    },
    {
      name: 'Sarah Johnson',
      title: 'Operations Manager',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=300&fit=crop'
    }
  ]

  const handlePrevTeam = () => {
    setTeamIndex((prev) => {
      const maxIndex = Math.max(0, teamMembers.length - 4)
      return prev === 0 ? maxIndex : prev - 1
    })
  }

  const handleNextTeam = () => {
    setTeamIndex((prev) => {
      const maxIndex = Math.max(0, teamMembers.length - 4)
      return prev >= maxIndex ? 0 : prev + 1
    })
  }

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
            <h1>About CHL</h1>
            <p className="hero-subtitle">
              Leading provider of logistics and supply chain solutions
            </p>
          </div>
        </div>
      </header>

      <section className="who-we-are-section">
        <div className="who-we-are-container">
          <div className="who-we-are-visual">
            <img
              src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=600&h=500&fit=crop"
              alt="Cargo ship"
              className="who-we-are-image"
            />
          </div>
          <div className="who-we-are-content">
            <h2 className="who-we-are-title">WHO WE ARE</h2>
            <div className="who-we-are-underline" />
            <p className="who-we-are-text">
              CHL is a world leading provider of logistics, freight forwarding and supply chain management services. Our focus is on simplifying complex supply chains, uncovering efficiency improvements that enable our customers to cut their inventories, reducing operating costs, and making significant short-term savings for long-term competitiveness.
            </p>
            <p className="who-we-are-text">
              We work to connect and simplify our customers' supply chains. As the global leader in shipping services, the company operates in 50 countries and employs roughly 7,000 people.
            </p>
            <div className="who-we-are-signature">J.M.R.</div>
          </div>
        </div>
      </section>

      <section className="mission-vision-section">
        <div className="mission-vision-container">
          <div className="mission-vision-item">
            <div className="mission-vision-icon">
              <div className="mission-vision-icon-box">
                <span>M</span>
              </div>
            </div>
            <h3 className="mission-vision-title">Our Mission</h3>
            <p className="mission-vision-text">
              We meet our customers' demands for a personal & professional service by offering innovative supply chain solutions.
            </p>
          </div>

          <div className="mission-vision-item">
            <div className="mission-vision-icon">
              <div className="mission-vision-icon-box">
                <span>V</span>
              </div>
            </div>
            <h3 className="mission-vision-title">Our Vision</h3>
            <p className="mission-vision-text">
              We proactively and constantly look for new possibilities. Therefore, an important part of our vision is to attract & retain.
            </p>
          </div>

          <div className="mission-vision-item">
            <div className="mission-vision-icon">
              <div className="mission-vision-icon-box">
                <span>C</span>
              </div>
            </div>
            <h3 className="mission-vision-title">Core Values</h3>
            <p className="mission-vision-text">
              Procedures, values and attitudes are crucial to our reputation - not to mention the success we enjoy.
            </p>
          </div>
        </div>
      </section>

      <section className="why-choose-us-section">
        <div className="why-choose-us-container">
          <h2 className="why-choose-us-title">WHY CHOOSE US</h2>
          <div className="why-choose-us-underline" />

          <div className="why-choose-us-grid">
            <div className="why-choose-us-item">
              <div className="why-choose-us-icon">
                <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M32 12c-5 0-9 4-9 9v8c0 5 4 9 9 9s9-4 9-9v-8c0-5-4-9-9-9z" />
                  <path d="M20 28c0-6.6 5.4-12 12-12s12 5.4 12 12v8c0 6.6-5.4 12-12 12s-12-5.4-12-12v-8z" />
                  <path d="M32 20v-4M32 44v4M20 32h-4M44 32h4" />
                </svg>
              </div>
              <h3 className="why-choose-us-item-title">24 Hours Support</h3>
              <p className="why-choose-us-item-text">
                Our customer service teams are available around the clock to assist you with any questions or concerns. We provide 24/7 support to ensure your shipments are handled with care.
              </p>
            </div>

            <div className="why-choose-us-item">
              <div className="why-choose-us-icon">
                <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="32" cy="32" r="20" />
                  <path d="M32 12c-5 0-9 4-9 9M32 52c5 0 9-4 9-9M12 32c0-5 4-9 9-9M52 32c0 5-4 9-9 9" />
                  <circle cx="32" cy="32" r="8" />
                </svg>
              </div>
              <h3 className="why-choose-us-item-title">Global supply Chain</h3>
              <p className="why-choose-us-item-text">
                We offer innovative supply chain solutions that connect businesses worldwide. Our global network ensures efficient and reliable transportation of your goods.
              </p>
            </div>

            <div className="why-choose-us-item">
              <div className="why-choose-us-icon">
                <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M32 8L12 18v20c0 8 8 14 20 18 12-4 20-10 20-18V18L32 8z" />
                  <circle cx="32" cy="32" r="8" />
                  <path d="M28 32l3 3 6-6" />
                </svg>
              </div>
              <h3 className="why-choose-us-item-title">Mobile Shipment Tracking</h3>
              <p className="why-choose-us-item-text">
                Track your shipments in real-time with our web-based tracking system. Receive instant notifications and monitor your cargo online from anywhere.
              </p>
            </div>

            <div className="why-choose-us-item">
              <div className="why-choose-us-icon">
                <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="12" y="20" width="40" height="32" rx="2" />
                  <path d="M12 28h40M12 36h40M12 44h40" />
                  <path d="M20 20v-8c0-2 2-4 4-4h16c2 0 4 2 4 4v8" />
                </svg>
              </div>
              <h3 className="why-choose-us-item-title">Careful Handling</h3>
              <p className="why-choose-us-item-text">
                We specialize in handling delicate and specialized shipments. Our advanced solutions ensure safe and secure transportation of your valuable cargo.
              </p>
            </div>

            <div className="why-choose-us-item">
              <div className="why-choose-us-icon">
                <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="32" cy="32" r="20" />
                  <path d="M32 12v20l12 8" />
                </svg>
              </div>
              <h3 className="why-choose-us-item-title">On Time Delivery</h3>
              <p className="why-choose-us-item-text">
                We understand the importance of timely delivery. Our logistics experts work diligently to ensure your cargo reaches its destination on schedule.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="meet-our-team-section">
        <div className="meet-our-team-container">
          <div className="meet-our-team-header">
            <h2 className="meet-our-team-title">MEET OUR TEAM</h2>
            <div className="meet-our-team-underline" />
            <div className="team-nav-buttons">
              <button
                className="team-nav team-nav-prev"
                onClick={handlePrevTeam}
                aria-label="Previous team members"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M15 18l-6-6 6-6" />
                </svg>
              </button>
              <button
                className="team-nav team-nav-next"
                onClick={handleNextTeam}
                aria-label="Next team members"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M9 18l6-6-6-6" />
                </svg>
              </button>
            </div>
          </div>

          <div className="team-carousel">
            {teamMembers.slice(teamIndex, teamIndex + 4).map((member, idx) => (
              <div key={teamIndex + idx} className="team-member">
                <div className="team-member-image">
                  <img src={member.image} alt={member.name} />
                </div>
                <h3 className="team-member-name">{member.name}</h3>
                <p className="team-member-title">{member.title}</p>
              </div>
            ))}
          </div>

          <div className="team-cta">
            <p className="team-cta-text">
              We're always looking for talented workers, creative directors and anyone has a passion for the logistic service.
            </p>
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

export default AboutUs

