import React from 'react';
import { motion } from 'motion/react';
import { Award, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

const certifications = [
  {
    title: 'Cloud Foundations',
    issuer: 'AWS Academy',
    year: '2025',
    focus: ['Cloud', 'Networking', 'Security'],
  },
  {
    title: 'Applied Machine Learning',
    issuer: 'Coursera',
    year: '2024',
    focus: ['ML', 'Python', 'Modeling'],
  },
  {
    title: 'Full-Stack Web Development',
    issuer: 'Meta',
    year: '2024',
    focus: ['React', 'APIs', 'Databases'],
  },
];

const certificationsUrl =
  import.meta.env.VITE_CERTIFICATIONS_URL || 'https://drive.google.com/';

export function Certifications() {
  return (
    <section id="certifications" className="py-24 bg-background/50 relative overflow-hidden section-glow">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-secondary/10 rounded-full blur-[140px]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16 space-y-4"
        >
          <h2 className="text-3xl md:text-4xl font-bold gradient-text">Certifications</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Focused certifications that sharpen my expertise in cloud, AI, and full-stack engineering.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {certifications.map((cert, index) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="glass-card card-hover rounded-2xl p-6 border border-white/5 flex flex-col gap-5 hover:border-primary/40 transition-all"
            >
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-xl font-bold">{cert.title}</h3>
                  <p className="text-sm text-muted-foreground">{cert.issuer}</p>
                </div>
                <div className="p-3 rounded-xl bg-muted">
                  <Award className="w-5 h-5 text-primary" />
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                {cert.focus.map((tag) => (
                  <Badge key={tag} variant="secondary" className="bg-muted text-foreground/80">
                    {tag}
                  </Badge>
                ))}
              </div>

              <div className="flex items-center justify-between text-sm text-muted-foreground">
                <span>Issued {cert.year}</span>
                <span className="font-medium text-primary">Credential</span>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="flex justify-center mt-12">
          <Button asChild size="lg" className="gaming-gradient rounded-full px-8">
            <a href={certificationsUrl} target="_blank" rel="noopener noreferrer">
              View More
              <ExternalLink className="ml-2 w-4 h-4" />
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
