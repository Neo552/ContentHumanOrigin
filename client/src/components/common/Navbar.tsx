'use client';

import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { usePathname } from 'next/navigation';
import { useState } from 'react';

export default function Navbar() {
  const t = useTranslations();
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Get current locale from pathname
  const currentLocale = pathname.split('/')[1];
  const isGerman = currentLocale === 'de';

  const toggleLanguage = () => {
    const newLocale = isGerman ? 'en' : 'de';
    const newPath = pathname.replace(`/${currentLocale}`, `/${newLocale}`);
    window.location.href = newPath;
  };

  return (
    <nav className="bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            <Link href={`/${currentLocale}`} className="flex items-center">
              <span className="text-2xl font-bold text-primary-600">CHO</span>
              <span className="ml-2 text-gray-700 hidden sm:block">Content Human Origin</span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link href={`/${currentLocale}`} className="text-gray-700 hover:text-primary-600 transition">
              {t('nav.home')}
            </Link>
            <Link href={`/${currentLocale}/manifest`} className="text-gray-700 hover:text-primary-600 transition">
              {t('nav.manifest')}
            </Link>
            <Link href={`/${currentLocale}/about`} className="text-gray-700 hover:text-primary-600 transition">
              {t('nav.about')}
            </Link>
            <a href={`/${currentLocale}#how-it-works`} className="text-gray-700 hover:text-primary-600 transition">
              {t('nav.how_it_works')}
            </a>

            {/* Language Toggle */}
            <button
              onClick={toggleLanguage}
              className="text-sm text-gray-500 hover:text-gray-700 transition"
            >
              {isGerman ? 'EN' : 'DE'}
            </button>

            {/* Auth Buttons */}
            <Link href={`/${currentLocale}/apply`} className="btn-primary">
              {t('nav.apply')}
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-700 hover:text-primary-600"
            >
              <svg
                className="h-6 w-6"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {isMenuOpen ? (
                  <path d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-200">
          <div className="px-2 pt-2 pb-3 space-y-1">
            <Link
              href={`/${currentLocale}`}
              className="block px-3 py-2 text-gray-700 hover:bg-gray-50 rounded-md"
              onClick={() => setIsMenuOpen(false)}
            >
              {t('nav.home')}
            </Link>
            <Link
              href={`/${currentLocale}/manifest`}
              className="block px-3 py-2 text-gray-700 hover:bg-gray-50 rounded-md"
              onClick={() => setIsMenuOpen(false)}
            >
              {t('nav.manifest')}
            </Link>
            <Link
              href={`/${currentLocale}/about`}
              className="block px-3 py-2 text-gray-700 hover:bg-gray-50 rounded-md"
              onClick={() => setIsMenuOpen(false)}
            >
              {t('nav.about')}
            </Link>
            <a
              href={`/${currentLocale}#how-it-works`}
              className="block px-3 py-2 text-gray-700 hover:bg-gray-50 rounded-md"
              onClick={() => setIsMenuOpen(false)}
            >
              {t('nav.how_it_works')}
            </a>
            <button
              onClick={toggleLanguage}
              className="w-full text-left px-3 py-2 text-gray-700 hover:bg-gray-50 rounded-md"
            >
              {isGerman ? '🇬🇧 English' : '🇩🇪 Deutsch'}
            </button>
            <Link
              href={`/${currentLocale}/apply`}
              className="block px-3 py-2 bg-primary-600 text-white rounded-md text-center"
              onClick={() => setIsMenuOpen(false)}
            >
              {t('nav.apply')}
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
