'use client';

import { useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { loginUser } from '@/actions/auth';
import Link from 'next/link';

export default function LoginForm() {
  const t = useTranslations();
  const router = useRouter();
  const pathname = usePathname();

  // Get current locale from pathname
  const currentLocale = pathname.split('/')[1] || 'en';
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    if (!email || !password) {
      setError(t('auth.error_all_fields_required'));
      setIsLoading(false);
      return;
    }

    const result = await loginUser(email, password);

    setIsLoading(false);

    if (result.success && result.user) {
      // Store user session (we'll use localStorage for now, NextAuth later)
      localStorage.setItem('user', JSON.stringify(result.user));

      // Redirect to dashboard
      router.push(`/${currentLocale}/dashboard`);
    } else {
      setError(result.error || t('auth.error_login_failed'));
    }
  };

  return (
    <form onSubmit={handleSubmit} className="card max-w-md mx-auto">
      <h2 className="text-2xl font-bold mb-6 text-gray-900">
        {t('auth.login')}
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
        </div>
      </div>

      <button
        type="submit"
        disabled={isLoading}
        className="btn-primary w-full mt-6 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isLoading ? t('auth.logging_in') : t('auth.login')}
      </button>

      <div className="mt-6 text-center space-y-3">
        <p className="text-sm text-gray-600">
          {t('auth.dont_have_account')}{' '}
          <Link href={`/${currentLocale}/register`} className="text-primary-600 hover:text-primary-700 font-medium">
            {t('auth.register')}
          </Link>
        </p>

        <p className="text-sm text-gray-600">
          {t('auth.didnt_receive_email')}{' '}
          <Link href={`/${currentLocale}/resend-verification`} className="text-primary-600 hover:text-primary-700 font-medium">
            {t('auth.resend_verification')}
          </Link>
        </p>
      </div>
    </form>
  );
}
