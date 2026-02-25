import React from 'react';
import { motion } from 'motion/react';
import { Gamepad2, Github, Linkedin, Mail, Twitter } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-background/80 backdrop-blur-md border-t border-border py-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-2 space-y-6">
            <div className="flex items-center gap-3 text-2xl font-bold gradient-text">
              <Gamepad2 className="w-8 h-8 text-primary" />
              <span>Om Fukat</span>
            </div>
            <p className="text-muted-foreground max-w-sm leading-relaxed">
              Full-Stack Software Engineer specializing in scalable web apps and AI-driven solutions. 
              Let's build the future together, one line of code at a time.
            </p>
            <div className="flex gap-4">
              <a href="https://github.com/OmFukat-Dev" target="_blank" rel="noopener noreferrer" className="p-3 rounded-full bg-muted hover:bg-primary/20 hover:text-primary transition-all">
                <Github className="w-5 h-5" />
              </a>
              <a href="#" className="p-3 rounded-full bg-muted hover:bg-primary/20 hover:text-primary transition-all">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="p-3 rounded-full bg-muted hover:bg-primary/20 hover:text-primary transition-all">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="mailto:omfukat28@gmail.com" className="p-3 rounded-full bg-muted hover:bg-primary/20 hover:text-primary transition-all">
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div className="space-y-6">
            <h3 className="text-lg font-bold">Quick Links</h3>
            <ul className="space-y-4">
              {['About', 'Education', 'Projects', 'Skills', 'Contact'].map((item) => (
                <li key={item}>
                  <a href={`#${item.toLowerCase()}`} className="text-muted-foreground hover:text-primary transition-colors flex items-center gap-2 group">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary/30 group-hover:bg-primary transition-colors" />
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-6">
            <h3 className="text-lg font-bold">Capabilities</h3>
            <ul className="space-y-4">
              {['AI RAG Systems', 'Full-Stack Web', 'Deep Learning', 'Cloud Native', 'DevOps'].map((item) => (
                <li key={item} className="text-muted-foreground flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-secondary/30" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
          <p>© 2026 Om Fukat. Built with React & Neon Vibes.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
