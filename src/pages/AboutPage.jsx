import React from 'react';
import { Container, Row, Col, Image, Button } from 'react-bootstrap';
import { FaCheckCircle, FaPhone, FaEnvelope, FaMapMarkerAlt, FaClock } from 'react-icons/fa';
import './AboutPage.css';
import founderImage from '../images/founder.jpg';

// Placeholder images
const aboutImage = 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80';
// const teamMember1 = 'https://randomuser.me/api/portraits/men/32.jpg';
// const teamMember2 = 'https://randomuser.me/api/portraits/women/44.jpg';
// const teamMember3 = 'https://randomuser.me/api/portraits/men/75.jpg';

const AboutPage = () => {
  const features = [
    '45+ Years of Experience',
    '1000+ Projects Completed',
    '500+ Happy Clients',
    '50+ Expert Team Members'
  ];

  const founder = {
    name: 'K.P. Naidu',
    position: 'Founder & Managing Director (1941 - 2021)',
    image: founderImage,
    bio: 'With over 45 years of experience in the construction industry, Mr. K.P. Naidu was the visionary founder of Naidu Constructions. His dedication and leadership built the company into one of the most trusted names in construction until his passing on November 20, 2021. His commitment to quality and excellence remains the cornerstone of our success, and his legacy is proudly continued by his son-in-law, who carries forward the same values and vision that made Naidu Constructions what it is today.'
  }

  return (
    <div className="about-page">
      {/* Hero Section */}
      <section className="about-hero">
        <div className="overlay">
          <Container>
            <h1>About Us</h1>
            <p>Home / About Us</p>
          </Container>
        </div>
      </section>

      {/* About Section */}
      <section className="about-section py-5">
        <Container>
          <Row className="align-items-center">
            <Col lg={6} className="mb-4 mb-lg-0">
              <div className="section-title">
                <span className="subtitle">About Our Company</span>
                <h2>We Are The Leading Construction Company Since 1975</h2>
                <div className="divider"></div>
              </div>
              <p className="mb-4">
              "Dreaming of a new space? Let's build it together! Naidu Constructions is a dynamic and forward-thinking construction firm bringing visions to life across Visakhapatnam and beyond. We believe in a collaborative approach, working closely with our clients to understand their needs and deliver results that inspire. From sleek modern designs to timeless traditional builds, our team of dedicated professionals embraces creativity, embraces new technologies, and always prioritizes the highest standards of quality and safety. Discover the Naidu Constructions difference – where every brick laid is a step towards your perfect space."
              </p>
              <div className="features-list mt-4">
                {features.map((feature, index) => (
                  <div key={index} className="feature-item">
                    <FaCheckCircle className="text-primary me-2" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
              {/* <Button variant="primary" className="mt-4">Learn More</Button> */}
            </Col>
            <Col lg={6}>
              <div className="about-image">
                <Image src={aboutImage} alt="About Us" fluid rounded />
                <div className="experience-badge">
                  <h3>45+</h3>
                  <p>Years of Experience</p>
                </div>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Founder Section */}
      <section className="founder-section py-5 bg-light">
        <Container>
          <div className="section-title text-center mb-5">
            <span className="subtitle">Our Leadership</span>
            <h2>Founder & Managing Director</h2>
            <div className="divider mx-auto"></div>
          </div>
          <div className="founder-card">
            <Row className="align-items-center">
              <Col lg={4} className="mb-4 mb-lg-0">
                <div className="founder-image">
                  <Image src={founder.image} alt={founder.name} fluid roundedCircle />
                </div>
              </Col>
              <Col lg={8}>
                <div className="founder-info">
                  <h3 className="mb-3">{founder.name}</h3>
                  <p className="position mb-4">{founder.position}</p>
                  <p className="bio">{founder.bio}</p>
                  {/* <div className="founder-signature mt-4">
                    <img src="https://i.ibb.co/0mPxK1m/signature.png" alt="Signature" className="signature-img" />
                  </div> */}
                </div>
              </Col>
            </Row>
          </div>
        </Container>
      </section>

      {/* Contact Info Section */}
      <section className="contact-info-section py-5">
        <Container>
          <Row className="g-4">
            <Col md={4}>
              <div className="info-box">
                <div className="icon">
                  <FaPhone />
                </div>
                <div className="content">
                  <h4>Phone Number</h4>
                  <p>+1 234 567 8900</p>
                </div>
              </div>
            </Col>
            <Col md={4}>
              <div className="info-box">
                <div className="icon">
                  <FaEnvelope />
                </div>
                <div className="content">
                  <h4>Email Address</h4>
                  <p>info@naiduconstructions.com</p>
                </div>
              </div>
            </Col>
            <Col md={4}>
              <div className="info-box">
                <div className="icon">
                  <FaMapMarkerAlt />
                </div>
                <div className="content">
                  <h4>Location</h4>
                  <p>8-2-293/82/1/23B, K.R.M Colony Road 
                  Priyadharshini Colony, Seethammadhara, Visakhapatnam, 530001.</p>
                </div>
              </div>
            </Col>
          </Row>
        </Container>
      </section>
    </div>
  );
};

export default AboutPage;
