import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Container, Row, Col, Button } from 'react-bootstrap';
import { FaShieldAlt, FaClipboardCheck, FaEye, FaLaptop, FaCheckCircle, FaClock, FaTags, FaBan, FaMoneyBillWave, FaHandsHelping } from 'react-icons/fa';
import './WhyChooseWehouseSection.css';

const features = [
  {
    icon: <FaShieldAlt />, title: 'Professional Service', desc: '“Best in class” service ensured with our experienced in-house Design & Construction team. Complete Hassle-Free Experience from beginning to end.'
  },
  {
    icon: <FaClipboardCheck />, title: 'Insured Work', desc: 'Your Structure is insured with us. Any issue post construction, no need to worry. We have your back; we are always available at a click/call away.'
  },
  {
    icon: <FaEye />, title: '100% transparency', desc: 'No hidden Charges. Every detail is as clear as a crystal. To bring in transparency is one of our core purposes of existence.'
  },
  {
    icon: <FaLaptop />, title: 'Digital Tracking', desc: 'You can now digitally track your work progress, with a simple login you are empowered to control and track each inch of your work site.'
  },
  {
    icon: <FaCheckCircle />, title: 'Quality Assurance', desc: 'Be ensured with us that you have the “right quality for the right price”. No more over charging and no more substandard products.'
  },
  {
    icon: <FaClock />, title: 'On time Delivery', desc: 'Missing deadline? Not in our dictionary, we are “on time every time”. We will ensure “on time delivery” thus ensuring that there are no cost over runs.'
  },
  {
    icon: <FaTags />, title: 'Flexible Pricing Models', desc: 'Quotes that are tailored fit to your choice. Not happy with rigid pricing models, we understand your frustration. With us, you can customize as per your convenience.'
  },
  {
    icon: <FaBan />, title: 'Curbing Malpractices', desc: 'We have put a check on Malpractices. With our new age technology assistance, we have curbed all the Fraudulent practices.'
  },
  {
    icon: <FaMoneyBillWave />, title: 'No Cost Over Runs', desc: 'Once we finalize on a Quote, there is no going back. We promise you a 100% No Cost Overrun Policy.'
  }
];

const WhyChooseNaiduSection = () => {
  const [expanded, setExpanded] = useState(false);
  return (
    <section className="whychooseNaidu-section">
      <div className="whychooseNaidu-banner">
        <h2>All Your Construction Needs Under One Roof</h2>
        <Button className="whychooseNaidu-btn">GET A FREE ESTIMATE NOW</Button>
      </div>
      <Container>
        <div className="whychooseNaidu-header text-center">
          <h3 className="whychooseNaidu-title">WHY CHOOSE Naidu</h3>
          <div className="whychooseNaidu-title-underline"></div>
          <p className="whychooseNaidu-desc">
            <b>Why Choose Naidu.</b> Integrated Home construction and monitoring services. Professional Service. 'Best in class'
          </p>
        </div>
        <Row className="whychooseNaidu-feature-row">
          {features.map((f, idx) => (
            <Col key={idx} md={4} sm={6} xs={12} className="whychooseNaidu-feature-col">
              <motion.div
                className="whychooseNaidu-feature"
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
              >
                <div className="whychooseNaidu-feature-icon">{f.icon}</div>
                <div className="whychooseNaidu-feature-title">{f.title}</div>
                <div className="whychooseNaidu-feature-desc">{f.desc}</div>
              </motion.div>
            </Col>
          ))}
        </Row>
        <div className="whychooseNaidu-extra mt-4">
          {expanded ? (
            <>
              <ul>
                <li><b>Residential Construction:</b> Complete end to end construction services- beginning with legal permissions from Govt. authorities to designing (Architecture and Structural), execution (construction), Interiors and monitoring services for 'your dream home'</li>
                <li>We understand the stress and chaos that goes through the process of building your beautiful home, although the end results are amazing, the construction journey is hectic and not very pleasant.</li>
                <li>In today’s modern and fast life, home/apartment construction has become a very time consuming process but we are here to assist you to build your home/apartment faster, prettier and also easier.</li>
                <li>We have built this web place for you based on 4T’s (our principles)</li>
                <li>Transparency (we are putting an end to endless cheating)</li>
                <li>Time (On time delivery, no more cost over runs due to delay in home construction)</li>
                <li>Tracking (You should be able to control and track every bit of your construction, be it material or workforce, we have built necessary tools to assist you)</li>
                <li>Technology (Use of technology in planning, executing and monitoring will increase efficiency, reduce cost and allow us to produce great results for you)</li>
                <li>We are here to facilitate and execute end to end services on your behalf while taking into account your each preference in detail and making it the ‘best from better’ while you can monitor from your home.</li>
                <li>You can be assured with us that you have the right quality for the right price, the best consultants, right professionals and in the end ‘the best home’ assurance</li>
                <li>Our aim is to make this web place as one stop solution for your complete home construction beginning with architecture (Home designing) and assisting you to get necessary building permissions as we help you Build your home / Build my house.</li>
                <li>We have highly experienced professionals/Building contractors to help assist you at all stages throughout the process.</li>
              </ul>
              <div className="whychooseNaidu-readless" style={{cursor:'pointer'}} onClick={()=>setExpanded(false)}>Read Less</div>
            </>
          ) : (
            <div className="whychooseNaidu-readless" style={{cursor:'pointer'}} onClick={()=>setExpanded(true)}>Read More</div>
          )}
        </div>
      </Container>
    </section>
  );
};

export default WhyChooseNaiduSection;
