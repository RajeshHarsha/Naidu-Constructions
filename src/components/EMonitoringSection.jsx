import React from 'react';
import { Container } from 'react-bootstrap';
import { motion } from 'framer-motion';
import './EMonitoringSection.css';

const features = [
  {
    icon: '📈',
    title: 'Timeline Tracking',
    desc: 'Track project milestones and deadlines with ease.'
  },
  {
    icon: '👷',
    title: 'Workforce Report',
    desc: 'Monitor workforce attendance and productivity.'
  },
  {
    icon: '🌐',
    title: 'Transparent Environment',
    desc: 'Get real-time updates for complete transparency.'
  },
  {
    icon: '📋',
    title: 'Material Report',
    desc: 'Access detailed reports of all materials used.'
  },
  {
    icon: '🗓️',
    title: 'Day to Day Reporting',
    desc: 'Receive daily progress reports for your site.'
  },
  {
    icon: '🖼️',
    title: 'Images & Videos',
    desc: 'View site images and video updates anytime.'
  },
  {
    icon: '🔔',
    title: 'Alerts',
    desc: 'Get instant alerts for important events.'
  },
  {
    icon: '🎥',
    title: 'Surveillance',
    desc: '24/7 live surveillance of your project.'
  }
];

const EMonitoringSection = () => (
  <section className="emonitoring-section">
    <Container className="text-center">
      <h2 className="emonitoring-title">E-MONITORING</h2>
      <div className="emonitoring-title-underline"></div>
      <div className="emonitoring-card-row">
        {features.map((f, idx) => (
          <motion.div
            className="emonitoring-card"
            key={f.title}
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: idx * 0.08 }}
          >
            <div className="emonitoring-card-icon">{f.icon}</div>
            <div className="emonitoring-card-title">{f.title}</div>
            <div className="emonitoring-card-desc">{f.desc}</div>
            <button className="emonitoring-card-btn">Book Now</button>
          </motion.div>
        ))}
      </div>
    </Container>
  </section>
);

export default EMonitoringSection;
