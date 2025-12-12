'use client';

import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface FAQ {
  id: number;
  question: string;
  answer: string;
}

interface FAQsPageProps {
  faqs: FAQ[];
}

const FAQsPage: React.FC<FAQsPageProps> = ({ faqs }) => {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  // Split FAQs into two arrays for the two columns - memoized to prevent re-renders
  const leftColumnFaqs = useMemo(() => faqs.filter((_, index) => index % 2 === 0), [faqs]);
  const rightColumnFaqs = useMemo(() => faqs.filter((_, index) => index % 2 === 1), [faqs]);

  const toggleFaq = (id: number): void => {
    setOpenFaq(openFaq === id ? null : id);
  };

  // Enhanced FAQ Item component with plus icon design
  const FaqItem: React.FC<{ faq: FAQ }> = ({ faq }) => {
    const isOpen = openFaq === faq.id;

    return (
      <motion.div
        className="relative border border-gray-200 rounded-xl bg-white shadow-sm mb-4 hover:shadow-md"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        style={{ zIndex: isOpen ? 50 : 1 }}
      >
        <motion.button
          onClick={() => toggleFaq(faq.id)}
          className="relative w-full px-5 py-4 text-left flex justify-between items-center group hover:bg-gray-50 transition-colors duration-200 rounded-xl z-10 bg-white"
          aria-expanded={isOpen}
          aria-controls={`faq-content-${faq.id}`}
        >
          <span className="text-gray-700 font-normal text-sm md:text-base pr-4">
            {faq.question}
          </span>
          <motion.div
            className="flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center bg-[#00395c] transition-colors duration-300"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            <motion.svg
              className="w-4 h-4 text-white"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              animate={{ rotate: isOpen ? 45 : 0 }}
              transition={{ duration: 0.3, type: 'spring', stiffness: 200 }}
            >
              <line x1="12" y1="5" x2="12" y2="19" />
              <line x1="5" y1="12" x2="19" y2="12" />
            </motion.svg>
          </motion.div>
        </motion.button>

        <AnimatePresence initial={false}>
          {isOpen && (
            <motion.div
              id={`faq-content-${faq.id}`}
              className="absolute top-full left-0 right-0 bg-white border border-gray-200 rounded-xl shadow-lg mt-1 z-40"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{
                duration: 0.3,
                ease: 'easeInOut',
              }}
            >
              <div className="px-5 py-4 text-sm md:text-base text-gray-600 leading-relaxed">
                {faq.answer}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    );
  };

  return (
    <div className="min-h-screen w-full py-16 px-4 bg-gray-50">
      <motion.h1
        className="text-3xl md:text-4xl font-semibold text-center text-gray-800 mb-12"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
      >
        Frequently Asked Questions
      </motion.h1>

      <div className="max-w-6xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Left Column */}
          <motion.div
            className="space-y-0"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            {leftColumnFaqs.map((faq) => (
              <FaqItem key={faq.id} faq={faq} />
            ))}
          </motion.div>

          {/* Right Column */}
          <motion.div
            className="space-y-0"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            {rightColumnFaqs.map((faq) => (
              <FaqItem key={faq.id} faq={faq} />
            ))}
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default FAQsPage;
