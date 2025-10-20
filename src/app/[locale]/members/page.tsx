import { prisma } from '@/lib/prisma';
import Link from 'next/link';

interface Member {
  id: string;
  email: string;
  manifestSignedAt: Date;
  createdAt: Date;
  verificationRequest: {
    artistName: string;
    contentType: string;
    status: string;
    badgeId: string | null;
  } | null;
}

export default async function MembersPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;

  // Get all members (users who signed the manifest)
  const members = await prisma.user.findMany({
    where: {
      manifestSignedAt: {
        not: null,
      },
    },
    select: {
      id: true,
      email: true,
      manifestSignedAt: true,
      createdAt: true,
      verificationRequest: {
        select: {
          artistName: true,
          contentType: true,
          status: true,
          badgeId: true,
        },
      },
    },
    orderBy: {
      manifestSignedAt: 'desc',
    },
  }) as Member[];

  // Get verified members count
  const verifiedCount = members.filter(
    (m) => m.verificationRequest?.status === 'APPROVED'
  ).length;

  return (
    <div className="bg-gradient-to-b from-gray-50 to-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            {locale === 'de' ? 'HOC Members' : 'HOC Members'}
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            {locale === 'de'
              ? 'Diese Creators haben sich für authentische, menschliche Kreativität verpflichtet'
              : 'These creators have committed to authentic, human creativity'}
          </p>

          {/* Stats */}
          <div className="flex justify-center gap-8 mt-8">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 px-6 py-4">
              <div className="text-3xl font-bold text-primary-600">{members.length}</div>
              <div className="text-sm text-gray-600">
                {locale === 'de' ? 'Members' : 'Members'}
              </div>
            </div>
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 px-6 py-4">
              <div className="text-3xl font-bold text-green-600">{verifiedCount}</div>
              <div className="text-sm text-gray-600">
                {locale === 'de' ? 'Verifiziert' : 'Verified'}
              </div>
            </div>
          </div>
        </div>

        {/* Members Grid */}
        {members.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-600 text-lg">
              {locale === 'de'
                ? 'Noch keine Members. Sei der Erste!'
                : 'No members yet. Be the first!'}
            </p>
            <Link
              href={`/${locale}/sign-manifest`}
              className="inline-block mt-6 bg-primary-600 hover:bg-primary-700 text-white font-semibold px-8 py-3 rounded-lg shadow-md hover:shadow-lg transition-all"
            >
              {locale === 'de' ? 'Manifest unterzeichnen' : 'Sign Manifesto'}
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {members.map((member) => {
              const isVerified = member.verificationRequest?.status === 'APPROVED';
              const artistName =
                member.verificationRequest?.artistName ||
                member.email.split('@')[0];

              return (
                <div
                  key={member.id}
                  className={`bg-white rounded-xl shadow-sm border transition-all hover:shadow-md ${
                    isVerified
                      ? 'border-green-200 hover:border-green-300'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="p-6">
                    {/* Header with Avatar */}
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          {/* Avatar Circle */}
                          <div
                            className={`w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-lg ${
                              isVerified ? 'bg-green-600' : 'bg-primary-600'
                            }`}
                          >
                            {artistName.substring(0, 2).toUpperCase()}
                          </div>
                          <div>
                            <h3 className="text-lg font-bold text-gray-900">
                              {artistName}
                            </h3>
                            {member.verificationRequest?.contentType && (
                              <p className="text-sm text-gray-600">
                                {member.verificationRequest.contentType}
                              </p>
                            )}
                          </div>
                        </div>
                      </div>

                      {/* Verified Badge */}
                      {isVerified && (
                        <div className="flex-shrink-0">
                          <div className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1">
                            <svg
                              className="w-4 h-4"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                              />
                            </svg>
                            {locale === 'de' ? 'Verifiziert' : 'Verified'}
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Member Since */}
                    <div className="border-t border-gray-100 pt-4">
                      <p className="text-sm text-gray-500">
                        {locale === 'de' ? 'Member seit' : 'Member since'}:{' '}
                        {new Date(member.manifestSignedAt!).toLocaleDateString(
                          locale === 'de' ? 'de-DE' : 'en-US',
                          {
                            month: 'long',
                            year: 'numeric',
                          }
                        )}
                      </p>
                    </div>

                    {/* Badge ID for verified members */}
                    {isVerified && member.verificationRequest?.badgeId && (
                      <div className="mt-4 pt-4 border-t border-gray-100">
                        <p className="text-xs text-gray-500 mb-1">Badge ID:</p>
                        <code className="text-xs bg-gray-50 px-2 py-1 rounded border border-gray-200 font-mono">
                          {member.verificationRequest.badgeId}
                        </code>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* CTA */}
        <div className="mt-16 text-center bg-gradient-to-br from-primary-50 to-indigo-50 rounded-2xl p-12 border border-primary-100">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            {locale === 'de'
              ? 'Werde Teil der Bewegung'
              : 'Join the Movement'}
          </h2>
          <p className="text-gray-700 mb-8 max-w-2xl mx-auto">
            {locale === 'de'
              ? 'Unterzeichne das HOC-Manifest und zeige deine Haltung für echte, menschliche Kreativität'
              : 'Sign the HOC Manifesto and show your commitment to genuine, human creativity'}
          </p>
          <Link
            href={`/${locale}/sign-manifest`}
            className="inline-block bg-primary-600 hover:bg-primary-700 text-white font-semibold px-8 py-4 rounded-lg shadow-lg hover:shadow-xl transition-all transform hover:scale-105"
          >
            {locale === 'de' ? 'Mache mit' : 'Join In'}
          </Link>
        </div>
      </div>
    </div>
  );
}
