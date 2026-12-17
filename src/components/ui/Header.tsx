'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { usePathname, useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { translations } from '@/data/translations';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { lang, setLang } = useLanguage();
  const t = translations[lang];
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);

    if (pathname !== '/') {
      router.push(href === '#hero' ? '/' : `/${href}`);
      return;
    }

    if (href === '#hero') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const LanguageSwitcher = () => (
    <div
      className="inline-flex items-center rounded-full bg-white/5 border border-white/15 p-0.5 backdrop-blur-md"
      role="group"
      aria-label="Language switcher"
    >
      <button
        type="button"
        onClick={() => setLang('sr')}
        className={`px-2.5 py-1 rounded-full text-xs font-bold tracking-wider transition-all duration-200 ${
          lang === 'sr'
            ? 'bg-bhm-orange text-white shadow-sm shadow-bhm-orange/40'
            : 'text-gray-300 hover:text-white'
        }`}
        aria-pressed={lang === 'sr'}
      >
        SRB
      </button>
      <button
        type="button"
        onClick={() => setLang('en')}
        className={`px-2.5 py-1 rounded-full text-xs font-bold tracking-wider transition-all duration-200 ${
          lang === 'en'
            ? 'bg-bhm-orange text-white shadow-sm shadow-bhm-orange/40'
            : 'text-gray-300 hover:text-white'
        }`}
        aria-pressed={lang === 'en'}
      >
        ENG
      </button>
    </div>
  );

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-bhm-dark/90 backdrop-blur-lg border-b border-gray-800/50 shadow-lg shadow-black/20'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                setIsMobileMenuOpen(false);
                if (pathname !== '/') {
                  router.push('/');
                } else {
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }
              }}
              className="cursor-pointer"
            >
              <Image
                src="/logo-white.svg"
                alt="BHM Energy"
                width={180}
                height={50}
                className="h-[44px] w-auto object-contain"
                priority
              />
            </a>
          </div>

          {/* Desktop Navigation + Language Switcher */}
          <div className="hidden md:flex items-center gap-3">
            <nav className="flex items-center space-x-1">
              {t.nav.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className="relative text-gray-300 hover:text-white transition-colors duration-300 font-medium text-sm tracking-wide px-3.5 py-2 rounded-lg hover:bg-white/5"
                >
                  {link.name}
                </a>
              ))}
            </nav>

            <div className="pl-2 ml-1 border-l border-white/10">
              <LanguageSwitcher />
            </div>
          </div>

          {/* Mobile Language Switcher + Menu Button */}
          <div className="md:hidden flex items-center gap-2">
            <LanguageSwitcher />
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-gray-300 hover:text-bhm-orange transition-colors duration-300 focus:outline-none p-2"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-bhm-dark/95 backdrop-blur-lg border-b border-gray-800/50 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-1 sm:px-6">
              {t.nav.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className="block px-3 py-3 text-base font-medium text-gray-300 hover:text-bhm-orange hover:bg-gray-800/50 rounded-md transition-colors duration-300"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
