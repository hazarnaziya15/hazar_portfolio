'use client';

import { motion } from 'framer-motion';
import { Mail, MessageSquare, Send } from 'lucide-react';
import { useState } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      await new Promise((resolve) => setTimeout(resolve, 1500));
      console.log('Form submitted:', formData);
      setSubmitStatus('success');
      setFormData({ name: '', email: '', company: '', message: '' });
      setTimeout(() => setSubmitStatus('idle'), 5000);
    } catch {
      setSubmitStatus('error');
      setTimeout(() => setSubmitStatus('idle'), 5000);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <section id="contact" className="py-20 bg-[#f7f6f2]">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="mb-14 max-w-3xl"
        >
          <p className="text-sm font-semibold uppercase tracking-wide text-emerald-900 mb-3">
            Contact
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-stone-950 mb-4">
            Tell me what you are trying to improve.
          </h2>
          <p className="text-xl text-stone-600">
            Share the business goal, what you have tried, and where you feel stuck.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_0.8fr] gap-12">
          <motion.form
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
            onSubmit={handleSubmit}
            className="space-y-5 bg-white border border-stone-200 rounded-lg p-6"
          >
            <div>
              <label htmlFor="name" className="block text-stone-800 font-semibold mb-2">
                Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border border-stone-300 rounded-md focus:ring-2 focus:ring-emerald-800 focus:border-transparent outline-none transition-all duration-200"
                placeholder="Your name"
                aria-required="true"
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-stone-800 font-semibold mb-2">
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border border-stone-300 rounded-md focus:ring-2 focus:ring-emerald-800 focus:border-transparent outline-none transition-all duration-200"
                placeholder="you@example.com"
                aria-required="true"
              />
            </div>

            <div>
              <label htmlFor="company" className="block text-stone-800 font-semibold mb-2">
                Company or website
              </label>
              <input
                type="text"
                id="company"
                name="company"
                value={formData.company}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-stone-300 rounded-md focus:ring-2 focus:ring-emerald-800 focus:border-transparent outline-none transition-all duration-200"
                placeholder="Company name or URL"
              />
            </div>

            <div>
              <label htmlFor="message" className="block text-stone-800 font-semibold mb-2">
                What do you need help with?
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={6}
                className="w-full px-4 py-3 border border-stone-300 rounded-md focus:ring-2 focus:ring-emerald-800 focus:border-transparent outline-none transition-all duration-200 resize-none"
                placeholder="Briefly describe your goals, channels, budget, or current challenge."
                aria-required="true"
              />
            </div>

            <motion.button
              type="submit"
              disabled={isSubmitting}
              className="w-full px-8 py-4 bg-stone-950 text-white rounded-md font-semibold text-lg flex items-center justify-center gap-2 hover:bg-emerald-900 transition-all duration-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
              whileHover={!isSubmitting ? { scale: 1.02 } : {}}
              whileTap={!isSubmitting ? { scale: 0.98 } : {}}
            >
              {isSubmitting ? (
                <>
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                    className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
                  />
                  Sending...
                </>
              ) : (
                <>
                  Send Message <Send size={20} />
                </>
              )}
            </motion.button>

            {submitStatus === 'success' && (
              <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="p-4 bg-emerald-50 border border-emerald-200 rounded-md text-emerald-900 font-medium">
                Thanks. Your message has been sent.
              </motion.div>
            )}

            {submitStatus === 'error' && (
              <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="p-4 bg-red-50 border border-red-200 rounded-md text-red-700 font-medium">
                Something went wrong. Please try again later.
              </motion.div>
            )}
          </motion.form>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="space-y-6"
          >
            <div className="bg-white border border-stone-200 rounded-lg p-7">
              <MessageSquare className="text-emerald-900 mb-5" size={30} />
              <h3 className="text-2xl font-bold text-stone-950 mb-4">
                Good context helps.
              </h3>
              <p className="text-stone-600 leading-relaxed mb-5">
                Include your website, current channels, rough monthly budget if relevant, and what
                outcome would make the project worthwhile.
              </p>
              <a href="mailto:hello@hazardigital.com" className="inline-flex items-center gap-2 text-emerald-900 font-semibold hover:text-stone-950">
                <Mail size={18} />
                hello@hazardigital.com
              </a>
            </div>

            <div className="bg-stone-950 rounded-lg p-7 text-white">
              <h4 className="text-xl font-bold mb-3">Prefer a focused first step?</h4>
              <p className="mb-5 text-stone-300 leading-relaxed">
                Ask for an audit. It is the fastest way to understand what is worth fixing before
                committing to broader marketing work.
              </p>
              <a
                href="mailto:hello@hazardigital.com?subject=Marketing%20audit%20request"
                className="inline-block px-5 py-3 bg-white text-stone-950 rounded-md font-semibold hover:bg-stone-100 transition-all duration-200 cursor-pointer"
              >
                Request an Audit
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
