'use client';

import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import StatsOverview from '../components/StatsOverview';
import SkillsMatrix from '../components/SkillsMatrix';
import ProjectsShowcase from '../components/ProjectsShowcase';
import ArchitectureExplorer from '../components/ArchitectureExplorer';
import ExperienceTimeline from '../components/ExperienceTimeline';
import EducationCertifications from '../components/EducationCertifications';
import ContactSection from '../components/ContactSection';
import Footer from '../components/Footer';
import ResumeModal from '../components/ResumeModal';

export default function Home() {
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  return (
    <main>
      {/* Navigation */}
      <Navbar onOpenResume={() => setIsResumeOpen(true)} />

      {/* Hero with Terminal Artifact */}
      <Hero onOpenResume={() => setIsResumeOpen(true)} />

      {/* Executive Summary & 4 Pillars */}
      <StatsOverview />

      {/* Technical Skills Matrix */}
      <SkillsMatrix />

      {/* Enterprise Projects & Case Studies */}
      <ProjectsShowcase />

      {/* Architecture & Migration Pipelines */}
      <ArchitectureExplorer />

      {/* Experience Timeline */}
      <ExperienceTimeline />

      {/* Academic & Certifications */}
      <EducationCertifications />

      {/* Contact & Inquiry Hub */}
      <ContactSection onOpenResume={() => setIsResumeOpen(true)} />

      {/* Footer */}
      <Footer onOpenResume={() => setIsResumeOpen(true)} />

      {/* Full Resume Modal */}
      <ResumeModal 
        isOpen={isResumeOpen} 
        onClose={() => setIsResumeOpen(false)} 
      />
    </main>
  );
}
