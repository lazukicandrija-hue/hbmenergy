"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { translations } from "@/data/translations";

const TargetAudience = () => {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const { lang } = useLanguage();
  const t = translations[lang].audience;

  const selectedAudience = selectedIndex !== null ? t.items[selectedIndex] : null;

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedIndex(null);
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, []);

  return (
    <section id="audience" className="py-24 relative bg-gray-900/50">
      <div className="container mx-auto px-4 relative z-10">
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

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {t.items.map((audience, index) => (
            <motion.div
              key={audience.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              onClick={() => setSelectedIndex(index)}
              className="glow-card rounded-2xl p-0 overflow-hidden group bg-gray-900 border border-gray-800 cursor-pointer flex flex-col h-full"
            >
              <div className="relative overflow-hidden h-56 w-full shrink-0 bg-gradient-to-r from-bhm-orange/40 via-gray-800 to-gray-900">
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent"></div>

                <div className="absolute bottom-6 left-6 text-5xl drop-shadow-lg">
                  {audience.id}
                </div>
              </div>
              <div className="p-8 relative flex flex-col flex-grow bg-gray-900">
                <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-bhm-orange transition-colors">{audience.title}</h3>
                <p className="text-sm text-gray-400 leading-relaxed mb-6">{audience.short}</p>

                <div className="mt-auto pt-4 border-t border-white/5 flex items-center text-sm font-semibold text-bhm-orange opacity-80 group-hover:opacity-100 transition-opacity">
                  {t.detailsBtn} <span className="ml-2">→</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Modal Overlay */}
      <AnimatePresence>
        {selectedAudience && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedIndex(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm overflow-y-auto"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              transition={{ type: "spring", duration: 0.5 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-gray-900 border border-gray-800 rounded-2xl w-full max-w-2xl overflow-hidden shadow-2xl relative my-8"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedIndex(null)}
                className="absolute top-4 right-4 z-10 bg-black/50 hover:bg-black p-2 rounded-full text-white/70 hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Modal Image Header */}
              <div className="relative h-48 w-full bg-gradient-to-r from-bhm-orange/40 via-gray-800 to-gray-900">
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900 to-transparent"></div>
                <div className="absolute bottom-6 left-6 flex items-center gap-4">
                  <div className="bg-bhm-orange p-3 rounded-xl shadow-lg text-2xl">
                    {selectedAudience.id}
                  </div>
                  <h3 className="text-2xl font-bold text-white drop-shadow-md">
                    {selectedAudience.title}
                  </h3>
                </div>
              </div>

              {/* Modal Content */}
              <div className="p-6 md:p-8">
                <h4 className="text-xl font-semibold mb-4 text-white">{selectedAudience.short}</h4>
                <p className="text-gray-300 leading-relaxed">
                  {selectedAudience.detailText}
                </p>

                <div className="mt-8 pt-6 border-t border-gray-800 flex justify-end">
                  <button
                    onClick={() => setSelectedIndex(null)}
                    className="px-6 py-2 rounded-lg bg-white/5 hover:bg-white/10 text-white font-medium transition-colors"
                  >
                    {t.close}
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default TargetAudience;
