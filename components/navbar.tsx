'use client'
import { use } from 'react';
import Button from 'react-bootstrap/Button';
import Container from 'react-bootstrap/Container';
import Form from 'react-bootstrap/Form';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';

function navbar() {
    return (
        <Navbar expand="lg" className="bg-body-tertiary">
            <Container fluid>
                <Navbar.Brand href="#">NewAgeComic</Navbar.Brand>
                <Navbar.Toggle aria-controls="navbarScroll"></Navbar.Toggle>
                <Navbar.Collapse id="navbarScroll">
                    <Nav
                        className="me-auto my-2 my-lg-0"
                        style = {{ maxHeight: '100px'}}
                        navbarScroll
                    >
                        <Nav.Link href="#action1">Home</Nav.Link>
                        <Nav.Link href="#action2">List</Nav.Link>
                        <NavDropdown title="Link" id="navbarScrollingDropDown">
                            <NavDropdown.Item href="https://www.marvel.com/mu-25ironheart?gad_source=1&gad_campaignid=16738553016&gclid=Cj0KCQiA5uDIBhDAARIsAOxj0CFtK5C6FHsQk8BR19P2sakQVMiJNtUcN6kabpUlqGwxTqSNXRB_bPMaApfIEALw_wcB">Marvel Comic</NavDropdown.Item>
                            <NavDropdown.Item href="https://www.dc.com/comics">DC Comic</NavDropdown.Item>
                            <NavDropdown.Item href="https://imagecomics.com">Image Comic</NavDropdown.Item>
                            <NavDropdown.Divider></NavDropdown.Divider>
                            <NavDropdown.Item href="#action3">Something else here</NavDropdown.Item>
                        </NavDropdown>
                        <Nav.Link href="#" disabled>
                            Link
                        </Nav.Link>
                    </Nav>    
                    <Form className="d-flex">
                        <Form.Control 
                            type="search"
                            placeholder="an Epic story wait to be told"
                            className="me-2"
                            aria-label="Search"
                        ></Form.Control>
                        <Button variant="outline-success">Search</Button>
                    </Form>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    )
}

export default navbar;

