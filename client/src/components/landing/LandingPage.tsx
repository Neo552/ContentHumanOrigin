'use client';

import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { usePathname } from 'next/navigation';
import { useState, useEffect } from 'react';

export default function LandingPage() {
  const t = useTranslations();
  const pathname = usePathname();
  const currentLocale = pathname.split('/')[1];

  // Rotating content types
  const contentTypes = t('landing.content_types').split('|');
  const [currentType, setCurrentType] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsAnimating(true);
      setTimeout(() => {
        setCurrentType((prev) => (prev + 1) % contentTypes.length);
        setIsAnimating(false);
      }, 500);
    }, 3000);

    return () => clearInterval(interval);
  }, [contentTypes.length]);

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary-50 to-primary-100 py-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              {t('landing.hero_title_prefix')}{' '}
              <span
                className={`inline-block text-primary-600 transition-all duration-500 ${
                  isAnimating ? 'opacity-0 transform -translate-y-4' : 'opacity-100 transform translate-y-0'
                }`}
              >
                {contentTypes[currentType]}
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-700 mb-8 max-w-3xl mx-auto">
              {t('landing.hero_subtitle')}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="#how-it-works" className="btn-primary text-lg px-8 py-3">
                {t('landing.cta_primary')}
              </a>
              <Link href={`/${currentLocale}/manifest`} className="btn-secondary text-lg px-8 py-3">
                {t('landing.cta_secondary')}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="py-24 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-16 items-center mb-12">
            {/* Left: Content */}
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-8 leading-tight">
                {t('landing.problem_title')}
              </h2>
              <p className="text-xl md:text-2xl text-gray-300 mb-10 leading-relaxed">
                {t('landing.problem_desc')}
              </p>

              {/* Problem Points */}
              <ul className="space-y-5">
                {t('landing.problem_points').split('|').map((point, index) => (
                  <li key={index} className="flex items-start">
                    <div className="flex-shrink-0 mt-1">
                      <svg className="w-6 h-6 text-red-500" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <span className="ml-4 text-lg text-gray-200 leading-relaxed">{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right: Video Placeholder */}
            <div className="relative">
              <div className="aspect-video bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl border-2 border-gray-700 shadow-2xl flex items-center justify-center overflow-hidden">
                <div className="text-center p-8">
                  <svg className="w-24 h-24 text-gray-600 mx-auto mb-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <p className="text-gray-400 text-base font-medium">Video Placeholder</p>
                  <p className="text-gray-500 text-sm mt-2">KI-Slob Beispiele</p>
                </div>
              </div>
            </div>
          </div>

          {/* Highlight Box - Full Width */}
          <div className="relative bg-gradient-to-br from-red-950/50 via-red-900/30 to-gray-900/30 border-2 border-red-600/40 rounded-xl p-10 md:p-12 shadow-2xl overflow-hidden">
            {/* Decorative corner accent */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-red-500/10 rounded-bl-full"></div>
            <div className="absolute bottom-0 left-0 w-24 h-24 bg-red-500/10 rounded-tr-full"></div>

            <div className="relative text-center max-w-4xl mx-auto">
              <p className="text-2xl md:text-3xl font-bold text-white leading-relaxed">
                {t('landing.problem_highlight')}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16 bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-12">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                {t('landing.mission_title')}
              </h2>
              <p className="text-lg text-gray-600">
                {t('landing.mission_desc')}
              </p>
            </div>
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                {t('landing.dead_internet_title')}
              </h2>
              <p className="text-lg text-gray-600">
                {t('landing.dead_internet_desc')}
              </p>
            </div>
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                {t('landing.transparency_title')}
              </h2>
              <p className="text-lg text-gray-600">
                {t('landing.transparency_desc')}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How it Works Section */}
      <section id="how-it-works" className="py-20 bg-white scroll-mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-16">
            {t('landing.how_it_works_title')}
          </h2>

          <div className="grid md:grid-cols-3 gap-12">
            {/* Step 1 */}
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                1
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                {t('landing.step1_title')}
              </h3>
              <p className="text-gray-600">
                {t('landing.step1_description')}
              </p>
            </div>

            {/* Step 2 */}
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                2
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                {t('landing.step2_title')}
              </h3>
              <p className="text-gray-600">
                {t('landing.step2_description')}
              </p>
            </div>

            {/* Step 3 */}
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                3
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                {t('landing.step3_title')}
              </h3>
              <p className="text-gray-600">
                {t('landing.step3_description')}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Value of Human Work Section */}
      <section className="py-20 bg-primary-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            {t('landing.human_work_title')}
          </h2>
          <p className="text-xl md:text-2xl text-primary-100 max-w-3xl mx-auto mb-8">
            {t('landing.human_work_desc')}
          </p>
          <div className="grid md:grid-cols-3 gap-8 mt-12">
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
              <div className="text-3xl font-bold mb-2">💎</div>
              <h3 className="text-xl font-bold mb-2">{t('landing.value_valuable_title')}</h3>
              <p className="text-primary-100">{t('landing.value_valuable_desc')}</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
              <div className="text-3xl font-bold mb-2">🛡️</div>
              <h3 className="text-xl font-bold mb-2">{t('landing.value_protected_title')}</h3>
              <p className="text-primary-100">{t('landing.value_protected_desc')}</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
              <div className="text-3xl font-bold mb-2">👁️</div>
              <h3 className="text-xl font-bold mb-2">{t('landing.value_recognizable_title')}</h3>
              <p className="text-primary-100">{t('landing.value_recognizable_desc')}</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            {t('landing.cta_final_title')}
          </h2>
          <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
            {t('landing.cta_final_desc')}
          </p>
          <Link href={`/${currentLocale}/apply`} className="bg-white text-primary-600 px-8 py-3 rounded-lg font-medium hover:bg-gray-100 transition inline-block text-lg">
            {t('landing.cta_apply')}
          </Link>
        </div>
      </section>
    </div>
  );
}
