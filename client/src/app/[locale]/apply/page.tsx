'use client';

import { useTranslations } from 'next-intl';
import ApplicationForm from '@/components/application/ApplicationForm';

export default function ApplyPage() {
  const t = useTranslations('application');

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            {t('title')}
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            {t('subtitle')}
          </p>
        </div>

        {/* Application Form */}
        <ApplicationForm />
      </div>
    </div>
  );
}
