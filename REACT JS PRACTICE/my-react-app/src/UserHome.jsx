import { useEffect, useState } from "react";
import { Navbar, Nav, Container, Row, Col } from "react-bootstrap";
import { NavLink, Outlet, useLocation } from "react-router-dom";
import "./UserHome.css"; 

function UserHome() {
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      const fadeElems = document.querySelectorAll(".reveal");
      fadeElems.forEach((el) => {
        const top = el.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;
        if (top < windowHeight - 50) el.classList.add("active");
      });
    };
    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Show the homepage content for /user path
  const showMiddleContent = location.pathname === "/user";

  return (
    <>
      {/* Navbar */}
      <Navbar
        expand="lg"
        fixed="top"
        variant="dark"
        className={`custom-navbar ${scrolled ? "scrolled" : ""}`}
      >
        <Container>
          <Navbar.Brand className="fw-bold brand-logo">
            <span className="brand-icon">🏢👥</span>EMS
          </Navbar.Brand>
          <Navbar.Toggle />
          <Navbar.Collapse>
            <Nav className="ms-auto nav-links">
              <Nav.Link as={NavLink} to="/user" end className="custom-nav-link">
                Home
              </Nav.Link>
              <Nav.Link as={NavLink} to="/user/view" className="custom-nav-link">
                View Employee
              </Nav.Link>
              <Nav.Link as={NavLink} to="/user/update" className="custom-nav-link">
                Update Employee
              </Nav.Link>
              <Nav.Link as={NavLink} to="/login" className="custom-nav-link">
                Logout
              </Nav.Link>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      {/* Homepage sections */}
      {showMiddleContent && (
        <>
          {/* Hero Section */}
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
                      A centralized platform to view and update employee records efficiently using modern web technologies.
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
                  </div>
                </Col>
              </Row>
            </Container>
          </section>

          {/* Services Section */}
          <section id="services" className="section services">
            <Container>
              <div className="section-header">
                <span className="section-badge reveal">Our Services</span>
                <h2 className="section-title reveal">Powerful Features for Users</h2>
                <p className="section-desc reveal">Simplifying employee management and updates for users</p>
              </div>

              <Row className="g-4 mt-5">
                <Col lg={4} md={6} className="reveal">
                  <div className="service-card">
                    <div className="service-icon-wrapper"><span className="service-icon">👥</span></div>
                    <h4>View Employees</h4>
                    <p>Browse employee records and details in a user-friendly format.</p>
                  </div>
                </Col>
                <Col lg={4} md={6} className="reveal">
                  <div className="service-card">
                    <div className="service-icon-wrapper"><span className="service-icon">🔧</span></div>
                    <h4>Update Employees</h4>
                    <p>Update employee details efficiently with secure user permissions.</p>
                  </div>
                </Col>
                <Col lg={4} md={6} className="reveal">
                  <div className="service-card">
                    <div className="service-icon-wrapper"><span className="service-icon">⚡</span></div>
                    <h4>Fast & Responsive</h4>
                    <p>Fully responsive design and optimized performance for all devices.</p>
                  </div>
                </Col>
              </Row>
            </Container>
          </section>

          {/* Features Section */}
          <section id="features" className="section features">
            <Container>
              <div className="section-header">
                <span className="section-badge reveal">Key Features</span>
                <h2 className="section-title reveal">Built with Modern Technology</h2>
                <p className="section-desc reveal">Optimized React UI with real-time data access</p>
              </div>

              <Row className="g-4 mt-5">
                <Col lg={3} md={6} className="reveal">
                  <div className="feature-box">
                    <div className="feature-icon-wrapper"><span>⚡</span></div>
                    <h5>Fast Operations</h5>
                    <p>Quick load times and seamless navigation for users.</p>
                  </div>
                </Col>
                <Col lg={3} md={6} className="reveal">
                  <div className="feature-box">
                    <div className="feature-icon-wrapper"><span>🔐</span></div>
                    <h5>Secure</h5>
                    <p>Data security with controlled access for each user.</p>
                  </div>
                </Col>
                <Col lg={3} md={6} className="reveal">
                  <div className="feature-box">
                    <div className="feature-icon-wrapper"><span>📊</span></div>
                    <h5>Analytics</h5>
                    <p>Basic insights for users to view employee activity.</p>
                  </div>
                </Col>
                <Col lg={3} md={6} className="reveal">
                  <div className="feature-box">
                    <div className="feature-icon-wrapper"><span>📱</span></div>
                    <h5>Responsive</h5>
                    <p>Works seamlessly on mobile, tablet, and desktop devices.</p>
                  </div>
                </Col>
              </Row>
            </Container>
          </section>

          {/* About Section */}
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
                  </div>
                </Col>
                <Col lg={6} className="reveal">
                  <div className="about-content">
                    <span className="section-badge">About Us</span>
                    <h2 className="about-title">Empowering Users with EMS</h2>
                    <p className="about-description">
                      EMS helps users efficiently view and update employee records with a modern, user-friendly interface.
                    </p>
                  </div>
                </Col>
              </Row>
            </Container>
          </section>
        </>
      )}

      {/* Nested routes */}
      <section className="user-pages">
        <Outlet />
      </section>

      {/* Footer */}
      <footer className="footer">
        <Container>
          <Row className="gy-4">
            <Col lg={4} md={6}>
              <div className="footer-brand">
                <h5 className="footer-title">
                  <span className="brand-icon">🏢👥</span> Employee Management System
                </h5>
                <p className="footer-text">Modern EMS platform for secure employee management.</p>
              </div>
            </Col>
            <Col lg={2} md={6}>
              <h6 className="footer-subtitle">Quick Links</h6>
              <ul className="footer-links">
                <li><a href="#home">Home</a></li>
                <li><a href="#services">Services</a></li>
                <li><a href="#features">Features</a></li>
                <li><a href="#about">About Us</a></li>
              </ul>
            </Col>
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
            <Col lg={3} md={6}>
              <h6 className="footer-subtitle">Contact Us</h6>
              <div className="footer-contact">
                <p className="footer-text">📧 support@ems.com</p>
                <p className="footer-text">📞 +91 98765 43210</p>
                <p className="footer-text">📍 Tirupati, India</p>
              </div>
            </Col>
          </Row>
          <hr className="footer-line" />
          <div className="footer-bottom text-center">
            <p>© 2025 EMS. All Rights Reserved</p>
          </div>
        </Container>
      </footer>
    </>
  );
}

export default UserHome;
