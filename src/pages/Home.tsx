import React from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Hero } from '@/components/portfolio/Hero';
import { About } from '@/components/portfolio/About';
import { Education } from '@/components/portfolio/Education';
import { Projects } from '@/components/portfolio/Projects';
import { Certifications } from '@/components/portfolio/Certifications';
import { GithubStats } from '@/components/portfolio/GithubStats';
import { Skills } from '@/components/portfolio/Skills';
import { Interests } from '@/components/portfolio/Interests';
import { Contact } from '@/components/portfolio/Contact';
import { Footer } from '@/components/layout/Footer';

export default function Home() {
  return (
    <div className="relative min-h-screen bg-background text-foreground scroll-smooth">
      <Navbar />
      
      <main className="relative z-0">
        <Hero />
        <About />
        <Education />
        <Projects />
        <Certifications />
        <GithubStats />
        <Skills />
        <Interests />
        <Contact />
      </main>

      <Footer />

      {/* Persistent Decorative Elements */}
      <div className="fixed inset-0 pointer-events-none z-[-1] overflow-hidden opacity-10">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary/20 rounded-full blur-[150px] -translate-y-1/2 translate-x-1/3" />
        <div className="absolute bottom-0 left-0 w-[800px] h-[800px] bg-secondary/20 rounded-full blur-[150px] translate-y-1/2 -translate-x-1/3" />
      </div>
    </div>
  );
}
