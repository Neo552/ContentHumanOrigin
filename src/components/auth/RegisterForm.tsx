'use client';

import { useState } from 'react';
import { usePathname } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { registerUser } from '@/actions/auth';
import Link from 'next/link';

export default function RegisterForm() {
  const t = useTranslations();
  const pathname = usePathname();

  // Get current locale from pathname
  const currentLocale = pathname.split('/')[1] || 'en';
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    // Validation
    if (!email || !password || !confirmPassword) {
      setError(t('auth.error_all_fields_required'));
      setIsLoading(false);
      return;
    }

    if (password !== confirmPassword) {
      setError(t('auth.error_passwords_dont_match'));
      setIsLoading(false);
      return;
    }

    if (password.length < 8) {
      setError(t('auth.error_password_too_short'));
      setIsLoading(false);
      return;
    }

    // Submit
    const result = await registerUser({ email, password });

    setIsLoading(false);

    if (result.success) {
      setSuccess(true);
    } else {
      setError(result.error || t('auth.error_registration_failed'));
    }
  };

  if (success) {
    return (
      <div className="card max-w-md mx-auto text-center">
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
          {t('auth.registration_successful')}
        </h2>
        <p className="text-gray-600 mb-6">
          {t('auth.check_email_for_verification')}
        </p>
        <p className="text-sm text-gray-500">
          {t('auth.email_sent_to')}: <strong>{email}</strong>
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="card max-w-md mx-auto">
      <h2 className="text-2xl font-bold mb-6 text-gray-900">
        {t('auth.create_account')}
      </h2>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6">
          {error}
        </div>
      )}

      <div className="space-y-4">
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
            {t('auth.email')}
          </label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="input"
            placeholder={t('auth.email_placeholder')}
            disabled={isLoading}
            required
          />
        </div>

        <div>
          <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
            {t('auth.password')}
          </label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="input"
            placeholder={t('auth.password_placeholder')}
            disabled={isLoading}
            required
          />
          <p className="text-xs text-gray-500 mt-1">
            {t('auth.password_requirements')}
          </p>
        </div>

        <div>
          <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700 mb-2">
            {t('auth.confirm_password')}
          </label>
          <input
            id="confirmPassword"
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            className="input"
            placeholder={t('auth.confirm_password_placeholder')}
            disabled={isLoading}
            required
          />
        </div>
      </div>

      <button
        type="submit"
        disabled={isLoading}
        className="btn-primary w-full mt-6 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isLoading ? t('auth.creating_account') : t('auth.create_account')}
      </button>

      <p className="text-sm text-gray-600 text-center mt-4">
        {t('auth.already_have_account')}{' '}
        <Link href={`/${currentLocale}/login`} className="text-primary-600 hover:text-primary-700 font-medium">
          {t('auth.login')}
        </Link>
      </p>
    </form>
  );
}
