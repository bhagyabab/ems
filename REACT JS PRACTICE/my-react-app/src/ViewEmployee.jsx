import { useState, useEffect } from "react";
import { Container, Table, Card, Row, Col } from "react-bootstrap";
import axios from "axios";
import "./ViewEmployee.css";

function ViewEmployee() {
  const [employees, setEmployees] = useState([]);

  useEffect(() => {
    const fetchEmployees = async () => {
      try {
        const res = await axios.get("http://localhost:8080/api/employees");
        setEmployees(res.data);
      } catch (err) {
        console.error(err);
        alert("Failed to fetch employees");
      }
    };
    fetchEmployees();
  }, []);

  return (
    <div style={{ paddingTop: "80px" }}>
      <Container className="mt-5 mb-5">
        <Row className="justify-content-center">
          <Col lg={10}>
            <div className="page-header text-center mb-4">
              <h2 className="page-title">View Employees</h2>
              <div className="highlight-line"></div>
              <p className="page-subtitle">All registered employees (passwords hidden)</p>
            </div>

            <Card className="form-card p-3">
              <Table striped bordered hover responsive>
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Phone</th>
                    <th>Address</th>
                  </tr>
                </thead>
                <tbody>
                  {employees.length > 0 ? (
                    employees.map((emp, index) => (
                      <tr key={index}>
                        <td>{emp.name}</td>
                        <td>{emp.email}</td>
                        <td>{emp.phoneNo}</td>
                        <td>{emp.address}</td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="4" className="text-center">
                        No employees found
                      </td>
                    </tr>
                  )}
                </tbody>
              </Table>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
}

export default ViewEmployee;
