import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ExternalLink, Github, Code, Layout, Database, Brain } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';

const filters = ['All', 'Frontend', 'Backend', 'AI/ML', 'Mobile', 'Fullstack'] as const;
type ProjectFilter = (typeof filters)[number];

const projects = [
  {
    title: 'Enterprise AI Knowledge Q&A System',
    period: '2025',
    description: 'Built a local-first Enterprise AI Knowledge Hub (FastAPI + Streamlit) with RAG using Qdrant, BAAI embeddings, CrossEncoder reranking, and Ollama for private document Q&A. Improved system reliability with robust fallbacks (OCR/file parsing, reranker/vector-store, GPU-to-CPU) and regression tests across ingestion, chunking, and retrieval.',
    image: '/images/projects/ai-knowledge.jpg',
    icon: Database,
    github: 'https://github.com/OmFukat-Dev',
    link: '#',
    categories: ['AI/ML', 'Backend', 'Fullstack'],
  },
  {
    title: 'Cras Automotive Services Website',
    period: 'Live Demo',
    description: 'Designed a responsive multi-page automotive services website with reusable UI sections, smooth scrolling, mobile navigation, and client-side form validation. Optimized assets for performance and consistent UX.',
    image: '/images/projects/cras-automotive.png',
    icon: Layout,
    link: '#',
    github: 'https://github.com/OmFukat-Dev',
    categories: ['Frontend'],
  },
  {
    title: 'Farmer App',
    period: 'Production',
    description: 'Developed a PWA for 10,000+ farmers connecting them to markets and agricultural data, achieving <1s load times through Vite code splitting, lazy loading, and offline capabilities. Implemented Supabase serverless backend with complex data relationships, secure file storage (image compression), and Edge Functions for external API integrations; optimized for mobile touch controls.',
    image: '/images/projects/farmer-pwa.avif',
    link: 'https://app-8k9ebgnvqw3l.appmedo.com/',
    icon: Code,
    github: 'https://github.com/OmFukat-Dev',
    categories: ['Frontend', 'Backend', 'Fullstack'],
  },
  {
    title: 'Sanraksha Alert',
    period: '11/2024 - Present',
    description: 'Built an Android emergency-safety app in Kotlin with Room, coroutines, and a foreground monitoring service that supports manual SOS plus shake/voice/sound triggers to send location-based SMS alerts and initiate emergency calls. Implemented end-to-end user flows (login/profile/contacts/settings), privacy-focused controls (screenshot blocking, SOS confirmation), and a responsive dashboard UI with configurable safety automation.',
    image: '/images/projects/sanraksha-alert.jpg',
    icon: Layout,
    link: '#',
    github: 'https://github.com/OmFukat-Dev',
    categories: ['Mobile', 'Fullstack'],
  },
  {
    title: 'Fraud Detection System',
    period: '03/2026 - Present',
    description: 'Built a Spring Boot backend for fraud analysis with REST APIs and MySQL persistence. Added rule + ML hybrid scoring, Kafka-driven async alerts, JWT auth, Redis velocity checks, and Prometheus/Grafana monitoring.',
    image: '/images/projects/fraud-detection-system.jpg',
    icon: Database,
    link: '#',
    github: 'https://github.com/OmFukat-Dev',
    categories: ['Backend', 'AI/ML', 'Fullstack'],
  },
  {
    title: 'Real-Time Multi-Modal Emotional State Analyzer',
    period: '2024',
    description: 'Designed fusion model combining CNN, MFCC audio processing, and BERT text embeddings. Created interactive Streamlit web app for real-time analysis.',
    image: '/images/projects/emotionstateanalyzer.png',
    icon: Brain,
    link: '#',
    github: 'https://github.com/OmFukat-Dev',
    categories: ['AI/ML', 'Frontend'],
  },
  {
    title: 'AI Fake Job Detector',
    period: '2024',
    description: 'Built CNN-LSTM-Attention model achieving 87% accuracy. Developed self-learning knowledge base reducing verification time significantly.',
    image: '/images/projects/fake-job-detector.jpg',
    icon: Code,
    link: '#',
    github: 'https://github.com/OmFukat-Dev',
    categories: ['AI/ML', 'Backend'],
  }
];

