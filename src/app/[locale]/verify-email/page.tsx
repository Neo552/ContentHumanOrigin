'use client';

import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { verifyEmail } from '@/actions/auth';
import Link from 'next/link';

export default function VerifyEmailPage() {
  const t = useTranslations();
  const searchParams = useSearchParams();
  const [status, setStatus] = useState<'loading' | 'success' | 'error'>('loading');
  const [message, setMessage] = useState('');
  const [email, setEmail] = useState('');

  useEffect(() => {
    const token = searchParams.get('token');

    if (!token) {
      setStatus('error');
      setMessage(t('auth.error_no_verification_token'));
      return;
    }

    verifyEmail(token).then((result) => {
      if (result.success) {
        setStatus('success');
        setMessage(result.message || t('auth.email_verified_success'));
        setEmail(result.email || '');
      } else {
        setStatus('error');
        setMessage(result.error || t('auth.error_verification_failed'));
      }
    });
  }, [searchParams, t]);

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4">
      <div className="card max-w-md w-full text-center">
        {status === 'loading' && (
          <>
            <div className="w-16 h-16 border-4 border-primary-200 border-t-primary-600 rounded-full animate-spin mx-auto mb-4"></div>
            <h2 className="text-2xl font-bold mb-4 text-gray-900">
              {t('auth.verifying_email')}
            </h2>
            <p className="text-gray-600">{t('auth.please_wait')}</p>
          </>
        )}

        {status === 'success' && (
          <>
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg
                className="w-8 h-8 text-green-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </div>
            <h2 className="text-2xl font-bold mb-4 text-gray-900">
              {t('auth.email_verified')}
            </h2>
            <p className="text-gray-600 mb-6">{message}</p>
            {email && (
              <p className="text-sm text-gray-500 mb-6">
                {email}
              </p>
            )}
            <Link
              href="/login"
              className="btn-primary inline-block"
            >
              {t('auth.proceed_to_login')}
            </Link>
          </>
        )}

        {status === 'error' && (
          <>
            <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg
                className="w-8 h-8 text-red-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </div>
            <h2 className="text-2xl font-bold mb-4 text-gray-900">
              {t('auth.verification_failed')}
            </h2>
            <p className="text-gray-600 mb-6">{message}</p>
            <div className="flex gap-4 justify-center">
              <Link
                href="/register"
                className="text-primary-600 hover:text-primary-700 font-medium"
              >
                {t('auth.register_again')}
              </Link>
              <span className="text-gray-400">|</span>
              <Link
                href="/login"
                className="text-primary-600 hover:text-primary-700 font-medium"
              >
                {t('auth.back_to_login')}
              </Link>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
