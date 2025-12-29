import { Container, Form, Button, Card, Row, Col } from "react-bootstrap";
import { useState } from "react";
import axios from "axios";
import "./DeleteEmployee.css";

function DeleteEmployee() {
  const [id, setId] = useState("");

  const handleDelete = async () => {
    if (!id.trim()) {
      alert("Please enter Employee ID");
      return;
    }
    try {
      await axios.delete(`http://localhost:8080/api/employees/${id}`);
      alert(`Employee with ID ${id} deleted successfully!`);
      setId("");
    } catch (error) {
      alert(error.response?.data?.message || "Error deleting employee");
    }
  };

  return (
    <div className="delete-employee-page">
      <Container className="mt-5 mb-5">
        <Row className="justify-content-center">
          <Col lg={6}>

            {/* Page Header */}
            <div className="page-header text-center mb-4">
              <h2 className="page-title">Delete Employee</h2>
              <p className="page-subtitle">Enter Employee ID to delete</p>
            </div>

            {/* Form Card */}
            <Card className="form-card">
              <Card.Body className="p-4 p-md-5">
                <Form>
                  {/* Employee ID */}
                  <Form.Group className="mb-4 input-wrapper">
                    <Form.Control
                      placeholder="Employee ID"
                      value={id}
                      onChange={(e) => setId(e.target.value)}
                      className="custom-input"
                    />
                  </Form.Group>

                  {/* Delete Button */}
                  <Button
                    type="button"
                    className="submit-btn w-100"
                    onClick={handleDelete}
                    disabled={!id}
                  >
                    Delete Employee
                  </Button>
                </Form>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
}

export default DeleteEmployee;
