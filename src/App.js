import { Card, Container, Nav, Navbar } from 'react-bootstrap';

function App() {
  return (
    <>
      <div className="App">
        <Navbar bg="dark" data-bs-theme="dark" expand="lg">
          <Container>
            <Navbar.Brand href="#home">React JS Checkpoint</Navbar.Brand>
            <Navbar.Toggle aria-controls="basic-navbar-nav" />
            <Navbar.Collapse id="basic-navbar-nav">
              <Nav className="ms-auto">
                <Nav.Link href="#home">Home</Nav.Link>
                <Nav.Link href="#cards">Cards</Nav.Link>
              </Nav>
            </Navbar.Collapse>
          </Container>
        </Navbar>

        <Container className="py-5" id="cards">
          <h1 className="mb-4 text-center">React Bootstrap Cards</h1>

          <div className="d-flex flex-wrap gap-4 justify-content-center">
            <Card style={{ width: '18rem' }}>
              <Card.Body>
                <Card.Title>First Card</Card.Title>
                <Card.Text>
                  This is the first card created with React Bootstrap.
                </Card.Text>
              </Card.Body>
            </Card>

            <Card style={{ width: '18rem' }}>
              <Card.Body>
                <Card.Title>Second Card</Card.Title>
                <Card.Text>
                  This is the second card created with React Bootstrap.
                </Card.Text>
              </Card.Body>
            </Card>

            <Card style={{ width: '18rem' }}>
              <Card.Body>
                <Card.Title>Third Card</Card.Title>
                <Card.Text>
                  This is the third card created with React Bootstrap.
                </Card.Text>
              </Card.Body>
            </Card>
          </div>
        </Container>
      </div>
    </>
  );
}

export default App;
