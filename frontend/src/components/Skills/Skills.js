import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { SiReact, SiNextdotjs, SiJavascript, SiTypescript, SiHtml5, SiCss3, SiTailwindcss, SiRedux, SiFramer, SiNodedotjs, SiExpress, SiMongodb, SiGit, SiGithub, SiVisualstudiocode, SiFigma, SiWebpack, SiVite, SiFirebase } from 'react-icons/si';
import { FiCode } from 'react-icons/fi';
import styles from './Skills.module.scss';
import { skills } from '../../data/mockData';

const Skills = () => {
  const [activeFilter, setActiveFilter] = useState('all');
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const iconMap = {
    react: <SiReact />,
    nextjs: <SiNextdotjs />,
    javascript: <SiJavascript />,
    typescript: <SiTypescript />,
    html: <SiHtml5 />,
    css: <SiCss3 />,
    tailwind: <SiTailwindcss />,
    redux: <SiRedux />,
    framer: <SiFramer />,
    nodejs: <SiNodedotjs />,
    express: <SiExpress />,
    mongodb: <SiMongodb />,
    api: <FiCode />,
    firebase: <SiFirebase />,
    git: <SiGit />,
    github: <SiGithub />,
    vscode: <SiVisualstudiocode />,
    figma: <SiFigma />,
    webpack: <SiWebpack />,
    vite: <SiVite />
  };

  const getFilteredSkills = () => {
    if (activeFilter === 'all') {
      return [...skills.frontend, ...skills.backend, ...skills.tools];
    }
    return skills[activeFilter] || [];
  };

  const filteredSkills = getFilteredSkills();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 }
    }
  };

  return (
    <section id="skills" className={styles.skills} ref={ref}>
      <div className={styles.container}>
        <motion.div
          className={styles.sectionTitle}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p className={styles.titleLabel}>My Expertise</p>
          <h2 className={styles.titleText}>Skills & Technologies 🔥</h2>
        </motion.div>

        <motion.div
          className={styles.filters}
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <button
            className={`${styles.filterButton} ${activeFilter === 'all' ? styles.active : ''}`}
            onClick={() => setActiveFilter('all')}
          >
            All
          </button>
          <button
            className={`${styles.filterButton} ${activeFilter === 'frontend' ? styles.active : ''}`}
            onClick={() => setActiveFilter('frontend')}
          >
            Frontend
          </button>
          <button
            className={`${styles.filterButton} ${activeFilter === 'backend' ? styles.active : ''}`}
            onClick={() => setActiveFilter('backend')}
          >
            Backend
          </button>
          <button
            className={`${styles.filterButton} ${activeFilter === 'tools' ? styles.active : ''}`}
            onClick={() => setActiveFilter('tools')}
          >
            Tools
          </button>
        </motion.div>

        <motion.div
          className={styles.skillsGrid}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          key={activeFilter}
        >
          {filteredSkills.map((skill, index) => (
            <motion.div
              key={`${activeFilter}-${index}`}
              className={styles.skillCard}
              variants={itemVariants}
            >
              <div className={styles.skillHeader}>
                <div className={styles.skillInfo}>
                  <div className={styles.skillIcon}>
                    {iconMap[skill.icon] || <FiCode />}
                  </div>
                  <span className={styles.skillName}>{skill.name}</span>
                </div>
                <span className={styles.skillLevel}>{skill.level}%</span>
              </div>
              <div className={styles.progressBar}>
                <motion.div
                  className={styles.progressFill}
                  initial={{ width: 0 }}
                  animate={isInView ? { width: `${skill.level}%` } : { width: 0 }}
                  transition={{ duration: 1, delay: 0.5 + index * 0.1 }}
                />
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
