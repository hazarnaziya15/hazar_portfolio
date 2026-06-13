'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, CheckCircle2, ChevronDown, Mail } from 'lucide-react';
import { useState } from 'react';

const faqs = [
  {
    question: 'Are you an agency?',
    answer: 'No. This is a personal portfolio for independent digital marketing consulting and hands-on support. You work directly with me.',
  },
  {
    question: 'What can you help with?',
    answer: 'I can help with marketing audits, SEO strategy, paid media reviews, content direction, landing page improvements, analytics setup, and growth planning.',
  },
  {
    question: 'Do you execute or only advise?',
    answer: 'Both are possible. Some projects are strategy-only, while others include implementation support across campaign structure, copy, reporting, and optimisation.',
  },
  {
    question: 'How long does a project take?',
    answer: 'A focused audit can usually be scoped as a short project. Broader strategy, campaign support, or ongoing optimisation can run as a monthly retainer.',
  },
  {
    question: 'What do you need before starting?',
    answer: 'A clear business goal, access to relevant analytics or campaign data where available, and context on your audience, offer, current channels, and constraints.',
  },
  {
    question: 'How do you measure success?',
    answer: 'Success metrics depend on the project, but usually include qualified traffic, leads, conversions, acquisition cost, landing page performance, or content/search visibility.',
  },
];

const engagementNotes = [
  'Best when you already have a website, offer, or campaign to improve.',
  'Useful for founders who need direction before hiring a full team.',
  'Works as a one-off audit, short project, or focused monthly support.',
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="mb-14 max-w-3xl"
        >
          <p className="text-sm font-semibold uppercase tracking-wide text-emerald-900 mb-3">
            FAQ
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-stone-950 mb-4">
            Questions before hiring me.
          </h2>
          <p className="text-xl text-stone-600">
            A direct overview of how this type of work is usually scoped.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_380px] gap-8 items-start">
          <div className="space-y-3">
            {faqs.map((faq, index) => (
              <motion.div
                key={faq.question}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: index * 0.04 }}
                className="bg-white border border-stone-200 rounded-md overflow-hidden"
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full px-6 py-5 flex items-center justify-between text-left focus:outline-none focus:ring-2 focus:ring-emerald-800 focus:ring-inset cursor-pointer"
                  aria-expanded={openIndex === index}
                  aria-controls={`faq-answer-${index}`}
                >
                  <span className="text-lg font-semibold text-stone-950 pr-8">
                    {faq.question}
                  </span>
                  <motion.div
                    animate={{ rotate: openIndex === index ? 180 : 0 }}
                    transition={{ duration: 0.2 }}
                    className="flex-shrink-0"
                  >
                    <ChevronDown className="text-stone-500" size={24} />
                  </motion.div>
                </button>

                <AnimatePresence>
                  {openIndex === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      id={`faq-answer-${index}`}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-5 text-stone-600 leading-relaxed">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>

          <motion.aside
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.35, delay: 0.12 }}
            className="bg-[#f7f6f2] border border-stone-200 rounded-lg p-6 lg:sticky lg:top-24"
          >
            <p className="text-sm font-semibold uppercase tracking-wide text-emerald-900 mb-3">
              Quick Fit
            </p>
            <h3 className="text-2xl font-bold text-stone-950 mb-4">
              Good projects start with a clear business question.
            </h3>
            <p className="text-stone-600 leading-relaxed mb-6">
              The strongest starting point is usually: what are you trying to improve, what have you
              tried, and what would make the next 30 days worthwhile?
            </p>

            <div className="space-y-4 mb-7">
              {engagementNotes.map((note) => (
                <div key={note} className="flex items-start gap-3">
                  <CheckCircle2 className="text-emerald-800 mt-1 flex-shrink-0" size={19} />
                  <span className="text-sm text-stone-700 leading-6">{note}</span>
                </div>
              ))}
            </div>

            <a
              href="#contact"
              className="inline-flex w-full items-center justify-center gap-2 bg-stone-950 text-white rounded-md px-5 py-3 font-semibold hover:bg-emerald-900 transition-colors"
            >
              Ask About a Project <ArrowRight size={18} />
            </a>
            <a
              href="mailto:hello@hazardigital.com"
              className="mt-3 inline-flex w-full items-center justify-center gap-2 border border-stone-300 bg-white text-stone-800 rounded-md px-5 py-3 font-semibold hover:border-emerald-800 hover:text-emerald-900 transition-colors"
            >
              <Mail size={18} />
              Email Directly
            </a>
          </motion.aside>
        </div>
      </div>
    </section>
  );
}
