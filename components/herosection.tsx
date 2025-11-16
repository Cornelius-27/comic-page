"use client"
import Carousel from 'react-bootstrap/Carousel';

interface Slide {
    title: string;
    subtitle: string;
    imageUrl: string;
}

const HeroSection = () => {
    const slides: Slide[] = [
        {
            title: "Iconic Marvel & DC Stories",
            subtitle: "From classic arcs to modern hits, we carry all the iconic Marvel and DC comics.",
            imageUrl: "/images/dc_vs_marvel.jpg",
        },
        {
            title: "New Era of Comic Begin",
            subtitle: "The New Iconic Storyline from Image Comics Has Arrived — and It’s Just Getting Started.",
            imageUrl: "/images/invicible.jpg",
        },
        {
            title: "An Absolute Ultimate story !",
            subtitle: "Don’t forget to check out Marvel’s new Ultimate comics and DC’s latest Absolute editions.",
            imageUrl: "/images/banner_03.jpg",
        },
    ]

    return (
        <Carousel fade interval={4000} data-bs-theme="dark">
            {slides.map((slide, index) => (
                <Carousel.Item key={index}>
                    <div 
                        style={{
                            backgroundImage:`url(${slide.imageUrl})`,
                            backgroundSize: "cover",
                            backgroundPosition: "center",
                            height: "60vh",
                        }}>
                    </div>
                    <Carousel.Caption>
                        <h1 className="display-4 fw-bold">{slide.title}</h1>
                        <p className="lead">{slide.subtitle}</p>
                    </Carousel.Caption>
                </Carousel.Item>
            )
            )}
        </Carousel>
    )
}

export default HeroSection;