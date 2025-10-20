'use client';

import { useEffect, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { getVerificationRequestByUserId } from '@/actions/verification';
import Link from 'next/link';

interface User {
  id: string;
  email: string;
  role: string;
  manifestSignedAt?: string;
}

interface VerificationRequest {
  id: string;
  artistName: string;
  contentType: string;
  status: string;
  badgeId: string | null;
  subscriptionStatus: string | null;
  createdAt: Date;
  reviewedAt: Date | null;
}

export default function DashboardPage() {
  const t = useTranslations();
  const router = useRouter();
  const pathname = usePathname();

  // Get current locale from pathname
  const currentLocale = pathname.split('/')[1] || 'en';
  const [user, setUser] = useState<User | null>(null);
  const [verificationRequest, setVerificationRequest] = useState<VerificationRequest | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Check if user is logged in
    const userStr = localStorage.getItem('user');
    if (!userStr) {
      router.push(`/${currentLocale}/login`);
      return;
    }

    const userData = JSON.parse(userStr);
    setUser(userData);

    // Fetch verification request status
    getVerificationRequestByUserId(userData.id).then((result) => {
      setIsLoading(false);

      if (result.success && result.verificationRequest) {
        setVerificationRequest(result.verificationRequest);
      } else if (result.error && result.error !== 'No verification request found') {
        setError(result.error);
      }
    });
  }, [router, currentLocale]);

  const handleLogout = () => {
    localStorage.removeItem('user');
    setUser(null);
    setVerificationRequest(null);
    router.push(`/${currentLocale}`);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="w-16 h-16 border-4 border-primary-200 border-t-primary-600 rounded-full animate-spin"></div>
      </div>
    );
  }

  const getStatusBadge = (status: string) => {
    const statusColors: Record<string, string> = {
      PENDING: 'bg-yellow-100 text-yellow-800 border-yellow-200',
      UNDER_REVIEW: 'bg-blue-100 text-blue-800 border-blue-200',
      APPROVED: 'bg-green-100 text-green-800 border-green-200',
      REJECTED: 'bg-red-100 text-red-800 border-red-200',
    };

    const statusLabels: Record<string, { de: string; en: string }> = {
      PENDING: { de: 'Ausstehend', en: 'Pending' },
      UNDER_REVIEW: { de: 'In Prüfung', en: 'Under Review' },
      APPROVED: { de: 'Genehmigt', en: 'Approved' },
      REJECTED: { de: 'Abgelehnt', en: 'Rejected' },
    };

    return (
      <span className={`px-4 py-2 rounded-full text-sm font-medium border ${statusColors[status] || 'bg-gray-100 text-gray-800 border-gray-200'}`}>
        {statusLabels[status]?.[currentLocale as 'de' | 'en'] || status}
      </span>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
            <p className="text-gray-600 mt-1">{user?.email}</p>
          </div>
          <button
            onClick={handleLogout}
            className="px-4 py-2 text-gray-700 hover:text-gray-900 font-medium"
          >
            {t('nav.logout')}
          </button>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6">
            {error}
          </div>
        )}

        {/* Role Status Card */}
        {user?.role === 'registered' && (
          <div className="card bg-gradient-to-br from-blue-50 to-indigo-50 border-blue-200 mb-6">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-bold text-blue-900 mb-2">
                  {currentLocale === 'de' ? 'Willkommen bei HOC!' : 'Welcome to HOC!'}
                </h3>
                <p className="text-blue-800 mb-4">
                  {currentLocale === 'de'
                    ? 'Um Teil der Bewegung zu werden, unterzeichne bitte zuerst das HOC-Manifest.'
                    : 'To become part of the movement, please sign the HOC Manifesto first.'}
                </p>
                <Link
                  href={`/${currentLocale}/sign-manifest`}
                  className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-lg shadow-md hover:shadow-lg transition-all"
                >
                  {currentLocale === 'de' ? 'Manifest unterzeichnen' : 'Sign Manifesto'}
                </Link>
              </div>
            </div>
          </div>
        )}

        {user?.role === 'member' && (
          <div className="card bg-gradient-to-br from-green-50 to-emerald-50 border-green-200 mb-6">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center flex-shrink-0">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-bold text-green-900 mb-2">
                  {currentLocale === 'de' ? 'Du bist HOC Member!' : 'You are a HOC Member!'}
                </h3>
                <p className="text-green-800 mb-1">
                  {currentLocale === 'de'
                    ? 'Du hast das Manifest unterzeichnet und bist Teil der Bewegung.'
                    : 'You have signed the manifesto and are part of the movement.'}
                </p>
                <p className="text-green-700 text-sm">
                  {currentLocale === 'de'
                    ? 'Bewerbe dich jetzt für HOC Verified, um das offizielle Siegel zu erhalten.'
                    : 'Apply for HOC Verified now to receive the official badge.'}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Verification Status */}
        {user?.role === 'registered' ? (
          <div className="card text-center bg-gray-50">
            <p className="text-gray-600">
              {currentLocale === 'de'
                ? 'Bitte unterzeichne zuerst das Manifest, um eine Verifizierung zu beantragen.'
                : 'Please sign the manifesto first to request verification.'}
            </p>
          </div>
        ) : !verificationRequest ? (
          <div className="card text-center">
            <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg
                className="w-8 h-8 text-primary-600"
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
            </div>
            <h2 className="text-2xl font-bold mb-4 text-gray-900">
              {currentLocale === 'de' ? 'Bereit für HOC Verified?' : 'Ready for HOC Verified?'}
            </h2>
            <p className="text-gray-600 mb-6">
              {currentLocale === 'de'
                ? 'Du hast noch keine Verifizierung beantragt. Beantrage jetzt HOC Verified, um das offizielle Siegel zu nutzen.'
                : 'You haven\'t requested verification yet. Apply for HOC Verified to use the official badge.'}
            </p>
            <Link href={`/${currentLocale}/apply`} className="btn-primary inline-block">
              {currentLocale === 'de' ? 'Verifizierung beantragen' : 'Request Verification'}
            </Link>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Verification Overview */}
            <div className="card">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-2">
                    {currentLocale === 'de' ? 'HOC Verifizierung' : 'HOC Verification'}
                  </h2>
                  <p className="text-gray-600">
                    {currentLocale === 'de' ? 'Künstlername' : 'Artist Name'}: <strong>{verificationRequest.artistName}</strong>
                  </p>
                  <p className="text-gray-600">
                    {currentLocale === 'de' ? 'Content-Typ' : 'Content Type'}: <strong>{verificationRequest.contentType}</strong>
                  </p>
                </div>
                {getStatusBadge(verificationRequest.status)}
              </div>

              <div className="border-t border-gray-200 pt-4">
                <p className="text-sm text-gray-600">
                  {currentLocale === 'de' ? 'Eingereicht' : 'Submitted'}: {new Date(verificationRequest.createdAt).toLocaleDateString()}
                </p>
                {verificationRequest.reviewedAt && (
                  <p className="text-sm text-gray-600">
                    {currentLocale === 'de' ? 'Geprüft' : 'Reviewed'}: {new Date(verificationRequest.reviewedAt).toLocaleDateString()}
                  </p>
                )}
              </div>
            </div>

            {/* Badge Section (if approved) */}
            {verificationRequest.status === 'APPROVED' && verificationRequest.badgeId && (
              <div className="card bg-gradient-to-br from-green-50 to-emerald-50 border-green-200">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center">
                    <svg
                      className="w-6 h-6 text-white"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"
                      />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-green-900">
                      Congratulations! You&apos;re Verified
                    </h3>
                    <p className="text-green-700">
                      Your Badge ID: <strong className="text-green-900">{verificationRequest.badgeId}</strong>
                    </p>
                  </div>
                </div>

                <div className="bg-white border border-green-200 rounded-lg p-4">
                  <h4 className="font-semibold text-gray-900 mb-2">Your HOC Badge</h4>
                  <div className="bg-gray-50 p-4 rounded border border-gray-200 font-mono text-sm">
                    {`<a href="https://humanorigincontent.org/verify/${verificationRequest.badgeId}" target="_blank">
  <img src="https://humanorigincontent.org/badge/${verificationRequest.badgeId}.svg" alt="HOC Verified" />
</a>`}
                  </div>
                  <p className="text-sm text-gray-600 mt-2">
                    {currentLocale === 'de'
                      ? 'Kopiere diesen Code und füge ihn auf deiner Website oder in deinen Inhalten ein, um dein HOC-Verifizierungssiegel anzuzeigen.'
                      : 'Copy this code and add it to your website or content to display your HOC verification badge.'}
                  </p>
                </div>
              </div>
            )}

            {/* Pending Status Info */}
            {(verificationRequest.status === 'PENDING' || verificationRequest.status === 'UNDER_REVIEW') && (
              <div className="card bg-blue-50 border-blue-200">
                <h3 className="font-semibold text-blue-900 mb-2">
                  {currentLocale === 'de' ? 'Verifizierung wird geprüft' : 'Verification Under Review'}
                </h3>
                <p className="text-blue-800">
                  {currentLocale === 'de'
                    ? 'Wir prüfen deine Verifizierung. Du erhältst eine E-Mail, sobald die Prüfung abgeschlossen ist. Dies dauert in der Regel 1-2 Werktage.'
                    : 'We\'re reviewing your verification request. You\'ll receive an email once the review is complete. This typically takes 1-2 business days.'}
                </p>
              </div>
            )}

            {/* Rejected Status */}
            {verificationRequest.status === 'REJECTED' && (
              <div className="card bg-red-50 border-red-200">
                <h3 className="font-semibold text-red-900 mb-2">
                  {currentLocale === 'de' ? 'Verifizierung nicht genehmigt' : 'Verification Not Approved'}
                </h3>
                <p className="text-red-800 mb-4">
                  {currentLocale === 'de'
                    ? 'Leider wurde deine Verifizierung zu diesem Zeitpunkt nicht genehmigt. Bitte kontaktiere uns bei Fragen.'
                    : 'Unfortunately, your verification request was not approved at this time. Please contact us if you have questions.'}
                </p>
                <a
                  href="mailto:support@humanorigincontent.org"
                  className="text-red-700 hover:text-red-900 font-medium underline"
                >
                  {currentLocale === 'de' ? 'Support kontaktieren' : 'Contact Support'}
                </a>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
