import { useEffect, useState } from "react";
import { Navbar, Nav, Container, Row, Col } from "react-bootstrap";
import "./LandingPage.css";

function LandingPage() {
    const [scrolled, setScrolled] = useState(false);
    const [activeSection, setActiveSection] = useState("home");

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);

            const sections = ["home", "services", "features", "about"];
            sections.forEach((id) => {
                const el = document.getElementById(id);
                if (el) {
                    const top = el.getBoundingClientRect().top;
                    if (top <= 120 && top >= -200) {
                        setActiveSection(id);
                    }
                }
            });

            document.querySelectorAll(".reveal").forEach((el) => {
                const top = el.getBoundingClientRect().top;
                if (top < window.innerHeight - 80) {
                    el.classList.add("active");
                }
            });
        };

        window.addEventListener("scroll", handleScroll);
        handleScroll();
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <>
            <Navbar
                fixed="top"
                expand="lg"
                className={`landing-navbar ${scrolled ? "scrolled" : ""}`}
            >
                <Container>
                    <Navbar.Brand className="brand">
                        <span className="brand-icon">🏢👥</span>

                        <span className="brand-text">EMS</span>
                    </Navbar.Brand>

                    <Navbar.Toggle />
                    <Navbar.Collapse>
                        <Nav className="ms-auto align-items-center">
                            {["home", "services", "features", "about"].map((sec) => (
                                <Nav.Link
                                    key={sec}
                                    href={`#${sec}`}
                                    className={activeSection === sec ? "active" : ""}
                                >
                                    {sec.charAt(0).toUpperCase() + sec.slice(1)}
                                </Nav.Link>
                            ))}
                            <Nav.Link href="/login" className="login-btn">
                                🔐 Login
                            </Nav.Link>
                        </Nav>
                    </Navbar.Collapse>
                </Container>
            </Navbar>

            <section id="home" className="hero">
                <div className="hero-overlay"></div>
                <Container>
                    <Row className="align-items-center">
                        <Col lg={6} className="reveal">
                            <div className="hero-content">
                                <div className="hero-badge">
                                    <span>🚀 Modern Solution</span>
                                </div>
                                <h1>Employee Management System</h1>
                                <p>
                                    A centralized platform to manage employee records efficiently
                                    using modern web technologies. Streamline your HR operations
                                    with our comprehensive EMS solution built with React & Spring Boot.
                                </p>
                                <div className="hero-buttons">
                                    <a href="#services" className="hero-btn primary">Get Started</a>
                                    <a href="#about" className="hero-btn secondary">Learn More</a>
                                </div>
                            </div>
                        </Col>

                        <Col lg={6} className="text-center reveal">
                            <div className="hero-image-container">
                                <img
                                    src="https://themewagon.com/wp-content/uploads/2023/05/heado.png"
                                    alt="EMS Dashboard"
                                    className="hero-img"
                                />
                                <div className="floating-element element-1">
                                    <div className="element-content">
                                        <span className="element-icon">👥</span>
                                        <div>
                                            <strong>500+</strong>
                                            <p>Employees</p>
                                        </div>
                                    </div>
                                </div>
                                <div className="floating-element element-2">
                                    <div className="element-content">
                                        <span className="element-icon">⚡</span>
                                        <div>
                                            <strong>99.9%</strong>
                                            <p>Uptime</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </Col>
                    </Row>
                </Container>
            </section>

            <section id="services" className="section services">
                <Container>
                    <div className="section-header">
                        <span className="section-badge reveal">Our Services</span>
                        <h2 className="section-title reveal">Powerful Features for Your Business</h2>
                        <p className="section-desc reveal">
                            Comprehensive modules designed to simplify employee management
                        </p>
                    </div>

                    <Row className="g-4 mt-5">
                        <Col lg={4} md={6} className="reveal">
                            <div className="service-card">
                                <div className="service-icon-wrapper">
                                    <span className="service-icon">👥</span>
                                </div>
                                <h4>Employee Management</h4>
                                <p>
                                    Create, update, view, and manage employee records from a single
                                    centralized platform with ease and efficiency.
                                </p>
                                <a href="#" className="service-link">Learn More →</a>
                            </div>
                        </Col>

                        <Col lg={4} md={6} className="reveal">
                            <div className="service-card">
                                <div className="service-icon-wrapper">
                                    <span className="service-icon">🔐</span>
                                </div>
                                <h4>Role & Access Control</h4>
                                <p>
                                    Secure role-based permissions with separate admin and user
                                    access for enhanced security and privacy.
                                </p>
                                <a href="#" className="service-link">Learn More →</a>
                            </div>
                        </Col>

                        <Col lg={4} md={6} className="reveal">
                            <div className="service-card">
                                <div className="service-icon-wrapper">
                                    <span className="service-icon">📊</span>
                                </div>
                                <h4>Analytics Dashboard</h4>
                                <p>
                                    Track employee activity and system usage with real-time
                                    insights and comprehensive reporting tools.
                                </p>
                                <a href="#" className="service-link">Learn More →</a>
                            </div>
                        </Col>

                        <Col lg={4} md={6} className="reveal">
                            <div className="service-card">
                                <div className="service-icon-wrapper">
                                    <span className="service-icon">☁️</span>
                                </div>
                                <h4>Cloud Storage</h4>
                                <p>
                                    Secure cloud-based storage for all employee data with
                                    automatic backups and disaster recovery.
                                </p>
                                <a href="#" className="service-link">Learn More →</a>
                            </div>
                        </Col>

                        <Col lg={4} md={6} className="reveal">
                            <div className="service-card">
                                <div className="service-icon-wrapper">
                                    <span className="service-icon">🔔</span>
                                </div>
                                <h4>Real-time Notifications</h4>
                                <p>
                                    Stay updated with instant notifications for important
                                    employee activities and system updates.
                                </p>
                                <a href="#" className="service-link">Learn More →</a>
                            </div>
                        </Col>

                        <Col lg={4} md={6} className="reveal">
                            <div className="service-card">
                                <div className="service-icon-wrapper">
                                    <span className="service-icon">🛡️</span>
                                </div>
                                <h4>Data Security</h4>
                                <p>
                                    Enterprise-grade security with encryption, secure
                                    authentication, and compliance with data protection laws.
                                </p>
                                <a href="#" className="service-link">Learn More →</a>
                            </div>
                        </Col>
                    </Row>
                </Container>
            </section>

            <section id="features" className="section features">
                <Container>
                    <div className="section-header">
                        <span className="section-badge reveal">Key Features</span>
                        <h2 className="section-title reveal">Built with Modern Technology</h2>
                        <p className="section-desc reveal">
                            Leveraging cutting-edge technologies for performance and reliability
                        </p>
                    </div>

                    <Row className="g-4 mt-5">
                        <Col lg={3} md={6} className="reveal">
                            <div className="feature-box">
                                <div className="feature-icon-wrapper">
                                    <span>⚡</span>
                                </div>
                                <h5>Lightning Fast</h5>
                                <p>
                                    Optimized React UI and Spring Boot backend for blazing-fast operations.
                                </p>
                            </div>
                        </Col>

                        <Col lg={3} md={6} className="reveal">
                            <div className="feature-box">
                                <div className="feature-icon-wrapper">
                                    <span>🛡️</span>
                                </div>
                                <h5>Secure Auth</h5>
                                <p>
                                    Advanced authentication with JWT tokens and role validation.
                                </p>
                            </div>
                        </Col>

                        <Col lg={3} md={6} className="reveal">
                            <div className="feature-box">
                                <div className="feature-icon-wrapper">
                                    <span>🔧</span>
                                </div>
                                <h5>Scalable</h5>
                                <p>
                                    Easily extendable architecture with modular components.
                                </p>
                            </div>
                        </Col>

                        <Col lg={3} md={6} className="reveal">
                            <div className="feature-box">
                                <div className="feature-icon-wrapper">
                                    <span>📱</span>
                                </div>
                                <h5>Responsive</h5>
                                <p>
                                    Fully responsive design that works on all devices seamlessly.
                                </p>
                            </div>
                        </Col>

                        <Col lg={3} md={6} className="reveal">
                            <div className="feature-box">
                                <div className="feature-icon-wrapper">
                                    <span>🔄</span>
                                </div>
                                <h5>Real-time Sync</h5>
                                <p>
                                    Instant data synchronization across all connected devices.
                                </p>
                            </div>
                        </Col>

                        <Col lg={3} md={6} className="reveal">
                            <div className="feature-box">
                                <div className="feature-icon-wrapper">
                                    <span>📈</span>
                                </div>
                                <h5>Analytics</h5>
                                <p>
                                    Comprehensive analytics and reporting dashboard included.
                                </p>
                            </div>
                        </Col>

                        <Col lg={3} md={6} className="reveal">
                            <div className="feature-box">
                                <div className="feature-icon-wrapper">
                                    <span>💾</span>
                                </div>
                                <h5>Auto Backup</h5>
                                <p>
                                    Automated daily backups to ensure your data is always safe.
                                </p>
                            </div>
                        </Col>

                        <Col lg={3} md={6} className="reveal">
                            <div className="feature-box">
                                <div className="feature-icon-wrapper">
                                    <span>🌐</span>
                                </div>
                                <h5>API Access</h5>
                                <p>
                                    RESTful APIs for easy integration with third-party tools.
                                </p>
                            </div>
                        </Col>
                    </Row>
                </Container>
            </section>

            <section id="about" className="section about">
                <Container>
                    <Row className="align-items-center">
                        <Col lg={6} className="reveal">
                            <div className="about-image-wrapper">
                                <img
                                    src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&h=600&fit=crop"
                                    alt="Team Collaboration"
                                    className="about-img"
                                />
                                <div className="about-badge">
                                    <div className="badge-content">
                                        <span className="years">5+</span>
                                        <span className="text">Years Experience</span>
                                    </div>
                                </div>
                            </div>
                        </Col>

                        <Col lg={6} className="reveal">
                            <div className="about-content">
                                <span className="section-badge">About Us</span>
                                <h2 className="about-title">Transforming Employee Management</h2>
                                <p className="about-description">
                                    EMS is a comprehensive employee management solution designed to
                                    help organizations streamline their HR operations. Built with
                                    modern technologies like React and Spring Boot, our platform
                                    offers a seamless experience for managing employee data.
                                </p>
                                <ul className="about-features">
                                    <li>
                                        <span className="check-icon">✓</span>
                                        <span>Secure role-based access control</span>
                                    </li>
                                    <li>
                                        <span className="check-icon">✓</span>
                                        <span>Real-time data synchronization</span>
                                    </li>
                                    <li>
                                        <span className="check-icon">✓</span>
                                        <span>Comprehensive analytics dashboard</span>
                                    </li>
                                    <li>
                                        <span className="check-icon">✓</span>
                                        <span>24/7 customer support</span>
                                    </li>
                                </ul>
                                <a href="#services" className="about-btn">Explore Features</a>
                            </div>
                        </Col>
                    </Row>
                </Container>
            </section>

            <footer className="footer">
                <Container>
                    <Row className="gy-4">

                        {/* BRAND + SOCIAL */}
                        <Col lg={4} md={6}>
                            <div className="footer-brand">
                                <h5 className="footer-title">
                                    <span className="brand-icon">🏢👥</span>

                                    Employee Management System
                                </h5>
                                <p className="footer-text">
                                    A modern EMS platform built with React and Spring Boot to manage
                                    employees securely and efficiently. Trusted by organizations worldwide.
                                </p>
                                <div className="footer-social">
                                   
                                </div>

                            </div>
                        </Col>

                        {/* QUICK LINKS */}
                        <Col lg={2} md={6}>
                            <h6 className="footer-subtitle">Quick Links</h6>
                            <ul className="footer-links">
                                <li><a href="#home">Home</a></li>
                                <li><a href="#services">Services</a></li>
                                <li><a href="#features">Features</a></li>
                                <li><a href="#about">About Us</a></li>
                            </ul>
                        </Col>

                        {/* TECHNOLOGIES */}
                        <Col lg={3} md={6}>
                            <h6 className="footer-subtitle">Technologies</h6>
                            <ul className="footer-links">
                                <li>React.js</li>
                                <li>Spring Boot</li>
                                <li>REST APIs</li>
                                <li>MySQL Database</li>
                                <li>Bootstrap UI</li>
                            </ul>
                        </Col>

                        {/* CONTACT */}
                        <Col lg={3} md={6}>
                            <h6 className="footer-subtitle">Contact Us</h6>
                            <div className="footer-contact">
                                <p className="footer-text">
                                    <span className="contact-icon">📧</span>
                                    support@ems.com
                                </p>
                                <p className="footer-text">
                                    <span className="contact-icon">📞</span>
                                    +91 98765 43210
                                </p>
                                <p className="footer-text">
                                    <span className="contact-icon">📍</span>
                                    Tirupati, India
                                </p>
                            </div>
                        </Col>

                    </Row>

                    <hr className="footer-line" />

                    {/* BOTTOM LINKS */}
                    <div className="footer-bottom">
                        <p>© 2025 EMS. All Rights Reserved</p>
                        <div className="footer-bottom-links">
                            <a href="#">Privacy Policy</a>
                            <a href="#">Terms of Service</a>
                            <a href="#">Cookie Policy</a>
                        </div>
                    </div>
                </Container>
            </footer>

        </>
    );
}

export default LandingPage;