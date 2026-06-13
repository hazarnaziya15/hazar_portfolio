'use client';

import { motion } from 'framer-motion';
import { BarChart3, FileSearch, MousePointerClick, PenLine, Search, Target } from 'lucide-react';

const services = [
  {
    icon: FileSearch,
    title: 'Marketing Audit',
    description: 'A practical review of your website, tracking, offers, competitors, and channel performance so you know what to fix first.',
  },
  {
    icon: Search,
    title: 'SEO Strategy',
    description: 'Keyword intent, page structure, technical priorities, and content plans built around searches that can bring qualified demand.',
  },
  {
    icon: MousePointerClick,
    title: 'Paid Media',
    description: 'Lean campaign planning, landing page alignment, and reporting for Google, Meta, or other paid channels you already use.',
  },
  {
    icon: PenLine,
    title: 'Content Direction',
    description: 'Clear positioning, campaign copy, and content briefs that help your audience understand why they should choose you.',
  },
  {
    icon: BarChart3,
    title: 'Analytics Setup',
    description: 'Event tracking, conversion goals, dashboards, and simple reports that connect marketing activity to business outcomes.',
  },
  {
    icon: Target,
    title: 'Growth Roadmap',
    description: 'A focused 30, 60, or 90-day plan that defines the channel tests, budget, priorities, and decisions for the next stage.',
  },
];

export default function Services() {
  return (
    <section id="services" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="mb-14 max-w-3xl"
        >
          <p className="text-sm font-semibold uppercase tracking-wide text-emerald-900 mb-3">
            Focus Areas
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-stone-950 mb-4">
            Marketing help without agency theatre.
          </h2>
          <p className="text-xl text-stone-600">
            I work best where strategy, execution, and measurement need to meet.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-y border-stone-200">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.3, delay: index * 0.04, ease: [0.25, 0.46, 0.45, 0.94] }}
                className="bg-white p-7 border-b md:border-r border-stone-200 last:border-r-0"
              >
                <div className="w-11 h-11 bg-[#f2efe7] rounded-md flex items-center justify-center mb-6">
                  <Icon className="text-emerald-900" size={23} />
                </div>
                <h3 className="text-xl font-bold text-stone-950 mb-3">
                  {service.title}
                </h3>
                <p className="text-stone-600 leading-relaxed">
                  {service.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
