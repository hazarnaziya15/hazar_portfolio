'use client';

import { motion } from 'framer-motion';
import { ClipboardList, FileText, Gauge, Search, Wrench } from 'lucide-react';

const steps = [
  {
    icon: Search,
    title: 'Diagnose',
    description: 'Review the current website, analytics, funnel, channels, and the business goal behind the work.',
  },
  {
    icon: ClipboardList,
    title: 'Prioritise',
    description: 'Separate urgent fixes from nice-to-haves so time and budget go to the work with the clearest upside.',
  },
  {
    icon: FileText,
    title: 'Plan',
    description: 'Turn the findings into a short plan with ownership, timeline, channel assumptions, and success metrics.',
  },
  {
    icon: Wrench,
    title: 'Execute',
    description: 'Support implementation across copy, SEO, ads, landing pages, tracking, or campaign structure.',
  },
  {
    icon: Gauge,
    title: 'Measure',
    description: 'Read the data, explain what changed, and decide what to scale, pause, or improve next.',
  },
];

export default function Process() {
  return (
    <section id="process" className="py-20 bg-[#f7f6f2]">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="mb-14 max-w-3xl"
        >
          <p className="text-sm font-semibold uppercase tracking-wide text-emerald-900 mb-3">
            Process
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-stone-950 mb-4">
            Simple, direct, and measurable.
          </h2>
          <p className="text-xl text-stone-600">
            The work starts with clarity. Then we execute the few things most likely to move the business.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-px bg-stone-300 border border-stone-300">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.3, delay: index * 0.06, ease: [0.25, 0.46, 0.45, 0.94] }}
                className="bg-[#f7f6f2] p-6"
              >
                <div className="flex items-center justify-between mb-8">
                  <Icon className="text-emerald-900" size={26} />
                  <span className="text-sm font-semibold text-stone-400">{String(index + 1).padStart(2, '0')}</span>
                </div>
                <h3 className="text-xl font-bold text-stone-950 mb-3">
                  {step.title}
                </h3>
                <p className="text-stone-600 leading-relaxed">
                  {step.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
