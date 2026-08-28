'use client';

import React, { useState } from 'react';
import styles from './SkillsMatrix.module.css';
import { skillsData } from '../data/portfolioData';

export default function SkillsMatrix() {
  const [activeCategory, setActiveCategory] = useState('all');

  const filteredSkills = activeCategory === 'all'
    ? skillsData.skills
    : skillsData.skills.filter(s => s.category === activeCategory);

  return (
    <section className="section-wrapper" id="skills">
      <div className="container">
        
        {/* Section Header */}
        <div className="section-header">
          <span className="section-tag cyan">Competency Matrix</span>
          <h2 className="section-title">
            Enterprise <span className="gradient-text-cyan">Technical Depth</span> & Tooling
          </h2>
          <p className="section-subtitle">
            Comprehensive proficiency across the Oracle APEX ecosystem, high-speed PL/SQL batch engines, 
            secured RESTful web services, and legacy system modernization.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className={styles.filterTabs}>
          {skillsData.categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              className={`${styles.filterBtn} ${activeCategory === cat.id ? styles.filterActive : ''}`}
              onClick={() => setActiveCategory(cat.id)}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Skills Grid */}
        <div className={styles.skillsGrid}>
          {filteredSkills.map((skill, index) => (
            <div key={index} className={`glass-card ${styles.skillCard}`}>
              <div className={styles.skillTop}>
                <div className={styles.skillTitleGroup}>
                  <h3 className={styles.skillName}>{skill.name}</h3>
                  <span className={styles.skillExp}>{skill.experience}</span>
                </div>
                <span className={`${styles.badgePill} ${getBadgeClass(skill.badge)}`}>
                  {skill.badge}
                </span>
              </div>

              {/* Progress Bar with Percentage */}
              <div className={styles.meterContainer}>
                <div className={styles.meterLabels}>
                  <span className={styles.meterLabel}>Proficiency</span>
                  <span className={styles.meterVal}>{skill.level}%</span>
                </div>
                <div className={styles.meterTrack}>
                  <div 
                    className={styles.meterFill} 
                    style={{ width: `${skill.level}%` }}
                  ></div>
                </div>
              </div>

              {/* Sub-tools / Highlight */}
              <div className={styles.skillHighlights}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <polyline points="9 18 15 12 9 6"></polyline>
                </svg>
                <span className={styles.highlightText}>{skill.highlight}</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

function getBadgeClass(badge) {
  switch (badge) {
    case 'Core Mastery':
      return styles.badgeRed;
    case 'Expert':
      return styles.badgeCyan;
    case 'Specialist':
      return styles.badgeEmerald;
    case 'Security Specialized':
      return styles.badgeAmber;
    default:
      return styles.badgeNeutral;
  }
}
