import { Navbar, Nav, NavDropdown, Container } from "react-bootstrap";

function MyNavbar() {
  return (
    <Navbar expand="lg" bg="primary">
      <Container>
        <Navbar.Brand href="/homepage">Epic-energy-services</Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto"></Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}
export default MyNavbar;
