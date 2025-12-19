import React from 'react';
import { motion } from 'framer-motion';
import { Container, Row, Col } from 'react-bootstrap';
import { FaUserShield, FaUserCog, FaCheckCircle } from 'react-icons/fa';
import { useInView } from 'react-intersection-observer';
import './VisionSection.css';
import uc from '../images/houses/R2.webp';
import site from '../images/houses/site.webp';
import engineering from '../images/houses/engineering.webp';


// Animation variants
const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.6 }
  }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.3
    }
  }
};

const VisionSection = () => {
  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: true
  });

  return (
    <section className="vision-section" ref={ref}>
      <Container>
        <Row className="align-items-stretch">
          {/* Images Column */}
          <Col lg={6} className="vision-images-col">
            <motion.div 
              className="vision-images"
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              variants={fadeInUp}
            >
              <div className="vision-images-container">
                <img src={engineering} alt="Engineers" className="vision-main-img" />
                <div className="vision-overlay-square"></div>
                <div className="vision-orange-box">
                  <img src={uc} alt="Under Construction" className="vision-icon" />
                </div>
                <img src={site} alt="Site" className="vision-small-img bottom-img" />
                <img src="https://everestengg.in/wp-content/uploads/2025/11/Building-Tower-Crane.webp" alt="Crane" className="vision-small-img left-img" />
              </div>
            </motion.div>
          </Col>
          
          {/* Content Column */}
          <Col lg={6} className="vision-content-col">
            <motion.div 
              className="vision-content-wrapper"
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              variants={staggerContainer}
            >
              <motion.span className="vision-subtitle" variants={fadeInUp}>
                WE ARE CONSTRUCTION COMPANY
              </motion.span>
              <motion.h2 className="vision-title" variants={fadeInUp}>
                Making Your Vision Come True At The Basics.
              </motion.h2>
              <motion.p className="vision-desc" variants={fadeInUp}>
                
              </motion.p>
              
              <motion.div className="vision-feature-row" variants={staggerContainer}>
                <Row>
                  <Col xs={6} className="vision-feature">
                    <motion.div className="vision-feature-icon orange" variants={fadeInUp}><FaUserShield /></motion.div>
                    <motion.span variants={fadeInUp}>Building quality standards</motion.span>
                  </Col>
                  <Col xs={6} className="vision-feature">
                    <motion.div className="vision-feature-icon orange" variants={fadeInUp}><FaUserCog /></motion.div>
                    <motion.span variants={fadeInUp}>Certified engineer's team</motion.span>
                  </Col>
                </Row>
              </motion.div>
              
              <motion.div className="vision-list-row" variants={staggerContainer}>
                <Row>
                  <Col xs={6} className="vision-list-col">
                    <motion.div className="vision-list-item" variants={fadeInUp}><FaCheckCircle className="orange"/> 100% Satisfaction</motion.div>
                    <motion.div className="vision-list-item" variants={fadeInUp}><FaCheckCircle className="orange"/> Trained Employees</motion.div>
                  </Col>
                  <Col xs={6} className="vision-list-col">
                    {/* <motion.div className="vision-list-item" variants={fadeInUp}><FaCheckCircle className="orange"/> Annual Pass Programs</motion.div> */}
                    <motion.div className="vision-list-item" variants={fadeInUp}><FaCheckCircle className="orange"/> Flexible and cost effective</motion.div>
                  </Col>
                </Row>
              </motion.div>
              
              <motion.div variants={fadeInUp} className="mt-4">
                <button className="vision-discover-btn">Discover More</button>
              </motion.div>
            </motion.div>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default VisionSection;
