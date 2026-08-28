'use client';

import React, { useState } from 'react';
import styles from './ProjectsShowcase.module.css';
import { caseStudies } from '../data/portfolioData';

export default function ProjectsShowcase() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section className="section-wrapper" id="projects">
      <div className="container">
        
        {/* Section Header */}
        <div className="section-header">
          <span className="section-tag">Case Studies & Systems</span>
          <h2 className="section-title">
            Proven <span className="gradient-text-red">Enterprise Projects</span> & Modernizations
          </h2>
          <p className="section-subtitle">
            Real-world enterprise applications built with Oracle APEX and Oracle 19c, delivering high reliability, 
            instant transactional throughput, and seamless legacy migration.
          </p>
        </div>

        {/* Projects Grid */}
        <div className={styles.projectsGrid}>
          {caseStudies.map((project) => (
            <div key={project.id} className={`glass-panel ${styles.projectCard}`}>
              <div className={styles.cardTop}>
                <div className={styles.categoryBadge}>
                  <span className={styles.catDot}></span>
                  <span>{project.category}</span>
                </div>
                <span className={styles.statusPill}>{project.status}</span>
              </div>

              <h3 className={styles.projectTitle}>{project.title}</h3>
              <p className={styles.projectSubtitle}>{project.subtitle}</p>

              <p className={styles.projectOverview}>{project.overview}</p>

              {/* Key Impact Metrics */}
              <div className={styles.metricsContainer}>
                {project.metrics.map((m, idx) => (
                  <div key={idx} className={styles.metricBox}>
                    <span className={styles.metricValue}>{m.value}</span>
                    <span className={styles.metricLabel}>{m.label}</span>
                  </div>
                ))}
              </div>

              {/* Tech Stack Chips */}
              <div className={styles.techChips}>
                {project.techStack.map((tech, i) => (
                  <span key={i} className={styles.techChip}>{tech}</span>
                ))}
              </div>

              {/* View Deep Architecture Breakdown Button */}
              <button
                type="button"
                className={`btn btn-secondary btn-sm ${styles.detailsBtn}`}
                onClick={() => setSelectedProject(project)}
              >
                <span>View Architecture & Solution</span>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                  <polyline points="12 5 19 12 12 19"></polyline>
                </svg>
              </button>
            </div>
          ))}
        </div>

        {/* Project Detail Modal */}
        {selectedProject && (
          <div className={styles.modalOverlay} onClick={() => setSelectedProject(null)}>
            <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
              <button 
                type="button" 
                className={styles.modalClose} 
                onClick={() => setSelectedProject(null)}
                aria-label="Close modal"
              >
                ✕
              </button>

              <div className={styles.modalHeader}>
                <span className={styles.categoryBadge}>
                  <span className={styles.catDot}></span>
                  <span>{selectedProject.category}</span>
                </span>
                <h3 className={styles.modalTitle}>{selectedProject.title}</h3>
                <p className={styles.modalSubtitle}>{selectedProject.subtitle}</p>
              </div>

              <div className={styles.modalBody}>
                {/* Metrics Highlight */}
                <div className={styles.modalMetricsGrid}>
                  {selectedProject.metrics.map((m, idx) => (
                    <div key={idx} className={styles.modalMetricCard}>
                      <span className={styles.modalMetricVal}>{m.value}</span>
                      <span className={styles.modalMetricLab}>{m.label}</span>
                    </div>
                  ))}
                </div>

                {/* Challenges & Solutions */}
                <div className={styles.modalSection}>
                  <h4 className={styles.modalSectionHeading}>
                    <span className={styles.headingIconRed}>⚠️</span> Technical Challenges
                  </h4>
                  <ul className={styles.bulletList}>
                    {selectedProject.challenges.map((c, i) => (
                      <li key={i} className={styles.bulletItem}>{c}</li>
                    ))}
                  </ul>
                </div>

                <div className={styles.modalSection}>
                  <h4 className={styles.modalSectionHeading}>
                    <span className={styles.headingIconGreen}>✓</span> Architecture & Implementation
                  </h4>
                  <ul className={styles.bulletList}>
                    {selectedProject.solutions.map((s, i) => (
                      <li key={i} className={styles.bulletItemGreen}>{s}</li>
                    ))}
                  </ul>
                </div>

                {/* Tech Stack */}
                <div className={styles.modalSection}>
                  <h4 className={styles.modalSectionHeading}>Technologies Used</h4>
                  <div className={styles.techChips}>
                    {selectedProject.techStack.map((tech, i) => (
                      <span key={i} className={styles.techChip}>{tech}</span>
                    ))}
                  </div>
                </div>
              </div>

              <div className={styles.modalFooter}>
                <button 
                  type="button" 
                  className="btn btn-secondary btn-sm" 
                  onClick={() => setSelectedProject(null)}
                >
                  Close Case Study
                </button>
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
