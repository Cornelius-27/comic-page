"use client";
import React from "react";
import Image from "next/image";

// Components
import Navbar from "../components/navbar";
import HeroSection from "../components/herosection";
import WorkSection from "../components/worksection";
import ServiceSection from "../components/servicesection";
import ContactSection from "../components/contactsection";
import Footer from "../components/footer";

// Bootstrap
import { Container } from "react-bootstrap";
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Button from 'react-bootstrap/Button';

 
export default function Home() {
  return (
    <div>
      <Navbar />
      <main>
        <HeroSection></HeroSection>
        <Container className="my-5">
          <Row className="my-4">
            <Col md={6} className="align-self-center mb-3">
              <h2>About Us</h2>
              <h6>What We Do?</h6>
              <p>
                We are one of Indonesia’s most complete comic stores, offering a wide range of titles from popular publishers to rare finds. Our platform lets you explore detailed information about any comic before you buy it, ensuring you always get the right choice. With just one tap, your order can be delivered straight to your home—simple, fast, and convenient.
              </p>
              <Button variant="info">Learn More</Button>
            </Col>
            <Col md={6}>
              <p>
                <Image src="/images/about.jpg" alt="About Us" width={500}
                height={800}></Image>
              </p>
            </Col>
          </Row>
        </Container>
        <section className="bg-darkblue">
          <WorkSection></WorkSection>
        </section>
        <ServiceSection></ServiceSection>
        <section id="contact">
          <ContactSection></ContactSection>
        </section>
        <Footer></Footer>
      </main>
    </div>
  );
}