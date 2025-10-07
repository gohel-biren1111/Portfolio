import React from 'react';
import { motion } from 'framer-motion';
import { FiGithub, FiLinkedin, FiTwitter, FiMail, FiMapPin, FiPhone } from 'react-icons/fi';
import styles from './Footer.module.scss';
import { personalInfo } from '../../data/mockData';

const Footer = () => {
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const socialLinks = [
    { icon: <FiGithub size={20} />, url: personalInfo.social.github },
    { icon: <FiLinkedin size={20} />, url: personalInfo.social.linkedin },
    { icon: <FiTwitter size={20} />, url: personalInfo.social.twitter },
    { icon: <FiMail size={20} />, url: `mailto:${personalInfo.social.email}` }
  ];

  const quickLinks = [
    { label: 'Home', id: 'home' },
    { label: 'About', id: 'about' },
    { label: 'Skills', id: 'skills' },
    { label: 'Projects', id: 'projects' },
    { label: 'Contact', id: 'contact' }
  ];

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.content}>
          <div className={styles.about}>
            <h3>BG.</h3>
            <p>
              Building beautiful web experiences with modern technologies.
              Let's create something amazing together!
            </p>
            <div className={styles.socialLinks}>
              {socialLinks.map((link, index) => (
                <motion.a
                  key={index}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.socialButton}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {link.icon}
                </motion.a>
              ))}
            </div>
          </div>

          <div className={styles.quickLinks}>
            <h4>Quick Links</h4>
            <ul className={styles.linkList}>
              {quickLinks.map((link, index) => (
                <li
                  key={index}
                  className={styles.linkItem}
                  onClick={() => scrollToSection(link.id)}
                >
                  {link.label}
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.contact}>
            <h4>Contact</h4>
            <div className={styles.contactItem}>
              <FiMail size={18} />
              <span>{personalInfo.email}</span>
            </div>
            <div className={styles.contactItem}>
              <FiMapPin size={18} />
              <span>{personalInfo.location}</span>
            </div>
          </div>
        </div>

        <div className={styles.bottom}>
          <p className={styles.copyright}>
            Made with <span className={styles.heart}>❤️</span> by{' '}
            <span className={styles.name}>{personalInfo.name}</span> © {new Date().getFullYear()}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
