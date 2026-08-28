'use client';

import React, { useState } from 'react';
import styles from './ContactSection.module.css';
import { personalInfo } from '../data/portfolioData';

export default function ContactSection({ onOpenResume }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    projectType: 'Oracle APEX Full Implementation',
    message: ''
  });
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    
    // Construct mailto link
    const subject = encodeURIComponent(`[Portfolio Inquiry] ${formData.projectType} - from ${formData.name}`);
    const body = encodeURIComponent(
      `Hello Usama,\n\nName: ${formData.name}\nEmail: ${formData.email}\nProject Type: ${formData.projectType}\n\nMessage:\n${formData.message}`
    );
    window.open(`mailto:${personalInfo.email}?subject=${subject}&body=${body}`, '_blank');
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personalInfo.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  return (
    <section className="section-wrapper" id="contact">
      <div className="container">
        
        {/* Section Header */}
        <div className="section-header">
          <span className="section-tag">Let's Connect</span>
          <h2 className="section-title">
            Start Your <span className="gradient-text-red">Oracle APEX</span> Project
          </h2>
          <p className="section-subtitle">
            Available for Senior Oracle APEX Developer & Team Lead roles, enterprise consulting, 
            and legacy Forms/.NET migrations.
          </p>
        </div>

        <div className={styles.contactGrid}>
          
          {/* Left Column: Direct Info Cards */}
          <div className={styles.infoCol}>
            
            {/* Contact Details Card */}
            <div className={`glass-panel ${styles.infoCard}`}>
              <h3 className={styles.infoCardTitle}>Direct Contact Channels</h3>
              
              <div className={styles.contactList}>
                
                {/* Email Item */}
                <div className={styles.contactItem}>
                  <div className={styles.iconBox}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                      <polyline points="22,6 12,13 2,6"></polyline>
                    </svg>
                  </div>
                  <div className={styles.itemMeta}>
                    <span className={styles.itemLabel}>Email Address</span>
                    <a href={`mailto:${personalInfo.email}`} className={styles.itemVal}>
                      {personalInfo.email}
                    </a>
                  </div>
                  <button 
                    type="button" 
                    className={styles.copyIconBtn}
                    onClick={handleCopyEmail}
                    title="Copy Email"
                  >
                    {copiedEmail ? '✓ Copied' : 'Copy'}
                  </button>
                </div>

                {/* Phone Item */}
                <div className={styles.contactItem}>
                  <div className={`${styles.iconBox} ${styles.iconBoxGreen}`}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                    </svg>
                  </div>
                  <div className={styles.itemMeta}>
                    <span className={styles.itemLabel}>Phone / WhatsApp</span>
                    <a href={`tel:${personalInfo.phone}`} className={styles.itemVal}>
                      {personalInfo.phoneDisplay}
                    </a>
                  </div>
                </div>

                {/* Location Item */}
                <div className={styles.contactItem}>
                  <div className={`${styles.iconBox} ${styles.iconBoxCyan}`}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                      <circle cx="12" cy="10" r="3"></circle>
                    </svg>
                  </div>
                  <div className={styles.itemMeta}>
                    <span className={styles.itemLabel}>Location</span>
                    <span className={styles.itemVal}>{personalInfo.location}</span>
                  </div>
                </div>

                {/* LinkedIn Item */}
                <div className={styles.contactItem}>
                  <div className={`${styles.iconBox} ${styles.iconBoxBlue}`}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                    </svg>
                  </div>
                  <div className={styles.itemMeta}>
                    <span className={styles.itemLabel}>Professional Network</span>
                    <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className={styles.itemVal}>
                      linkedin.com/in/oracle-apexdeveloper-usama-bin-jafar
                    </a>
                  </div>
                </div>

              </div>

              {/* Resume Shortcut */}
              <div className={styles.resumeBanner}>
                <div>
                  <h4 className={styles.resumeBannerTitle}>Need a printable CV?</h4>
                  <p className={styles.resumeBannerSub}>View full 2-page credentials & project portfolio.</p>
                </div>
                <button 
                  type="button" 
                  className="btn btn-secondary btn-sm"
                  onClick={onOpenResume}
                >
                  View CV
                </button>
              </div>
            </div>

          </div>

          {/* Right Column: Interactive Contact Form */}
          <div className={styles.formCol}>
            <div className={`glass-panel ${styles.formCard}`}>
              <h3 className={styles.formTitle}>Send a Direct Message</h3>
              
              <form onSubmit={handleSubmit} className={styles.form}>
                <div className={styles.formRow}>
                  <div className={styles.formGroup}>
                    <label className={styles.formLabel}>Your Name *</label>
                    <input
                      type="text"
                      name="name"
                      required
                      placeholder="e.g. John Doe / Tech Recruiter"
                      className={styles.formInput}
                      value={formData.name}
                      onChange={handleChange}
                    />
                  </div>
                  <div className={styles.formGroup}>
                    <label className={styles.formLabel}>Your Email *</label>
                    <input
                      type="email"
                      name="email"
                      required
                      placeholder="john@company.com"
                      className={styles.formInput}
                      value={formData.email}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                <div className={styles.formGroup}>
                  <label className={styles.formLabel}>Inquiry / Engagement Type</label>
                  <select
                    name="projectType"
                    className={styles.formSelect}
                    value={formData.projectType}
                    onChange={handleChange}
                  >
                    <option value="Oracle APEX Team Lead Role">Oracle APEX Team Lead / Senior Role</option>
                    <option value="ERP / LMS Implementation">Enterprise ERP / LMS Implementation</option>
                    <option value="Forms 6i/10g to APEX Migration">Oracle Forms 6i/10g to APEX Migration</option>
                    <option value=".NET ERP to Oracle APEX Conversion">.NET ERP to Oracle APEX Conversion</option>
                    <option value="Oracle Wallet & REST API Integration">Oracle Wallet & REST API Integration</option>
                    <option value="Database Performance Tuning">Database & PL/SQL Performance Tuning</option>
                    <option value="General Consultation">General Technical Consultation</option>
                  </select>
                </div>

                <div className={styles.formGroup}>
                  <label className={styles.formLabel}>Project Scope / Message *</label>
                  <textarea
                    name="message"
                    required
                    rows="5"
                    placeholder="Briefly describe your requirements, timeline, or role description..."
                    className={styles.formTextarea}
                    value={formData.message}
                    onChange={handleChange}
                  ></textarea>
                </div>

                <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                  <span>Send Message via Email</span>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <line x1="22" y1="2" x2="11" y2="13"></line>
                    <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
                  </svg>
                </button>

                {submitted && (
                  <div className={styles.successNote}>
                    ✓ Opening your email client with pre-formatted message details. Thank you!
                  </div>
                )}
              </form>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
