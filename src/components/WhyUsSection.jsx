import React from 'react';
import { motion } from 'framer-motion';
import { Container, Row, Col } from 'react-bootstrap';
import { FaBuilding, FaMoneyBillWave, FaTools } from 'react-icons/fa';
import { useInView } from 'react-intersection-observer';
import './WhyUsSection.css';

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
      staggerChildren: 0.2,
      delayChildren: 0.2
    }
  }
};

const whyUsData = [
  {
    icon: <FaBuilding size={48} />, 
    title: 'Expert Engineer',
    desc: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Quod voluptatem provident incidunt obcaecati.'
  },
  {
    icon: <FaMoneyBillWave size={48} />, 
    title: 'Free Estimates',
    desc: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Quod voluptatem provident incidunt obcaecati.'
  },
  {
    icon: <FaTools size={48} />, 
    title: 'Quality Materials',
    desc: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Quod voluptatem provident incidunt obcaecati.'
  }
];

const WhyUsSection = () => {
  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: true
  });

  return (
  <section className="whyus-section" ref={ref}>
    <Container>
      <motion.div 
        className="whyus-header text-center"
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
        variants={staggerContainer}
      >
        <motion.span className="whyus-subtitle" variants={fadeInUp}>
          WHY US
        </motion.span>
        <motion.h2 className="whyus-title" variants={fadeInUp}>
          Why Choose Us
        </motion.h2>
      </motion.div>
      <motion.div 
        className="whyus-cards-row"
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
        variants={staggerContainer}
      >
        <Row>
          {whyUsData.map((item, idx) => (
            <Col md={4} key={idx} className="whyus-card-col">
              <motion.div 
                className="whyus-card"
                variants={fadeInUp}
                whileHover={{ 
                  y: -10,
                  boxShadow: '0 15px 30px rgba(0,0,0,0.1)',
                  transition: { duration: 0.3 }
                }}
              >
                <motion.div 
                  className="whyus-icon-bg"
                  whileHover={{ scale: 1.1 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 10 }}
                >
                  {item.icon}
                </motion.div>
                <motion.h4 className="whyus-card-title">{item.title}</motion.h4>
                <motion.p className="whyus-card-desc">{item.desc}</motion.p>
              </motion.div>
            </Col>
          ))}
        </Row>
      </motion.div>
    </Container>
  </section>
  );
};

export default WhyUsSection;
