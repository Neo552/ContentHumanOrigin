'use client';

import { useTranslations } from 'next-intl';

export default function ImpressumPage() {
  const t = useTranslations('legal.impressum');

  return (
    <div className="bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">
          {t('title')}
        </h1>

        <div className="prose prose-lg max-w-none">
          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              {t('provider_title')}
            </h2>
            <p className="text-gray-700 mb-2">
              Simon Schwer<br />
              Wolfringstraße 14<br />
              90765 Fürth<br />
              Deutschland
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              {t('contact_title')}
            </h2>
            <p className="text-gray-700">
              E-Mail: <a href="mailto:contact@contenhumanorigin.org" className="text-primary-600 hover:text-primary-700">
                contact@contenhumanorigin.org
              </a>
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              {t('business_title')}
            </h2>
            <p className="text-gray-700">
              {t('business_type')}: Einzelunternehmen
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              {t('responsible_title')}
            </h2>
            <p className="text-gray-700">
              {t('responsible_text')}
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              {t('dispute_title')}
            </h2>
            <p className="text-gray-700 mb-4">
              {t('dispute_text')}
            </p>
            <p className="text-gray-700">
              EU-Streitschlichtung: <a
                href="https://ec.europa.eu/consumers/odr/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary-600 hover:text-primary-700"
              >
                https://ec.europa.eu/consumers/odr/
              </a>
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              {t('liability_content_title')}
            </h2>
            <p className="text-gray-700 mb-4">
              {t('liability_content_text')}
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              {t('liability_links_title')}
            </h2>
            <p className="text-gray-700">
              {t('liability_links_text')}
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              {t('copyright_title')}
            </h2>
            <p className="text-gray-700">
              {t('copyright_text')}
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
