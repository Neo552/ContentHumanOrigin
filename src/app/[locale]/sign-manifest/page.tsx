'use client';

import { useState, useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

export default function SignManifestPage() {
  const router = useRouter();
  const pathname = usePathname();
  const locale = pathname.split('/')[1];

  // Multi-step state
  const [currentStep, setCurrentStep] = useState(1);
  const totalSteps = 2;

  // Email & Auth
  const [email, setEmail] = useState('');
  const [emailExists, setEmailExists] = useState<boolean | null>(null);
  const [isCheckingEmail, setIsCheckingEmail] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'register'>('register');

  // Password (Step 2)
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  // Manifest
  const [manifestContent, setManifestContent] = useState('');
  const [manifestAccepted, setManifestAccepted] = useState(false);
  const [loading, setLoading] = useState(true);

  // Submission
  const [signing, setSigning] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  // Check if already logged in
  useEffect(() => {
    const userStr = localStorage.getItem('user');
    if (userStr) {
      try {
        const user = JSON.parse(userStr);

        // If already a member, redirect to dashboard
        if (user.role === 'member' || user.role === 'verified' || user.role === 'admin') {
          router.push(`/${locale}/dashboard`);
          return;
        }

        // If registered, prefill email
        if (user.email) {
          setEmail(user.email);
          setEmailExists(true);
          setAuthMode('login');
        }
      } catch (error) {
        console.error('Error parsing user from localStorage:', error);
        localStorage.removeItem('user');
      }
    }

    // Load manifest content
    fetch(`/api/manifest/${locale}`)
      .then(res => res.json())
      .then(data => {
        setManifestContent(data.content);
        setLoading(false);
      })
      .catch(err => {
        console.error('Failed to load manifest:', err);
        setError('Failed to load manifest');
        setLoading(false);
      });
  }, [router, locale]);

  // Check email exists (debounced)
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      if (email && email.includes('@')) {
        checkEmailExists(email);
      } else {
        setEmailExists(null);
      }
    }, 500);

    return () => clearTimeout(timeoutId);
  }, [email]);

  const checkEmailExists = async (emailToCheck: string) => {
    setIsCheckingEmail(true);
    try {
      const response = await fetch('/api/auth/check-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: emailToCheck }),
      });

      const result = await response.json();
      if (result.success) {
        setEmailExists(result.exists);
        setAuthMode(result.exists ? 'login' : 'register');
      }
    } catch (error) {
      console.error('Error checking email:', error);
    } finally {
      setIsCheckingEmail(false);
    }
  };

  // Validate step
  const isStepValid = () => {
    if (currentStep === 1) {
      return email && email.includes('@') && manifestAccepted && !isCheckingEmail;
    }
    if (currentStep === 2) {
      if (authMode === 'register') {
        return password && password.length >= 8 && confirmPassword && password === confirmPassword;
      } else {
        return password && password.length > 0;
      }
    }
    return false;
  };

  const nextStep = () => {
    if (currentStep < totalSteps && isStepValid()) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  // Submit: Auth + Sign Manifest
  const handleSubmit = async () => {
    if (!email || !password) {
      setError('Email and password are required');
      return;
    }

    setSigning(true);
    setError('');

    try {
      // Step 1: Auth (login or register)
      const authResponse = await fetch(`/api/auth/${authMode}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email,
          password,
          ...(authMode === 'register' && { autoVerify: true }),
        }),
      });

      const authResult = await authResponse.json();

      if (!authResult.success) {
        setError(authResult.error || `Failed to ${authMode}`);
        setSigning(false);
        return;
      }

      // Step 2: Sign manifest
      const signResponse = await fetch('/api/manifest/sign', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId: authResult.user.id }),
      });

      const signResult = await signResponse.json();

      if (!signResult.success) {
        setError(signResult.error || 'Failed to sign manifest');
        setSigning(false);
        return;
      }

      // Update localStorage
      const updatedUser = {
        ...authResult.user,
        role: 'member',
        manifestSignedAt: new Date().toISOString(),
      };
      localStorage.setItem('user', JSON.stringify(updatedUser));

      setSuccess(true);

      // Scroll to top to show success message
      window.scrollTo({ top: 0, behavior: 'smooth' });

      // Don't auto-redirect - let user choose next step
    } catch (err) {
      console.error('Sign manifest error:', err);
      setError('An error occurred while signing the manifest');
      setSigning(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-gray-600">Loading manifest...</div>
      </div>
    );
  }

  return (
    <div className="bg-gradient-to-b from-gray-50 to-white min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            {locale === 'de' ? 'Werde HOC Member' : 'Become a HOC Member'}
          </h1>
          <p className="text-lg text-gray-600">
            {locale === 'de'
              ? 'Unterzeichne das HOC-Manifest und zeige Haltung für authentische Kreativität'
              : 'Sign the HOC Manifesto and show your commitment to authentic creativity'}
          </p>
        </div>

        {/* Progress Indicator */}
        <div className="mb-12">
          <div className="flex items-center justify-center">
            {Array.from({ length: totalSteps }, (_, i) => i + 1).map(step => (
              <div key={step} className="flex items-center">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold ${
                    step === currentStep
                      ? 'bg-primary-600 text-white'
                      : step < currentStep
                      ? 'bg-green-600 text-white'
                      : 'bg-gray-200 text-gray-600'
                  }`}
                >
                  {step < currentStep ? '✓' : step}
                </div>
                {step < totalSteps && (
                  <div
                    className={`w-24 h-1 mx-2 ${
                      step < currentStep ? 'bg-green-600' : 'bg-gray-200'
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
          <div className="text-center mt-4 text-sm text-gray-600">
            {currentStep === 1 && (locale === 'de' ? 'Manifest lesen & akzeptieren' : 'Read & accept manifesto')}
            {currentStep === 2 && (locale === 'de' ? 'Account erstellen/anmelden' : 'Create account/login')}
          </div>
        </div>

        {/* Form Content */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8 mb-8">
          {/* Step 1: Email + Manifest */}
          {currentStep === 1 && (
            <div className="space-y-8">
              {/* Email Input */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {locale === 'de' ? 'E-Mail-Adresse' : 'Email Address'}
                  <span className="text-xs text-gray-500 ml-2">(erforderlich / required)</span>
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                  placeholder="your.email@example.com"
                  required
                />
                {isCheckingEmail && (
                  <p className="text-xs text-gray-500 mt-1">
                    {locale === 'de' ? 'E-Mail wird überprüft...' : 'Checking email...'}
                  </p>
                )}
                {emailExists === true && (
                  <p className="text-xs text-blue-600 mt-1">
                    ✓ {locale === 'de' ? 'E-Mail gefunden - Du wirst angemeldet' : 'Email found - you\'ll log in'}
                  </p>
                )}
                {emailExists === false && email && email.includes('@') && (
                  <p className="text-xs text-green-600 mt-1">
                    ✓ {locale === 'de' ? 'E-Mail verfügbar - Neuer Account wird erstellt' : 'Email available - creating new account'}
                  </p>
                )}
              </div>

              {/* Manifest Content */}
              <div className="border-t border-gray-200 pt-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
                  {locale === 'de' ? 'Das HOC-Manifest' : 'The HOC Manifesto'}
                </h2>
                <article className="prose prose-lg max-w-none
                  prose-headings:font-bold
                  prose-h1:text-3xl prose-h1:mb-6 prose-h1:text-center
                  prose-h2:text-xl prose-h2:mt-6 prose-h2:mb-4
                  prose-p:text-gray-700 prose-p:leading-relaxed
                  prose-ul:list-disc prose-ul:ml-6
                ">
                  <ReactMarkdown remarkPlugins={[remarkGfm]}>
                    {manifestContent}
                  </ReactMarkdown>
                </article>
              </div>

              {/* Acceptance Checkbox */}
              <div className="bg-primary-50 rounded-xl p-6 border border-primary-200">
                <label className="flex items-start cursor-pointer">
                  <input
                    type="checkbox"
                    checked={manifestAccepted}
                    onChange={(e) => setManifestAccepted(e.target.checked)}
                    className="mt-1 mr-4 h-5 w-5 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
                  />
                  <span className="text-gray-900 font-medium">
                    {locale === 'de'
                      ? 'Ich habe das HOC-Manifest gelesen und stimme den Prinzipien zu. Ich verpflichte mich zu transparenter, verantwortungsvoller Kreativität.'
                      : 'I have read the HOC Manifesto and agree to the principles. I commit to transparent, responsible creativity.'}
                  </span>
                </label>
              </div>
            </div>
          )}

          {/* Step 2: Password */}
          {currentStep === 2 && (
            <div className="space-y-8">
              <div className="text-center">
                <h2 className="text-3xl font-bold text-gray-900 mb-3">
                  {authMode === 'register'
                    ? (locale === 'de' ? 'Account erstellen' : 'Create Account')
                    : (locale === 'de' ? 'Anmelden' : 'Log In')}
                </h2>
                <p className="text-lg text-gray-600">
                  {authMode === 'register'
                    ? (locale === 'de' ? `Account wird erstellt für ${email}` : `Creating account for ${email}`)
                    : (locale === 'de' ? `Anmeldung als ${email}` : `Logging in as ${email}`)}
                </p>
              </div>

              {/* Email Display (readonly) */}
              <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
                <p className="text-sm text-gray-600 mb-1">Email</p>
                <p className="text-lg font-medium text-gray-900">{email}</p>
                <p className="text-xs text-gray-500 mt-1">
                  {authMode === 'register'
                    ? (locale === 'de' ? '✓ Verfügbar - Neuer Account' : '✓ Available - creating new account')
                    : (locale === 'de' ? '✓ Gefunden - Anmeldung' : '✓ Found - logging in')}
                </p>
              </div>

              {/* Password Form */}
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {locale === 'de' ? 'Passwort' : 'Password'}
                    <span className="text-xs text-gray-500 ml-2">(erforderlich / required)</span>
                  </label>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                    placeholder="••••••••"
                    autoFocus
                  />
                  {authMode === 'register' && (
                    <p className="text-xs text-gray-500 mt-1">
                      {locale === 'de' ? 'Mindestens 8 Zeichen' : 'At least 8 characters'}
                    </p>
                  )}
                </div>

                {authMode === 'register' && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      {locale === 'de' ? 'Passwort bestätigen' : 'Confirm Password'}
                      <span className="text-xs text-gray-500 ml-2">(erforderlich / required)</span>
                    </label>
                    <input
                      type="password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                      placeholder="••••••••"
                    />
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Error Message */}
          {error && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4 mt-6">
              <p className="text-red-800">{error}</p>
            </div>
          )}

          {/* Success Message */}
          {success && (
            <div className="bg-green-50 border border-green-300 rounded-lg p-6 mt-6">
              <div className="text-center mb-6">
                <div className="text-5xl mb-4">🎉</div>
                <h3 className="text-2xl font-bold text-green-900 mb-2">
                  {locale === 'de' ? 'Willkommen bei HOC!' : 'Welcome to HOC!'}
                </h3>
                <p className="text-green-800">
                  {locale === 'de'
                    ? 'Du bist jetzt offiziell HOC Member und erscheinst im öffentlichen Member-Register!'
                    : 'You are now officially a HOC Member and will appear in the public member registry!'}
                </p>
              </div>

              <div className="bg-white border border-green-200 rounded-lg p-6 mb-6">
                <h4 className="font-semibold text-gray-900 mb-3">
                  {locale === 'de' ? 'Was möchtest du als nächstes tun?' : 'What would you like to do next?'}
                </h4>
                <div className="space-y-3 text-sm text-gray-700">
                  <div className="flex items-start">
                    <span className="text-primary-600 mr-2 mt-1">✓</span>
                    <div>
                      <strong>{locale === 'de' ? 'Zum Dashboard:' : 'Go to Dashboard:'}</strong>
                      <br />
                      {locale === 'de'
                        ? 'Sieh dein Profil an und verwalte deine Mitgliedschaft'
                        : 'View your profile and manage your membership'}
                    </div>
                  </div>
                  <div className="flex items-start">
                    <span className="text-primary-600 mr-2 mt-1">⭐</span>
                    <div>
                      <strong>{locale === 'de' ? 'HOC Verified werden:' : 'Become HOC Verified:'}</strong>
                      <br />
                      {locale === 'de'
                        ? 'Bewerbe dich für das offizielle HOC Badge (5€/Monat)'
                        : 'Apply for the official HOC Badge (€5/month)'}
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <button
                  onClick={() => router.push(`/${locale}/dashboard`)}
                  className="px-8 py-3 border-2 border-green-600 text-green-700 font-semibold rounded-lg hover:bg-green-50 transition-colors"
                >
                  {locale === 'de' ? 'Zum Dashboard' : 'Go to Dashboard'}
                </button>
                <button
                  onClick={() => router.push(`/${locale}/apply`)}
                  className="px-8 py-3 bg-primary-600 hover:bg-primary-700 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all transform hover:scale-105"
                >
                  {locale === 'de' ? 'Jetzt für Verified bewerben ⭐' : 'Apply for Verified Now ⭐'}
                </button>
              </div>
            </div>
          )}

          {/* Navigation Buttons - hide when success is shown */}
          {!success && (
          <div className="flex justify-between mt-8 pt-6 border-t border-gray-200">
            <button
              onClick={prevStep}
              disabled={currentStep === 1 || signing || success}
              className="px-6 py-3 border border-gray-300 rounded-lg text-gray-700 font-semibold hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {locale === 'de' ? 'Zurück' : 'Back'}
            </button>

            {currentStep === totalSteps ? (
              <button
                onClick={handleSubmit}
                disabled={!isStepValid() || signing || success}
                className="px-8 py-3 bg-primary-600 hover:bg-primary-700 disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all transform hover:scale-105 disabled:transform-none"
              >
                {signing
                  ? (locale === 'de' ? 'Wird unterzeichnet...' : 'Signing...')
                  : (locale === 'de' ? 'Manifest unterzeichnen' : 'Sign Manifesto')}
              </button>
            ) : (
              <button
                onClick={nextStep}
                disabled={!isStepValid()}
                className="px-8 py-3 bg-primary-600 hover:bg-primary-700 disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all transform hover:scale-105 disabled:transform-none"
              >
                {locale === 'de' ? 'Weiter' : 'Continue'}
              </button>
            )}
          </div>
          )}
        </div>

        {/* Info Box - hide when success is shown */}
        {!success && (
        <div className="bg-gray-50 rounded-xl p-8 text-center">
          <h3 className="text-xl font-bold text-gray-900 mb-4">
            {locale === 'de' ? 'Was passiert als nächstes?' : 'What happens next?'}
          </h3>
          <div className="text-gray-700 space-y-3">
            <p>
              <strong>{locale === 'de' ? '1. Du wirst HOC Member' : '1. You become a HOC Member'}</strong>
              <br />
              {locale === 'de'
                ? 'Dein Name erscheint im öffentlichen Member-Register'
                : 'Your name appears in the public member registry'}
            </p>
            <p>
              <strong>{locale === 'de' ? '2. Du kannst dich verifizieren lassen' : '2. You can get verified'}</strong>
              <br />
              {locale === 'de'
                ? 'Bewerbe dich für HOC Verified, um das offizielle Siegel zu erhalten'
                : 'Apply for HOC Verified to receive the official badge'}
            </p>
            <p>
              <strong>{locale === 'de' ? '3. Teil der Bewegung' : '3. Part of the movement'}</strong>
              <br />
              {locale === 'de'
                ? 'Zeige der Welt deine Haltung für echte, menschliche Kreativität'
                : 'Show the world your commitment to genuine, human creativity'}
            </p>
          </div>
        </div>
        )}
      </div>
    </div>
  );
}
