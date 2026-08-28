'use client';

import React from 'react';
import styles from './Hero.module.css';
import { personalInfo } from '../data/portfolioData';
import TerminalPreview from './TerminalPreview';

export default function Hero({ onOpenResume }) {
  return (
    <section className={styles.heroSection} id="hero">
      <div className={`container ${styles.heroContainer}`}>
        
        {/* Left Column: Intro & Call to Actions */}
        <div className={styles.heroContent}>
          {/* Status Badge */}
          <div className={styles.statusBadge}>
            <span className={styles.pulseDot}></span>
            <span>{personalInfo.status}</span>
          </div>

          {/* Main Title */}
          <h1 className={styles.heroTitle}>
            Hi, I'm <span className="gradient-text-red">{personalInfo.name}</span>
          </h1>

          <h2 className={styles.heroSubtitle}>
            <span className="gradient-text-cyan">Oracle APEX Team Lead</span> & Enterprise Database Specialist
          </h2>

          <p className={styles.heroDescription}>
            Delivering high-performance <strong>ERP, IMS, and Laboratory Management Systems (LMS)</strong> on Oracle 19c. 
            Proven leader in <strong>legacy migrations</strong> (Forms 6i/10g & .NET to APEX), complex <strong>PL/SQL engineering</strong>, 
            and <strong>Oracle Wallet SSL REST API</strong> integrations bridging Oracle with Flutter and Cordova mobile ecosystems.
          </p>

          {/* Key Specialization Badges */}
          <div className={styles.techPills}>
            <span className="badge badge-oracle">Oracle APEX 23.x</span>
            <span className="badge badge-cyan">Oracle 19c Database</span>
            <span className="badge badge-emerald">PL/SQL Batch Engines</span>
            <span className="badge badge-oracle">Oracle Wallet HTTPS</span>
            <span className="badge badge-neutral">Legacy Forms/Reports Migration</span>
          </div>

          {/* Action CTAs */}
          <div className={styles.heroActions}>
            <a href="#projects" className="btn btn-primary">
              <span>View Enterprise Projects</span>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <line x1="5" y1="12" x2="19" y2="12"></line>
                <polyline points="12 5 19 12 12 19"></polyline>
              </svg>
            </a>

            <button 
              type="button" 
              className="btn btn-secondary"
              onClick={onOpenResume}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                <polyline points="7 10 12 15 17 10"></polyline>
                <line x1="12" y1="15" x2="12" y2="3"></line>
              </svg>
              <span>View Resume</span>
            </button>

            <a 
              href={personalInfo.linkedin} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="btn btn-cyan btn-sm"
              title="LinkedIn Profile"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
              </svg>
              <span>LinkedIn</span>
            </a>
          </div>

          {/* Metric Stats Micro-bar */}
          <div className={styles.statsBar}>
            <div className={styles.statItem}>
              <span className={styles.statNumber}>{personalInfo.yearsOfExperience}</span>
              <span className={styles.statLabel}>Years Exp</span>
            </div>
            <div className={styles.statDivider}></div>
            <div className={styles.statItem}>
              <span className={styles.statNumber}>{personalInfo.completedModules}</span>
              <span className={styles.statLabel}>Enterprise Modules</span>
            </div>
            <div className={styles.statDivider}></div>
            <div className={styles.statItem}>
              <span className={styles.statNumber}>{personalInfo.successfulMigrations}</span>
              <span className={styles.statLabel}>Migration Success</span>
            </div>
            <div className={styles.statDivider}></div>
            <div className={styles.statItem}>
              <span className={styles.statNumber}>{personalInfo.apiIntegrations}</span>
              <span className={styles.statLabel}>Wallet / Mobile APIs</span>
            </div>
          </div>
        </div>

        {/* Right Column: Interactive Code Terminal */}
        <div className={styles.heroVisual}>
          <div className={styles.visualBadgeRibbon}>
            <span className={styles.liveIndicator}></span>
            <span>LIVE INTERACTIVE ARTIFACT</span>
          </div>
          <TerminalPreview />
        </div>

      </div>
    </section>
  );
}
