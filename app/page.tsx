"use client";
import React from "react";
import Image from "next/image";

// Components
import Navbar from "../components/navbar";
import WorkSection from "../components/worksection";
import ServiceSection from "../components/servicesection";
import ContactSection from "../components/contactsection";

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
        <Container className="my-5">
          <Row className="my-4">
            <Col md={6} className="align-self-center mb-3">
              <h2>MbahKomikEUY</h2>
              <h6>NAME : CORNELIUS CLARENCE</h6>
              <h6>NIM  : 535240076</h6>
              <p>
                Ini adalah web yang saya buat sebagai tempat orang untuk saling bertukar dan menjual buku komik atau mencari komik yang mereka inginkan.
              </p>
            </Col>
            <Col md={6}>
              <p>
                <Image src="/images/images.jpeg" alt="About Us" width={500}
                height={400}
                length={400}>
                </Image>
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
      </main>
    </div>
  );
}