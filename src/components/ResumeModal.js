'use client';

import React, { useState } from 'react';
import styles from './ResumeModal.module.css';
import { personalInfo, executiveSummary, skillsData, experienceData, educationAndCertifications } from '../data/portfolioData';

export default function ResumeModal({ isOpen, onClose }) {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  const handleCopyText = () => {
    const text = `
${personalInfo.name} - ${personalInfo.title}
Phone: ${personalInfo.phoneDisplay} | Email: ${personalInfo.email}
Address: ${personalInfo.location}
LinkedIn: ${personalInfo.linkedin}

PROFESSIONAL SUMMARY
${executiveSummary.leadText}
${executiveSummary.paragraphs.join('\n')}

TECHNICAL SKILLS
- Oracle APEX: Interactive Reports/Grids, Dashboards, Dynamic Actions, Collections, Custom Templates, CSS Themes
- Database: Oracle 10g, 11g, 12c, 19c, PL/SQL, SQL, Triggers, Views, Functions, Procedures, Types, Collections
- APIs & Security: RESTful APIs, Oracle Wallet integration, OAuth 2.0, Basic Auth, JSON in PL/SQL
- System Migration: .NET ERP to Oracle APEX, Oracle Forms/Reports 6i/10g to APEX, DB Linking (10g <-> 19c)
- Web & Mobile: JavaScript, HTML5, CSS3, XML, Cordova, Flutter API integration

PROFESSIONAL EXPERIENCE
${experienceData.map(e => `
${e.role} | ${e.company} (${e.period})
${e.highlights.map(h => `- ${h}`).join('\n')}
`).join('\n')}

EDUCATION & CERTIFICATIONS
- BS Computer Science (2016-2020) - Government College University, Faisalabad
- Database Administrator & Data Modelling - Career Institute, Faisalabad
    `.trim();

    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className={styles.modalOverlay} onClick={onClose}>
      <div className={styles.modalContainer} onClick={(e) => e.stopPropagation()}>
        
        {/* Modal Top Actions */}
        <div className={styles.topActionsBar}>
          <div className={styles.actionsLeft}>
            <span className={styles.badgeResume}>VERIFIED CV DOCUMENT</span>
            <span className={styles.fileName}>Usama_Bin_Jafar_Resume.pdf</span>
          </div>

          <div className={styles.actionsRight}>
            <button 
              type="button" 
              className={styles.actionBtn}
              onClick={handleCopyText}
              title="Copy formatted resume text"
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
                <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
              </svg>
              <span>{copied ? 'Copied!' : 'Copy Text'}</span>
            </button>

            <button 
              type="button" 
              className={styles.actionBtn}
              onClick={handlePrint}
              title="Print resume"
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="6 9 6 2 18 2 18 9"></polyline>
                <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"></path>
                <rect x="6" y="14" width="12" height="8"></rect>
              </svg>
              <span>Print</span>
            </button>

            <a 
              href={personalInfo.resumePath}
              download="Usama_Bin_Jafar_Resume.pdf"
              className={`btn btn-primary btn-sm ${styles.downloadBtn}`}
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                <polyline points="7 10 12 15 17 10"></polyline>
                <line x1="12" y1="15" x2="12" y2="3"></line>
              </svg>
              <span>Download PDF</span>
            </a>

            <button 
              type="button" 
              className={styles.closeBtn}
              onClick={onClose}
              aria-label="Close modal"
            >
              ✕
            </button>
          </div>
        </div>

        {/* Paper Document Preview */}
        <div className={styles.documentPaper} id="printable-cv">
          
          {/* Header */}
          <div className={styles.docHeader}>
            <div>
              <h1 className={styles.docName}>{personalInfo.name}</h1>
              <h2 className={styles.docTitle}>ORACLE APEX TEAM LEAD & ORACLE APEX DEVELOPER</h2>
            </div>
            
            <div className={styles.docContacts}>
              <div className={styles.docContactItem}>
                <strong>Phone:</strong> {personalInfo.phoneDisplay}
              </div>
              <div className={styles.docContactItem}>
                <strong>Email:</strong> {personalInfo.email}
              </div>
              <div className={styles.docContactItem}>
                <strong>Address:</strong> Faisalabad / Lahore, Pakistan
              </div>
              <div className={styles.docContactItem}>
                <strong>LinkedIn:</strong> <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer">linkedin.com/in/oracle-apexdeveloper-usama-bin-jafar</a>
              </div>
            </div>
          </div>

          <hr className={styles.docDivider} />

          {/* Professional Summary */}
          <div className={styles.docSection}>
            <h3 className={styles.docSectionHeading}>PROFESSIONAL SUMMARY</h3>
            <p className={styles.docParagraph}>
              Oracle APEX Developer with proven experience in delivering ERP, IMS, and LMS (Laboratory Management Systems) 
              using Oracle APEX and Oracle Database. Lead full application lifecycle including requirement analysis, development, 
              deployment, and performance optimization. Managing development teams, conduct code reviews, and ensure secure, 
              scalable, and high quality solutions aligned with business needs.
            </p>
            <p className={styles.docParagraph}>
              Proven experience in Oracle Forms and Reports 6i and 10g migration to Oracle APEX and ERP migration from .NET to 
              Oracle APEX platforms. Strong expertise in PL/SQL, RESTful API integration, Oracle Wallet configuration, and database tuning. 
              Focused on building secure, high performance, and business driven enterprise applications.
            </p>
          </div>

          {/* Technical Skills */}
          <div className={styles.docSection}>
            <h3 className={styles.docSectionHeading}>TECHNICAL SKILLS</h3>
            <div className={styles.skillsDocGrid}>
              <div><strong>Oracle APEX:</strong> Interactive Reports/Grids, Dashboards, Dynamic Actions, Collections, Custom Templates, CSS Themes</div>
              <div><strong>Database Technologies:</strong> Oracle 10g, 11g, 12c, 19c, PL/SQL, SQL, Collections, Types, Triggers, Views, Functions, Procedures</div>
              <div><strong>APIs & Security:</strong> RESTful APIs, Oracle Wallet integration, OAuth 2.0, Basic Authentication, JSON handling in PL/SQL</div>
              <div><strong>Domain Expertise:</strong> ERP Systems, IMS (Inventory Management Systems), LMS (Laboratory Management Systems)</div>
              <div><strong>System Migration:</strong> .NET ERP to Oracle APEX (database redesign and data conversion), Oracle 6i/10g to APEX, Oracle 10g to 19c database linking</div>
              <div><strong>Programming & Web/Mobile:</strong> JavaScript, HTML, CSS, XML, Cordova-based Oracle APEX applications, Flutter Mobile API integration</div>
              <div><strong>Legacy Modernization:</strong> Oracle Forms and Reports 6i and 10g to Oracle APEX migration</div>
            </div>
          </div>

          {/* Professional Experience */}
          <div className={styles.docSection}>
            <h3 className={styles.docSectionHeading}>PROFESSIONAL EXPERIENCE</h3>

            {experienceData.map((exp) => (
              <div key={exp.id} className={styles.docExpBlock}>
                <div className={styles.docExpHead}>
                  <span className={styles.docExpCompany}>{exp.company} — {exp.location}</span>
                  <span className={styles.docExpPeriod}>{exp.role} | {exp.period}</span>
                </div>
                <ul className={styles.docExpList}>
                  {exp.highlights.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Educational Details & Certifications */}
          <div className={styles.docSection}>
            <h3 className={styles.docSectionHeading}>EDUCATIONAL DETAILS & CERTIFICATIONS</h3>
            
            <div className={styles.docEduBlock}>
              <div className={styles.docExpHead}>
                <span className={styles.docExpCompany}>Government College University, Faisalabad</span>
                <span className={styles.docExpPeriod}>BS Computer Science | 2016 — 2020</span>
              </div>
              <ul className={styles.docExpList}>
                <li>Gained a solid foundation in software engineering and database management systems.</li>
                <li>Developed strong skills in SQL, PL/SQL, and relational database design.</li>
                <li>Built and deployed full-stack web applications during academic projects.</li>
              </ul>
            </div>

            <div className={styles.docEduBlock}>
              <div className={styles.docExpHead}>
                <span className={styles.docExpCompany}>Career Institute, Faisalabad</span>
                <span className={styles.docExpPeriod}>Database Administrator, Data Modelling / Warehousing</span>
              </div>
              <ul className={styles.docExpList}>
                <li>Gained hands-on experience in Oracle Forms, Reports, and database application development.</li>
                <li>Acquired in-depth knowledge of database administration and performance tuning.</li>
                <li>Learned data modelling, normalization, and data warehousing concepts for database design.</li>
                <li>Developed expertise in SQL, PL/SQL, and schema management within Oracle environments.</li>
              </ul>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
