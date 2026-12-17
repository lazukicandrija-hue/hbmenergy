'use client';

import React from 'react';
import Header from '@/components/ui/Header';
import Footer from '@/components/ui/Footer';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, Clock, User } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { translations } from '@/data/translations';

interface BlogArticleLayoutProps {
  image: string;
  titleSr: string;
  titleEn: string;
  readTimeSr: string;
  readTimeEn: string;
  contentSr: React.ReactNode;
  contentEn: React.ReactNode;
}

export default function BlogArticleLayout({
  image,
  titleSr,
  titleEn,
  readTimeSr,
  readTimeEn,
  contentSr,
  contentEn,
}: BlogArticleLayoutProps) {
  const { lang } = useLanguage();
  const t = translations[lang].blog;
  const title = lang === 'en' ? titleEn : titleSr;
  const readTime = lang === 'en' ? readTimeEn : readTimeSr;

  return (
    <main className="relative min-h-screen bg-bhm-dark text-gray-300">
      <Header />

      {/* Hero Section of the Article */}
      <div className="relative pt-32 pb-16 lg:pt-40 lg:pb-24 border-b border-white/5">
        <div className="absolute inset-0 z-0">
          <Image
            src={image}
            alt={title}
            fill
            className="object-cover opacity-20"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-bhm-dark via-bhm-dark/80 to-bhm-dark/40" />
        </div>

        <div className="container mx-auto px-4 relative z-10 max-w-4xl">
          <Link href="/#blog" className="inline-flex items-center text-bhm-orange hover:text-white transition-colors mb-8 font-medium">
            <ArrowLeft className="w-4 h-4 mr-2" />
            {t.backToBlog}
          </Link>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
            {title}
          </h1>

          <div className="flex flex-wrap items-center gap-6 text-sm text-gray-400">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4" />
              <span>{readTime}</span>
            </div>
            <div className="flex items-center gap-2">
              <User className="w-4 h-4" />
              <span>{t.author}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Article Content */}
      <div className="container mx-auto px-4 py-16 max-w-3xl">
        <article className="text-gray-300 text-lg leading-relaxed">
          {lang === 'en' ? contentEn : contentSr}
        </article>
      </div>

      <Footer />
    </main>
  );
}
