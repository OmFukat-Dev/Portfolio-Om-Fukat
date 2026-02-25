import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, Cpu, Cloud, BrainCircuit, Terminal } from 'lucide-react';

const strengths = [
  { icon: Cpu, title: 'System Design', description: 'Architecting scalable, reliable software systems.' },
  { icon: Cloud, title: 'DevOps', description: 'Containerization, CI/CD pipelines, and cloud-native solutions.' },
  { icon: BrainCircuit, title: 'Multi-Modal AI', description: 'Building fusion models combining CNN, BERT, and audio processing.' },
  { icon: Terminal, title: 'Full-Stack', description: 'End-to-end development with React, FastAPI, and PostgreSQL.' },
];

export function About() {
  return (
    <section id="about" className="py-24 bg-background relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div className="space-y-4">
              <h2 className="text-3xl md:text-4xl font-bold flex items-center gap-3">
                <Sparkles className="text-primary w-8 h-8" />
                <span className="gradient-text">About Me</span>
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Motivated Full-Stack Software Engineer with hands-on experience building scalable web applications, 
                AI-driven RAG systems, and deep learning models. I specialize in the intersection of 
                modern web technologies and cutting-edge artificial intelligence.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Currently pursuing a Bachelor of Engineering in Computer Science, I bridge the gap 
                between academic excellence and real-world application through complex projects 
                and innovative solutions.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {strengths.map((strength, index) => (
                <motion.div
                  key={strength.title}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="p-6 glass-card rounded-2xl group"
                >
                  <strength.icon className="w-10 h-10 text-primary mb-4 group-hover:scale-110 transition-transform" />
                  <h3 className="text-xl font-bold mb-2">{strength.title}</h3>
                  <p className="text-sm text-muted-foreground">{strength.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="relative h-[500px] w-full"
          >
            {/* Abstract Tech Visual */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/10 rounded-[3rem] border border-white/5 backdrop-blur-3xl overflow-hidden group">
              <div className="absolute top-0 left-0 w-full h-full opacity-30 mix-blend-overlay pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
              
              <div className="p-8 space-y-6 font-mono text-sm overflow-hidden">
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500/50" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
                  <div className="w-3 h-3 rounded-full bg-green-500/50" />
                </div>
                
                <div className="space-y-3">
                  <p className="text-primary font-bold">{'>'} Initializing profile_scan...</p>
                  <div className="space-y-1 pl-4 border-l border-white/10">
                    <p className="text-white">NAME: "Om Fukat"</p>
                    <p className="text-white">ROLE: "Software Engineer"</p>
                    <p className="text-white">EXP: "Full-Stack + AI/ML"</p>
                    <p className="text-white">STATUS: "Open for Innovation"</p>
                  </div>
                  <p className="text-secondary">{'>'} Fetching technical_expertise...</p>
                  <div className="grid grid-cols-2 gap-2 pl-4">
                    <div className="p-2 rounded bg-white/5 border border-white/5">React 18</div>
                    <div className="p-2 rounded bg-white/5 border border-white/5">FastAPI</div>
                    <div className="p-2 rounded bg-white/5 border border-white/5">PyTorch</div>
                    <div className="p-2 rounded bg-white/5 border border-white/5">AWS ECS</div>
                  </div>
                  <p className="text-accent animate-pulse">{'>'} Waiting for user_action... _</p>
                </div>
              </div>
              
              {/* Glowing Orb */}
              <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-primary/20 rounded-full blur-[100px] animate-pulse" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
