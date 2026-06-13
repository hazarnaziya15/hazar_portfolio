'use client';

import { motion } from 'framer-motion';
import { CheckCircle, Mail, Send } from 'lucide-react';
import { useState } from 'react';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      await new Promise((resolve) => setTimeout(resolve, 1000));
      console.log('Newsletter signup:', email);
      setSubmitStatus('success');
      setEmail('');
      setTimeout(() => setSubmitStatus('idle'), 5000);
    } catch {
      setSubmitStatus('error');
      setTimeout(() => setSubmitStatus('idle'), 5000);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="py-20 bg-stone-950">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="max-w-2xl"
        >
          <div className="w-12 h-12 bg-white/10 rounded-md flex items-center justify-center mb-6">
            <Mail className="text-white" size={25} />
          </div>

          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Get practical marketing notes.
          </h2>
          <p className="text-xl text-stone-300 mb-8">
            Occasional thoughts on SEO, campaigns, conversion, analytics, and digital strategy.
          </p>

          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-xl">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email address"
              required
              className="flex-1 px-5 py-4 rounded-md text-stone-950 bg-white focus:outline-none focus:ring-2 focus:ring-emerald-700"
              aria-label="Email address"
            />
            <motion.button
              type="submit"
              disabled={isSubmitting}
              className="px-6 py-4 bg-emerald-800 text-white rounded-md font-semibold text-lg flex items-center justify-center gap-2 hover:bg-emerald-700 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer whitespace-nowrap"
              whileHover={!isSubmitting ? { scale: 1.03 } : {}}
              whileTap={!isSubmitting ? { scale: 0.97 } : {}}
            >
              {isSubmitting ? (
                <>
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                    className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
                  />
                  Joining...
                </>
              ) : submitStatus === 'success' ? (
                <>
                  <CheckCircle size={20} />
                  Joined
                </>
              ) : (
                <>
                  Join <Send size={20} />
                </>
              )}
            </motion.button>
          </form>

          {submitStatus === 'success' && (
            <motion.p initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mt-4 text-stone-300 font-medium">
              Thanks for joining.
            </motion.p>
          )}

          {submitStatus === 'error' && (
            <motion.p initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mt-4 text-red-200 font-medium">
              Something went wrong. Please try again.
            </motion.p>
          )}
        </motion.div>
      </div>
    </section>
  );
}
