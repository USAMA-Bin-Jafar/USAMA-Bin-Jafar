'use client';

import React from 'react';
import styles from './ExperienceTimeline.module.css';
import { experienceData } from '../data/portfolioData';

export default function ExperienceTimeline() {
  return (
    <section className="section-wrapper" id="experience">
      <div className="container">
        
        {/* Section Header */}
        <div className="section-header">
          <span className="section-tag">Career Trajectory</span>
          <h2 className="section-title">
            Professional <span className="gradient-text-red">Experience</span> & Leadership
          </h2>
          <p className="section-subtitle">
            Demonstrated track record leading Oracle APEX development teams, architecting ERP solutions, 
            and delivering mission-critical enterprise systems.
          </p>
        </div>

        {/* Timeline Container */}
        <div className={styles.timelineWrapper}>
          <div className={styles.timelineLine}></div>

          {experienceData.map((exp, index) => (
            <div key={exp.id} className={styles.timelineItem}>
              {/* Node Indicator */}
              <div className={`${styles.timelineNode} ${exp.current ? styles.nodeActive : ''}`}>
                <span className={styles.nodeInner}></span>
              </div>

              {/* Experience Content Card */}
              <div className={`glass-panel ${styles.timelineCard}`}>
                <div className={styles.cardHeader}>
                  <div className={styles.roleGroup}>
                    <h3 className={styles.roleTitle}>{exp.role}</h3>
                    <div className={styles.companyInfo}>
                      <span className={styles.companyName}>{exp.company}</span>
                      <span className={styles.infoDot}>•</span>
                      <span className={styles.location}>{exp.location}</span>
                    </div>
                  </div>
                  <div className={styles.periodBadge}>
                    <span>{exp.period}</span>
                    {exp.current && <span className={styles.currentPill}>Current</span>}
                  </div>
                </div>

                {/* Highlights List */}
                <ul className={styles.bulletList}>
                  {exp.highlights.map((point, idx) => (
                    <li key={idx} className={styles.bulletItem}>
                      {point}
                    </li>
                  ))}
                </ul>

                {/* Skills Chips */}
                <div className={styles.skillTags}>
                  {exp.skills.map((skill, sIdx) => (
                    <span key={sIdx} className={styles.skillTag}>
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
