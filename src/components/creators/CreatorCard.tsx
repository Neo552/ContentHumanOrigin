'use client';

import { useTranslations } from 'next-intl';
import type { CreatorData } from '@/actions/creators';

interface CreatorCardProps {
  creator: CreatorData;
}

export default function CreatorCard({ creator }: CreatorCardProps) {
  const t = useTranslations('creators');

  const hasAI = creator.aiTools.length > 0 || creator.aiUsageDescription;
  const memberSince = new Date(creator.createdAt).toLocaleDateString('en-US', {
    month: 'short',
    year: 'numeric',
  });

  return (
    <div className="card hover:shadow-md transition-shadow duration-200">
      {/* Header with verified badge */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h3 className="text-xl font-bold text-gray-900">
            {creator.artistName}
          </h3>
          <p className="text-sm text-gray-600 mt-1">{creator.contentType}</p>
        </div>
        <div className="bg-green-600 text-white px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1">
          <span>✓</span>
          <span>{t('verified_badge')}</span>
        </div>
      </div>

      {/* Topics */}
      {creator.topics.length > 0 && (
        <div className="mb-4">
          <p className="text-xs font-semibold text-gray-500 uppercase mb-2">{t('topics')}</p>
          <div className="flex flex-wrap gap-2">
            {creator.topics.map((topic, index) => (
              <span
                key={index}
                className="px-3 py-1 bg-primary-50 text-primary-700 rounded-full text-xs font-medium border border-primary-200"
              >
                {topic}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* AI Transparency */}
      <div className="mb-4">
        {hasAI ? (
          <div className="bg-blue-50 border-2 border-blue-200 rounded-lg p-3">
            <p className="text-xs font-semibold text-blue-800 mb-1 flex items-center gap-1">
              <span>🤖</span>
              {t('ai_transparent')}
            </p>
            {creator.aiUsageDescription && (
              <p className="text-xs text-blue-700 line-clamp-2">{creator.aiUsageDescription}</p>
            )}
            {creator.aiTools.length > 0 && (
              <p className="text-xs text-blue-600 mt-1 font-medium">
                {creator.aiTools.join(', ')}
              </p>
            )}
          </div>
        ) : (
          <div className="bg-green-50 border-2 border-green-200 rounded-lg p-3">
            <p className="text-xs font-semibold text-green-800 flex items-center gap-1">
              <span>✨</span>
              {t('no_ai')}
            </p>
          </div>
        )}
      </div>

      {/* Portfolio Links */}
      {creator.portfolioLinks.length > 0 && (
        <div className="mb-4">
          <p className="text-xs font-semibold text-gray-500 uppercase mb-2">Portfolio</p>
          <div className="space-y-2">
            {creator.portfolioLinks.slice(0, 2).map((link, index) => (
              <a
                key={index}
                href={link}
                target="_blank"
                rel="noopener noreferrer"
                className="block text-sm text-primary-600 hover:text-primary-700 hover:underline truncate"
              >
                {link}
              </a>
            ))}
            {creator.portfolioLinks.length > 2 && (
              <p className="text-xs text-gray-500">
                +{creator.portfolioLinks.length - 2} more
              </p>
            )}
          </div>
        </div>
      )}

      {/* Footer */}
      <div className="pt-4 border-t border-gray-100">
        <p className="text-xs text-gray-500">
          {t('member_since')} {memberSince}
        </p>
      </div>
    </div>
  );
}
