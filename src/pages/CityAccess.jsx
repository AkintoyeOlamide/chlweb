import React from 'react'
import { Link } from 'react-router-dom'
import '../App.css'

const fleet = [
    {
        id: 1,
        name: "Luxury Sedan",
        model: "Mercedes-Benz E-Class",
        capacity: "3 Passengers",
        image: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=800&auto=format&fit=crop&q=60",
        price: "From ₦50,000/day"
    },
    {
        id: 2,
        name: "Executive SUV",
        model: "Toyota Land Cruiser",
        capacity: "4 Passengers",
        image: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=800&auto=format&fit=crop&q=60",
        price: "From ₦80,000/day"
    },
    {
        id: 3,
        name: "Premium Van",
        model: "Toyota HiAce Executive",
        capacity: "10 Passengers",
        image: "https://images.unsplash.com/photo-1621996504787-196010074219?w=800&auto=format&fit=crop&q=60",
        price: "From ₦100,000/day"
    }
]

const services = [
    {
        title: "Airport Transfers",
        description: "Reliable and punctual pickups and drop-offs at all major airports."
    },
    {
        title: "Chauffeur Drive",
        description: "Professional chauffeurs for business meetings, events, and personal use."
    },
    {
        title: "Inter-state Travel",
        description: "Comfortable long-distance travel across Nigeria in our premium vehicles."
    },
    {
        title: "Corporate Fleet",
        description: "Tailored transport solutions for corporate teams and executives."
    }
]

function CityAccess() {
    return (
        <div className="page city-access-page">
            <nav className="site-nav" style={{ background: 'var(--ink-900)' }}>
                <Link to="/" className="brand">
                    <div className="brand-logo">
                        <svg viewBox="0 0 24 24" fill="currentColor" width="24" height="24">
                            <path d="M12 2L2 7l10 5 10-5-10-5zm0 9l2.5-1.25L12 8.5l-2.5 1.25L12 11zm0 2.5l-5-2.5-5 2.5L12 22l10-8.5-5-2.5-5 2.5z" />
                        </svg>
                    </div>
                    <span className="brand-name">CHL</span>
                </Link>
                <div className="nav-links">
                    <Link to="/">Home</Link>
                    <Link to="/solutions">Our Solutions</Link>
                    <Link to="/contact">Contact</Link>
                </div>
            </nav>

            <section className="city-access-hero">
                <div className="city-access-hero-content">
                    <h1>City Access</h1>
                    <p className="lead">Executive car hire & premium transport</p>
                    <p className="description">
                        City Access provides executive charter and pickup services, delivering comfort and premium transport at competitive rates within and outside Lagos.
                    </p>
                    <Link to="/contact" className="cta-button primary">
                        Book a Ride
                    </Link>
                </div>
            </section>

            <section className="section-fleet">
                <div className="shell">
                    <div className="section-header">
                        <h2>Our Premium Fleet</h2>
                        <div className="divider"></div>
                        <p>Choose from our selection of high-end vehicles for your comfort.</p>
                    </div>
                    <div className="fleet-grid">
                        {fleet.map((car) => (
                            <div key={car.id} className="fleet-card">
                                <div className="fleet-image">
                                    <img src={car.image} alt={car.model} />
                                </div>
                                <div className="fleet-details">
                                    <h3>{car.name}</h3>
                                    <p className="model">{car.model}</p>
                                    <div className="fleet-specs">
                                        <span>
                                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>
                                            {car.capacity}
                                        </span>
                                    </div>
                                    <Link to="/contact" className="book-btn">Book Now</Link>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="section-services">
                <div className="shell">
                    <div className="section-header">
                        <h2>Services Included</h2>
                        <div className="divider"></div>
                    </div>
                    <div className="services-grid">
                        {services.map((service, index) => (
                            <div key={index} className="service-card">
                                <h3>{service.title}</h3>
                                <p>{service.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <footer style={{ background: '#0a1a3a', color: 'white', padding: '3rem 5%', textAlign: 'center' }}>
                <p>&copy; {new Date().getFullYear()} CHL. All rights reserved.</p>
            </footer>
        </div>
    )
}

export default CityAccess
