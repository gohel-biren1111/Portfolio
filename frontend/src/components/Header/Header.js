import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { toggleTheme } from '../../redux/themeSlice';
import { FiSun, FiMoon, FiMenu, FiX } from 'react-icons/fi';
import styles from './Header.module.scss';

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const dispatch = useDispatch();
  const theme = useSelector((state) => state.theme.mode);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setMenuOpen(false);
    }
  };

  const handleThemeToggle = () => {
    dispatch(toggleTheme());
  };

  return (
    <header className={`${styles.header} ${scrolled ? styles.scrolled : ''}`}>
      <div className={styles.container}>
        <a href="#home" className={styles.logo} onClick={(e) => {
          e.preventDefault();
          scrollToSection('home');
        }}>
          BG.
        </a>

        <nav className={`${styles.nav} ${menuOpen ? styles.open : ''}`}>
          <span className={styles.navLink} onClick={() => scrollToSection('home')}>Home</span>
          <span className={styles.navLink} onClick={() => scrollToSection('about')}>About</span>
          <span className={styles.navLink} onClick={() => scrollToSection('skills')}>Skills</span>
          <span className={styles.navLink} onClick={() => scrollToSection('projects')}>Projects</span>
          <span className={styles.navLink} onClick={() => scrollToSection('contact')}>Contact</span>
        </nav>

        <div className={styles.actions}>
          <button 
            className={styles.themeToggle}
            onClick={handleThemeToggle}
            aria-label="Toggle theme"
          >
            {theme === 'light' ? <FiMoon size={20} /> : <FiSun size={20} />}
          </button>

          <button 
            className={styles.menuButton}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
