import { useState, useEffect } from "react";
import { Form, Button, Card, Container, Row, Col, Navbar, Nav } from "react-bootstrap";
import { NavLink, useLocation } from "react-router-dom";
import axios from "axios";
import "./UpdateEmployee.css";

function UpdateEmployee() {
  const [emp, setEmp] = useState({
    id: "",
    name: "",
    email: "",
    phoneNo: "",
    address: "",
    password: ""
  });

  const [errors, setErrors] = useState({});
  const [successMessage, setSuccessMessage] = useState("");
  const [scrolled, setScrolled] = useState(false);

  const location = useLocation(); // to detect current route

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const change = (e) => {
    setEmp({ ...emp, [e.target.name]: e.target.value });
    if (errors[e.target.name]) setErrors({ ...errors, [e.target.name]: "" });
    setSuccessMessage("");
  };

  const validate = () => {
    let tempErrors = {};
    if (!emp.id.trim()) tempErrors.id = "Employee ID is required";
    if (!emp.name.trim()) tempErrors.name = "Name is required";

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emp.email) tempErrors.email = "Email is required";
    else if (!emailRegex.test(emp.email)) tempErrors.email = "Enter a valid email";

    const phoneRegex = /^[0-9]{10}$/;
    if (!emp.phoneNo) tempErrors.phoneNo = "Phone number is required";
    else if (!phoneRegex.test(emp.phoneNo)) tempErrors.phoneNo = "Phone must be 10 digits";

    if (!emp.address.trim()) tempErrors.address = "Address is required";
    if (emp.password && emp.password.length < 6)
      tempErrors.password = "Password must be at least 6 characters";

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const update = async () => {
    if (!validate()) return;
    try {
      await axios.put(`http://localhost:8080/api/employees/${emp.id}`, emp);
      setSuccessMessage("Employee Updated Successfully!");
      setEmp({ id: "", name: "", email: "", phoneNo: "", address: "", password: "" });
      setErrors({});
    } catch (err) {
      console.error(err);
      alert("Failed to update employee");
    }
  };

  return (
    <>
    

      <div style={{ paddingTop: "80px" }}>
        <Container className="mt-5 mb-5">
          <Row className="justify-content-center">
            <Col lg={8}>
              {/* Page Header */}
              <div className="page-header text-center mb-4">
                <h2 className="page-title">Update Employee</h2>
                <div className="highlight-line"></div>
                <p className="page-subtitle">Update employee details by ID</p>
              </div>

              {successMessage && <div className="success-alert">{successMessage}</div>}

              <Card className="form-card">
                <Card.Body className="p-4 p-md-5">
                  <Form>
                    <Form.Control
                      className="mb-3"
                      name="id"
                      placeholder="Employee ID"
                      value={emp.id}
                      onChange={change}
                      isInvalid={!!errors.id}
                    />
                    <Form.Control.Feedback type="invalid">{errors.id}</Form.Control.Feedback>

                    <Form.Control
                      className="mb-3"
                      name="name"
                      placeholder="Name"
                      value={emp.name}
                      onChange={change}
                      isInvalid={!!errors.name}
                    />
                    <Form.Control.Feedback type="invalid">{errors.name}</Form.Control.Feedback>

                    <Form.Control
                      className="mb-3"
                      name="email"
                      placeholder="Email"
                      value={emp.email}
                      onChange={change}
                      isInvalid={!!errors.email}
                    />
                    <Form.Control.Feedback type="invalid">{errors.email}</Form.Control.Feedback>

                    <Form.Control
                      className="mb-3"
                      name="phoneNo"
                      placeholder="Phone Number"
                      value={emp.phoneNo}
                      onChange={change}
                      isInvalid={!!errors.phoneNo}
                      maxLength={10}
                    />
                    <Form.Control.Feedback type="invalid">{errors.phoneNo}</Form.Control.Feedback>

                    <Form.Control
                      className="mb-3"
                      name="address"
                      placeholder="Address"
                      value={emp.address}
                      onChange={change}
                      isInvalid={!!errors.address}
                    />
                    <Form.Control.Feedback type="invalid">{errors.address}</Form.Control.Feedback>

                    <Form.Control
                      className="mb-3"
                      type="password"
                      name="password"
                      placeholder="Password (leave blank to keep unchanged)"
                      value={emp.password}
                      onChange={change}
                      isInvalid={!!errors.password}
                    />
                    <Form.Control.Feedback type="invalid">{errors.password}</Form.Control.Feedback>

                    <Button variant="primary" className="w-100" onClick={update}>
                      Update Employee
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

export default UpdateEmployee;
