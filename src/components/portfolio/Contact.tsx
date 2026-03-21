import React, { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Github, Linkedin, Send, MessageSquare, AlertCircle } from 'lucide-react';
import { z } from 'zod';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  Form,
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
} from '@/components/ui/form';

const contactInfo = [
  { icon: Mail, label: 'Email', value: 'omfukat28@gmail.com', href: 'mailto:omfukat28@gmail.com' },
  { icon: Phone, label: 'Phone', value: '8080853471', href: 'tel:8080853471' },
  { icon: Github, label: 'GitHub', value: 'github.com/OmFukat-Dev', href: 'https://github.com/OmFukat-Dev' },
  { icon: MapPin, label: 'Location', value: 'Nagpur, Maharashtra', href: '#' },
];

const formSchema = z.object({
  name: z.string().min(2, 'Please enter your full name.'),
  email: z.string().email('Please provide a valid email address.'),
  subject: z.string().min(3, 'Please add a short subject.'),
  message: z.string().min(10, 'Message should be at least 10 characters long.'),
});

type FormValues = z.infer<typeof formSchema>;

type StatusState = {
  type: 'success' | 'error';
  message: string;
  fallbackUrl?: string;
} | null;

const buildMailto = (values: FormValues) => {
  const params = new URLSearchParams({
    subject: values.subject,
    body: `Name: ${values.name}\nEmail: ${values.email}\n\n${values.message}`,
  });

  return `mailto:omfukat28@gmail.com?${params.toString()}`;
};

export function Contact() {
  const [status, setStatus] = useState<StatusState>(null);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      email: '',
      subject: '',
      message: '',
    },
    mode: 'onTouched',
  });

  const emailConfig = useMemo(() => {
    return {
      serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID,
      templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
      publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
      receiver: import.meta.env.VITE_CONTACT_RECEIVER || 'omfukat28@gmail.com',
    };
  }, []);

const onSubmit = async (values: FormValues) => {
    setStatus(null);

    if (!emailConfig.serviceId || !emailConfig.templateId || !emailConfig.publicKey) {
      const fallbackUrl = buildMailto(values);
      setStatus({
        type: 'error',
        message: 'Email service is not configured yet. Please use the direct email option below.',
        fallbackUrl,
      });
      toast.error('Email service not configured. Use direct email instead.');
      return;
    }

    try {
      const response = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          service_id: emailConfig.serviceId,
          template_id: emailConfig.templateId,
          user_id: emailConfig.publicKey,
          template_params: {
            from_name: values.name,
            from_email: values.email,
            reply_to: values.email,
            subject: values.subject,
            message: values.message,
            to_email: emailConfig.receiver,
          },
        }),
      });

      if (!response.ok) {
        throw new Error('EmailJS request failed');
      }

      setStatus({
        type: 'success',
        message: 'Message sent successfully. I will get back to you soon!',
      });
      toast.success('Message sent successfully!');
      form.reset();
    } catch (error) {
      const fallbackUrl = buildMailto(values);
      setStatus({
        type: 'error',
        message: 'Something went wrong while sending. Please use the direct email option below.',
        fallbackUrl,
      });
      toast.error('Message failed. Use direct email instead.');
    }
  };

  return (
    <section id="contact" className="py-24 bg-background relative overflow-hidden section-glow">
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
                <Button
                  size="lg"
                  variant="outline"
                  className="rounded-2xl border-border hover:bg-muted group"
                  asChild
                >
                  <a href="https://www.linkedin.com/in/om-fukat-dev" target="_blank" rel="noopener noreferrer">
                    <Linkedin className="w-5 h-5 mr-2" />
                    LinkedIn
                  </a>
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="rounded-2xl border-border hover:bg-muted group"
                  asChild
                >
                  <a href="https://github.com/OmFukat-Dev" target="_blank" rel="noopener noreferrer">
                    <Github className="w-5 h-5 mr-2" />
                    Follow Me
                  </a>
                </Button>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass-card card-hover p-8 rounded-[2rem] border-white/5 relative"
          >
            <div className="absolute top-0 right-0 p-8">
              <Send className="w-12 h-12 text-primary opacity-20" />
            </div>
            
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 pt-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="pl-1">Name</FormLabel>
                        <FormControl>
                          <Input
                            placeholder="Master Chief"
                            className="bg-muted border-transparent focus:border-primary rounded-xl py-6"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="pl-1">Email</FormLabel>
                        <FormControl>
                          <Input
                            type="email"
                            placeholder="john@unsc.com"
                            className="bg-muted border-transparent focus:border-primary rounded-xl py-6"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="subject"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="pl-1">Subject</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="Mission: Innovation"
                          className="bg-muted border-transparent focus:border-primary rounded-xl py-6"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="message"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="pl-1">Message</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="How can we build something amazing together?"
                          className="bg-muted border-transparent focus:border-primary rounded-xl min-h-[160px] resize-none"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {status && (
                  <div
                    className={`rounded-xl border p-4 text-sm flex items-start gap-3 ${
                      status.type === 'success'
                        ? 'border-primary/40 bg-primary/10 text-primary'
                        : 'border-destructive/40 bg-destructive/10 text-destructive'
                    }`}
                    role="status"
                    aria-live="polite"
                  >
                    <AlertCircle className="w-5 h-5 mt-0.5" />
                    <div className="space-y-2">
                      <p>{status.message}</p>
                      {status.fallbackUrl && (
                        <a
                          href={status.fallbackUrl}
                          className="inline-flex items-center text-sm font-semibold text-primary hover:underline"
                        >
                          Send direct email
                        </a>
                      )}
                    </div>
                  </div>
                )}

                <Button
                  size="lg"
                  type="submit"
                  disabled={form.formState.isSubmitting}
                  className="w-full gaming-gradient py-6 rounded-xl font-bold group"
                >
                  {form.formState.isSubmitting ? 'Sending...' : 'Send Transmission'}
                  <Send className="ml-2 w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </Button>
              </form>
            </Form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
