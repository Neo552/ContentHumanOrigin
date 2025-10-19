'use client';

import { useTranslations } from 'next-intl';

export default function ManifestPage() {
  const t = useTranslations('landing');

  return (
    <div className="bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            {t('manifest_title')}
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            {t('manifest_subtitle')}
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="card bg-gradient-to-br from-primary-50 to-white">
            <div className="space-y-6">
              {t('manifest_points').split('|').map((point, index) => (
                <div key={index} className="flex items-start">
                  <div className="flex-shrink-0">
                    <div className="w-8 h-8 bg-primary-600 text-white rounded-full flex items-center justify-center font-bold">
                      ✓
                    </div>
                  </div>
                  <div className="ml-4">
                    <p className="text-lg text-gray-800 font-medium">{point}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-12 pt-8 border-t border-gray-200">
              <p className="text-gray-600 italic text-center text-lg">
                {t('manifest_commitment')}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
