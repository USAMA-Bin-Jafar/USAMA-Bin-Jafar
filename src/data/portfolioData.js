export const personalInfo = {
  name: "Usama Bin Jafar",
  title: "Oracle APEX Team Lead & Database Specialist",
  tagline: "Architecting Enterprise ERPs, PL/SQL Engines & Next-Gen Database Solutions",
  status: "Available for Senior Roles & Enterprise Consulting",
  location: "Faisalabad / Lahore / Islamabad, Pakistan",
  email: "usamabinjafar.apex@gmail.com",
  phone: "+92 301 7293141",
  phoneDisplay: "0301 729 3141",
  linkedin: "https://www.linkedin.com/in/oracle-apexdeveloper-usama-bin-jafar/",
  github: "https://github.com/usamabinjafar",
  resumePath: "/Usama_Bin_Jafar_Resume.pdf",
  yearsOfExperience: "3+",
  completedModules: "15+",
  successfulMigrations: "100%",
  apiIntegrations: "10+",
};

export const executiveSummary = {
  leadText: "Oracle APEX Developer & Team Lead with proven experience delivering ERP, IMS, and LMS (Laboratory Management Systems) powered by Oracle Database.",
  paragraphs: [
    "Proven track record leading full application lifecycles including requirement analysis, high-throughput schema design, secure deployment, and performance optimization.",
    "Specialized in modernizing legacy Oracle Forms & Reports (6i and 10g) into responsive Oracle APEX applications, as well as migrating heavy .NET ERP frameworks to scalable Oracle APEX architectures.",
    "Deep expertise in complex PL/SQL engineering, Oracle Wallet HTTPS configurations, RESTful APIs, batch transaction tuning using Collections & Types, and bridging Oracle APEX with Flutter and Cordova mobile platforms."
  ],
  corePillars: [
    {
      icon: "database",
      title: "Enterprise Database Tuning",
      desc: "Deep PL/SQL package development, triggers, collections, execution plan optimization, and Oracle 10g to 19c cross-database linking."
    },
    {
      icon: "apex",
      title: "Oracle APEX Engineering",
      desc: "Interactive Grids, custom UI/UX CSS themes, Dynamic Actions, REST Data Sources, and role-based enterprise portals."
    },
    {
      icon: "migration",
      title: "Legacy Modernization",
      desc: "Complete transformation of Oracle Forms 6i/10g and legacy .NET ERPs into modern, web-standard APEX systems."
    },
    {
      icon: "security",
      title: "Secured APIs & Mobile Sync",
      desc: "Oracle Wallet SSL integration, OAuth 2.0 / Basic Auth REST services, and seamless real-time Flutter/Cordova data sync."
    }
  ]
};

