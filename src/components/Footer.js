'use client';

import React from 'react';
import styles from './Footer.module.css';
import { personalInfo } from '../data/portfolioData';

export default function Footer({ onOpenResume }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.footerContainer}`}>
        
        {/* Top Footer Row */}
        <div className={styles.footerTop}>
          <div className={styles.footerBrand}>
            <div className={styles.brandBadge}>
              <span>UBJ</span>
            </div>
            <div>
              <h3 className={styles.brandTitle}>{personalInfo.name}</h3>
              <p className={styles.brandSubtitle}>{personalInfo.title}</p>
            </div>
          </div>

          <div className={styles.footerLinks}>
            <a href="#summary" className={styles.footerLink}>Summary</a>
            <a href="#skills" className={styles.footerLink}>Skills</a>
            <a href="#projects" className={styles.footerLink}>Projects</a>
            <a href="#architecture" className={styles.footerLink}>Architecture</a>
            <a href="#experience" className={styles.footerLink}>Experience</a>
            <a href="#education" className={styles.footerLink}>Education</a>
            <button type="button" className={styles.footerLinkBtn} onClick={onOpenResume}>Resume</button>
            <a href="#contact" className={styles.footerLink}>Contact</a>
          </div>

          <button 
            type="button" 
            className={styles.backToTopBtn}
            onClick={scrollToTop}
            aria-label="Scroll back to top"
            title="Back to Top"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <polyline points="18 15 12 9 6 15"></polyline>
            </svg>
          </button>
        </div>

        {/* Bottom Footer Row */}
        <div className={styles.footerBottom}>
          <p className={styles.copyright}>
            © {new Date().getFullYear()} {personalInfo.name}. All rights reserved. Specialized in Oracle APEX, PL/SQL & Enterprise Databases.
          </p>
          <div className={styles.techCredit}>
            <span>Engineered with Next.js & Modern CSS</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
