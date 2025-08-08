import React, { useEffect, useState } from "react";
import { Button, Container, Form, Row, Col } from "react-bootstrap";
import Table from "react-bootstrap/Table";
import { Navigate, useNavigate, useSearchParams } from "react-router-dom";

function FatturePage() {
  const [fatture, setFatture] = useState([]);
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  const [data, setData] = useState(searchParams.get("data") || "");
  const [statoFattura, setStatoFattura] = useState(searchParams.get("statoFattura") || "");
  const [anno, setAnno] = useState(searchParams.get("anno") || "");
  const [start, setStart] = useState(searchParams.get("start") || "");
  const [end, setEnd] = useState(searchParams.get("end") || "");
  const [clienteId, setClienteId] = useState(searchParams.get("clienteId") || "");
  const [page, setPage] = useState(searchParams.get("page") || "");
  const [sortBy, setSortBy] = useState(searchParams.get("sortBy") || "");

  useEffect(() => {
    const fetchClienti = async () => {
      const token = localStorage.getItem("token");

      const finalUrl = `http://localhost:3001/fatture?${searchParams.toString()}`;

      try {
        const resp = await fetch(finalUrl, {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        });

        if (resp.ok) {
          const data = await resp.json();
          setFatture(data.content);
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

    if (statoFattura) newParams.statoFattura = statoFattura;
    if (data) newParams.data = data;
    if (anno) newParams.anno = anno;
    if (start) newParams.start = start;
    if (end) newParams.end = end;
    if (clienteId) newParams.clienteId = clienteId;
    if (page) newParams.page = page;
    if (sortBy) newParams.sortBy = sortBy;

    setSearchParams(newParams);
  };

  return (
    <Container fluid className="mt-4">
      <Form onSubmit={handleSearch}>
        <Row className="mb-3">
          <Col md={2}>
            <Form.Group controlId="fatturato">
              <Form.Label>Stato fattura</Form.Label>
              <Form.Control type="text" value={statoFattura} placeholder="Inserisci Fatturato" onChange={e => setStatoFattura(e.target.value)} />
            </Form.Group>
          </Col>
          <Col md={2}>
            <Form.Group controlId="contatto">
              <Form.Label>Data</Form.Label>
              <Form.Control type="text" value={data} placeholder="YYYY-MM-DD" onChange={e => setData(e.target.value)} />
            </Form.Group>
          </Col>
          <Col md={2}>
            <Form.Group controlId="inserimento">
              <Form.Label>Anno</Form.Label>
              <Form.Control type="text" value={anno} placeholder="YYYY" onChange={e => setAnno(e.target.value)} />
            </Form.Group>
          </Col>
          <Col md={2}>
            <Form.Group controlId="nome">
              <Form.Label>Importo Iniziale</Form.Label>
              <Form.Control type="text" value={start} placeholder="Importo Iniziale" onChange={e => setStart(e.target.value)} />
            </Form.Group>
          </Col>
          <Col md={2}>
            <Form.Group controlId="sortBy">
              <Form.Label>Importo Finale</Form.Label>
              <Form.Control type="text" value={end} placeholder="Importo finale" onChange={e => setEnd(e.target.value)} />
            </Form.Group>
          </Col>
          <Col md={2}>
            <Form.Group controlId="sortBy">
              <Form.Label>ID Cliente</Form.Label>
              <Form.Control type="text" value={clienteId} placeholder="ID Cliente" onChange={e => setClienteId(e.target.value)} />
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
        </Row>
        <Button variant="primary" type="submit">
          Cerca
        </Button>
      </Form>

      <h1 className="my-3">Fatture: </h1>
      <Table striped bordered hover responsive>
        <thead>
          <tr>
            <th>ID Fattura</th>
            <th>Data</th>
            <th>Importo</th>
            <th>Numero</th>
            <th>Stato Fattura</th>
            <th>Cliente ID</th>
            <th>Email</th>
            <th>Numero di Telefono</th>
            <th>Sede Legale</th>
          </tr>
        </thead>
        <tbody>
          {fatture.map((item, index) => (
            <tr key={index}>
              <td>{item.id}</td>
              <td>{item.data}</td>
              <td>{item.importo}</td>
              <td>{item.numero}</td>
              <td>{item.statoFattura?.stato}</td>
              <td>{item.cliente.id}</td>
              <td>{item.cliente.email}</td>
              <td>{item.cliente.telefonoContatto}</td>
              <td>
                {item.cliente.sedeLegale
                  ? `${item.cliente.sedeLegale.via}, ${item.cliente.sedeLegale.civico}, ${item.cliente.sedeLegale.cap} ${item.cliente.sedeLegale.comune.denominazione}, ${item.cliente.sedeLegale.comune.provincia.provincia}`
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

export default FatturePage;
