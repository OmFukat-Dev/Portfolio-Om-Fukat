import React from 'react';
import { motion } from 'motion/react';
import { ExternalLink, Github, Code, Layout, Database, Brain } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

const projects = [
  {
    title: 'Enterprise AI Knowledge Hub (RAG System)',
    period: '11/2025 - Present',
    description: 'Architected full-stack Retrieval-Augmented Generation system using AWS Bedrock Claude 3.5 Sonnet. Deployed Dockerized FastAPI/PostgreSQL backend with pgvector hybrid search on AWS ECS Fargate.',
    image: 'https://miaoda-site-img.s3cdn.medo.dev/images/KLing_031f25a4-1226-4133-a1c8-e9bd2b170d40.jpg',
    tags: ['AWS Bedrock', 'FastAPI', 'PostgreSQL', 'pgvector', 'React'],
    icon: Brain,
    link: '#',
  },
  {
    title: 'Sanraksha Alert (Women Safety App)',
    period: '11/2024 - Present',
    description: 'Engineered Android app with SOS triggers, GPS, Room database, and foreground services. Implemented secure authentication and emergency contacts.',
    image: 'https://miaoda-site-img.s3cdn.medo.dev/images/KLing_7725a6cc-f99a-4052-8e65-8e0944a0de8a.jpg',
    tags: ['Android', 'Kotlin', 'Room DB', 'GPS', 'SOS'],
    icon: Layout,
    link: '#',
  },
  {
    title: 'Farmer App',
    period: 'Production',
    description: 'Developed PWA for 10,000+ farmers with <1s load times. Implemented Supabase serverless backend with secure file storage.',
    image: 'https://miaoda-conversation-file.s3cdn.medo.dev/user-9vd1llfieeps/conv-9vd2mv4ptpmo/20260225/file-9vfthv3nxyio.png',
    tags: ['PWA', 'Supabase', 'React', 'Storage'],
    link: 'https://app-8k9ebgnvqw3l.appmedo.com/',
    icon: Code,
  },
  {
    title: 'Privacy-First RAG System',
    period: '2025',
    description: 'Engineered local, zero-data-leakage RAG for document querying. Integrated Ollama-hosted Llama 3 models with Streamlit dashboard.',
    image: 'https://miaoda-site-img.s3cdn.medo.dev/images/KLing_d4444bab-f346-4341-87e1-18779131d708.jpg',
    tags: ['Ollama', 'Llama 3', 'Streamlit', 'Local AI'],
    icon: Database,
    link: '#',
  },
  {
    title: 'Real-Time Multi-Modal Emotional State Analyzer',
    period: '2024',
    description: 'Designed fusion model combining CNN, MFCC audio processing, and BERT text embeddings. Created interactive Streamlit web app for real-time analysis.',
    image: 'https://miaoda-site-img.s3cdn.medo.dev/images/KLing_0290f4a9-15e8-4f6f-8c51-44a8e268a86e.jpg',
    tags: ['CNN', 'BERT', 'MFCC', 'PyTorch', 'Streamlit'],
    icon: Brain,
    link: '#',
  },
  {
    title: 'AI Fake Job Detector',
    period: '2024',
    description: 'Built CNN-LSTM-Attention model achieving 87% accuracy. Developed self-learning knowledge base reducing verification time significantly.',
    image: 'https://miaoda-conversation-file.s3cdn.medo.dev/user-9vd1llfieeps/conv-9vd2mv4ptpmo/20260225/file-9vftgjqx9ce8.png',
    tags: ['LSTM', 'Attention', 'TensorFlow', 'NLP'],
    icon: Code,
    link: '#',
  },
  {
    title: 'JobVerification AI',
    period: '2024',
    description: 'Real-time job verification system that scrapes and analyzes 200+ company career pages to ensure job authenticity with 85%+ success rate.',
    image: 'https://miaoda-conversation-file.s3cdn.medo.dev/user-9vd1llfieeps/conv-9vd2mv4ptpmo/20260225/file-9vftgjqx8n40.png',
    tags: ['Web Scraping', 'AI Verification', 'Python', 'React'],
    icon: Code,
    link: '#',
  },
];

export function Projects() {
  return (
    <section id="projects" className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16 space-y-4"
        >
          <h2 className="text-3xl md:text-4xl font-bold gradient-text">Projects Showcase</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            A selection of my most impactful work, ranging from AI systems to mobile applications.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group glass-card rounded-2xl overflow-hidden flex flex-col border border-white/5 hover:border-primary/50 transition-all duration-500 hover:shadow-[0_0_30px_rgba(34,211,238,0.1)]"
            >
              <div className="relative h-56 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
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
                  <Button variant="ghost" size="icon" className="hover:text-primary hover:bg-primary/10">
                    <Github className="w-5 h-5" />
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
