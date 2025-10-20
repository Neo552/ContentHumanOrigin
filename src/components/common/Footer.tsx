'use client';

import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { usePathname } from 'next/navigation';

export default function Footer() {
  const t = useTranslations();
  const pathname = usePathname();
  const currentYear = new Date().getFullYear();

  // Get current locale from pathname
  const currentLocale = pathname.split('/')[1];

  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* About */}
          <div>
            <h3 className="text-white font-bold text-lg mb-4">Human Origin Content</h3>
            <p className="text-sm mb-3">
              {t('footer.description')}
            </p>
            <p className="text-sm text-primary-400">
              humanorigincontent.org
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">{t('footer.navigation')}</h4>
            <ul className="space-y-2">
              <li>
                <Link href={`/${currentLocale}`} className="hover:text-white transition">
                  {t('nav.home')}
                </Link>
              </li>
              <li>
                <Link href={`/${currentLocale}/manifest`} className="hover:text-white transition">
                  {t('nav.manifest')}
                </Link>
              </li>
              <li>
                <Link href={`/${currentLocale}/creators`} className="hover:text-white transition">
                  {t('nav.creators')}
                </Link>
              </li>
              <li>
                <a href={`/${currentLocale}#how-it-works`} className="hover:text-white transition">
                  {t('nav.how_it_works')}
                </a>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-white font-semibold mb-4">{t('footer.legal')}</h4>
            <ul className="space-y-2">
              <li>
                <Link href={`/${currentLocale}/legal/privacy`} className="hover:text-white transition">
                  {t('footer.privacy')}
                </Link>
              </li>
              <li>
                <Link href={`/${currentLocale}/legal/terms`} className="hover:text-white transition">
                  {t('footer.terms')}
                </Link>
              </li>
              <li>
                <Link href={`/${currentLocale}/legal/impressum`} className="hover:text-white transition">
                  {t('footer.imprint')}
                </Link>
              </li>
            </ul>
          </div>

          {/* Community */}
          <div>
            <h4 className="text-white font-semibold mb-4">{t('footer.community')}</h4>
            <ul className="space-y-2">
              <li>
                <a href="https://reddit.com" target="_blank" rel="noopener noreferrer" className="hover:text-white transition">
                  Reddit
                </a>
              </li>
              <li>
                <a href="https://discord.com" target="_blank" rel="noopener noreferrer" className="hover:text-white transition">
                  Discord
                </a>
              </li>
              <li>
                <Link href={`/${currentLocale}/contact`} className="hover:text-white transition">
                  {t('footer.contact')}
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-sm text-center">
          <p>&copy; {currentYear} Human Origin Content. {t('footer.rights')}</p>
        </div>
      </div>
    </footer>
  );
}