export const skillsData = {
  categories: [
    {
      id: "all",
      name: "All Technologies"
    },
    {
      id: "apex",
      name: "Oracle APEX Ecosystem"
    },
    {
      id: "database",
      name: "Database & PL/SQL"
    },
    {
      id: "api-security",
      name: "APIs & Security"
    },
    {
      id: "migration",
      name: "Modernization & Migration"
    },
    {
      id: "web-mobile",
      name: "Web & Mobile Hybrid"
    }
  ],
  skills: [
    {
      name: "Oracle APEX (19.x - 23.x+)",
      category: "apex",
      level: 98,
      experience: "3+ Years",
      highlight: "Interactive Reports/Grids, Dynamic Actions, Collections, Page Designer, Custom Plugins",
      badge: "Core Mastery"
    },
    {
      name: "PL/SQL Engineering & Optimization",
      category: "database",
      level: 95,
      experience: "3+ Years",
      highlight: "Packages, Triggers, Views, Functions, Stored Procedures, Collections, Records, Cursor Optimization",
      badge: "Expert"
    },
    {
      name: "Oracle Database (10g, 11g, 12c, 19c)",
      category: "database",
      level: 94,
      experience: "3+ Years",
      highlight: "Schema Design, Indexing Strategies, Execution Plans, DB Links, Performance Tuning",
      badge: "Advanced"
    },
    {
      name: "RESTful Web Services & ORDS",
      category: "api-security",
      level: 92,
      experience: "2+ Years",
      highlight: "REST Endpoints, JSON handling via APEX_JSON & PL/SQL, OAuth 2.0, Web Credentials",
      badge: "Production Tested"
    },
    {
      name: "Oracle Wallet & SSL Configuration",
      category: "api-security",
      level: 90,
      experience: "2+ Years",
      highlight: "HTTPS Certificates, UTL_HTTP integration, Secure API handshakes, Finance/Attendance APIs",
      badge: "Security Specialized"
    },
    {
      name: "Oracle Forms & Reports 6i/10g Migration",
      category: "migration",
      level: 96,
      experience: "2.5+ Years",
      highlight: "Form logic reverse-engineering, trigger conversion to PL/SQL, Print-ready JS/HTML reports",
      badge: "Specialist"
    },
    {
      name: ".NET ERP to Oracle APEX Conversion",
      category: "migration",
      level: 92,
      experience: "2+ Years",
      highlight: "Relational schema restructuring, legacy data extraction, data cleansing & batch loading",
      badge: "Proven Success"
    },
    {
      name: "Custom APEX Templates & CSS Themes",
      category: "apex",
      level: 90,
      experience: "3+ Years",
      highlight: "Universal Theme tailoring, modern CSS3 animations, glassmorphism, responsive dashboards",
      badge: "Modern UI/UX"
    },
    {
      name: "Mobile Integration (Flutter & Cordova)",
      category: "web-mobile",
      level: 88,
      experience: "2+ Years",
      highlight: "Cordova-wrapped APEX apps, real-time Flutter REST API connectivity, offline storage",
      badge: "Hybrid Mobile"
    },
    {
      name: "Apache Tomcat & Web Server Config",
      category: "api-security",
      level: 86,
      experience: "2+ Years",
      highlight: "ORDS standalone/Tomcat deployment, URL rewriting/shortening, reverse proxy setup",
      badge: "DevOps / Infra"
    },
    {
      name: "Frontend Stack (JavaScript, HTML5, CSS3, XML)",
      category: "web-mobile",
      level: 88,
      experience: "3+ Years",
      highlight: "DOM manipulation in Dynamic Actions, AJAX callbacks, JSON payload crafting, custom JS charts",
      badge: "Full-Stack Aware"
    },
    {
      name: "ERP & Laboratory Domain Engineering",
      category: "migration",
      level: 95,
      experience: "3+ Years",
      highlight: "HRMS, Sales & Invoicing, Purchase, Inventory Management (IMS), Laboratory Management (LMS)",
      badge: "Domain Authority"
    }
  ]
};

