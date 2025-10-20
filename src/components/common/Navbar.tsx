'use client';

import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { usePathname, useRouter } from 'next/navigation';
import { useState, useEffect } from 'react';

interface User {
  id: string;
  email: string;
  role: string;
}

export default function Navbar() {
  const t = useTranslations();
  const pathname = usePathname();
  const router = useRouter();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [user, setUser] = useState<User | null>(null);

  // Get current locale from pathname
  const currentLocale = pathname.split('/')[1];
  const isGerman = currentLocale === 'de';

  // Check if user is logged in
  useEffect(() => {
    const userStr = localStorage.getItem('user');
    if (userStr) {
      try {
        setUser(JSON.parse(userStr));
      } catch {
        localStorage.removeItem('user');
      }
    }
  }, [pathname]); // Re-check on route change

  const toggleLanguage = () => {
    const newLocale = isGerman ? 'en' : 'de';
    const newPath = pathname.replace(`/${currentLocale}`, `/${newLocale}`);
    window.location.href = newPath;
  };

  const handleLogout = () => {
    localStorage.removeItem('user');
    setUser(null);
    router.push(`/${currentLocale}`);
  };

  return (
    <nav className="bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            <Link href={`/${currentLocale}`} className="flex items-center">
              <span className="text-2xl font-bold text-primary-600">HOC</span>
              <span className="ml-2 text-gray-700 hidden sm:block">Human Origin Content</span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            <Link href={`/${currentLocale}`} className="text-gray-700 hover:text-primary-600 transition">
              {t('nav.home')}
            </Link>
            <Link href={`/${currentLocale}/manifest`} className="text-gray-700 hover:text-primary-600 transition">
              {t('nav.manifest')}
            </Link>
            <Link href={`/${currentLocale}/creators`} className="text-gray-700 hover:text-primary-600 transition">
              {t('nav.creators')}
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

            {/* Auth Section */}
            {user ? (
              <div className="flex items-center space-x-4">
                <Link
                  href={`/${currentLocale}/dashboard`}
                  className="text-sm text-gray-700 hover:text-primary-600 transition"
                >
                  {user.email}
                </Link>
                <button
                  onClick={handleLogout}
                  className="text-sm text-gray-500 hover:text-gray-700 transition"
                >
                  {t('nav.logout')}
                </button>
              </div>
            ) : (
              <div className="flex items-center space-x-3">
                <Link
                  href={`/${currentLocale}/login`}
                  className="text-sm text-gray-700 hover:text-primary-600 transition font-medium"
                >
                  {t('nav.login')}
                </Link>
                <Link
                  href={`/${currentLocale}/register`}
                  className="btn-secondary text-sm px-4 py-2"
                >
                  {t('nav.register')}
                </Link>
                <Link href={`/${currentLocale}/sign-manifest`} className="btn-primary text-sm px-4 py-2">
                  {t('nav.apply')}
                </Link>
              </div>
            )}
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
              href={`/${currentLocale}/creators`}
              className="block px-3 py-2 text-gray-700 hover:bg-gray-50 rounded-md"
              onClick={() => setIsMenuOpen(false)}
            >
              {t('nav.creators')}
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

            {/* Auth Section - Mobile */}
            {user ? (
              <>
                <div className="border-t border-gray-200 pt-2 mt-2">
                  <div className="px-3 py-2 text-sm text-gray-600">
                    {user.email}
                  </div>
                  <Link
                    href={`/${currentLocale}/dashboard`}
                    className="block px-3 py-2 text-gray-700 hover:bg-gray-50 rounded-md"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Dashboard
                  </Link>
                  <button
                    onClick={() => {
                      handleLogout();
                      setIsMenuOpen(false);
                    }}
                    className="w-full text-left px-3 py-2 text-gray-700 hover:bg-gray-50 rounded-md"
                  >
                    {t('nav.logout')}
                  </button>
                </div>
              </>
            ) : (
              <>
                <div className="border-t border-gray-200 pt-2 mt-2 space-y-1">
                  <Link
                    href={`/${currentLocale}/login`}
                    className="block px-3 py-2 text-gray-700 hover:bg-gray-50 rounded-md"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {t('nav.login')}
                  </Link>
                  <Link
                    href={`/${currentLocale}/register`}
                    className="block px-3 py-2 text-gray-700 hover:bg-gray-50 rounded-md"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {t('nav.register')}
                  </Link>
                  <Link
                    href={`/${currentLocale}/sign-manifest`}
                    className="block px-3 py-2 bg-primary-600 text-white rounded-md text-center"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {t('nav.apply')}
                  </Link>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
