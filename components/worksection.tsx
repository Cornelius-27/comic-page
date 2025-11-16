'use client'
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import { Container, Row, Col } from 'react-bootstrap';

function WorkSection() {
    return (
        <Container >
            <Row className='mb-3'>
                <Col md={12} className="text-center">
                    <h2>What We Offer</h2>
                </Col>
            </Row>
            <Row>
                <Col md={4} className="mb-3">
                    <Card>
                        <Card.Img variant="top" src="/images/image-44.jpg"></Card.Img>
                        <Card.Body>
                            <Card.Title>
                                Curate a Complete Comic Collection
                            </Card.Title>
                            <Card.Text>
                                We provide one of Indonesia’s most comprehensive selections of comics, from major publishers to exclusive titles.
                            </Card.Text>
                            <Button variant="primary">Read More</Button>
                        </Card.Body>
                    </Card>
                </Col>
                <Col md={4} className="mb-3">
                    <Card>
                        <Card.Img variant="top" src="/images/image-45.jpg"></Card.Img>
                        <Card.Body>
                            <Card.Title>
                               Support Comic Fans & Collectors
                            </Card.Title>
                            <Card.Text>
                                We support comic fans by providing curated recommendations, updates on new releases, and helpful guidance to make discovering your next favorite story easier than ever.
                            </Card.Text>
                            <Button variant="primary">Read More</Button>
                        </Card.Body>
                    </Card>
                </Col>
                <Col md={4} className="mb-3">
                    <Card>
                        <Card.Img variant="top" src="/images/image-46.jpg"></Card.Img>
                        <Card.Body>
                            <Card.Title>
                                Deliver Fast & Easy Ordering
                            </Card.Title>
                            <Card.Text>
                                With just one tap, you can order your favorite comics and have them delivered straight to your home.
                            </Card.Text>
                            <Button variant="primary">Read More</Button>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>
        </Container>
    )
}

export default WorkSection;