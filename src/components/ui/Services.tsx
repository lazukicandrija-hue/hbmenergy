"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { PenTool, Network, Shield, CloudLightning, Lightbulb, Wrench, X } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { translations } from "@/data/translations";

const serviceMeta = [
  { id: "01", icon: PenTool, image: "/images/service_01.jpg" },
  { id: "02", icon: Network, image: "/images/service_02.jpg" },
  { id: "03", icon: Shield, image: "/images/service_03.jpg" },
  { id: "04", icon: CloudLightning, image: "/images/service_04.jpg" },
  { id: "05", icon: Lightbulb, image: "/images/service_05.jpg" },
  { id: "06", icon: Wrench, image: "/images/service_06.jpg" },
];

const Services = () => {
  const [selectedServiceId, setSelectedServiceId] = useState<string | null>(null);
  const { lang } = useLanguage();
  const t = translations[lang].services;

  const services = t.items.map((item, idx) => ({
    ...item,
    icon: serviceMeta[idx].icon,
    image: serviceMeta[idx].image,
  }));

  const selectedService = selectedServiceId
    ? services.find((s) => s.id === selectedServiceId) || null
    : null;

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedServiceId(null);
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, []);

  return (
    <section id="services" className="py-24 relative">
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

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                onClick={() => setSelectedServiceId(service.id)}
                className="glow-card rounded-2xl p-0 overflow-hidden group bg-gray-900 border border-gray-800 cursor-pointer flex flex-col h-full"
              >
                <div className="relative overflow-hidden h-48 w-full shrink-0">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/40 to-transparent opacity-80"></div>

                  <div className="absolute bottom-4 left-6 text-5xl font-black text-white/30 drop-shadow-lg">
                    {service.id}
                  </div>
                </div>
                <div className="p-6 relative flex flex-col flex-grow">
                  <div className="bg-bhm-orange/10 p-3 rounded-xl inline-flex mb-4 w-fit group-hover:bg-bhm-orange/20 transition-colors">
                    <Icon className="w-6 h-6 text-bhm-orange" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-bhm-orange transition-colors">{service.title}</h3>
                  <p className="text-sm text-gray-400 leading-relaxed mb-6">{service.short}</p>

                  <div className="mt-auto pt-4 border-t border-white/5 flex items-center text-sm font-semibold text-bhm-orange opacity-80 group-hover:opacity-100 transition-opacity">
                    {t.learnMore} <span className="ml-2">→</span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Modal Overlay */}
      <AnimatePresence>
        {selectedService && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedServiceId(null)}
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
                onClick={() => setSelectedServiceId(null)}
                className="absolute top-4 right-4 z-10 bg-black/50 hover:bg-black p-2 rounded-full text-white/70 hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Modal Image Header */}
              <div className="relative h-48 w-full">
                <Image
                  src={selectedService.image}
                  alt={selectedService.title}
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900 to-transparent"></div>
                <div className="absolute bottom-6 left-6 flex items-center gap-4">
                  <div className="bg-bhm-orange p-3 rounded-xl shadow-lg">
                    <selectedService.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-white drop-shadow-md">
                    {selectedService.id} — {selectedService.title}
                  </h3>
                </div>
              </div>

              {/* Modal Content */}
              <div className="p-6 md:p-8">
                <h4 className="text-xl font-semibold mb-4 text-white">{selectedService.detailHeading}</h4>
                {selectedService.paragraphs.map((p, idx) => (
                  <p key={idx} className="mb-4 text-gray-300">{p}</p>
                ))}
                <p className="mb-2 text-white font-medium">{selectedService.listTitle}</p>
                <ul className="list-disc pl-5 text-gray-300 space-y-1">
                  {selectedService.list.map((li, idx) => (
                    <li key={idx}>{li}</li>
                  ))}
                </ul>
                {selectedService.note && (
                  <p className="text-sm italic text-gray-500 mt-6">{selectedService.note}</p>
                )}

                <div className="mt-8 pt-6 border-t border-gray-800 flex justify-end">
                  <button
                    onClick={() => setSelectedServiceId(null)}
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

export default Services;
