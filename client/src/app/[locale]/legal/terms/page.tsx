'use client';

import { useTranslations } from 'next-intl';

export default function TermsPage() {
  const t = useTranslations('legal.terms');

  return (
    <div className="bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">
          {t('title')}
        </h1>

        <div className="prose prose-lg max-w-none">
          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              {t('scope_title')}
            </h2>
            <p className="text-gray-700 mb-4">
              {t('scope_text')}
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              {t('services_title')}
            </h2>
            <p className="text-gray-700 mb-4">
              {t('services_intro')}
            </p>
            <ul className="list-disc pl-6 text-gray-700 space-y-2">
              <li>{t('service_verification')}</li>
              <li>{t('service_badge')}</li>
              <li>{t('service_profile')}</li>
              <li>{t('service_support')}</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              {t('application_title')}
            </h2>
            <p className="text-gray-700 mb-4">
              {t('application_intro')}
            </p>
            <ul className="list-disc pl-6 text-gray-700 space-y-2">
              <li>{t('application_portfolio')}</li>
              <li>{t('application_identity')}</li>
              <li>{t('application_expertise')}</li>
              <li>{t('application_ai_declaration')}</li>
              <li>{t('application_pledge')}</li>
            </ul>
            <p className="text-gray-700 mt-4">
              {t('application_review')}
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              {t('fees_title')}
            </h2>
            <ul className="list-disc pl-6 text-gray-700 space-y-2">
              <li><strong>{t('fee_verification')}</strong>: {t('fee_verification_amount')}</li>
              <li><strong>{t('fee_monthly')}</strong>: {t('fee_monthly_amount')}</li>
            </ul>
            <p className="text-gray-700 mt-4">
              {t('fees_payment')}
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              {t('badge_usage_title')}
            </h2>
            <p className="text-gray-700 mb-4">
              {t('badge_usage_intro')}
            </p>
            <ul className="list-disc pl-6 text-gray-700 space-y-2">
              <li>{t('badge_rule_own_work')}</li>
              <li>{t('badge_rule_no_modification')}</li>
              <li>{t('badge_rule_transparent')}</li>
              <li>{t('badge_rule_human_primary')}</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              {t('obligations_title')}
            </h2>
            <ul className="list-disc pl-6 text-gray-700 space-y-2">
              <li>{t('obligation_accurate')}</li>
              <li>{t('obligation_confidential')}</li>
              <li>{t('obligation_compliance')}</li>
              <li>{t('obligation_reporting')}</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              {t('violations_title')}
            </h2>
            <p className="text-gray-700 mb-4">
              {t('violations_intro')}
            </p>
            <ul className="list-disc pl-6 text-gray-700 space-y-2">
              <li>{t('violation_misrepresentation')}</li>
              <li>{t('violation_ai_only')}</li>
              <li>{t('violation_plagiarism')}</li>
              <li>{t('violation_modification')}</li>
              <li>{t('violation_illegal')}</li>
            </ul>
            <p className="text-gray-700 mt-4">
              {t('violations_consequences')}
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              {t('termination_title')}
            </h2>
            <p className="text-gray-700 mb-4">
              {t('termination_user')}
            </p>
            <p className="text-gray-700 mb-4">
              {t('termination_cho')}
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              {t('liability_title')}
            </h2>
            <p className="text-gray-700 mb-4">
              {t('liability_best_effort')}
            </p>
            <p className="text-gray-700 mb-4">
              {t('liability_no_guarantee')}
            </p>
            <p className="text-gray-700">
              {t('liability_limitation')}
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              {t('intellectual_property_title')}
            </h2>
            <p className="text-gray-700 mb-4">
              {t('intellectual_property_badge')}
            </p>
            <p className="text-gray-700">
              {t('intellectual_property_content')}
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              {t('changes_title')}
            </h2>
            <p className="text-gray-700">
              {t('changes_text')}
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              {t('governing_law_title')}
            </h2>
            <p className="text-gray-700 mb-4">
              {t('governing_law_text')}
            </p>
            <p className="text-gray-700">
              <strong>{t('effective_date')}</strong>: {new Date().toLocaleDateString('de-DE')}
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
