import { getTranslations } from 'next-intl/server';
import Link from 'next/link';
import { getApprovedCreators } from '@/actions/creators';
import CreatorCard from '@/components/creators/CreatorCard';

export default async function CreatorsPage() {
  const t = await getTranslations('creators');
  const { creators } = await getApprovedCreators();

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-primary-600 to-primary-700 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl font-bold mb-4">{t('title')}</h1>
            <p className="text-xl text-primary-100">{t('subtitle')}</p>
          </div>
        </div>
      </div>

      {/* Creators Grid */}
      <div className="container mx-auto px-4 py-12">
        {creators.length === 0 ? (
          <div className="max-w-2xl mx-auto text-center py-16">
            <div className="bg-white rounded-2xl shadow-xl p-12 border border-gray-100">
              <div className="text-6xl mb-6">👋</div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                {t('no_creators_yet')}
              </h2>
              <Link
                href="/apply"
                className="btn-primary inline-block mt-4"
              >
                Join HOC
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {creators.map(creator => (
              <CreatorCard key={creator.id} creator={creator} />
            ))}
          </div>
        )}
      </div>

      {/* Stats Section */}
      {creators.length > 0 && (
        <div className="bg-primary-50 py-12 mt-12">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
              <div>
                <div className="text-4xl font-bold text-primary-600 mb-2">
                  {creators.length}
                </div>
                <div className="text-gray-600">Verified Creators</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-primary-600 mb-2">
                  {new Set(creators.map(c => c.contentType)).size}
                </div>
                <div className="text-gray-600">Content Types</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-primary-600 mb-2">
                  {new Set(creators.flatMap(c => c.topics)).size}
                </div>
                <div className="text-gray-600">Topics Covered</div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