export const caseStudies = [
  {
    id: "net-to-apex-erp",
    title: "Full-Scale Enterprise ERP Migration (.NET to Oracle APEX)",
    subtitle: "Complete Database Redesign & Transaction Engine Modernization on Oracle 19c",
    category: "Enterprise ERP & Modernization",
    status: "Production Live",
    clientType: "Industrial Enterprise",
    metrics: [
      { label: "Data Integrity", value: "100%" },
      { label: "Core Modules", value: "4 (HR, Sales, Purchase, Inventory)" },
      { label: "Batch Performance", value: "3.5x Faster" }
    ],
    overview: "Spearheaded the complete modernization of an outdated, monolithic .NET ERP application. Redesigned legacy relational structures into normalized Oracle 19c schemas and rebuilt all transactional modules natively in Oracle APEX.",
    challenges: [
      "Complex legacy data structures in SQL Server / .NET with inconsistent historical transactions.",
      "High volume concurrent updates across inventory, purchasing, and sales ledgers.",
      "Zero tolerance for business disruption during transition phase."
    ],
    solutions: [
      "Engineered automated PL/SQL migration scripts with extensive validation checks and error logging tables.",
      "Leveraged Oracle Collections & custom PL/SQL Types to handle high-volume batch processing without locking rows.",
      "Implemented Interactive Grids with Dynamic Actions for spreadsheet-like rapid data entry for sales and warehouse teams.",
      "Configured robust audit trails and automated ledger reconciliation."
    ],
    techStack: ["Oracle APEX", "Oracle 19c", "PL/SQL Collections", "Interactive Grids", "Dynamic Actions", "Data Conversion"]
  },
  {
    id: "clinical-lms",
    title: "Clinical Laboratory Management System (LMS)",
    subtitle: "High-Precision Specimen Tracking, Test Validation & Automated Reporting",
    category: "Healthcare & Laboratory",
    status: "Production Live",
    clientType: "Diagnostic Center & Clinical Labs",
    metrics: [
      { label: "Turnaround Time", value: "-45%" },
      { label: "Test Accuracy", value: "99.9%" },
      { label: "Automated Reports", value: "Instant PDF / Web" }
    ],
    overview: "Designed and implemented an end-to-end Laboratory Management System (LMS) catering to multi-department diagnostic workflows from patient registration and specimen collection to automated result generation and verification.",
    challenges: [
      "Complex dependency matrices between specimen types, test parameters, reference ranges, and doctor sign-offs.",
      "Need for rapid barcode/specimen scanning and quick result entry with zero input latency.",
      "Print-ready clinical report formatting compliant with medical standards."
    ],
    solutions: [
      "Built dynamic test parameter engines using normalized PL/SQL tables capable of evaluating age/gender reference ranges on the fly.",
      "Developed high-speed APEX entry forms with keyboard shortcuts and instant validation.",
      "Integrated HTML5 / CSS print templates for instant, clean clinical report generation with barcode validation.",
      "Implemented role-based dashboards separating Lab Technicians, Pathologists, and Billing Staff."
    ],
    techStack: ["Oracle APEX", "PL/SQL Packages", "HTML5/CSS Print Engine", "Barcode Integration", "Security Roles"]
  },
  {
    id: "oracle-wallet-api-gateway",
    title: "Oracle Wallet Secured API Gateway & Mobile Sync",
    subtitle: "Real-Time Biometric Attendance & Financial Transaction Gateway with Flutter Integration",
    category: "APIs & Security Infrastructure",
    status: "Production Live",
    clientType: "Corporate & Finance",
    metrics: [
      { label: "Security Level", value: "Enterprise SSL / OAuth" },
      { label: "Latency", value: "<180ms" },
      { label: "Mobile Sync", value: "Real-time Bi-directional" }
    ],
    overview: "Architected a high-security API integration layer using Oracle Wallet to enable secure outbound HTTPS communication from Oracle Database to third-party financial institutions and mobile biometric systems.",
    challenges: [
      "Securing outbound UTL_HTTP calls from within PL/SQL to external HTTPS endpoints without plaintext credentials.",
      "Syncing high-frequency biometric attendance punch logs in real time with mobile devices.",
      "Handling JSON payloads with nested arrays and transaction validation in PL/SQL."
    ],
    solutions: [
      "Configured Oracle Wallet with trusted root CA certificates and automated wallet credentials management.",
      "Built RESTful micro-endpoints using ORDS and `APEX_WEB_SERVICE` package for robust API consumption.",
      "Integrated bidirectional REST APIs consumed directly by native Flutter mobile applications.",
      "Applied JSON schema validation inside database triggers for cryptographic checksum verification."
    ],
    techStack: ["Oracle Wallet", "UTL_HTTP", "APEX_WEB_SERVICE", "ORDS", "OAuth 2.0", "Flutter REST Sync", "JSON PL/SQL"]
  },
  {
    id: "legacy-forms-modernization",
    title: "Legacy Modernization: Oracle Forms 6i/10g to APEX",
    subtitle: "Converting Legacy Client-Server Desktop Apps to Responsive Web Portals",
    category: "Modernization & Architecture",
    status: "Completed",
    clientType: "Manufacturing & Distribution",
    metrics: [
      { label: "Forms Converted", value: "40+ Forms & Reports" },
      { label: "Accessibility", value: "Any Browser / Device" },
      { label: "Maintenance Cost", value: "-60%" }
    ],
    overview: "Led the migration of legacy Oracle Forms and Reports (6i & 10g) systems into cloud-ready, responsive Oracle APEX applications, eliminating client runtime dependencies.",
    challenges: [
      "Heavy business logic embedded inside Forms triggers (WHEN-VALIDATE-ITEM, POST-QUERY, ON-INSERT).",
      "Reports 6i output required exact pixel-perfect tabular print layouts.",
      "User resistance to interface changes after years of desktop shortcut workflows."
    ],
    solutions: [
      "Extracted and refactored Form triggers into modular backend PL/SQL database packages.",
      "Replicated complex tabular report outputs using modern HTML/JS print engines with custom CSS stylesheets.",
      "Crafted custom Universal Theme styles preserving familiar keyboard workflows for existing users.",
      "Optimized query plans to achieve instantaneous page loads over standard browser connections."
    ],
    techStack: ["Oracle Forms 6i/10g", "Oracle APEX", "PL/SQL Package Refactoring", "Custom CSS", "JS Print Engines"]
  },
  {
    id: "cordova-hybrid-mobile",
    title: "Cordova-Based Mobile APEX Field Operations App",
    subtitle: "Packaging Oracle APEX for Mobile Device Hardware & Field Accessibility",
    category: "Mobile & Hybrid Web",
    status: "Production Live",
    clientType: "Logistics & Field Services",
    metrics: [
      { label: "Deployment", value: "Android APK" },
      { label: "Hardware Sync", value: "Camera / GPS" },
      { label: "Offline Cache", value: "Enabled" }
    ],
    overview: "Engineered Apache Cordova hybrid mobile wrappers around Oracle APEX applications to provide field agents with mobile capabilities including camera scanning and geolocation capture directly updating Oracle DB.",
    challenges: [
      "Integrating native hardware APIs (Camera, GPS) directly with APEX session state.",
      "Handling intermittent field network connectivity without losing unsaved form input."
    ],
    solutions: [
      "Implemented Cordova JavaScript bridges passing device telemetry directly into APEX Dynamic Actions.",
      "Designed mobile-first CSS media queries tailored for smartphone screens.",
      "Configured session token persistence and lightweight background sync."
    ],
    techStack: ["Apache Cordova", "Oracle APEX", "JavaScript Bridge", "Mobile CSS", "REST Sync"]
  },
  {
    id: "accounts-insurance-module",
    title: "Accounts, Insurance & Automated Financial Reporting",
    subtitle: "Multi-Ledger Accounting, Policy Management & Regulatory Audit Tracking",
    category: "Financial Systems",
    status: "Production Live",
    clientType: "Insurance & Corporate Services",
    metrics: [
      { label: "Audit Readiness", value: "100% Traceable" },
      { label: "Ledger Speed", value: "Sub-second Generation" },
      { label: "Compliance", value: "Standard Financial GAAP" }
    ],
    overview: "Architected comprehensive Accounts and Insurance Management Modules featuring automated premium calculations, policy renewal reminders, multi-currency ledger tracking, and executive drill-down reports.",
    challenges: [
      "Complex premium rate calculation matrices with dynamic risk multipliers.",
      "Strict financial audit compliance requiring tamper-evident historical logging."
    ],
    solutions: [
      "Built deterministic PL/SQL calculation functions with sub-millisecond execution.",
      "Engineered automated daily batch jobs for policy renewal notifications and ledger closing.",
      "Designed interactive APEX executive dashboards with drill-down charts from company-wide summaries down to individual journal vouchers."
    ],
    techStack: ["Oracle APEX", "Oracle 19c", "PL/SQL Financial Engines", "Interactive Dashboards", "Audit Triggers"]
  }
];

