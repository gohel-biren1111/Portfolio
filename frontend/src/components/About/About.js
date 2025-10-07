import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { FiAward, FiUsers, FiBriefcase } from 'react-icons/fi';
import styles from './About.module.scss';
import { personalInfo } from '../../data/mockData';

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 }
    }
  };

  const stats = [
    {
      icon: <FiAward size={28} />,
      number: personalInfo.stats.experience,
      label: personalInfo.stats.experienceLabel
    },
    {
      icon: <FiBriefcase size={28} />,
      number: personalInfo.stats.projects,
      label: personalInfo.stats.projectsLabel
    },
    {
      icon: <FiUsers size={28} />,
      number: personalInfo.stats.clients,
      label: personalInfo.stats.clientsLabel
    }
  ];

  return (
    <section id="about" className={styles.about} ref={ref}>
      <div className={styles.container}>
        <motion.div
          className={styles.sectionTitle}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p className={styles.titleLabel}>About Me</p>
          <h2 className={styles.titleText}>Who I Am</h2>
        </motion.div>

        <motion.div
          className={styles.content}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <motion.div className={styles.imageWrapper} variants={itemVariants}>
            <div className={styles.imageContainer}>
              <img
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop"
                alt={personalInfo.name}
                className={styles.image}
              />
            </div>
          </motion.div>

          <motion.div className={styles.text} variants={itemVariants}>
            <h3>Hello! I'm {personalInfo.name}</h3>
            {personalInfo.bio.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </motion.div>
        </motion.div>

        <motion.div
          className={styles.stats}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              className={styles.statCard}
              variants={itemVariants}
            >
              <div className={styles.statIcon}>{stat.icon}</div>
              <div className={styles.statNumber}>{stat.number}</div>
              <div className={styles.statLabel}>{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default About;
