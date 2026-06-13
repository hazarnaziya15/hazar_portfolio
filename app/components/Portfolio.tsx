'use client';

import { motion } from 'framer-motion';
import { ArrowUpRight, BarChart3, FileSearch, LayoutDashboard } from 'lucide-react';

const projects = [
  {
    icon: FileSearch,
    title: 'Website and SEO Audit',
    category: 'Audit',
    description: 'A structured review of search visibility, content gaps, page experience, technical issues, and conversion friction.',
    outputs: ['Priority fixes', 'Keyword map', 'Landing page notes'],
  },
  {
    icon: LayoutDashboard,
    title: 'Acquisition Roadmap',
    category: 'Strategy',
    description: 'A practical plan for which channels to test, what budget to protect, and what results should trigger the next decision.',
    outputs: ['90-day plan', 'Channel assumptions', 'Measurement plan'],
  },
  {
    icon: BarChart3,
    title: 'Campaign Performance Review',
    category: 'Optimisation',
    description: 'A clear read on paid campaigns, reporting quality, creative performance, and landing page alignment.',
    outputs: ['Spend review', 'Tracking checks', 'Next tests'],
  },
];

export default function Portfolio() {
  return (
    <section id="portfolio" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="mb-14 max-w-3xl"
        >
          <p className="text-sm font-semibold uppercase tracking-wide text-emerald-900 mb-3">
            Work
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-stone-950 mb-4">
            The kind of work I can be hired for.
          </h2>
          <p className="text-xl text-stone-600">
            These are not inflated case studies. They are clear engagement types, built around useful deliverables.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {projects.map((project, index) => {
            const Icon = project.icon;
            return (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.3, delay: index * 0.05, ease: [0.25, 0.46, 0.45, 0.94] }}
                className="bg-[#f7f6f2] border border-stone-200 rounded-lg p-6"
              >
                <div className="flex items-start justify-between mb-8">
                  <div className="w-11 h-11 bg-white border border-stone-200 rounded-md flex items-center justify-center">
                    <Icon className="text-emerald-900" size={23} />
                  </div>
                  <span className="text-xs font-semibold text-stone-500 uppercase tracking-wide">
                    {project.category}
                  </span>
                </div>
                <h3 className="text-2xl font-bold text-stone-950 mb-3">
                  {project.title}
                </h3>
                <p className="text-stone-600 mb-6 leading-relaxed">
                  {project.description}
                </p>
                <div className="space-y-3 pt-5 border-t border-stone-200">
                  {project.outputs.map((output) => (
                    <div key={output} className="flex items-center justify-between text-sm text-stone-700">
                      <span>{output}</span>
                      <ArrowUpRight className="text-stone-400" size={16} />
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
