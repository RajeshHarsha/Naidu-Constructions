import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Container, Row, Col } from 'react-bootstrap';
import { FaFileAlt, FaCalculator, FaCalendarAlt, FaHardHat, FaHome } from 'react-icons/fa';
import './HowItWorksSection.css';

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

const iconHover = {
  hover: {
    y: -10,
    rotate: 360,
    transition: {
      type: 'spring',
      stiffness: 400,
      damping: 10
    }
  }
};

const stepHover = {
  hover: {
    y: -5,
    boxShadow: '0 10px 25px rgba(0,0,0,0.1)',
    transition: {
      duration: 0.3,
      ease: "easeOut"
    }
  }
};

const steps = [
  {
    icon: <FaFileAlt size={48} />, 
    number: 1,
    title: 'Your Requirement'
  },
  {
    icon: <FaCalculator size={48} />, 
    number: 2,
    title: 'Cost Estimation'
  },
  {
    icon: <FaCalendarAlt size={48} />, 
    number: 3,
    title: 'Schedule Visit'
  },
  {
    icon: <FaHardHat size={48} />, 
    number: 4,
    title: 'Work Execution'
  },
  {
    icon: <FaHome size={48} />, 
    number: 5,
    title: 'Satisfied Delivery'
  },
];

const HowItWorksSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
  <section className="howitworks-section" ref={ref}>
    <Container>
      <div className="howitworks-header text-center">
        <h2 className="howitworks-title">
          HOW IT WORKS ?
        </h2>
        <div className="howitworks-title-underline"></div>
        <p className="howitworks-desc">
          <b>Naidu Constructions</b> - has been using cutting-edge technology from the outset to address challenges faced by the regular house construction contractors.
        </p>
      </div>
      <motion.div 
        className="howitworks-row"
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        variants={staggerContainer}
      >
        <Row className="justify-content-center">
          {steps.map((step, idx) => (
            <Col 
              key={idx} 
              md={2} 
              sm={4} 
              xs={6} 
              className="howitworks-step-col"
            >
              <motion.div 
                className="howitworks-step-card"
                variants={fadeInUp}
                whileHover="hover"
                custom={idx}
              >
                <motion.div 
                  className="howitworks-step-icon"
                  variants={iconHover}
                >
                  {step.icon}
                </motion.div>
                <motion.div 
                  className="howitworks-step-number"
                  initial={{ scale: 0 }}
                  animate={{ 
                    scale: 1,
                    transition: { 
                      type: 'spring',
                      stiffness: 500,
                      damping: 15,
                      delay: 0.2 + (idx * 0.1)
                    } 
                  }}
                >
                  {step.number}
                </motion.div>
                <motion.h4 className="howitworks-step-title">
                  {step.title}
                </motion.h4>
              </motion.div>
            </Col>
          ))}
        </Row>
      </motion.div>
    </Container>
  </section>
  );
};

export default HowItWorksSection;
