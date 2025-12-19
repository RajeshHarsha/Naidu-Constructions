import React from 'react';
import { motion } from 'framer-motion';
import './Footer.css';
import logo from '../images/logo.png';
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from 'react-icons/fa';

const Footer = () => (
  <footer className="footer">
    <div className="footer-main">
      <motion.div
        className="footer-col footer-logo-col"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6 }}
      >
        <div className="footer-powered">Powered By</div>
        <img src={logo} alt="Timeshell Logo" className="footer-logo" />
        <div className="footer-powered-sub">Civil Projects Workshop Consultancy Pvt Ltd</div>
        <div className="footer-socials">
          <a href="#" aria-label="Facebook"><FaFacebookF /></a>
          <a href="#" aria-label="Twitter"><FaTwitter /></a>
          <a href="#" aria-label="Instagram"><FaInstagram /></a>
          <a href="#" aria-label="LinkedIn"><FaLinkedinIn /></a>
        </div>
      </motion.div>
      <motion.div
        className="footer-col footer-links-col"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6, delay: 0.08 }}
      >
        <div className="footer-heading">USEFUL LINKS</div>
        <ul>
          <li><a href="#">Visakhapatnam</a></li>
          {/* <li><a href="#">Hyderabad</a></li> */}
          <li><a href="#">E-Monitoring</a></li>
          <li><a href="#">Become a Professional</a></li>
          <li><a href="#">Projects</a></li>
          <li><a href="#">Contact Us</a></li>
          {/* <li><a href="#">Site Map</a></li> */}
        </ul>
      </motion.div>
      <motion.div
        className="footer-col footer-services-col"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6, delay: 0.16 }}
      >
        <div className="footer-heading">OUR SERVICES</div>
        <ul>
          <li>Residential Construction</li>
          <li>Commercial Construction</li>
          <li>Project Management</li>
          {/* <li>Architecture Services</li> */}
          <li>Interiors & Smart Home</li>
        </ul>
      </motion.div>
      <motion.div
        className="footer-col footer-contact-col"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6, delay: 0.24 }}
      >
        <div className="footer-heading">CONTACT US</div>
          <div className="footer-contact-block">
            <b>Naidu construction- Sales</b><br />
            8-2-293/82/1/23B, K.R.M Colony Road <br></br>
            Priyadharshini Colony, Seethammadhara, Visakhapatnam, 530001.
        </div>
      </motion.div>
    </div>
    <div className="footer-bottom">
      <div className="footer-bottom-left">
        © 2022   Naidu construction - Home construction and monitoring company. All Right Reserved. Designed By Weblabs.
      </div>
      <div className="footer-bottom-right">
        <a href="#">Privacy Policy</a> | <a href="#">Terms & Conditions</a>
      </div>
    </div>
  </footer>
);

export default Footer;
