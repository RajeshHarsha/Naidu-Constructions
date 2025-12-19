import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Container, Row, Col, Modal, Form, Button } from 'react-bootstrap';
import { FaArrowRight, FaTimes } from 'react-icons/fa';
import './HeroSection.css';
import webprogileImage2 from '../images/founder2.png';

// Images
const heroImage = 'https://www.chennee.in/blog/wp-content/uploads/2024/01/Best-Building-Contractors-in-Chennai.jpg';

const HeroSection = () => {
  const [showQuoteModal, setShowQuoteModal] = useState(false);
  const [showConsultationModal, setShowConsultationModal] = useState(false);

  const handleShowQuote = () => setShowQuoteModal(true);
  const handleShowConsultation = () => setShowConsultationModal(true);

  return (
    <section className="hero-section">
      <div className="hero-bg-overlay">
        <img 
          src="https://www.chennee.in/blog/wp-content/uploads/2024/01/Best-Building-Contractors-in-Chennai.jpg" 
          alt="Luxury Home Construction" 
          className="hero-bg-image"
        />
        <div className="hero-overlay"></div>
      </div>
      <Container className="hero-container">
        <Row className="align-items-center">
          {/* Left Column - Image */}
          <Col lg={6} className="mb-5 mb-lg-0 order-2 order-lg-1">
            <motion.img 
              src={webprogileImage2}
              alt="Luxury Home"
              className="img-fluid"
              style={{ maxHeight: '420px', width: '100%', objectFit: 'contain' }}
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            />
          </Col>
          
          {/* Right Column - Text Content */}
          <Col lg={6} className="order-1 order-lg-2">
            <motion.div
              className="hero-content"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="hero-title">
                We Build Your <br />
                <span className="highlight">Dream Home</span>
              </h1>
              
              <div className="hero-buttons">
                <motion.div
                  className="price-tag-container"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <button className="price-tag" onClick={handleShowQuote}>
                    STARTS FROM RS. 2200/-SFT
                  </button>
                </motion.div>
                
                <motion.div
                  className="consultation-btn-container"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <button className="consultation-btn" onClick={handleShowConsultation}>
                    Book A Consultation <FaArrowRight className="ms-2" />
                  </button>
                </motion.div>
              </div>
            </motion.div>
          </Col>
        </Row>
      </Container>

      {/* Modals will be implemented in a separate component */}
      {/* Quote Form Modal */}
      <Modal 
        show={showQuoteModal} 
        onHide={() => setShowQuoteModal(false)}
        centered
        dialogClassName="quote-modal"
      >
        <Modal.Body className="p-0">
          <div className="quote-form-container">
            <button 
              className="close-btn" 
              onClick={() => setShowQuoteModal(false)}
            >
              <FaTimes />
            </button>
            
            <div className="quote-form-header">
              <h3>Get a Free Quote</h3>
              <p>Fill the form below to get your personalized quote</p>
            </div>
            
            <Form className="quote-form">
              <Form.Group className="mb-3" controlId="formName">
                <Form.Control type="text" placeholder="Name" />
              </Form.Group>
              
              <Form.Group className="mb-3" controlId="formPhone">
                <Form.Control type="tel" placeholder="Phone Number" />
              </Form.Group>
              
              <Form.Group className="mb-3" controlId="formEmail">
                <Form.Control type="email" placeholder="Email Address" />
              </Form.Group>
              
              <Form.Group className="mb-3" controlId="formLocation">
                <Form.Select>
                  <option value="">Select Location</option>
                  <option value="chennai">Chennai</option>
                  <option value="bangalore">Bangalore</option>
                  <option value="hyderabad">Hyderabad</option>
                  <option value="other">Other</option>
                </Form.Select>
              </Form.Group>
              
              <Form.Group className="mb-3" controlId="formPropertyType">
                <Form.Select>
                  <option value="">Property Type</option>
                  <option value="apartment">Apartment</option>
                  <option value="villa">Villa</option>
                  <option value="plot">Plot</option>
                  <option value="commercial">Commercial</option>
                </Form.Select>
              </Form.Group>
              
              <Form.Group className="mb-3" controlId="formBudget">
                <Form.Select>
                  <option value="">Budget Range</option>
                  <option value="10-20">10-20 Lakhs</option>
                  <option value="20-30">20-30 Lakhs</option>
                  <option value="30-50">30-50 Lakhs</option>
                  <option value="50+">50+ Lakhs</option>
                </Form.Select>
              </Form.Group>
              
              <Button variant="primary" type="submit" className="w-100 submit-btn">
                Get Quote Now
              </Button>
            </Form>
          </div>
        </Modal.Body>
      </Modal>

      {/* Consultation Form Modal */}
      <Modal 
        show={showConsultationModal} 
        onHide={() => setShowConsultationModal(false)}
        centered
        dialogClassName="consultation-modal"
      >
        <Modal.Body className="p-0">
          <div className="consultation-form-container">
            <button 
              className="close-btn" 
              onClick={() => setShowConsultationModal(false)}
            >
              <FaTimes />
            </button>
            
            <div className="consultation-form-header">
              <h3>Book a free Consultation</h3>
              <p>Fill the form below to get in touch with our experts</p>
            </div>
            
            <Form className="consultation-form">
              <Form.Group className="mb-3" controlId="formName">
                <Form.Control type="text" placeholder="Name" />
              </Form.Group>
              
              <Form.Group className="mb-3" controlId="formPhone">
                <Form.Control type="tel" placeholder="Phone Number" />
              </Form.Group>
              
              <Form.Group className="mb-3" controlId="formEmail">
                <Form.Control type="email" placeholder="Email Address" />
              </Form.Group>
              
              <Form.Group className="mb-3" controlId="formMessage">
                <Form.Control 
                  as="textarea" 
                  rows={3} 
                  placeholder="Message (Optional)" 
                />
              </Form.Group>
              
              <Button variant="primary" type="submit" className="w-100 submit-btn">
                Submit
              </Button>
            </Form>
          </div>
        </Modal.Body>
      </Modal>
    </section>
  );
};

export default HeroSection;
