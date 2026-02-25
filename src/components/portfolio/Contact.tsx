import React from 'react';
import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Github, Linkedin, Send, MessageSquare } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';

const contactInfo = [
  { icon: Mail, label: 'Email', value: 'omfukat28@gmail.com', href: 'mailto:omfukat28@gmail.com' },
  { icon: Phone, label: 'Phone', value: '8080853471', href: 'tel:8080853471' },
  { icon: Github, label: 'GitHub', value: 'github.com/OmFukat-Dev', href: 'https://github.com/OmFukat-Dev' },
  { icon: MapPin, label: 'Location', value: 'Nagpur, Maharashtra', href: '#' },
];

export function Contact() {
  return (
    <section id="contact" className="py-24 bg-background relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-primary/5 to-transparent pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16 space-y-4"
        >
          <h2 className="text-3xl md:text-4xl font-bold gradient-text">Get In Touch</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Whether you have a question, a potential project, or just want to say hi, I'm always open to connecting.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-12"
          >
            <div className="space-y-6">
              <h3 className="text-2xl font-bold flex items-center gap-3">
                <MessageSquare className="w-8 h-8 text-primary" />
                Contact Information
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-6">
                {contactInfo.map((info) => (
                  <a
                    key={info.label}
                    href={info.href}
                    className="flex items-center gap-4 p-4 glass-card rounded-2xl group hover:border-primary/50 transition-colors"
                  >
                    <div className="p-3 rounded-xl bg-muted group-hover:bg-primary/20 transition-colors">
                      <info.icon className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground font-medium">{info.label}</p>
                      <p className="text-lg font-bold group-hover:text-primary transition-colors">{info.value}</p>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            <div className="space-y-6">
              <h3 className="text-2xl font-bold">Social Connection</h3>
              <div className="flex gap-4">
                <Button size="lg" variant="outline" className="rounded-2xl border-border hover:bg-muted group">
                  <Linkedin className="w-5 h-5 mr-2" />
                  LinkedIn
                </Button>
                <Button size="lg" variant="outline" className="rounded-2xl border-border hover:bg-muted group">
                  <Github className="w-5 h-5 mr-2" />
                  Follow Me
                </Button>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass-card p-8 rounded-[2rem] border-white/5 relative"
          >
            <div className="absolute top-0 right-0 p-8">
              <Send className="w-12 h-12 text-primary opacity-20" />
            </div>
            
            <form className="space-y-6 pt-8">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium pl-1">Name</label>
                  <Input placeholder="Master Chief" className="bg-muted border-transparent focus:border-primary rounded-xl py-6" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium pl-1">Email</label>
                  <Input type="email" placeholder="john@unsc.com" className="bg-muted border-transparent focus:border-primary rounded-xl py-6" />
                </div>
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-medium pl-1">Subject</label>
                <Input placeholder="Mission: Innovation" className="bg-muted border-transparent focus:border-primary rounded-xl py-6" />
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-medium pl-1">Message</label>
                <Textarea placeholder="How can we build something amazing together?" className="bg-muted border-transparent focus:border-primary rounded-xl min-h-[160px] resize-none" />
              </div>
              
              <Button size="lg" className="w-full gaming-gradient py-6 rounded-xl font-bold group">
                Send Transmission
                <Send className="ml-2 w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </Button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
