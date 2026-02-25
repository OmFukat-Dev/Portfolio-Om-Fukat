import React from 'react';
import { motion } from 'motion/react';
import { Badge } from '@/components/ui/badge';
import { Code2, Layout, Database, BrainCircuit, Wrench, Globe } from 'lucide-react';

const skillCategories = [
  {
    title: 'Languages',
    icon: Code2,
    skills: ['Java', 'JavaScript', 'Kotlin', 'Python', 'TypeScript'],
    color: 'text-blue-400'
  },
  {
    title: 'Frontend',
    icon: Layout,
    skills: ['Bootstrap', 'HTML/CSS', 'Jetpack Compose', 'React 18', 'Streamlit', 'Tailwind CSS', 'Vite'],
    color: 'text-cyan-400'
  },
  {
    title: 'Backend',
    icon: Database,
    skills: ['FastAPI', 'MySQL', 'Node.js', 'pgvector', 'PostgreSQL', 'SQLite', 'Supabase'],
    color: 'text-emerald-400'
  },
  {
    title: 'AI/ML/DL',
    icon: BrainCircuit,
    skills: ['AWS Bedrock', 'Transformers', 'Keras', 'LangChain', 'Llama 3', 'NLTK', 'PyTorch', 'Qdrant', 'Scikit-learn', 'TensorFlow'],
    color: 'text-violet-400'
  },
  {
    title: 'Tools & DevOps',
    icon: Wrench,
    skills: ['BeautifulSoup', 'Docker', 'Librosa', 'OpenCV', 'PyMuPDF', 'Requests', 'Room DB', 'Terraform', 'Tesseract OCR'],
    color: 'text-amber-400'
  },
  {
    title: 'Other',
    icon: Globe,
    skills: ['DSA', 'Edge Functions', 'PWA', 'System Design', 'Web Scraping'],
    color: 'text-rose-400'
  }
];

export function Skills() {
  return (
    <section id="skills" className="py-24 bg-background/50">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16 space-y-4"
        >
          <h2 className="text-3xl md:text-4xl font-bold gradient-text">Technical Arsenal</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            A comprehensive overview of the languages, frameworks, and tools I use to bring ideas to life.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, idx) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="p-8 glass-card rounded-2xl border border-white/5 group hover:border-primary/30 transition-all duration-300"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className={`p-3 rounded-xl bg-muted group-hover:bg-primary/10 transition-colors`}>
                  <category.icon className={`w-6 h-6 ${category.color}`} />
                </div>
                <h3 className="text-xl font-bold">{category.title}</h3>
              </div>

              <div className="flex flex-wrap gap-2">
                {category.skills.map(skill => (
                  <Badge 
                    key={skill} 
                    variant="secondary" 
                    className="bg-muted hover:bg-primary/20 hover:text-primary transition-colors cursor-default py-1.5 px-3 rounded-lg text-sm border-transparent"
                  >
                    {skill}
                  </Badge>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
