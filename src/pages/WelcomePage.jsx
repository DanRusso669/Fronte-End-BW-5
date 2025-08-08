import { Container, Card, Button } from "react-bootstrap";
import { NavLink } from "react-router-dom";

function WelcomePage() {
  return (
    <Container fluid className="d-flex justify-content-center align-items-center" style={{ height: "100vh" }}>
      <Card
        style={{
          width: "100%",
          maxWidth: "700px",
          padding: "2rem",
        }}
      >
        <Card.Body className="text-center">
          <h1 className="mb-4">Welcome to the Home Page</h1>
          <Button variant="primary" as={NavLink} to="/auth/login" className="w-100">
            Effettua il Login
          </Button>
        </Card.Body>
      </Card>
    </Container>
  );
}

export default WelcomePage;
