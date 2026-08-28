'use client';

import React from 'react';
import styles from './StatsOverview.module.css';
import { executiveSummary } from '../data/portfolioData';

export default function StatsOverview() {
  const getIcon = (iconName) => {
    switch (iconName) {
      case 'database':
        return (
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <ellipse cx="12" cy="5" rx="9" ry="3"></ellipse>
            <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"></path>
            <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"></path>
          </svg>
        );
      case 'apex':
        return (
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <polygon points="12 2 2 7 12 12 22 7 12 2"></polygon>
            <polyline points="2 17 12 22 22 17"></polyline>
            <polyline points="2 12 12 17 22 12"></polyline>
          </svg>
        );
      case 'migration':
        return (
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <polyline points="16 3 21 3 21 8"></polyline>
            <line x1="4" y1="20" x2="21" y2="3"></line>
            <polyline points="21 16 21 21 16 21"></polyline>
            <line x1="15" y1="15" x2="21" y2="21"></line>
            <line x1="4" y1="4" x2="9" y2="9"></line>
          </svg>
        );
      case 'security':
        return (
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
            <path d="M9 12l2 2 4-4"></path>
          </svg>
        );
      default:
        return null;
    }
  };

  return (
    <section className="section-wrapper" id="summary">
      <div className="container">
        
        {/* Section Header */}
        <div className="section-header">
          <span className="section-tag">Executive Summary</span>
          <h2 className="section-title">
            Engineered for <span className="gradient-text-red">Mission-Critical</span> Enterprise Systems
          </h2>
          <p className="section-subtitle">
            {executiveSummary.leadText}
          </p>
        </div>

        {/* Deep Narrative Cards */}
        <div className={styles.narrativeGrid}>
          {executiveSummary.paragraphs.map((p, index) => (
            <div key={index} className={`glass-card ${styles.narrativeCard}`}>
              <div className={styles.cardHeader}>
                <span className={styles.cardNumber}>0{index + 1}</span>
                <div className={styles.cardGlowLine}></div>
              </div>
              <p className={styles.narrativeText}>{p}</p>
            </div>
          ))}
        </div>

        {/* 4 Core Pillars Grid */}
        <div className={styles.pillarsGrid}>
          {executiveSummary.corePillars.map((pillar, idx) => (
            <div key={idx} className={`glass-panel ${styles.pillarCard}`}>
              <div className={`${styles.pillarIconWrap} ${styles['pillarIcon_' + pillar.icon]}`}>
                {getIcon(pillar.icon)}
              </div>
              <h3 className={styles.pillarTitle}>{pillar.title}</h3>
              <p className={styles.pillarDesc}>{pillar.desc}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
