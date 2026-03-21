import React from 'react';
import { motion } from 'motion/react';
import { Github, Mail, Phone, MapPin, ExternalLink, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden bg-background">
      {/* Background Effects */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[120px] animate-pulse pulse-orb" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/20 rounded-full blur-[120px] animate-pulse-slow pulse-orb" />
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-6"
        >
          <div className="inline-block px-4 py-1.5 rounded-full border border-primary/20 bg-primary/10 text-primary text-sm font-semibold mb-4 tracking-wider uppercase animate-bounce-subtle">
            Full-Stack Software Engineer
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight">
            Hi, I'm <span className="gradient-text">Om Fukat</span>
          </h1>
          
          <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-xl">
            Building scalable web applications, AI-driven RAG systems, and deep learning models. 
            Passionate about system design and cloud-native solutions.
          </p>

          <div className="flex flex-wrap gap-4 pt-4">
            <Button size="lg" className="gaming-gradient hover:opacity-90 shadow-lg shadow-primary/20 group" asChild>
              <a href="#projects">
                View Projects
                <ExternalLink className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
            </Button>
            <Button size="lg" variant="outline" className="border-border hover:bg-muted group" asChild>
              <a href="#contact">
                Contact Me
                <Mail className="ml-2 w-4 h-4 group-hover:scale-110 transition-transform" />
              </a>
            </Button>
          </div>

          <div className="flex items-center gap-6 pt-8 text-muted-foreground">
            <a href="https://github.com/OmFukat-Dev" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors flex items-center gap-2">
              <Github className="w-5 h-5" />
              <span>GitHub</span>
            </a>
            <div className="flex items-center gap-2">
              <MapPin className="w-5 h-5" />
              <span>Nagpur, Maharashtra</span>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative hidden md:block"
        >
          {/* Decorative Rings */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="absolute w-[110%] h-[110%] rounded-full border-2 border-dashed border-primary/20 animate-spin-slow" style={{ animationDuration: '20s' }} />
            <div className="absolute w-[120%] h-[120%] rounded-full border border-secondary/10" />
            <div className="absolute w-[130%] h-[130%] rounded-full border border-accent/10" />
          </div>

          {/* Orbiting Dots */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
            className="absolute inset-0 w-full h-full"
          >
            <div className="absolute top-0 left-1/2 w-3 h-3 -ml-1.5 -mt-1.5 rounded-full bg-primary shadow-[0_0_10px_rgba(34,211,238,0.8)]" />
            <div className="absolute bottom-0 left-1/2 w-3 h-3 -ml-1.5 -mb-1.5 rounded-full bg-secondary shadow-[0_0_10px_rgba(167,139,250,0.8)]" />
          </motion.div>

          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="absolute inset-0 w-full h-full"
          >
            <div className="absolute top-1/2 right-0 w-2 h-2 -mr-1 -mt-1 rounded-full bg-accent shadow-[0_0_8px_rgba(236,72,153,0.8)]" />
            <div className="absolute top-1/2 left-0 w-2 h-2 -ml-1 -mt-1 rounded-full bg-primary/60 shadow-[0_0_8px_rgba(34,211,238,0.6)]" />
          </motion.div>

          {/* Corner Accents */}
          <div className="absolute -top-4 -left-4 w-8 h-8 border-t-2 border-l-2 border-primary rounded-tl-lg" />
          <div className="absolute -top-4 -right-4 w-8 h-8 border-t-2 border-r-2 border-secondary rounded-tr-lg" />
          <div className="absolute -bottom-4 -left-4 w-8 h-8 border-b-2 border-l-2 border-accent rounded-bl-lg" />
          <div className="absolute -bottom-4 -right-4 w-8 h-8 border-b-2 border-r-2 border-primary rounded-br-lg" />

          <div className="relative z-10 rounded-full overflow-hidden border-4 border-primary/30 aspect-square max-w-md mx-auto group shadow-[0_0_60px_rgba(34,211,238,0.3)]">
            <img 
              src="https://miaoda-conversation-file.s3cdn.medo.dev/user-9vd1llfieeps/conv-9vd2mv4ptpmo/20260225/file-9vg1hxm3ycqo.png" 
              alt="Om Fukat - Software Engineer"
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/40 via-transparent to-transparent" />
            
            {/* Floating Tech Labels */}
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-6 -right-4 px-4 py-2 glass-card rounded-xl border-primary/50 shadow-lg"
            >
              <span className="text-xs font-bold text-primary tracking-wider">FAST API</span>
            </motion.div>

            <motion.div 
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute top-1/3 -left-6 px-4 py-2 glass-card rounded-xl border-secondary/50 shadow-lg"
            >
              <span className="text-xs font-bold text-secondary tracking-wider">AWS BEDROCK</span>
            </motion.div>

            <motion.div 
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
              className="absolute bottom-1/4 -left-4 px-4 py-2 glass-card rounded-xl border-accent/50 shadow-lg"
            >
              <span className="text-xs font-bold text-accent tracking-wider">PYTORCH</span>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Scroll Down Indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-muted-foreground opacity-50 flex flex-col items-center gap-2"
      >
        <span className="text-xs uppercase tracking-widest font-mono">Scroll</span>
        <ChevronDown className="w-5 h-5" />
      </motion.div>
    </section>
  );
}
