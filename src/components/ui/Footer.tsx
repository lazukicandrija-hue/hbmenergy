'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';
import { translations } from '@/data/translations';

export default function Footer() {
  const { lang } = useLanguage();
  const t = translations[lang].footer;

  return (
    <footer className="border-t border-white/5 bg-bhm-dark py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top part */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8 mb-4">
          {/* Brand */}
          <div className="flex flex-col items-center md:items-start gap-4">
            <Link href="/">
              <Image
                src="/logo-white.svg"
                alt="BHM Energy Logo"
                width={160}
                height={44}
                className="h-10 w-auto object-contain"
              />
            </Link>
            <p className="text-sm text-gray-500 text-center md:text-left">
              {t.tagline}
            </p>
          </div>

          {/* Navigacija */}
          <div className="flex flex-col items-center md:items-start gap-3">
            <h4 className="text-white font-bold tracking-wider mb-2">{t.navHeading}</h4>
            <Link href="/#services" className="text-sm text-gray-500 hover:text-bhm-orange transition">
              {t.navServices}
            </Link>
            <Link href="/#blog" className="text-sm text-gray-500 hover:text-bhm-orange transition">
              {t.navBlog}
            </Link>
            <Link href="/#faq" className="text-sm text-gray-500 hover:text-bhm-orange transition">
              {t.navFaq}
            </Link>
            <Link href="/#contact" className="text-sm text-gray-500 hover:text-bhm-orange transition">
              {t.navContact}
            </Link>
          </div>

          {/* Pravno */}
          <div className="flex flex-col items-center md:items-start gap-3">
            <h4 className="text-white font-bold tracking-wider mb-2">{t.legalHeading}</h4>
            <Link href="/politika-privatnosti" className="text-sm text-gray-500 hover:text-bhm-orange transition">
              {t.privacy}
            </Link>
            <Link href="/uslovi-koriscenja" className="text-sm text-gray-500 hover:text-bhm-orange transition">
              {t.terms}
            </Link>
            <Link href="/kolacici" className="text-sm text-gray-500 hover:text-bhm-orange transition">
              {t.cookies}
            </Link>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/5 my-8"></div>

        {/* Bottom part */}
        <div className="flex flex-col md:flex-row justify-between items-end gap-4">
          <p className="text-xs text-gray-600 pb-1">
            {t.rights}
          </p>
          <div className="flex flex-col items-center md:items-end gap-1 mt-4 md:mt-0">
            <p className="text-xs text-gray-500 font-medium text-center md:text-right">{t.companyName}</p>
            <p className="text-xs text-gray-600 text-center md:text-right">{t.branchName}</p>
            <p className="text-xs text-gray-600 text-center md:text-right">PIB: 104234254 | MB: 20120754</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
