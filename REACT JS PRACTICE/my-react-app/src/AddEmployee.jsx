import { useState, useEffect } from "react";
import { Container, Form, Button, Card, Row, Col, Navbar, Nav } from "react-bootstrap";
import { NavLink } from "react-router-dom";
import axios from "axios";
import "./AddEmployee.css";

function AddEmployee() {
  const [employee, setEmployee] = useState({
    name: "",
    email: "",
    phoneNo: "",
    address: "",
    password: ""
  });

  const [errors, setErrors] = useState({});
  const [successMessage, setSuccessMessage] = useState("");
  const [scrolled, setScrolled] = useState(false);

  // Scroll effect for navbar
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Handle input changes
  const handleChange = (e) => {
    setEmployee({ ...employee, [e.target.name]: e.target.value });
    if (errors[e.target.name]) setErrors({ ...errors, [e.target.name]: "" });
    setSuccessMessage("");
  };

  // Simple validation
  const validate = () => {
    let tempErrors = {};
    if (!employee.name.trim()) tempErrors.name = "Name is required";

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!employee.email) tempErrors.email = "Email is required";
    else if (!emailRegex.test(employee.email)) tempErrors.email = "Enter a valid email";

    const phoneRegex = /^[0-9]{10}$/;
    if (!employee.phoneNo) tempErrors.phoneNo = "Phone number is required";
    else if (!phoneRegex.test(employee.phoneNo)) tempErrors.phoneNo = "Phone must be 10 digits";

    if (!employee.address.trim()) tempErrors.address = "Address is required";
    if (!employee.password || employee.password.length < 6) tempErrors.password = "Password must be at least 6 characters";

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  // Submit form
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      await axios.post("http://localhost:8080/api/employees", employee);
      setSuccessMessage("Employee added successfully!");
      setEmployee({ name: "", email: "", phoneNo: "", address: "", password: "" });
      setErrors({});
    } catch (err) {
      alert(err.response?.data?.message || "Server error");
    }
  };

  return (
    <>


      {/* Add some top padding so content is not hidden behind navbar */}
      <div style={{ paddingTop: "80px" }}>
        <Container className="mt-5 mb-5">
          <Row className="justify-content-center">
            <Col lg={8}>
              {/* Page Header */}
              <div className="page-header text-center mb-4">
                <h2 className="page-title">Add New Employee</h2>
                <p className="page-subtitle">Fill in the details to add a new employee</p>
              </div>

              {/* Success Message */}
              {successMessage && (
                <div className="success-alert">
                  {successMessage}
                </div>
              )}

              {/* Form Card */}
              <Card className="form-card">
                <Card.Body className="p-4 p-md-5">
                  <Form onSubmit={handleSubmit} noValidate>
                    <Form.Control
                      className="mb-3"
                      name="name"
                      placeholder="Full Name"
                      value={employee.name}
                      onChange={handleChange}
                      isInvalid={!!errors.name}
                    />
                    <Form.Control.Feedback type="invalid">{errors.name}</Form.Control.Feedback>

                    <Form.Control
                      className="mb-3"
                      name="email"
                      placeholder="Email Address"
                      value={employee.email}
                      onChange={handleChange}
                      isInvalid={!!errors.email}
                    />
                    <Form.Control.Feedback type="invalid">{errors.email}</Form.Control.Feedback>

                    <Form.Control
                      className="mb-3"
                      name="phoneNo"
                      placeholder="Phone Number"
                      value={employee.phoneNo}
                      onChange={handleChange}
                      isInvalid={!!errors.phoneNo}
                      maxLength={10}
                    />
                    <Form.Control.Feedback type="invalid">{errors.phoneNo}</Form.Control.Feedback>

                    <Form.Control
                      className="mb-3"
                      as="textarea"
                      rows={3}
                      name="address"
                      placeholder="Address"
                      value={employee.address}
                      onChange={handleChange}
                      isInvalid={!!errors.address}
                    />
                    <Form.Control.Feedback type="invalid">{errors.address}</Form.Control.Feedback>

                    <Form.Control
                      className="mb-3"
                      type="password"
                      name="password"
                      placeholder="Password"
                      value={employee.password}
                      onChange={handleChange}
                      isInvalid={!!errors.password}
                    />
                    <Form.Control.Feedback type="invalid">{errors.password}</Form.Control.Feedback>

                    <Button variant="primary" className="w-100" type="submit">
                      Add Employee
                    </Button>
                  </Form>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </div>
    </>
  );
}

export default AddEmployee;
