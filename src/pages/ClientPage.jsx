import { useEffect, useState } from "react";
import { Button, Container, Form, Row, Col } from "react-bootstrap";
import Table from "react-bootstrap/Table";
import { useNavigate, useSearchParams } from "react-router-dom";

function ClientPage() {
  const [clienti, setClienti] = useState([]);
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  const [fatturato, setFatturato] = useState(searchParams.get("fatturatoAnnuale") || "");
  const [contatto, setContatto] = useState(searchParams.get("ultimoContatto") || "");
  const [inserimento, setInserimento] = useState(searchParams.get("dataInserimento") || "");
  const [nome, setNome] = useState(searchParams.get("partialName") || "");
  const [sortBy, setSortBy] = useState(searchParams.get("sortBy") || "");
  const [page, setPage] = useState(searchParams.get("page") || "");

  useEffect(() => {
    const fetchClienti = async () => {
      const token = localStorage.getItem("token");

      const finalUrl = `http://localhost:3001/clienti?${searchParams.toString()}`;

      try {
        const resp = await fetch(finalUrl, {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        });

        if (resp.ok) {
          const data = await resp.json();
          setClienti(data.content);
        } else {
          throw new Error("Errore nel caricamento dei clienti");
        }
      } catch (error) {
        console.error(error);
      }
    };

    fetchClienti();
  }, [searchParams]);

  const handleSearch = e => {
    e.preventDefault();

    const newParams = {};

    if (fatturato) newParams.fatturatoAnnuale = fatturato;
    if (contatto) newParams.ultimoContatto = contatto;
    if (inserimento) newParams.dataInserimento = inserimento;
    if (nome) newParams.partialName = nome;
    if (sortBy) newParams.sortBy = sortBy;
    if (page) newParams.page = page;

    setSearchParams(newParams);
  };

  return (
    <Container fluid className="mt-4">
      <Form onSubmit={handleSearch}>
        <Row className="mb-3">
          <Col md={2}>
            <Form.Group controlId="fatturato">
              <Form.Label>Fatturato Annuale</Form.Label>
              <Form.Control type="text" value={fatturato} placeholder="Inserisci Fatturato" onChange={e => setFatturato(e.target.value)} />
            </Form.Group>
          </Col>
          <Col md={2}>
            <Form.Group controlId="contatto">
              <Form.Label>Ultimo Contatto</Form.Label>
              <Form.Control type="text" value={contatto} placeholder="YYYY-MM-DD" onChange={e => setContatto(e.target.value)} />
            </Form.Group>
          </Col>
          <Col md={2}>
            <Form.Group controlId="inserimento">
              <Form.Label>Data Inserimento</Form.Label>
              <Form.Control type="text" value={inserimento} placeholder="YYYY-MM-DD" onChange={e => setInserimento(e.target.value)} />
            </Form.Group>
          </Col>
          <Col md={2}>
            <Form.Group controlId="nome">
              <Form.Label>Nome</Form.Label>
              <Form.Control type="text" value={nome} placeholder="Inserisci nome o parte di esso" onChange={e => setNome(e.target.value)} />
            </Form.Group>
          </Col>
          <Col md={2}>
            <Form.Group controlId="sortBy">
              <Form.Label>Sort By</Form.Label>
              <Form.Control type="text" value={sortBy} placeholder="Sort By" onChange={e => setSortBy(e.target.value)} />
            </Form.Group>
          </Col>
          <Col md={2}>
            <Form.Group controlId="sortBy">
              <Form.Label>Pagina</Form.Label>
              <Form.Control type="text" value={page} placeholder="Pagina" onChange={e => setPage(e.target.value)} />
            </Form.Group>
          </Col>
          <Col md={2} className="d-flex align-items-end ">
            <Button variant="primary" type="submit" className="mt-3">
              Cerca
            </Button>
          </Col>
        </Row>
      </Form>

      <h1 className="my-3">Clienti: </h1>

      <Table striped bordered hover className="clienteMain mt-4">
        <thead>
          <tr>
            <th>Id</th>
            <th>Ragione Sociale</th>
            <th>Partita Iva</th>
            <th>Email</th>
            <th>Data di inserimento</th>
            <th>Data ultimo contatto</th>
            <th>Fatturato annuale</th>
            <th>Pec</th>
            <th>Telefono</th>
            <th>Email di contatto</th>
            <th>Nome contatto</th>
            <th>Cognome contatto</th>
            <th>Telefono contatto</th>
            <th>Logo Aziendale</th>
            <th>Sede legale</th>
          </tr>
        </thead>
        <tbody>
          {clienti.map((item, index) => (
            <tr key={index}>
              <td>{item.id}</td>
              <td>{item.ragioneSociale}</td>
              <td>{item.partitaIva}</td>
              <td>{item.email}</td>
              <td>{item.dataInserimento}</td>
              <td>{item.dataUltimoContatto}</td>
              <td>{item.fatturatoAnnuale}</td>
              <td>{item.pec}</td>
              <td>{item.telefono}</td>
              <td>{item.emailContatto}</td>
              <td>{item.nomeContatto}</td>
              <td>{item.cognomeContatto}</td>
              <td>{item.telefonoContatto}</td>
              <td>{item.logoAziendale}</td>
              <td>
                {item.sedeLegale
                  ? `${item.sedeLegale.via}, ${item.sedeLegale.civico}, ${item.sedeLegale.cap} ${item.sedeLegale.comune.denominazione}, ${item.sedeLegale.comune.provincia.provincia}`
                  : "N/A"}
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
      <div className="d-flex justify-content-center mt-4">
        <Button variant="primary" onClick={() => navigate("/homepage")}>
          Torna alla Homepage
        </Button>
      </div>
    </Container>
  );
}

export default ClientPage;
