'use client'
import { useState, useEffect } from 'react';
import Button from 'react-bootstrap/Button';
import Container from 'react-bootstrap/Container';
import Form from 'react-bootstrap/Form';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import Modal from 'react-bootstrap/Modal';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Card from 'react-bootstrap/Card';

function navbar() {
    const [searchInput, setSearchInput] = useState('');
    const [searchResults, setSearchResults] = useState([]);
    const [showModal, setShowModal] = useState(false);

    const handleProductListClick = (e) => {
        e.preventDefault();
        const element = document.getElementById('comic-list');
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    const handleSearch = (e) => {
        e.preventDefault();
        if (!searchInput.trim()) {
            alert("Masukkan judul komik untuk dicari!");
            return;
        }

        const storedComics = localStorage.getItem('comicList');
        const comics = storedComics ? JSON.parse(storedComics) : [];
        
        const results = comics.filter((comic) =>
            comic.title.toLowerCase().includes(searchInput.toLowerCase())
        );

        if (results.length === 0) {
            alert(`Komik "${searchInput}" tidak ditemukan.`);
            setSearchResults([]);
            return;
        }

        setSearchResults(results);
        setShowModal(true);
    };

    return (
        <Navbar expand="lg" className="bg-body-tertiary">
            <Container fluid>
                <Navbar.Brand href="#">MbahKomikEUY</Navbar.Brand>
                <Navbar.Toggle aria-controls="navbarScroll"></Navbar.Toggle>
                <Navbar.Collapse id="navbarScroll">
                    <Nav
                        className="me-auto my-2 my-lg-0"
                        style = {{ maxHeight: '100px'}}
                        navbarScroll
                    >
                        <Nav.Link href="#action1">Home</Nav.Link>
                        <Nav.Link href="#comic-list" onClick={handleProductListClick}>Product list</Nav.Link>
                        <NavDropdown title="Link" id="navbarScrollingDropDown">
                            <NavDropdown.Item href="https://www.marvel.com/mu-25ironheart?gad_source=1&gad_campaignid=16738553016&gclid=Cj0KCQiA5uDIBhDAARIsAOxj0CFtK5C6FHsQk8BR19P2sakQVMiJNtUcN6kabpUlqGwxTqSNXRB_bPMaApfIEALw_wcB">Marvel Comic</NavDropdown.Item>
                            <NavDropdown.Item href="https://www.dc.com/comics">DC Comic Official</NavDropdown.Item>
                            <NavDropdown.Item href="https://imagecomics.com">Image Comic Official</NavDropdown.Item>
                            <NavDropdown.Divider></NavDropdown.Divider>
                        </NavDropdown>
                        <Nav.Link href="/marvel">Marvel API</Nav.Link>
                    </Nav>    
                    <Form className="d-flex" onSubmit={handleSearch}>
                        <Form.Control 
                            type="search"
                            placeholder="coba cari kommik.."
                            className="me-2"
                            aria-label="Search"
                            value={searchInput}
                            onChange={(e) => setSearchInput(e.target.value)}
                        ></Form.Control>
                    </Form>

                    <Modal show={showModal} onHide={() => setShowModal(false)} size="lg" centered>
                        <Modal.Header closeButton>
                            <Modal.Title>Hasil Pencarian: "{searchInput}"</Modal.Title>
                        </Modal.Header>
                        <Modal.Body>
                            <Row>
                                {searchResults.map((comic) => (
                                    <Col key={comic.id} md={6} lg={4} className="mb-4">
                                        <Card className="h-100">
                                            <Card.Img 
                                                variant="top" 
                                                src={comic.image} 
                                                style={{ height: '250px', objectFit: 'cover' }}
                                                onError={(e) => {
                                                    e.target.onerror = null;
                                                    e.target.src = "/images/default-comic.jpg";
                                                }}
                                            />
                                            <Card.Body>
                                                <Card.Title>{comic.title}</Card.Title>
                                                <Card.Subtitle className="mb-2 text-muted">
                                                    Harga: IDR {comic.price.toLocaleString('id-ID')}
                                                </Card.Subtitle>
                                                <Card.Text className="small">
                                                    <strong>Stok:</strong> {comic.stock}
                                                </Card.Text>
                                                <Card.Text className="text-muted small">
                                                    {comic.text}
                                                </Card.Text>
                                            </Card.Body>
                                        </Card>
                                    </Col>
                                ))}
                            </Row>
                        </Modal.Body>
                        <Modal.Footer>
                            <Button variant="secondary" onClick={() => setShowModal(false)}>
                                Tutup
                            </Button>
                        </Modal.Footer>
                    </Modal>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    )
}

export default navbar;

