'use client';

import { motion } from 'framer-motion';

const principles = [
  {
    title: 'No channel worship',
    content: 'SEO, ads, content, and social are tools. The right choice depends on your audience, budget, timeline, and offer.',
  },
  {
    title: 'Plain reporting',
    content: 'Reports should explain what happened, why it matters, and what decision should follow. Vanity metrics stay secondary.',
  },
  {
    title: 'Useful execution',
    content: 'Strategy only matters when it changes the work. I keep recommendations tied to copy, pages, campaigns, and tracking.',
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-20 bg-[#f7f6f2]">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="mb-14 max-w-3xl"
        >
          <p className="text-sm font-semibold uppercase tracking-wide text-emerald-900 mb-3">
            Working Style
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-stone-950 mb-4">
            Less hype. Better marketing judgement.
          </h2>
          <p className="text-xl text-stone-600">
            The work is built around focus, honest diagnosis, and measurable next steps.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {principles.map((principle, index) => (
            <motion.div
              key={principle.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.3, delay: index * 0.05, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="bg-white p-7 rounded-lg border border-stone-200"
            >
              <span className="text-sm font-semibold text-stone-400">
                {String(index + 1).padStart(2, '0')}
              </span>
              <h3 className="text-2xl font-bold text-stone-950 mt-8 mb-4">
                {principle.title}
              </h3>
              <p className="text-stone-600 leading-relaxed">
                {principle.content}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