export const experienceData = [
  {
    id: "united-software",
    role: "Oracle APEX Team Lead",
    company: "United Software and Technologies International",
    location: "Lahore, Pakistan",
    period: "April 2024 — Present",
    current: true,
    highlights: [
      "Lead enterprise application development lifecycle, managing cross-functional developer teams, conducting rigorous code reviews, and enforcing architectural standards.",
      "Architected and deployed full-scale .NET ERP migration into Oracle APEX, redesigning database schemas and migrating live business data without operational downtime.",
      "Engineered high-security RESTful APIs with Oracle Wallet integration for biometric attendance, payroll, and banking/finance systems.",
      "Implemented real-time bidirectional API integrations bridging Oracle APEX backend with Flutter mobile applications.",
      "Configured Apache Tomcat reverse proxy servers for secure URL shortening, SSL termination, and optimized client access.",
      "Linked Oracle 10g and 19c database instances via DB Links to ensure seamless backward compatibility and multi-database data synchronization.",
      "Developed Accounts, Insurance, HR, Sales, Purchase, and Inventory modules with automated audit tracking and high-throughput PL/SQL Collections.",
      "Designed and implemented full Clinical Laboratory Management System (LMS) handling test management, specimen tracking, and automated reporting."
    ],
    skills: ["Oracle APEX", "Team Leadership", "Oracle 19c", "PL/SQL Collections", "Oracle Wallet", "Flutter APIs", "ERP Migration", "Tomcat Config", "DB Links"]
  },
  {
    id: "good-tech",
    role: "Oracle APEX Developer",
    company: "Good Tech (Software House)",
    location: "Islamabad, Pakistan",
    period: "February 2023 — April 2024",
    current: false,
    highlights: [
      "Designed and deployed comprehensive analytical dashboards and Interactive Reports for HRMS, Inventory Management, and Financial modules.",
      "Authored, tuned, and optimized high-complexity PL/SQL packages, stored procedures, database triggers, views, and materialized views.",
      "Managed production bug triaging, issue resolution, and system performance monitoring across enterprise client installations.",
      "Enhanced database throughput by rewriting inefficient queries, restructuring indexes, and analyzing Oracle Cost-Based Optimizer (CBO) execution plans."
    ],
    skills: ["Oracle APEX", "PL/SQL Packages", "Performance Tuning", "CBO Query Optimization", "HR & Inventory Dashboards", "Interactive Grids"]
  },
  {
    id: "loop-tech",
    role: "Junior Oracle Developer",
    company: "Loop Tech (Software House)",
    location: "Faisalabad, Pakistan",
    period: "September 2022 — February 2023",
    current: false,
    highlights: [
      "Migrated legacy Oracle Forms and Reports (6i and 10g) systems into clean, modern Oracle APEX web applications.",
      "Engineered print-ready HTML/JavaScript report layouts replacing legacy Oracle Reports 6i outputs.",
      "Applied structured Project Lifecycle methodologies from requirements gathering to user acceptance testing (UAT).",
      "Delivered tailored client enhancements through proactive code refactoring and iterative feature deployment."
    ],
    skills: ["Oracle Forms 6i/10g", "Oracle APEX", "PL/SQL", "HTML/JS Reports", "Software Development Lifecycle (SDLC)"]
  }
];

