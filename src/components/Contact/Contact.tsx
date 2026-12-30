import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Mail,
  Phone,
  MapPin,
  Linkedin,
  Github,
  Send,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  Crown,
} from 'lucide-react';
import { PERSONAL_INFO } from '../../data/portfolioData';
import { useMagic } from '../../context/MagicContext';

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export function Contact() {
  const { triggerSparkleBurst } = useMagic();
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [status, setStatus] = useState<'idle' | 'error' | 'success'>('idle');
  const [feedback, setFeedback] = useState('');

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim());

    if (!form.name.trim() || !emailOk || form.message.trim().length < 10) {
      setStatus('error');
      setFeedback(
        'Please enter your name, a valid email address, and a message of at least 10 characters.'
      );
      return;
    }

    const rect = e.currentTarget.getBoundingClientRect();
    triggerSparkleBurst(rect.left + rect.width / 2, rect.top + rect.height / 2);

    // Build pre-filled mailto link so the visitor can send directly via their email client
    const mailto = `mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent(
      form.subject.trim() || `Portfolio Inquiry from ${form.name.trim()}`
    )}&body=${encodeURIComponent(
      `Name: ${form.name.trim()}\nEmail: ${form.email.trim()}\n\n${form.message.trim()}`
    )}`;

    setStatus('success');
    setFeedback(
      'Draft prepared! No server backend is connected, so your default email app is opening to send this message directly to sharveshram003@gmail.com.'
    );
    window.open(mailto, '_blank', 'noopener');
    setForm({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <section
      id="contact"
      className="relative ivory-texture text-charcoal pt-24 pb-12 sm:pt-32 sm:pb-16 px-5 sm:px-8 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.75 }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <p className="font-display text-xs tracking-[0.28em] uppercase text-burgundy font-semibold mb-3">
            Chapter VII · Correspondence
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-bold text-navy tracking-[0.02em]">
            Let’s Build Something Extraordinary.
          </h2>
          <div className="royal-divider mt-5 max-w-xs mx-auto">
            <Sparkles className="w-4 h-4 text-gold shrink-0" />
          </div>
        </motion.div>

        {/* Split Ivory & Royal Navy Card */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8 }}
          className="grid lg:grid-cols-12 rounded-3xl overflow-hidden border-2 border-gold/65 shadow-royal bg-white"
        >
          {/* Left Panel: Royal Navy Contact Chamber */}
          <div className="lg:col-span-5 navy-chamber text-ivory p-8 sm:p-10 flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-full border border-gold/70 bg-navy-deep flex items-center justify-center mb-6 shadow-gold-sm">
                <Crown className="w-5 h-5 text-gold" />
              </div>
              <h3 className="font-display text-2xl font-bold text-gold-light">
                Direct Channels
              </h3>
              <p className="text-sm text-ivory/75 mt-2 leading-relaxed">
                Open to software engineering, full-stack, computer vision, and AI/ML internships,
                collaborations, and hackathon teams.
              </p>

              <div className="mt-8 space-y-5 text-sm">
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="flex items-center gap-3.5 text-ivory/90 hover:text-gold-light transition group"
                >
                  <div className="w-10 h-10 rounded-xl bg-navy-light/70 border border-gold/35 flex items-center justify-center group-hover:border-gold">
                    <Mail className="w-4 h-4 text-gold" />
                  </div>
                  <div className="min-w-0">
                    <span className="block text-[10px] font-display uppercase tracking-[0.16em] text-gold/80">
                      Email
                    </span>
                    <span className="block truncate">{PERSONAL_INFO.email}</span>
                  </div>
                </a>

                <a
                  href={`tel:${PERSONAL_INFO.phone.replace(/\s+/g, '')}`}
                  className="flex items-center gap-3.5 text-ivory/90 hover:text-gold-light transition group"
                >
                  <div className="w-10 h-10 rounded-xl bg-navy-light/70 border border-gold/35 flex items-center justify-center group-hover:border-gold">
                    <Phone className="w-4 h-4 text-gold" />
                  </div>
                  <div>
                    <span className="block text-[10px] font-display uppercase tracking-[0.16em] text-gold/80">
                      Phone
                    </span>
                    <span>{PERSONAL_INFO.phone}</span>
                  </div>
                </a>

                <div className="flex items-center gap-3.5 text-ivory/90">
                  <div className="w-10 h-10 rounded-xl bg-navy-light/70 border border-gold/35 flex items-center justify-center">
                    <MapPin className="w-4 h-4 text-gold" />
                  </div>
                  <div>
                    <span className="block text-[10px] font-display uppercase tracking-[0.16em] text-gold/80">
                      Location
                    </span>
                    <span>{PERSONAL_INFO.location}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-10 pt-6 border-t border-gold/25 flex flex-wrap gap-3">
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-navy-light/80 hover:bg-gold hover:text-navy border border-gold/45 text-xs font-display tracking-[0.12em] uppercase transition"
              >
                <Linkedin className="w-4 h-4" />
                LinkedIn
              </a>
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-navy-light/80 hover:bg-gold hover:text-navy border border-gold/45 text-xs font-display tracking-[0.12em] uppercase transition"
              >
                <Github className="w-4 h-4" />
                GitHub
              </a>
            </div>
          </div>

          {/* Right Panel: Ivory Validated Form */}
          <div className="lg:col-span-7 bg-ivory/80 p-8 sm:p-10">
            <h3 className="font-display text-2xl font-bold text-navy mb-2">Send a Message</h3>
            <p className="text-sm text-charcoal/70 mb-7">
              Fields are validated locally and opened as a pre-filled draft in your email client (no third-party backend stores your message).
            </p>

            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-display text-[11px] uppercase tracking-[0.16em] text-navy font-semibold mb-1.5"
                  >
                    Your Name *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Alex Morgan"
                    className="w-full px-4 py-3 rounded-xl bg-white border border-gold/55 text-charcoal focus:outline-none focus:ring-2 focus:ring-gold focus:border-navy text-sm"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block font-display text-[11px] uppercase tracking-[0.16em] text-navy font-semibold mb-1.5"
                  >
                    Email Address *
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@example.com"
                    className="w-full px-4 py-3 rounded-xl bg-white border border-gold/55 text-charcoal focus:outline-none focus:ring-2 focus:ring-gold focus:border-navy text-sm"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block font-display text-[11px] uppercase tracking-[0.16em] text-navy font-semibold mb-1.5"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  placeholder="Internship Opportunity / Project Collaboration"
                  className="w-full px-4 py-3 rounded-xl bg-white border border-gold/55 text-charcoal focus:outline-none focus:ring-2 focus:ring-gold focus:border-navy text-sm"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block font-display text-[11px] uppercase tracking-[0.16em] text-navy font-semibold mb-1.5"
                >
                  Message *
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Tell me about the opportunity, project, or idea..."
                  className="w-full px-4 py-3 rounded-xl bg-white border border-gold/55 text-charcoal focus:outline-none focus:ring-2 focus:ring-gold focus:border-navy text-sm resize-none"
                />
              </div>

              {status !== 'idle' && (
                <div
                  role="alert"
                  className={`flex items-start gap-2.5 p-3.5 rounded-xl text-sm border ${
                    status === 'success'
                      ? 'bg-emerald-royal/10 border-emerald-royal/50 text-emerald-dark'
                      : 'bg-burgundy/10 border-burgundy/50 text-burgundy'
                  }`}
                >
                  {status === 'success' ? (
                    <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5 text-emerald-royal" />
                  ) : (
                    <AlertCircle className="w-5 h-5 shrink-0 mt-0.5 text-burgundy" />
                  )}
                  <span>{feedback}</span>
                </div>
              )}

              <button
                type="submit"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-full bg-navy hover:bg-burgundy text-gold-light font-display font-bold text-xs tracking-[0.2em] uppercase shadow-royal/25 transition-all"
              >
                <Send className="w-4 h-4 text-gold" />
                Dispatch Message
              </button>
            </form>
          </div>
        </motion.div>

        {/* Royal Footer */}
        <footer className="mt-16 pt-8 border-t border-gold/40 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-charcoal/70">
          <div className="flex items-center gap-2.5 font-display tracking-[0.16em] uppercase text-navy">
            <Crown className="w-4 h-4 text-gold-dark" />
            <span>© 2026 Sharvesh Ram S V</span>
          </div>
          <p className="text-center">
            Crafted with The Royal Magic · Golden Snitch base STL by Porda (CC BY-NC-SA 4.0)
          </p>
        </footer>
      </div>
    </section>
  );
}
