'use client';

import React, { useState } from 'react';
import styles from './ArchitectureExplorer.module.css';
import { architectureInsights } from '../data/portfolioData';

export default function ArchitectureExplorer() {
  const [activeArch, setActiveArch] = useState(architectureInsights[0].id);

  const currentInsight = architectureInsights.find(a => a.id === activeArch);

  return (
    <section className="section-wrapper" id="architecture">
      <div className="container">
        
        {/* Section Header */}
        <div className="section-header">
          <span className="section-tag emerald">Architecture & Engineering</span>
          <h2 className="section-title">
            Enterprise <span className="gradient-text-cyan">Architecture</span> & Pipelines
          </h2>
          <p className="section-subtitle">
            How robust 3-tier Oracle APEX architectures and proven migration lifecycles are engineered for zero-downtime, 
            instant speed, and cryptographic security.
          </p>
        </div>

        {/* Tab Selector */}
        <div className={styles.archTabs}>
          {architectureInsights.map((insight) => (
            <button
              key={insight.id}
              type="button"
              className={`${styles.archTabBtn} ${activeArch === insight.id ? styles.archTabActive : ''}`}
              onClick={() => setActiveArch(insight.id)}
            >
              <span>{insight.title}</span>
            </button>
          ))}
        </div>

        {/* Architecture Content Panel */}
        <div className={`glass-panel ${styles.explorerPanel}`}>
          <div className={styles.panelHeader}>
            <div className={styles.badgeGroup}>
              <span className="badge badge-emerald">{currentInsight.badge}</span>
            </div>
            <h3 className={styles.panelTitle}>{currentInsight.title}</h3>
            <p className={styles.panelDesc}>{currentInsight.description}</p>
          </div>

          {/* Stepper Flow Cards */}
          <div className={styles.flowGrid}>
            {currentInsight.flow.map((item, idx) => (
              <div key={idx} className={`glass-card ${styles.flowCard}`}>
                <div className={styles.stepHeader}>
                  <div className={styles.stepBadge}>
                    <span>0{idx + 1}</span>
                  </div>
                  <h4 className={styles.stepTitle}>{item.step}</h4>
                </div>
                <p className={styles.stepDetail}>{item.detail}</p>
              </div>
            ))}
          </div>

          {/* Engineering Guarantee Ribbon */}
          <div className={styles.guaranteeBox}>
            <div className={styles.guaranteeIcon}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
                <polyline points="9 12 11 14 15 10"></polyline>
              </svg>
            </div>
            <div className={styles.guaranteeText}>
              <strong>Production Ready Standard:</strong> Every APEX page and PL/SQL package is architected with strict atomic transaction rollbacks, SQL injection immunity via bind variables, and deterministic index utilization.
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
