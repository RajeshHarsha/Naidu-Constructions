import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { FaUserTie, FaUserFriends, FaBuilding, FaHardHat, FaHome } from 'react-icons/fa';
import AnimatedCounter from './AnimatedCounter';
import './StatsSection.css';

const stats = [
  {
    icon: <FaUserTie size={48} />, 
    value: '2000+',
    label: 'Workforce'
  },
  {
    icon: <FaHardHat size={48} />, 
    value: '45+',
    label: 'Experience'
  },
  {
    icon: <FaBuilding size={48} />, 
    value: '9,00,000+',
    label: 'Built Up Area'
  },
  {
    icon: <FaHome size={48} />, 
    value: '200+',
    label: 'Projects'
  },
  {
    icon: <FaUserFriends size={48} />, 
    value: '50,000+',
    label: 'Community'
  }
];

const StatsSection = () => (
  <section className="stats-section">
    <div className="stats-bg"></div>
    <Container>
      <Row className="justify-content-center">
        {stats.map((item, idx) => (
          <Col key={idx} md={2} sm={4} xs={6} className="stats-col text-center">
            <div className="stats-icon">{item.icon}</div>
            <div className="stats-value"><AnimatedCounter value={item.value} /></div>
            <div className="stats-label">{item.label}</div>
          </Col>
        ))}
      </Row>
    </Container>
  </section>
);

export default StatsSection;
