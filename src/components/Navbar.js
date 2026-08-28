'use client';

import React, { useState, useEffect } from 'react';
import styles from './Navbar.module.css';
import { personalInfo } from '../data/portfolioData';

export default function Navbar({ onOpenResume }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Summary', href: '#summary' },
    { name: 'Skills Matrix', href: '#skills' },
    { name: 'Projects & ERPs', href: '#projects' },
    { name: 'Architecture', href: '#architecture' },
    { name: 'Experience', href: '#experience' },
    { name: 'Education', href: '#education' },
    { name: 'Contact', href: '#contact' },
  ];

  const handleLinkClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className={`${styles.header} ${scrolled ? styles.scrolled : ''}`}>
      <div className={`container ${styles.navContainer}`}>
        <a href="#" className={styles.brand}>
          <div className={styles.logoBadge}>
            <span className={styles.logoText}>UBJ</span>
            <span className={styles.statusDot}></span>
          </div>
          <div className={styles.brandMeta}>
            <span className={styles.brandName}>{personalInfo.name}</span>
            <span className={styles.brandRole}>Oracle APEX Lead</span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav className={styles.desktopNav}>
          {navLinks.map((link) => (
            <a key={link.name} href={link.href} className={styles.navLink}>
              {link.name}
            </a>
          ))}
        </nav>

        {/* Action Buttons */}
        <div className={styles.navActions}>
          <button 
            type="button" 
            className={`btn btn-secondary btn-sm ${styles.resumeBtn}`}
            onClick={onOpenResume}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
              <polyline points="14 2 14 8 20 8"></polyline>
              <line x1="16" y1="13" x2="8" y2="13"></line>
              <line x1="16" y1="17" x2="8" y2="17"></line>
              <polyline points="10 9 9 9 8 9"></polyline>
            </svg>
            <span>Resume</span>
          </button>
          
          <a href="#contact" className="btn btn-primary btn-sm">
            <span>Hire Me</span>
          </a>

          {/* Mobile Menu Toggle */}
          <button 
            type="button" 
            className={styles.mobileToggle}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle navigation menu"
          >
            <span className={`${styles.hamburger} ${mobileMenuOpen ? styles.open : ''}`}></span>
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div className={`${styles.mobileDrawer} ${mobileMenuOpen ? styles.drawerOpen : ''}`}>
        <div className={styles.drawerLinks}>
          {navLinks.map((link) => (
            <a key={link.name} href={link.href} className={styles.drawerLink} onClick={handleLinkClick}>
              {link.name}
            </a>
          ))}
          <div className={styles.drawerActions}>
            <button 
              type="button" 
              className="btn btn-secondary"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenResume();
              }}
            >
              View Resume
            </button>
            <a href="#contact" className="btn btn-primary" onClick={handleLinkClick}>
              Get In Touch
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
