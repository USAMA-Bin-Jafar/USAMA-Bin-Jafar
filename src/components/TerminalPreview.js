'use client';

import React, { useState } from 'react';
import styles from './TerminalPreview.module.css';
import { codeSnippets } from '../data/codeSnippets';

export default function TerminalPreview() {
  const [activeTab, setActiveTab] = useState(0);
  const [copied, setCopied] = useState(false);

  const currentSnippet = codeSnippets[activeTab];

  const handleCopy = () => {
    navigator.clipboard.writeText(currentSnippet.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const lines = currentSnippet.code.split('\n');

  return (
    <div className={styles.terminalContainer}>
      <div className={styles.terminalGlow}></div>
      <div className={styles.terminalWindow}>
        {/* Terminal Header */}
        <div className={styles.terminalHeader}>
          <div className={styles.windowDots}>
            <span className={`${styles.dot} ${styles.dotClose}`}></span>
            <span className={`${styles.dot} ${styles.dotMinimize}`}></span>
            <span className={`${styles.dot} ${styles.dotMaximize}`}></span>
          </div>

          {/* Snippet Tabs */}
          <div className={styles.tabList}>
            {codeSnippets.map((snippet, idx) => (
              <button
                key={snippet.id}
                type="button"
                className={`${styles.tabBtn} ${activeTab === idx ? styles.tabActive : ''}`}
                onClick={() => setActiveTab(idx)}
              >
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                  <polyline points="14 2 14 8 20 8"></polyline>
                </svg>
                <span>{snippet.filename}</span>
              </button>
            ))}
          </div>

          {/* Copy Button */}
          <button 
            type="button" 
            className={styles.copyBtn}
            onClick={handleCopy}
            title="Copy SQL snippet"
          >
            {copied ? (
              <>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#10B981" strokeWidth="2.5">
                  <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
                <span className={styles.copiedText}>Copied!</span>
              </>
            ) : (
              <>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
                  <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
                </svg>
                <span>Copy</span>
              </>
            )}
          </button>
        </div>

        {/* Snippet Meta Bar */}
        <div className={styles.metaBar}>
          <div className={styles.metaTitle}>
            <span className={styles.metaBadge}>ORACLE PL/SQL</span>
            <span className={styles.metaHeading}>{currentSnippet.title}</span>
          </div>
          <span className={styles.metaDescription}>{currentSnippet.description}</span>
        </div>

        {/* Code Content */}
        <div className={styles.codeBody}>
          <pre className={styles.codeBlock}>
            <code>
              {lines.map((line, lineIndex) => (
                <div key={lineIndex} className={styles.codeLine}>
                  <span className={styles.lineNumber}>{lineIndex + 1}</span>
                  <span className={styles.lineContent}>
                    {renderSyntaxHighlight(line)}
                  </span>
                </div>
              ))}
            </code>
          </pre>
        </div>

        {/* Terminal Footer Status */}
        <div className={styles.terminalFooter}>
          <div className={styles.statusItem}>
            <span className={styles.statusLive}></span>
            <span>Oracle 19c Enterprise Engine</span>
          </div>
          <div className={styles.statusStats}>
            <span>UTF-8</span>
            <span>PL/SQL</span>
            <span>APEX 23.x</span>
          </div>
        </div>
      </div>
    </div>
  );
}

// Lightweight syntax highlighting token parser
function renderSyntaxHighlight(line) {
  if (line.trim().startsWith('--')) {
    return <span className={styles.tokenComment}>{line}</span>;
  }

  const keywords = [
    'CREATE', 'OR', 'REPLACE', 'PACKAGE', 'BODY', 'PROCEDURE', 'FUNCTION',
    'IS', 'AS', 'BEGIN', 'END', 'RETURN', 'TABLE', 'OF', 'TYPE', 'IN', 'OUT',
    'NUMBER', 'VARCHAR2', 'CLOB', 'TIMESTAMP', 'NOT', 'NULL', 'PRIMARY', 'KEY',
    'GENERATED', 'ALWAYS', 'IDENTITY', 'CHECK', 'DEFAULT', 'UNIQUE', 'INDEX',
    'TRIGGER', 'BEFORE', 'UPDATE', 'EACH', 'ROW', 'FORALL', 'BULK', 'COLLECT',
    'INTO', 'FOR', 'UPDATE', 'SKIP', 'LOCKED', 'COMMIT', 'ROLLBACK', 'SAVE',
    'EXCEPTIONS', 'EXCEPTION', 'WHEN', 'THEN', 'IF', 'ELSE', 'ELSIF', 'INSERT',
    'SELECT', 'WHERE', 'AND', 'SYSDATE', 'SYSTIMESTAMP'
  ];

  // Regex splitting by words and special characters
  const parts = line.split(/(\b[A-Za-z0-9_#$]+|\s+|[(),;:=<>.'"])/);

  return parts.map((part, i) => {
    const upper = part.toUpperCase();
    if (keywords.includes(upper)) {
      return <span key={i} className={styles.tokenKeyword}>{part}</span>;
    }
    if (/^[0-9]+$/.test(part)) {
      return <span key={i} className={styles.tokenNumber}>{part}</span>;
    }
    if (part.startsWith("'") || part.endsWith("'")) {
      return <span key={i} className={styles.tokenString}>{part}</span>;
    }
    if (part.startsWith('PKG_') || part.startsWith('APEX_') || part.startsWith('LMS_') || part.startsWith('ERP_')) {
      return <span key={i} className={styles.tokenModule}>{part}</span>;
    }
    return part;
  });
}
