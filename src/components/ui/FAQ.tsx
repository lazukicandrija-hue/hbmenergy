"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { translations } from "@/data/translations";

const FAQItem = ({ q, a, isOpen, onClick }: { q: string; a: string; isOpen: boolean; onClick: () => void }) => {
  return (
    <div className="border border-gray-800 bg-gray-900/50 rounded-xl overflow-hidden transition-all duration-300 hover:border-bhm-orange/50">
      <button
        className="w-full px-6 py-5 text-left flex justify-between items-center focus:outline-none"
        onClick={onClick}
      >
        <h4 className={`text-lg font-medium pr-8 transition-colors duration-300 ${isOpen ? 'text-bhm-orange' : 'text-gray-200'}`}>
          {q}
        </h4>
        <ChevronDown
          className={`w-5 h-5 flex-shrink-0 text-gray-400 transition-transform duration-300 ${isOpen ? 'rotate-180 text-bhm-orange' : ''}`}
        />
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
          >
            <div className="px-6 pb-6 text-gray-400 leading-relaxed">
              {a}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const FAQ = () => {
  const [openCategory, setOpenCategory] = useState<number>(0);
  const [openItemIdx, setOpenItemIdx] = useState<string | null>(null);
  const { lang } = useLanguage();
  const t = translations[lang].faq;

  const toggleItem = (key: string) => {
    setOpenItemIdx(openItemIdx === key ? null : key);
  };

  return (
    <section id="faq" className="py-24 bg-bhm-dark relative">
      {/* Decorative background element */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-bhm-orange/5 to-transparent pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10 max-w-6xl">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            className="text-3xl md:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400"
          >
            {t.heading}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ delay: 0.1 }}
            className="text-gray-400 mt-4 max-w-2xl mx-auto"
          >
            {t.subheading}
          </motion.p>
        </div>

        <div className="flex flex-col lg:flex-row gap-12">
          {/* Category Tabs */}
          <div className="lg:w-1/3">
            <div className="sticky top-32 flex flex-col gap-2">
              {t.categories.map((category, idx) => (
                <button
                  key={idx}
                  onClick={() => setOpenCategory(idx)}
                  className={`text-left px-6 py-4 rounded-xl font-medium transition-all duration-300 ${
                    openCategory === idx
                      ? 'bg-bhm-orange text-white shadow-lg shadow-bhm-orange/20 scale-105'
                      : 'bg-gray-900/50 text-gray-400 hover:bg-gray-800 hover:text-white'
                  }`}
                >
                  {category.category}
                </button>
              ))}
            </div>
          </div>

          {/* FAQ Items */}
          <div className="lg:w-2/3">
            <motion.div
              key={`${lang}-${openCategory}`}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4 }}
              className="flex flex-col gap-4"
            >
              <h3 className="text-2xl font-bold text-white mb-4 lg:hidden">
                {t.categories[openCategory].category}
              </h3>

              {t.categories[openCategory].questions.map((faq, idx) => {
                const itemKey = `${openCategory}-${idx}`;
                return (
                  <FAQItem
                    key={itemKey}
                    q={faq.q}
                    a={faq.a}
                    isOpen={openItemIdx === itemKey}
                    onClick={() => toggleItem(itemKey)}
                  />
                );
              })}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
