import React from 'react';
import { motion } from 'motion/react';
import { GraduationCap, Calendar, MapPin, School, BookOpen } from 'lucide-react';

const education = [
  {
    degree: 'Bachelor of Engineering in Computer Science',
    institution: 'Anjuman College of Engineering Nagpur',
    period: '01/2022 - Present',
    location: 'Nagpur',
    description: 'Focusing on Computer Science fundamentals, software engineering principles, and emerging technologies.',
    icon: GraduationCap,
    color: 'text-primary'
  },
  {
    degree: 'Higher Secondary Certificate',
    institution: 'Kurveys New Model High School Jr. College',
    period: '01/2021 - 01/2022',
    location: 'Nagpur',
    description: 'Advanced studies in Science and Mathematics.',
    icon: School,
    color: 'text-secondary'
  },
  {
    degree: 'Secondary School Certificate',
    institution: 'St. Joseph High School',
    period: '01/2020 - 01/2021',
    location: 'Nagpur',
    description: 'Foundation of general education and early computer science exposure.',
    icon: BookOpen,
    color: 'text-accent'
  }
];

const achievements = [
  'Top 10 in university academics in 5th semester',
  'Top 20 in university academics in 3rd semester',
];

export function Education() {
  return (
    <section id="education" className="py-24 bg-background/50 relative section-glow">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16 space-y-4"
        >
          <h2 className="text-3xl md:text-4xl font-bold gradient-text">Academic Journey</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            A chronological overview of my educational background and formal training in computer science.
          </p>
        </motion.div>

        <div className="relative space-y-12">
          {/* Vertical Timeline Line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-px bg-border hidden md:block" />

          {education.map((item, index) => (
            <motion.div
              key={item.degree}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`relative grid md:grid-cols-2 gap-8 items-center ${index % 2 !== 0 ? 'md:text-right' : ''}`}
            >
              <div className={index % 2 === 0 ? 'order-1' : 'order-1 md:order-2'}>
                <div className={`p-8 glass-card rounded-2xl border-l-4 ${item.color.replace('text-', 'border-')} hover:scale-[1.02] transition-transform`}>
                  <div className={`flex items-center gap-3 mb-4 ${index % 2 !== 0 ? 'md:justify-end' : ''}`}>
                    <item.icon className={`w-6 h-6 ${item.color}`} />
                    <h3 className="text-xl font-bold">{item.degree}</h3>
                  </div>
                  <h4 className="text-lg font-semibold text-foreground/80 mb-4">{item.institution}</h4>
                  
                  <div className={`flex flex-wrap gap-4 text-sm text-muted-foreground mb-4 ${index % 2 !== 0 ? 'md:justify-end' : ''}`}>
                    <span className="flex items-center gap-1.5">
                      <Calendar className="w-4 h-4" />
                      {item.period}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <MapPin className="w-4 h-4" />
                      {item.location}
                    </span>
                  </div>
                  
                  <p className="text-muted-foreground leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>

              {/* Timeline Dot */}
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 hidden md:block">
                <div className={`w-4 h-4 rounded-full bg-background border-2 ${item.color.replace('text-', 'border-')} z-10`} />
              </div>
              
              <div className={index % 2 === 0 ? 'order-2' : 'order-2 md:order-1'}>
                {/* Visual side for the other column */}
                <div className={`hidden md:flex justify-center items-center opacity-20 pointer-events-none ${index % 2 === 0 ? 'justify-start pl-12' : 'justify-end pr-12'}`}>
                  <item.icon className="w-32 h-32" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 glass-card card-hover rounded-2xl p-8 border border-white/5"
        >
          <h3 className="text-2xl font-bold mb-6">Academic Highlights</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {achievements.map((item) => (
              <div key={item} className="p-5 rounded-xl bg-muted/60 border border-white/5 flex items-start gap-3">
                <span className="mt-1 w-2.5 h-2.5 rounded-full bg-primary" />
                <p className="text-muted-foreground">{item}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
