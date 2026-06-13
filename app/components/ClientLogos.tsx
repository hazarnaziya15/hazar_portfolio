'use client';

import { motion } from 'framer-motion';

const fitSignals = [
  'Founder-led companies',
  'Local service businesses',
  'Early-stage teams',
  'E-commerce operators',
  'Personal brands',
  'B2B consultants',
];

export default function ClientLogos() {
  return (
    <section className="py-14 bg-[#ebe7dc] border-y border-stone-300">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="grid grid-cols-1 lg:grid-cols-[0.8fr_1.2fr] gap-8 items-center"
        >
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-stone-500 mb-2">
              Best fit
            </p>
            <h3 className="text-2xl font-bold text-stone-950">
              Built for teams that need expert direction, not a big agency.
            </h3>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {fitSignals.map((signal) => (
              <div
                key={signal}
                className="bg-[#f7f6f2] border border-stone-300 rounded-md px-4 py-3 text-sm font-semibold text-stone-700"
              >
                {signal}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
