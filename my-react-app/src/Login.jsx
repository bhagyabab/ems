import { useState } from "react";
import { Navbar, Nav, Container, Row, Col, Form, Button } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import "./Login.css";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    // Admin login
    if (email === "admin@example.com" && password === "admin123") {
      navigate("/home");
      return;
    }

    // Employee login via backend
    try {
      const response = await fetch("http://localhost:8080/api/employees/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      if (response.ok) {
        const employee = await response.json();
        localStorage.setItem("employee", JSON.stringify(employee));
        navigate("/user");
      } else if (response.status === 401) {
        setError("Invalid password. Please try again.");
      } else if (response.status === 404) {
        setError("User is not available.");
      } else {
        setError("Something went wrong. Please try again.");
      }
    } catch (err) {
      console.error(err);
      setError("Server error. Please try again later.");
    }
  };

  return (
    <>
      {/* Navbar */}
      <Navbar className="custom-navbar-login" variant="dark" expand="lg">
        <Container>
          <Navbar.Brand className="brand-logo">🏢👥 EMS</Navbar.Brand>
          <Navbar.Toggle />
          <Navbar.Collapse>
            <Nav className="ms-auto">
              <Nav.Link href="/" className="nav-link-login">
                <span className="nav-icon">🏠</span> Home
              </Nav.Link>
              <Nav.Link href="/login" className="nav-link-login active">
                Login
              </Nav.Link>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      {/* Login Form */}
      <div className="login-page">
        <Container>
          <Row className="login-container">
            <Col lg={5} md={7} sm={10}>
              <div className="login-card">
                <div className="login-header">
                  <h2 className="login-title">Welcome Back</h2>
                  <p className="login-subtitle">Login to your EMS account</p>
                </div>
                <Form onSubmit={handleSubmit} className="login-form">
                  <Form.Group className="mb-4">
                    <Form.Label>📧 Email Address</Form.Label>
                    <Form.Control
                      type="email"
                      placeholder="Enter your email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                  </Form.Group>
                  <Form.Group className="mb-4">
                    <Form.Label>🔒 Password</Form.Label>
                    <Form.Control
                      type="password"
                      placeholder="Enter your password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                    />
                  </Form.Group>

                  {/* Error message */}
                  {error && <p className="text-danger">{error}</p>}

                  <Button type="submit" className="login-btn">
                    Login to Dashboard
                  </Button>
                </Form>

                <div className="signup-link mt-3">
                  Don't have an account? <a href="/signup">Sign up here</a>
                </div>
              </div>
            </Col>
          </Row>
        </Container>
      </div>

      {/* Footer */}
      <footer className="custom-footer">
        <Container>
          <Row className="align-items-center py-4">
            <Col md={6}>
              <p className="footer-text mb-0">
                © 2025 <strong>EMS</strong>. All rights reserved.
              </p>
            </Col>
            <Col md={6}>
              <div className="footer-links">
                <a href="#" className="footer-link">Privacy Policy</a>
                <a href="#" className="footer-link">Terms of Service</a>
                <a href="#" className="footer-link">Contact Us</a>
              </div>
            </Col>
          </Row>
        </Container>
      </footer>
    </>
  );
}

export default Login;
