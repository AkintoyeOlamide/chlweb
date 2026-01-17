import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import '../App.css'

function FAQs() {
  const [showScrollTop, setShowScrollTop] = useState(false)
  const [openIndex, setOpenIndex] = useState(null)

  const faqs = [
    {
      question: 'What services does CHL offer?',
      answer: 'CHL offers comprehensive logistics services including express shipping, freight forwarding (road, ocean, and air), warehousing, door-to-door delivery, and supply chain management solutions. We provide end-to-end logistics services tailored to meet your business needs.'
    },
    {
      question: 'How can I track my shipment?',
      answer: 'You can track your shipment by visiting our Track Shipment page and entering your tracking number. We provide real-time updates on your shipment status, including location, estimated delivery time, and delivery confirmation. You can also receive email and SMS notifications for important updates.'
    },
    {
      question: 'What are your shipping rates?',
      answer: 'Our shipping rates vary based on several factors including package weight, dimensions, destination, shipping speed, and service type. For accurate pricing, please use our quote request form or contact our customer service team. We offer competitive rates and can provide customized pricing for regular customers.'
    },
    {
      question: 'Do you offer international shipping?',
      answer: 'Yes, CHL provides international shipping services to over 50 countries worldwide. We handle all necessary customs documentation and clearance procedures. Our global network ensures reliable and efficient delivery of your shipments to international destinations.'
    },
    {
      question: 'What is your delivery time?',
      answer: 'Delivery times depend on the service selected and destination. Express services typically deliver within 1-3 business days domestically and 3-7 business days internationally. Standard shipping takes 5-7 business days domestically and 7-14 business days internationally. We also offer same-day and next-day delivery options for urgent shipments.'
    },
    {
      question: 'How do I prepare my package for shipping?',
      answer: 'Ensure your package is properly sealed and labeled with the recipient\'s address. Use appropriate packaging materials to protect fragile items. Include a return address label. For international shipments, you may need to complete customs forms. Our team can provide guidance on packaging requirements for specific items.'
    },
    {
      question: 'What payment methods do you accept?',
      answer: 'We accept various payment methods including credit cards (Visa, MasterCard, American Express), debit cards, bank transfers, and corporate accounts. Payment terms can be arranged for business customers. All transactions are processed securely through encrypted payment gateways.'
    },
    {
      question: 'Do you provide insurance for shipments?',
      answer: 'Yes, we offer shipment insurance to protect your valuable cargo. Insurance coverage can be purchased at the time of shipping. We recommend insurance for high-value items, fragile goods, and international shipments. Our insurance policies cover loss, damage, and theft during transit.'
    },
    {
      question: 'Can I schedule a pickup?',
      answer: 'Absolutely! We offer scheduled pickup services for your convenience. You can schedule a pickup online, through our customer service, or via our mobile app. We provide flexible pickup times to accommodate your schedule, and regular customers can set up recurring pickups.'
    },
    {
      question: 'What should I do if my package is damaged or lost?',
      answer: 'If your package is damaged or lost, please contact our customer service team immediately. We will investigate the issue and work to resolve it quickly. If you purchased insurance, you may be eligible for compensation. We take all claims seriously and aim to resolve them within 5-7 business days.'
    }
  ]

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

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index)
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

          <Link className="nav-cta" to="/track-shipment">
            Track Shipment
          </Link>
        </nav>

        <div className="hero-shell">
          <div className="hero-content">
            <span className="hero-eyebrow">Excellence. Simply Delivered.</span>
            <h1>Frequently Asked Questions</h1>
            <p className="hero-subtitle">
              Find answers to common questions about our services
            </p>
          </div>
        </div>
      </header>

      <section className="faqs-section">
        <div className="faqs-container">
          <div className="faqs-header">
            <h2 className="faqs-title">FREQUENTLY ASKED QUESTIONS</h2>
            <div className="faqs-underline" />
            <p className="faqs-subtitle">
              Have a question? Check out our FAQs below or contact us for more information.
            </p>
          </div>

          <div className="faqs-list">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className={`faq-item ${openIndex === index ? 'active' : ''}`}
              >
                <button
                  className="faq-question"
                  onClick={() => toggleFAQ(index)}
                  aria-expanded={openIndex === index}
                >
                  <span className="faq-question-text">{faq.question}</span>
                  <svg
                    className="faq-icon"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M6 9l6 6 6-6" />
                  </svg>
                </button>
                <div className="faq-answer">
                  <p>{faq.answer}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="faqs-cta">
            <h3 className="faqs-cta-title">Still have questions?</h3>
            <p className="faqs-cta-text">
              Can't find the answer you're looking for? Please feel free to{' '}
              <Link to="/contact" className="faqs-cta-link">contact our friendly team</Link>.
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

export default FAQs

