import React, { useState, useEffect } from 'react';
import { Container, Nav, Navbar, Row, Col, Image, NavDropdown, Button } from 'react-bootstrap';
import { Link, useLocation } from 'react-router-dom';
import { FaPhone, FaEnvelope, FaClock, FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn, FaChevronDown, FaTimes, FaBars } from 'react-icons/fa';
import logo from '../images/logo.png';
import './navbar.css';

function MainNavbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  // Close mobile menu when route changes
  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
    document.body.style.overflow = !isOpen ? 'hidden' : '';
  };

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      const nav = document.querySelector('.mobile-nav-container');
      const toggleBtn = document.querySelector('.navbar-toggler');
      
      if (nav && !nav.contains(event.target) && !toggleBtn.contains(event.target)) {
        setIsOpen(false);
        document.body.style.overflow = '';
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <>
      {/* Top Contact Bar - Hidden on mobile */}
      <div className="top-contact-bar">
        <Container>
          <Row className="align-items-center">
            <Col md={8}>
              <div className="contact-info">
                <span><FaPhone /> +91 9849092757 </span>
                <span><FaEnvelope /> naidu.constructions02@gmail.com</span>
                <span><FaClock /> Mon - Sat: 9:00 AM - 6:00 PM</span>
              </div>
            </Col>
            <Col md={4} className="social-links">
              <a href="#"><FaFacebookF /></a>
              <a href="#"><FaTwitter /></a>
              <a href="#"><FaInstagram /></a>
              <a href="#"><FaLinkedinIn /></a>
            </Col>
          </Row>
        </Container>
      </div>

      {/* Main Navigation */}
      <Navbar expand="lg" className="main-navbar">
        <Container>
          <Navbar.Brand as={Link} to="/" className="navbar-brand">
            <Image src={logo} alt="Naidu Constructions" className="navbar-logo" />
          </Navbar.Brand>
          
          {/* Mobile Menu Toggle Button */}
          <button 
            className="navbar-toggler" 
            type="button" 
            onClick={toggleMenu}
            aria-label="Toggle navigation"
          >
            {isOpen ? <FaTimes /> : <FaBars />}
          </button>

          {/* Desktop Menu */}
          <Navbar.Collapse id="basic-navbar-nav" className="desktop-menu">
            <Nav className="ms-auto">
              <Nav.Link as={Link} to="/" className={location.pathname === '/' ? 'active' : ''}>Home</Nav.Link>
              <Nav.Link as={Link} to="/about" className={location.pathname === '/about' ? 'active' : ''}>About Us</Nav.Link>
              <NavDropdown 
                title={
                  <span className="d-flex align-items-center">
                    Services <FaChevronDown className="ms-1" style={{ fontSize: '0.8rem' }} />
                  </span>
                } 
                id="services-dropdown"
                className="services-dropdown"
              >
                <div className="services-dropdown-container">
                  <div className="services-dropdown-grid">
                    <div className="service-category">
                      <h6>Residential</h6>
                      <NavDropdown.Item href="#services/villas">Villas</NavDropdown.Item>
                      <NavDropdown.Item href="#services/apartments">Apartments</NavDropdown.Item>
                      <NavDropdown.Item href="#services/row-houses">Row Houses</NavDropdown.Item>
                      <NavDropdown.Item href="#services/duplex-houses">Duplex Houses</NavDropdown.Item>
                      <NavDropdown.Item href="#services/farm-houses">Farm Houses</NavDropdown.Item>
                    </div>
                    <div className="service-category">
                      <h6>Commercial</h6>
                      <NavDropdown.Item href="#services/office-spaces">Office Spaces</NavDropdown.Item>
                      <NavDropdown.Item href="#services/retail">Retail</NavDropdown.Item>
                      <NavDropdown.Item href="#services/hotels">Hotels</NavDropdown.Item>
                      <NavDropdown.Item href="#services/warehouses">Warehouses</NavDropdown.Item>
                    </div>
                    <div className="service-category">
                      <h6>Institutional</h6>
                      <NavDropdown.Item href="#services/schools">Schools</NavDropdown.Item>
                      <NavDropdown.Item href="#services/hospitals">Hospitals</NavDropdown.Item>
                      <NavDropdown.Item href="#services/community-centers">Community Centers</NavDropdown.Item>
                    </div>
                    <div className="service-category">
                      <h6>Specialized</h6>
                      <NavDropdown.Item href="#services/interior-design">Interior Design</NavDropdown.Item>
                      <NavDropdown.Item href="#services/renovation">Renovation</NavDropdown.Item>
                      <NavDropdown.Item href="#services/landscaping">Landscaping</NavDropdown.Item>
                      <NavDropdown.Item href="#services/maintenance">Maintenance</NavDropdown.Item>
                    </div>
                  </div>
                </div>
              </NavDropdown>
              <Nav.Link href="#projects">Projects</Nav.Link>
              <Nav.Link href="#blog">Blog</Nav.Link>
              <Nav.Link href="#contact" className="contact-btn">Contact Us</Nav.Link>
            </Nav>
          </Navbar.Collapse>

          {/* Mobile Menu Overlay */}
          <div className={`mobile-nav-overlay ${isOpen ? 'active' : ''}`} onClick={toggleMenu}></div>
          
          {/* Mobile Menu */}
          <div className={`mobile-nav-container ${isOpen ? 'active' : ''}`}>
            <div className="mobile-nav-header">
              <Image src={logo} alt="Naidu Constructions" className="mobile-logo" />
              <button className="close-menu" onClick={toggleMenu}>
                <FaTimes />
              </button>
            </div>
            
            <Nav className="mobile-nav">
              <Nav.Link as={Link} to="/" className={location.pathname === '/' ? 'active' : ''} onClick={toggleMenu}>
                Home
              </Nav.Link>
              <Nav.Link as={Link} to="/about" className={location.pathname === '/about' ? 'active' : ''} onClick={toggleMenu}>
                About Us
              </Nav.Link>
              <div className="mobile-dropdown">
                <div className="mobile-dropdown-header">
                  <span>Services</span>
                  <FaChevronDown className="dropdown-arrow" />
                </div>
                <div className="mobile-dropdown-content">
                  <div className="mobile-dropdown-section">
                    <h6>Residential</h6>
                    <Nav.Link href="#services/villas" onClick={toggleMenu}>Villas</Nav.Link>
                    <Nav.Link href="#services/apartments" onClick={toggleMenu}>Apartments</Nav.Link>
                    <Nav.Link href="#services/row-houses" onClick={toggleMenu}>Row Houses</Nav.Link>
                    <Nav.Link href="#services/duplex-houses" onClick={toggleMenu}>Duplex Houses</Nav.Link>
                    <Nav.Link href="#services/farm-houses" onClick={toggleMenu}>Farm Houses</Nav.Link>
                  </div>
                  <div className="mobile-dropdown-section">
                    <h6>Commercial</h6>
                    <Nav.Link href="#services/office-spaces" onClick={toggleMenu}>Office Spaces</Nav.Link>
                    <Nav.Link href="#services/retail" onClick={toggleMenu}>Retail</Nav.Link>
                    <Nav.Link href="#services/hotels" onClick={toggleMenu}>Hotels</Nav.Link>
                    <Nav.Link href="#services/warehouses" onClick={toggleMenu}>Warehouses</Nav.Link>
                  </div>
                  <div className="mobile-dropdown-section">
                    <h6>Institutional</h6>
                    <Nav.Link href="#services/schools" onClick={toggleMenu}>Schools</Nav.Link>
                    <Nav.Link href="#services/hospitals" onClick={toggleMenu}>Hospitals</Nav.Link>
                    <Nav.Link href="#services/community-centers" onClick={toggleMenu}>Community Centers</Nav.Link>
                  </div>
                  <div className="mobile-dropdown-section">
                    <h6>Specialized</h6>
                    <Nav.Link href="#services/interior-design" onClick={toggleMenu}>Interior Design</Nav.Link>
                    <Nav.Link href="#services/renovation" onClick={toggleMenu}>Renovation</Nav.Link>
                    <Nav.Link href="#services/landscaping" onClick={toggleMenu}>Landscaping</Nav.Link>
                    <Nav.Link href="#services/maintenance" onClick={toggleMenu}>Maintenance</Nav.Link>
                  </div>
                </div>
              </div>
              <Nav.Link href="#projects" onClick={toggleMenu}>Projects</Nav.Link>
              <Nav.Link href="#blog" onClick={toggleMenu}>Blog</Nav.Link>
              <Nav.Link href="#contact" className="mobile-contact-btn" onClick={toggleMenu}>
                Contact Us
              </Nav.Link>
            </Nav>
            
            <div className="mobile-contact-info">
              <div className="contact-info">
                <span><FaPhone /> +91 9849092757</span>
                <span><FaEnvelope /> naidu.constructions02@gmail.com</span>
                <span><FaClock /> Mon - Sat: 9:00 AM - 6:00 PM</span>
              </div>
              <div className="mobile-social-links">
                <a href="#"><FaFacebookF /></a>
                <a href="#"><FaTwitter /></a>
                <a href="#"><FaInstagram /></a>
                <a href="#"><FaLinkedinIn /></a>
              </div>
            </div>
          </div>
        </Container>
      </Navbar>
    </>
  );
}

export default MainNavbar;