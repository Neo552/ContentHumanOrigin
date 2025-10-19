'use client';

import { useTranslations } from 'next-intl';

export default function PrivacyPage() {
  const t = useTranslations('legal.privacy');

  return (
    <div className="bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">
          {t('title')}
        </h1>

        <div className="prose prose-lg max-w-none">
          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              {t('intro_title')}
            </h2>
            <p className="text-gray-700 mb-4">
              {t('intro_text')}
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              {t('controller_title')}
            </h2>
            <p className="text-gray-700">
              Simon Schwer<br />
              Wolfringstraße 14<br />
              90765 Fürth<br />
              Deutschland<br />
              E-Mail: contact@contenhumanorigin.org
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              {t('data_collection_title')}
            </h2>

            <h3 className="text-xl font-semibold text-gray-900 mb-3 mt-6">
              {t('registration_data_title')}
            </h3>
            <p className="text-gray-700 mb-4">
              {t('registration_data_text')}
            </p>
            <ul className="list-disc pl-6 text-gray-700 mb-4">
              <li>{t('data_name')}</li>
              <li>{t('data_email')}</li>
              <li>{t('data_address')}</li>
              <li>{t('data_phone')}</li>
            </ul>

            <h3 className="text-xl font-semibold text-gray-900 mb-3 mt-6">
              {t('verification_data_title')}
            </h3>
            <p className="text-gray-700 mb-4">
              {t('verification_data_text')}
            </p>
            <ul className="list-disc pl-6 text-gray-700 mb-4">
              <li>{t('data_portfolio')}</li>
              <li>{t('data_niche')}</li>
              <li>{t('data_work_samples')}</li>
              <li>{t('data_ai_usage')}</li>
            </ul>

            <h3 className="text-xl font-semibold text-gray-900 mb-3 mt-6">
              {t('payment_data_title')}
            </h3>
            <p className="text-gray-700 mb-4">
              {t('payment_data_text')}
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              {t('legal_basis_title')}
            </h2>
            <ul className="list-disc pl-6 text-gray-700 space-y-2">
              <li><strong>Art. 6 Abs. 1 lit. b DSGVO</strong>: {t('legal_contract')}</li>
              <li><strong>Art. 6 Abs. 1 lit. c DSGVO</strong>: {t('legal_obligation')}</li>
              <li><strong>Art. 6 Abs. 1 lit. a DSGVO</strong>: {t('legal_consent')}</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              {t('data_usage_title')}
            </h2>
            <ul className="list-disc pl-6 text-gray-700 space-y-2">
              <li>{t('usage_verification')}</li>
              <li>{t('usage_badge')}</li>
              <li>{t('usage_communication')}</li>
              <li>{t('usage_payment')}</li>
              <li>{t('usage_legal')}</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              {t('data_sharing_title')}
            </h2>
            <p className="text-gray-700 mb-4">
              {t('data_sharing_text')}
            </p>
            <ul className="list-disc pl-6 text-gray-700 space-y-2">
              <li><strong>{t('stripe_title')}</strong>: {t('stripe_text')}</li>
              <li><strong>{t('hosting_title')}</strong>: {t('hosting_text')}</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              {t('data_retention_title')}
            </h2>
            <p className="text-gray-700 mb-4">
              {t('data_retention_text')}
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              {t('your_rights_title')}
            </h2>
            <ul className="list-disc pl-6 text-gray-700 space-y-2">
              <li><strong>{t('right_access')}</strong>: {t('right_access_text')}</li>
              <li><strong>{t('right_rectification')}</strong>: {t('right_rectification_text')}</li>
              <li><strong>{t('right_erasure')}</strong>: {t('right_erasure_text')}</li>
              <li><strong>{t('right_restriction')}</strong>: {t('right_restriction_text')}</li>
              <li><strong>{t('right_portability')}</strong>: {t('right_portability_text')}</li>
              <li><strong>{t('right_objection')}</strong>: {t('right_objection_text')}</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              {t('security_title')}
            </h2>
            <p className="text-gray-700 mb-4">
              {t('security_text')}
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              {t('cookies_title')}
            </h2>
            <p className="text-gray-700 mb-4">
              {t('cookies_text')}
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              {t('changes_title')}
            </h2>
            <p className="text-gray-700">
              {t('changes_text')}
            </p>
            <p className="text-gray-700 mt-4">
              <strong>{t('last_updated')}</strong>: {new Date().toLocaleDateString('de-DE')}
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