export const educationAndCertifications = {
  education: [
    {
      degree: "Bachelor of Science in Computer Science (BS CS)",
      institution: "Government College University, Faisalabad (GCUF)",
      period: "2016 — 2020",
      description: "Comprehensive foundation in Software Engineering, Relational Database Management Systems (RDBMS), Data Structures, Algorithms, and Object-Oriented Software Design.",
      keyFocus: ["Database Systems", "Advanced SQL/PLSQL", "Software Architecture", "Web Application Development"]
    }
  ],
  certifications: [
    {
      title: "Database Administrator (DBA)",
      institution: "Career Institute, Faisalabad",
      description: "Hands-on professional training in Oracle Database Administration, instance architecture, storage structures, security management, backup and recovery procedures, and performance tuning.",
      tags: ["Oracle DBA", "Backup & Recovery", "Security", "Instance Management"]
    },
    {
      title: "Data Modelling, Warehousing & Database Administration",
      institution: "Career Institute, Faisalabad",
      description: "Specialized in dimensional modelling, entity-relationship diagrams (ERD), database normalization (1NF through 3NF/BCNF), ETL concept design, and schema optimization within enterprise Oracle environments.",
      tags: ["Data Modelling", "Normalization", "Data Warehousing", "Schema Design"]
    }
  ]
};

export const architectureInsights = [
  {
    id: "apex-tier",
    title: "3-Tier Enterprise APEX Architecture",
    badge: "Architecture Strategy",
    description: "How modern Oracle APEX powers sub-second web and mobile interfaces backed by enterprise-grade database security.",
    flow: [
      { step: "1. Client Layer", detail: "Responsive Web Browser, Flutter Mobile App, or Cordova Hybrid communicating over secure HTTPS." },
      { step: "2. Mid-Tier (Tomcat / ORDS)", detail: "Apache Tomcat reverse proxy with URL shortening and ORDS handling REST endpoints and connection pooling." },
      { step: "3. Database Engine (Oracle 19c)", detail: "PL/SQL execution engine running close to data with zero network latency between business logic and storage." },
      { step: "4. External Integration Layer", detail: "Oracle Wallet SSL certificate store enabling encrypted outbound UTL_HTTP calls to banking & attendance systems." }
    ]
  },
  {
    id: "migration-pipeline",
    title: "Legacy-to-APEX Modernization Pipeline",
    badge: "Modernization Methodology",
    description: "A battle-tested 4-phase methodology ensuring 100% data integrity when migrating Forms 6i/10g or .NET systems.",
    flow: [
      { step: "Phase 1: Reverse Engineering", detail: "Audit existing trigger logic, validation rules, tabular reports, and relational dependencies." },
      { step: "Phase 2: Schema Normalization", detail: "Redesign legacy tables into 3NF Oracle 19c schema with optimized primary/foreign keys and sequence generation." },
      { step: "Phase 3: Logic Migration to PL/SQL", detail: "Refactor UI-embedded code into clean backend packages, utilizing Collections and Types for batch jobs." },
      { step: "Phase 4: APEX Interface & UAT", detail: "Build responsive Interactive Grids with custom CSS theme, test with live business scenarios, and deploy." }
    ]
  }
];
