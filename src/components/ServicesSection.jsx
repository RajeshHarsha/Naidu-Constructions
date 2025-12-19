import React from 'react';
import { motion } from 'framer-motion';
import { Container, Row, Col } from 'react-bootstrap';
import { FaHome, FaBuilding, FaProjectDiagram, FaDraftingCompass, FaCouch } from 'react-icons/fa';
import { useInView } from 'react-intersection-observer';
import './ServicesSection.css';

// Animation variants
const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { 
      duration: 0.6,
      ease: "easeOut"
    }
  }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2
    }
  }
};

const cardHover = {
  hover: {
    y: -10,
    boxShadow: '0 10px 25px rgba(0,0,0,0.1)',
    transition: {
      duration: 0.3,
      ease: "easeOut"
    }
  }
};

const iconHover = {
  hover: {
    scale: 1.1,
    rotate: 5,
    transition: {
      type: 'spring',
      stiffness: 400,
      damping: 10
    }
  }
};

const services = [
  {
    icon: <FaHome size={44} />, 
    title: 'Residential Construction',
    desc: "You Dream, We Deliver! Let us, build your 'Dream Home'"
  },
  {
    icon: <FaBuilding size={44} />, 
    title: 'Commercial Construction',
    desc: 'Hassle-Free Execution by Our Expert Team'
  },
  {
    icon: <FaProjectDiagram size={44} />, 
    title: 'Project Management',
    desc: 'Get our Team of Experts - To deliver your Project'
  },
  {
    icon: <FaDraftingCompass size={44} />, 
    title: 'Architecture & Structure',
    desc: 'Get Tailored Fit Designs - By our In-house Architects'
  },
  {
    icon: <FaCouch size={44} />, 
    title: 'Interiors & Smart Home',
    desc: 'Get Beautiful, Smart & Customized Homes.'
  }
];

const ServicesSection = () => {
  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: true
  });

  return (
  <section className="services-section" ref={ref}>
    <Container>
      <motion.div 
        className="services-header text-center"
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
        variants={staggerContainer}
      >
        <motion.h2 className="services-title" variants={fadeInUp}>
          OUR SERVICES
        </motion.h2>
        <motion.div 
          className="services-title-underline"
          variants={fadeInUp}
        ></motion.div>
        <motion.p className="services-desc" variants={fadeInUp}>
          <b>Wehouse</b> : Build Your 'Dream Home' India's No.1 tech powered construction company. One-stop Tech-Based Construction and Design Services
        </motion.p>
      </motion.div>
      <motion.div 
        className="services-cards-row"
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
        variants={staggerContainer}
      >
        <Row>
          {services.map((item, idx) => (
            <Col md={6} lg={4} xl={2} key={idx} className="services-card-col">
              <motion.div 
                className="services-card"
                variants={fadeInUp}
                whileHover="hover"
                initial="hidden"
                animate={inView ? "visible" : "hidden"}
                custom={idx}
              >
                <motion.div 
                  className="services-icon"
                  variants={iconHover}
                >
                  {item.icon}
                </motion.div>
                <motion.h4 className="services-card-title">{item.title}</motion.h4>
                <motion.p className="services-card-desc">{item.desc}</motion.p>
                <motion.button 
                  className="services-card-btn"
                  whileHover={{ 
                    scale: 1.05,
                    backgroundColor: '#ff6b00',
                    color: '#fff',
                    transition: { duration: 0.2 }
                  }}
                  whileTap={{ scale: 0.98 }}
                >
                  Book Now
                </motion.button>
              </motion.div>
            </Col>
          ))}
        </Row>
      </motion.div>
    </Container>
  </section>
  );
};

export default ServicesSection;
