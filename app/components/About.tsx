'use client';

import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';

const features = [
  'Clear recommendations instead of vague strategy decks',
  'Reporting that explains what to do next',
  'Channel choices based on your market and budget',
  'Hands-on support across SEO, ads, content, and conversion',
  'Straight communication with one accountable person',
  'Flexible project or retainer support',
];

export default function About() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-[0.95fr_1.05fr] gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <p className="text-sm font-semibold uppercase tracking-wide text-emerald-900 mb-3">
              About Hazar
            </p>
            <h2 className="text-4xl md:text-5xl font-bold text-stone-950 mb-6">
              A marketing partner for when you need clearer decisions.
            </h2>
            <p className="text-xl text-stone-600 mb-6 leading-relaxed">
              This is not a digital marketing company with a large anonymous team. It is a personal
              portfolio for independent consulting, audits, and hands-on marketing support.
            </p>
            <p className="text-lg text-stone-600 leading-relaxed">
              I focus on the practical work behind growth: understanding the audience, tightening
              the offer, choosing the right channels, setting up measurement, and improving what is
              already in front of your customers.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="bg-[#f7f6f2] border border-stone-200 rounded-lg p-7"
          >
            <h3 className="text-2xl font-bold text-stone-950 mb-6">
              What you can expect
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {features.map((feature) => (
                <div key={feature} className="flex items-start gap-3">
                  <CheckCircle2 className="text-emerald-800 mt-1 flex-shrink-0" size={20} />
                  <span className="text-stone-700 leading-6">{feature}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
