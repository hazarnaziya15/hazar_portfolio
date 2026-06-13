'use client';

import { motion } from 'framer-motion';
import { ArrowRight, BarChart3, CheckCircle2, Search, Target } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="min-h-screen flex items-center bg-[#f7f6f2] pt-20">
      <div className="container mx-auto px-6 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="inline-block mb-4"
            >
              <span className="px-3 py-2 bg-white text-stone-700 rounded-md text-sm font-semibold flex items-center w-fit gap-2 border border-stone-200">
                <Target size={16} className="text-emerald-800" />
                Independent digital marketing expert
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="text-5xl md:text-6xl lg:text-7xl font-bold text-stone-950 mb-6 leading-tight"
            >
              Clear marketing strategy for businesses that need traction.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="text-xl text-stone-600 mb-8 leading-relaxed max-w-2xl"
            >
              I help founders and small teams find the channels worth investing in, fix weak funnels,
              and turn marketing activity into decisions you can actually measure.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <motion.a
                href="#contact"
                className="px-7 py-4 bg-stone-950 text-white rounded-md font-semibold text-lg flex items-center justify-center gap-2 hover:bg-emerald-900 transition-all duration-200 cursor-pointer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: 'spring', stiffness: 400, damping: 17 }}
              >
                Discuss a Project <ArrowRight size={20} />
              </motion.a>
              <motion.a
                href="#services"
                className="px-7 py-4 bg-white text-stone-800 rounded-md font-semibold text-lg border border-stone-300 flex items-center justify-center hover:border-emerald-800 hover:text-emerald-900 transition-all duration-200 cursor-pointer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: 'spring', stiffness: 400, damping: 17 }}
              >
                See Focus Areas
              </motion.a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-12 pt-8 border-t border-stone-300"
            >
              {[
                'SEO and search visibility',
                'Paid campaigns and landing pages',
                'Analytics, reporting, and conversion fixes',
              ].map((item) => (
                <div key={item} className="flex items-start gap-3 text-stone-700">
                  <CheckCircle2 className="mt-1 text-emerald-800 flex-shrink-0" size={18} />
                  <span className="text-sm leading-6">{item}</span>
                </div>
              ))}
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="relative"
          >
            <div className="bg-white border border-stone-200 rounded-lg shadow-sm overflow-hidden">
              <div className="border-b border-stone-200 px-5 py-4 flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold text-stone-950">Acquisition Review</p>
                  <p className="text-xs text-stone-500">Example planning dashboard</p>
                </div>
                <span className="text-xs font-semibold text-emerald-900 bg-emerald-50 px-3 py-1 rounded-md">
                  Priority map
                </span>
              </div>

              <div className="p-5 space-y-5">
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { label: 'Search', value: '42%', icon: Search },
                    { label: 'Paid', value: '31%', icon: Target },
                    { label: 'Content', value: '27%', icon: BarChart3 },
                  ].map((metric) => {
                    const Icon = metric.icon;
                    return (
                      <div key={metric.label} className="border border-stone-200 rounded-md p-4">
                        <Icon className="text-emerald-800 mb-3" size={20} />
                        <p className="text-2xl font-bold text-stone-950">{metric.value}</p>
                        <p className="text-xs text-stone-500">{metric.label}</p>
                      </div>
                    );
                  })}
                </div>

                <div className="space-y-3">
                  {[
                    { label: 'Landing page clarity', width: 'w-4/5' },
                    { label: 'Keyword intent coverage', width: 'w-3/5' },
                    { label: 'Conversion tracking', width: 'w-2/5' },
                  ].map((row) => (
                    <div key={row.label}>
                      <div className="flex justify-between text-sm mb-2">
                        <span className="font-medium text-stone-700">{row.label}</span>
                        <span className="text-stone-500">review</span>
                      </div>
                      <div className="h-2 bg-stone-100 rounded-full overflow-hidden">
                        <div className={`${row.width} h-full bg-emerald-800 rounded-full`} />
                      </div>
                    </div>
                  ))}
                </div>

                <div className="bg-[#f2efe7] border border-stone-200 rounded-md p-5">
                  <p className="text-sm font-semibold text-stone-950 mb-2">Next best move</p>
                  <p className="text-sm text-stone-600 leading-6">
                    Identify the highest intent pages, tighten message-market fit, then build a
                    30-day test around one measurable acquisition goal.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
