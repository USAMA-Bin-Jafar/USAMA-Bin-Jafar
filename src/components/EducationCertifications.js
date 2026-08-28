'use client';

import React from 'react';
import styles from './EducationCertifications.module.css';
import { educationAndCertifications } from '../data/portfolioData';

export default function EducationCertifications() {
  return (
    <section className="section-wrapper" id="education">
      <div className="container">
        
        {/* Section Header */}
        <div className="section-header">
          <span className="section-tag cyan">Academic & Certifications</span>
          <h2 className="section-title">
            Education & <span className="gradient-text-cyan">Professional Credentials</span>
          </h2>
          <p className="section-subtitle">
            Solid foundations in Computer Science, Database Administration, Data Modelling, and Relational Systems Architecture.
          </p>
        </div>

        <div className={styles.eduCertGrid}>
          
          {/* Education Column */}
          <div className={styles.column}>
            <div className={styles.colHeader}>
              <div className={styles.colIcon}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 10v6M2 10l10-5 10 5-10 5z"></path>
                  <path d="M6 12v5c3 3 9 3 12 0v-5"></path>
                </svg>
              </div>
              <h3 className={styles.colTitle}>Formal Education</h3>
            </div>

            {educationAndCertifications.education.map((edu, idx) => (
              <div key={idx} className={`glass-panel ${styles.eduCard}`}>
                <div className={styles.eduHeader}>
                  <h4 className={styles.degreeTitle}>{edu.degree}</h4>
                  <span className={styles.eduPeriod}>{edu.period}</span>
                </div>
                <h5 className={styles.institutionName}>{edu.institution}</h5>
                <p className={styles.eduDesc}>{edu.description}</p>
                
                <div className={styles.keyFocusGroup}>
                  <span className={styles.keyFocusLabel}>Core Pillars:</span>
                  <div className={styles.focusPills}>
                    {edu.keyFocus.map((f, fIdx) => (
                      <span key={fIdx} className={styles.focusPill}>{f}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Certifications Column */}
          <div className={styles.column}>
            <div className={styles.colHeader}>
              <div className={`${styles.colIcon} ${styles.colIconEmerald}`}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="8" r="7"></circle>
                  <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"></polyline>
                </svg>
              </div>
              <h3 className={styles.colTitle}>Professional Certifications</h3>
            </div>

            <div className={styles.certList}>
              {educationAndCertifications.certifications.map((cert, idx) => (
                <div key={idx} className={`glass-panel ${styles.certCard}`}>
                  <div className={styles.certHeader}>
                    <h4 className={styles.certTitle}>{cert.title}</h4>
                    <span className="badge badge-emerald">Certified</span>
                  </div>
                  <h5 className={styles.certInstitution}>{cert.institution}</h5>
                  <p className={styles.certDesc}>{cert.description}</p>
                  <div className={styles.certTags}>
                    {cert.tags.map((tag, tIdx) => (
                      <span key={tIdx} className={styles.certTag}>{tag}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
