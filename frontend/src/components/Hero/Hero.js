import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { FiCode, FiLayers, FiGitBranch, FiDatabase, FiBox, FiCpu, FiArrowDown } from 'react-icons/fi';
import styles from './Hero.module.scss';
import { personalInfo } from '../../data/mockData';

const Hero = () => {
  const [text, setText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);
  const [typingSpeed, setTypingSpeed] = useState(150);

  const words = ['Frontend Developer', 'React Specialist', 'UI/UX Enthusiast', 'Problem Solver'];

  useEffect(() => {
    const handleType = () => {
      const current = loopNum % words.length;
      const fullText = words[current];

      setText(
        isDeleting
          ? fullText.substring(0, text.length - 1)
          : fullText.substring(0, text.length + 1)
      );

      setTypingSpeed(isDeleting ? 50 : 150);

      if (!isDeleting && text === fullText) {
        setTimeout(() => setIsDeleting(true), 2000);
      } else if (isDeleting && text === '') {
        setIsDeleting(false);
        setLoopNum(loopNum + 1);
      }
    };

    const timer = setTimeout(handleType, typingSpeed);
    return () => clearTimeout(timer);
  }, [text, isDeleting, loopNum, typingSpeed, words]);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const floatingIcons = [
    <FiCode size={60} />,
    <FiLayers size={50} />,
    <FiGitBranch size={55} />,
    <FiDatabase size={45} />,
    <FiBox size={50} />,
    <FiCpu size={55} />
  ];

  return (
    <section id="home" className={styles.hero}>
      <div className={styles.background}>
        {floatingIcons.map((icon, index) => (
          <motion.div
            key={index}
            className={styles.floatingIcon}
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 0.1, y: 0 }}
            transition={{ duration: 1, delay: index * 0.2 }}
          >
            {icon}
          </motion.div>
        ))}
      </div>

      <motion.div
        className={styles.content}
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <motion.p
          className={styles.greeting}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          Hi, I'm {personalInfo.name} 👋
        </motion.p>

        <motion.h1
          className={styles.title}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <span className={styles.typewriter}>{text}</span>
        </motion.h1>

        <motion.p
          className={styles.subtitle}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
        >
          I craft beautiful, responsive, and user-friendly web experiences using modern technologies.
          Let's build something amazing together!
        </motion.p>

        <motion.div
          className={styles.buttons}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
        >
          <button
            className={`${styles.button} ${styles.primaryButton}`}
            onClick={() => scrollToSection('projects')}
          >
            View My Work
          </button>
          <button
            className={`${styles.button} ${styles.secondaryButton}`}
            onClick={() => scrollToSection('contact')}
          >
            Contact Me
          </button>
        </motion.div>
      </motion.div>

      <motion.div
        className={styles.scrollIndicator}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        onClick={() => scrollToSection('about')}
      >
        <span className={styles.scrollText}>Scroll Down</span>
        <FiArrowDown className={styles.scrollArrow} size={24} />
      </motion.div>
    </section>
  );
};

export default Hero;
