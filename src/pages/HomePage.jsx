import { useEffect, useState } from "react";
import { Container, Card, Spinner, Button } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import MyNavbar from "../components/MyNavbar";

function HomePage() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    async function fetchUser() {
      try {
        const token = localStorage.getItem("token");
        console.log("Token:", token);

        if (!token || token === "undefined") {
          throw new Error("Token non trovato o non valido");
        }

        const response = await fetch("http://localhost:3001/users/me", {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        });

        if (!response.ok) {
          const errorData = await response.text();
          console.error("Errore risposta API:", errorData);
          throw new Error("Utente non trovato o token scaduto");
        }

        const data = await response.json();
        setUser(data);
      } catch (error) {
        console.error("Errore durante il recupero utente:", error);
        navigate("/auth/login");
      } finally {
        setLoading(false);
      }
    }

    fetchUser();
  }, [navigate]);

  useEffect(() => {
    if (user) {
      console.log("User:", user);
    }
  }, [user]);

  if (loading) {
    return <Container fluid className="d-flex justify-content-center align-items-center" style={{ height: "100vh" }}></Container>;
  }

  return (
    <>
      <Container fluid className="d-flex justify-content-center align-items-center" style={{ height: "100vh" }}>
        <Card
          style={{
            width: "100%",
            maxWidth: "800px",
            padding: "2rem",
          }}
        >
          <Card.Body className="text-center">
            <h1 className="mb-4">Benvenuto {user?.nome || "Utente"}, nella Home Page</h1>
            <p>Seleziona dalla Navbar la sezione che desideri.</p>
          </Card.Body>
          <div className="d-flex justify-content-center mt-4">
            <Button variant="primary" className="m-2" onClick={() => navigate("/client")}>
              Visualizza Clienti
            </Button>
            <Button variant="warning" className="m-2" onClick={() => navigate("/fatture")}>
              Visualizza Fatture
            </Button>
          </div>
        </Card>
      </Container>
    </>
  );
}

export default HomePage;
