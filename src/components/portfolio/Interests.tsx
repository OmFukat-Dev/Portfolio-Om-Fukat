import React from 'react';
import { motion } from 'motion/react';
import { Mountain, Music2, Plane, Trophy } from 'lucide-react';

const interests = [
  { label: 'Mountain Trekking', icon: Mountain },
  { label: 'Listening Music', icon: Music2 },
  { label: 'Travelling', icon: Plane },
  { label: 'Playing Cricket', icon: Trophy },
];

export function Interests() {
  return (
    <section id="interests" className="py-24 bg-background/50 section-glow">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16 space-y-4"
        >
          <h2 className="text-3xl md:text-4xl font-bold gradient-text">Interests</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Outside work, I recharge through these passions that keep me curious and energized.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {interests.map((interest, index) => (
            <motion.div
              key={interest.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="glass-card card-hover rounded-2xl p-6 border border-white/5 flex items-center gap-4"
            >
              <div className="p-3 rounded-xl bg-muted">
                <interest.icon className="w-6 h-6 text-primary" />
              </div>
              <p className="text-lg font-semibold">{interest.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
