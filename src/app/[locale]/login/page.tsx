import { getTranslations } from 'next-intl/server';
import LoginForm from '@/components/auth/LoginForm';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale });

  return {
    title: `${t('auth.login')} - HOC`,
    description: t('auth.login_description'),
  };
}

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Human Origin Content
          </h1>
          <p className="text-lg text-gray-600">
            Log in to your HOC account
          </p>
        </div>

        <LoginForm />
      </div>
    </div>
  );
}
