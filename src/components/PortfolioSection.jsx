import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Container, Row, Col } from 'react-bootstrap';
import './PortfolioSection.css';
import r1Img from '../images/houses/R1.jpg';
import r2Img from '../images/houses/R2.webp';
import r3Img from '../images/houses/R3.jpg';
import r4Img from '../images/houses/R4.jpeg';
import r5Img from '../images/houses/R5.jpg';
import r6Img from '../images/houses/R6.jpg';

// Animation variants
const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { 
      duration: 0.8,
      ease: "easeOut"
    }
  }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2
    }
  }
};

const imageHover = {
  hover: {
    y: -5,
    boxShadow: '0 15px 30px rgba(0,0,0,0.15)',
    transition: {
      duration: 0.3,
      ease: "easeOut"
    }
  }
};

const portfolioImages = [
  r1Img,
  r2Img,
  r3Img,
  r4Img,
  r5Img,
  r6Img,
];

const PortfolioSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
  <section className="portfolio-section" ref={ref}>
    <Container>
      <motion.div 
        className="portfolio-header text-center"
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        variants={staggerContainer}
      >
        <motion.h2 className="portfolio-title" variants={fadeInUp}>
          OUR PORTFOLIO
        </motion.h2>
        <motion.div 
          className="portfolio-title-underline"
          variants={fadeInUp}
        ></motion.div>
        <motion.p className="portfolio-desc" variants={fadeInUp}>
          <b>Naidu Constructions</b> - Leading Home & Commercial Construction Company in Hyderabad Who Offers End-To-End Home Solutions, With 50+ Projects Delivered in Hyderabad.
        </motion.p>
      </motion.div>
      <motion.div 
        className="portfolio-row"
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        variants={staggerContainer}
      >
        <Row>
          <Col md={4} className="portfolio-main-img-col">
            <motion.div
              variants={fadeInUp}
              whileHover="hover"
              className="portfolio-img-container"
            >
              <motion.img 
                src={r1Img} 
                alt="Project" 
                className="portfolio-main-img"
                variants={imageHover}
              />
            </motion.div>
          </Col>
        <Col md={8}>
          <Row>
            <motion.div 
              className="portfolio-images-row"
              variants={staggerContainer}
            >
              {portfolioImages.slice(1, 6).map((img, idx) => (
                <motion.div
                  className="portfolio-small-image"
                  key={idx}
                  variants={fadeInUp}
                  whileHover="hover"
                  custom={idx}
                >
                  <motion.img 
                    src={img} 
                    alt={`Project ${idx+2}`} 
                    className="portfolio-img"
                    variants={imageHover}
                  />
                </motion.div>
              ))}
              <motion.div
                className="portfolio-small-image more-projects"
                variants={fadeInUp}
                whileHover={{
                  scale: 1.02,
                  transition: { duration: 0.3 }
                }}
              >
                <motion.div 
                  className="portfolio-more-box"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5 }}
                >
                  <motion.div 
                    className="portfolio-more-title"
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.7 }}
                  >
                    Projects Portfolio
                  </motion.div>
                  <motion.div 
                    className="portfolio-more-desc"
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 0.8 }}
                    transition={{ delay: 0.8 }}
                  >
                    Enter this creative space to explore
                  </motion.div>
                  <motion.button 
                    className="portfolio-more-btn"
                    whileHover={{ 
                      backgroundColor: '#ff6b00',
                      color: '#fff',
                      transform: 'translateY(-2px)',
                      boxShadow: '0 5px 15px rgba(0,0,0,0.1)'
                    }}
                    whileTap={{ scale: 0.98 }}
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.9 }}
                  >
                    MORE PROJECTS
                  </motion.button>
                </motion.div>
              </motion.div>
            </motion.div>
          </Row>
        </Col>
        </Row>
      </motion.div>
    </Container>
  </section>
  );
};

export default PortfolioSection;