export function Projects() {
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>('All');
  const filteredProjects = useMemo(() => {
    if (activeFilter === 'All') {
      return projects;
    }
    return projects.filter((project) => project.categories.includes(activeFilter));
  }, [activeFilter]);

  return (
    <section id="projects" className="py-24 bg-background section-glow">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-14 space-y-4 text-center"
        >
          <h2 className="text-4xl md:text-5xl font-bold leading-tight">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="text-muted-foreground max-w-3xl mx-auto">
            Check out some of my best work, ranging from software systems to mobile applications and AI solutions.
          </p>
        </motion.div>

        <div className="flex flex-col items-center gap-8">
          <Tabs value={activeFilter} onValueChange={(value) => setActiveFilter(value as ProjectFilter)}>
            <TabsList className="flex w-full flex-wrap items-center gap-4 bg-transparent p-0 shadow-none">
              {filters.map((filter) => (
                <TabsTrigger
                  key={filter}
                  value={filter}
                  className="rounded-full px-6 py-2.5 text-sm font-semibold tracking-wide text-muted-foreground border border-white/10 bg-transparent transition-all duration-300 hover:text-foreground hover:border-white/30 data-[state=active]:bg-gradient-to-r data-[state=active]:from-primary data-[state=active]:to-secondary data-[state=active]:text-primary-foreground data-[state=active]:shadow-[0_10px_22px_rgba(34,211,238,0.35)]"
                >
                  {filter}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full">
            <AnimatePresence mode="wait">
              {filteredProjects.map((project, index) => (
                <motion.div
                  key={project.title}
                  initial={{ opacity: 0, y: 16, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 16, scale: 0.98 }}
                  transition={{ duration: 0.35, ease: 'easeOut', delay: index * 0.04 }}
                  className="group glass-card card-hover rounded-2xl overflow-hidden flex flex-col border border-white/5 hover:border-primary/50 transition-all duration-500 hover:shadow-[0_0_30px_rgba(34,211,238,0.1)]"
                >
                  <div className="relative h-56 overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.title}
                      loading="lazy"
                      decoding="async"
                      className={`w-full h-full ${project.imageFit === 'contain' ? 'object-contain p-6' : 'object-cover'} transition-transform duration-700 group-hover:scale-110`}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent opacity-60" />
                    <div className="absolute bottom-4 left-4">
                      <Badge className="bg-primary/20 text-primary border-primary/20 backdrop-blur-md">
                        {project.period}
                      </Badge>
                    </div>
                    <div className="absolute top-4 right-4 p-2 rounded-full glass-card border-primary/30">
                      <project.icon className="w-5 h-5 text-primary" />
                    </div>
                  </div>

                  <div className="p-6 flex flex-1 flex-col space-y-4">
                    <div className="flex flex-wrap gap-2">
                      {project.categories.map((category) => (
                        <Badge key={category} variant="secondary" className="bg-muted text-foreground/80">
                          {category}
                        </Badge>
                      ))}
                    </div>
                    <h3 className="text-xl font-bold group-hover:text-primary transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed flex-1">
                      {project.description}
                    </p>

                    <div className="flex items-center gap-4 pt-4 mt-auto">
                      <Button variant="outline" size="sm" asChild className="flex-1 hover:bg-primary/10 border-border group/btn">
                        <a href={project.link} target="_blank" rel="noopener noreferrer">
                          <ExternalLink className="w-4 h-4 mr-2 group-hover/btn:scale-110 transition-transform" />
                          View Demo
                        </a>
                      </Button>
                      {project.github && (
                        <Button variant="ghost" size="icon" className="hover:text-primary hover:bg-primary/10" asChild>
                          <a href={project.github} target="_blank" rel="noopener noreferrer" aria-label="View GitHub repository">
                            <Github className="w-5 h-5" />
                          </a>
                        </Button>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
