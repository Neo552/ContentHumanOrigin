'use client';

import { useState, useEffect } from 'react';
import { useTranslations } from 'next-intl';
import { useRouter } from 'next/navigation';
import { submitVerificationRequest } from '@/actions/verification';

// Types
interface VerificationData {
  // Step 1: Basic Info
  artistName: string;
  contentType: string;

  // Step 2: Content & Portfolio
  topics: string[];
  portfolioLinks: string[];
  contentExamples: string[];

  // Step 3: AI Transparency
  aiUsageDescription: string;
  aiTools: string[];

  // Step 4: Verification
  realName: string;
  verificationProof: string;
}

const CONTENT_TYPES = [
  'YouTuber',
  'Author',
  'Podcaster',
  'Blogger',
  'Musician',
  'Photographer',
  'Artist',
  'Streamer',
];

const COMMON_TOPICS = [
  'Technology',
  'Music',
  'Education',
  'Entertainment',
  'Gaming',
  'Art',
  'Science',
  'Business',
  'Health',
  'Food',
  'Travel',
  'Fashion',
  'Sports',
];

export default function ApplicationForm() {
  const t = useTranslations('application');
  const tCommon = useTranslations('common');
  const router = useRouter();

  // Get current locale for redirects
  const pathname = typeof window !== 'undefined' ? window.location.pathname : '';
  const currentLocale = pathname.split('/')[1] || 'en';

  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<VerificationData>({
    artistName: '',
    contentType: '',
    topics: [],
    portfolioLinks: [''],
    contentExamples: ['', '', ''],
    aiUsageDescription: '',
    aiTools: [],
    realName: '',
    verificationProof: '',
  });

  // Check if user is a member (required for verification)
  const [userId, setUserId] = useState<string | null>(null);
  const [userEmail, setUserEmail] = useState<string>('');

  useEffect(() => {
    const userStr = localStorage.getItem('user');
    if (!userStr) {
      // Not logged in - redirect to login
      router.push(`/${currentLocale}/login?redirect=/apply`);
      return;
    }

    try {
      const user = JSON.parse(userStr);

      // Must be member or admin to apply for verification
      if (user.role !== 'member' && user.role !== 'admin') {
        // Redirect to sign manifest first
        router.push(`/${currentLocale}/sign-manifest`);
        return;
      }

      setUserId(user.id);
      setUserEmail(user.email || '');
    } catch {
      // Invalid user data - redirect to login
      router.push(`/${currentLocale}/login?redirect=/apply`);
    }
  }, [router, currentLocale]);

  // Total steps: 4 (Basic Info, Content & Portfolio, AI Transparency, Verification)
  const totalSteps = 4;

  const updateField = (field: keyof VerificationData, value: string | string[] | boolean) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const addArrayItem = (field: 'portfolioLinks' | 'contentExamples', value: string = '') => {
    setFormData(prev => ({
      ...prev,
      [field]: [...prev[field], value],
    }));
  };

  const updateArrayItem = (
    field: 'portfolioLinks' | 'contentExamples',
    index: number,
    value: string
  ) => {
    setFormData(prev => ({
      ...prev,
      [field]: prev[field].map((item, i) => (i === index ? value : item)),
    }));
  };

  const removeArrayItem = (field: 'portfolioLinks' | 'contentExamples', index: number) => {
    setFormData(prev => ({
      ...prev,
      [field]: prev[field].filter((_, i) => i !== index),
    }));
  };

  const toggleTopic = (topic: string) => {
    setFormData(prev => ({
      ...prev,
      topics: prev.topics.includes(topic)
        ? prev.topics.filter(t => t !== topic)
        : [...prev.topics, topic],
    }));
  };

  // Validate current step
  const isStepValid = () => {
    switch (currentStep) {
      case 1:
        // Step 1: Artist Name, Content Type required
        return !!(
          formData.artistName.trim() &&
          formData.contentType
        );
      case 2:
        // Step 2: At least one topic, one portfolio link, one content example
        return !!(
          formData.topics.length > 0 &&
          formData.portfolioLinks.some(link => link.trim()) &&
          formData.contentExamples.some(example => example.trim())
        );
      case 3:
        // Step 3: AI Usage Description required
        return !!formData.aiUsageDescription?.trim();
      case 4:
        // Step 4: Real Name required
        return !!formData.realName.trim();
      default:
        return true;
    }
  };

  const nextStep = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  // Submit verification request
  const handleSubmit = async () => {
    if (!userId) {
      setSubmitError('User not found. Please log in again.');
      return;
    }

    setIsSubmitting(true);
    setSubmitError(null);

    try {
      const result = await submitVerificationRequest({
        userId,
        ...formData,
      });

      if (!result.success) {
        setSubmitError(result.error || 'Failed to submit verification request');
        setIsSubmitting(false);
        return;
      }

      setSubmitSuccess(true);
      // Redirect to dashboard after 2 seconds
      setTimeout(() => {
        window.location.href = `/${currentLocale}/dashboard`;
      }, 2000);
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : 'An error occurred');
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto">
      {/* Progress Steps */}
      <div className="mb-12">
        <div className="flex items-center justify-center">
          {Array.from({ length: totalSteps }, (_, i) => i + 1).map(step => (
            <div key={step} className="flex items-center">
              <div
                className={`progress-circle ${
                  step === currentStep
                    ? 'progress-circle-active'
                    : step < currentStep
                    ? 'progress-circle-completed'
                    : 'progress-circle-pending'
                }`}
              >
                {step < currentStep ? '✓' : step}
              </div>
              {step < totalSteps && (
                <div
                  className={`w-16 h-1 mx-2 transition-all duration-300 ${
                    step < currentStep
                      ? 'bg-green-600'
                      : 'bg-gray-200'
                  }`}
                />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Form Content */}
      <div className="card">
        {/* Step 1: Basic Info */}
        {currentStep === 1 && (
          <div className="space-y-6">
            <div className="text-center">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">{t('step1_title')}</h2>
              <p className="text-gray-600">{t('step1_description')}</p>
              {userEmail && (
                <p className="text-sm text-gray-500 mt-2">
                  Logged in as <strong>{userEmail}</strong>
                </p>
              )}
            </div>

            {/* Artist Name */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {t('artist_name')} <span className="text-xs text-gray-500 font-normal">({tCommon('required')})</span>
              </label>
              <input
                type="text"
                value={formData.artistName}
                onChange={e => updateField('artistName', e.target.value)}
                className="input"
                placeholder={t('artist_name_placeholder')}
                required
              />
            </div>

            {/* Content Type */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {t('content_type')} <span className="text-xs text-gray-500 font-normal">({tCommon('required')})</span>
              </label>
              <select
                value={formData.contentType}
                onChange={e => updateField('contentType', e.target.value)}
                className="select"
                required
              >
                <option value="">{t('select_content_type')}</option>
                {CONTENT_TYPES.map(type => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </div>
          </div>
        )}

        {/* Step 2: Content & Portfolio */}
        {currentStep === 2 && (
          <div className="space-y-8">
            <div className="text-center">
              <h2 className="text-3xl font-bold text-gray-900 mb-3">{t('step2_title')}</h2>
              <p className="text-lg text-gray-600">{t('step2_description')}</p>
            </div>

            <div>
              <label className="block text-lg font-semibold text-gray-800 mb-4">
                {t('topics_label')} <span className="text-sm text-gray-500 font-normal">({tCommon('required')})</span>
              </label>
              <div className="flex flex-wrap gap-3">
                {COMMON_TOPICS.map(topic => (
                  <button
                    key={topic}
                    type="button"
                    onClick={() => toggleTopic(topic)}
                    className={`topic-pill ${
                      formData.topics.includes(topic)
                        ? 'topic-pill-selected'
                        : 'topic-pill-unselected'
                    }`}
                  >
                    {topic}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-lg font-semibold text-gray-800 mb-3">
                {t('portfolio_links')} <span className="text-sm text-gray-500 font-normal">({tCommon('required')})</span>
              </label>
              {formData.portfolioLinks.map((link, index) => (
                <div key={index} className="flex gap-2 mb-2">
                  <input
                    type="url"
                    value={link}
                    onChange={e => updateArrayItem('portfolioLinks', index, e.target.value)}
                    className="input flex-1"
                    placeholder="https://..."
                  />
                  {formData.portfolioLinks.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeArrayItem('portfolioLinks', index)}
                      className="btn-secondary"
                    >
                      Remove
                    </button>
                  )}
                </div>
              ))}
              <button
                type="button"
                onClick={() => addArrayItem('portfolioLinks')}
                className="btn-secondary mt-2"
              >
                + Add Link
              </button>
            </div>

            <div>
              <label className="block text-lg font-semibold text-gray-800 mb-3">
                {t('content_examples')} <span className="text-sm text-gray-500 font-normal">({tCommon('required')})</span>
              </label>
              <p className="text-sm text-gray-600 mb-3">{t('content_examples_help')}</p>
              {formData.contentExamples.map((example, index) => (
                <input
                  key={index}
                  type="url"
                  value={example}
                  onChange={e => updateArrayItem('contentExamples', index, e.target.value)}
                  className="input mb-2"
                  placeholder={`${t('example')} ${index + 1}`}
                />
              ))}
            </div>
          </div>
        )}

        {/* Step 3: AI Transparency */}
        {currentStep === 3 && (
          <div className="space-y-8">
            <div className="text-center">
              <h2 className="text-3xl font-bold text-gray-900 mb-3">{t('step3_title')}</h2>
              <p className="text-lg text-gray-600">{t('step3_description')}</p>
            </div>

            <div>
              <label className="block text-lg font-semibold text-gray-800 mb-3">
                {t('ai_usage_description')} <span className="text-sm text-gray-500 font-normal">({tCommon('required')})</span>
              </label>
              <textarea
                value={formData.aiUsageDescription}
                onChange={e => updateField('aiUsageDescription', e.target.value)}
                className="input min-h-[120px]"
                placeholder={t('ai_usage_placeholder')}
              />
            </div>

            <div>
              <label className="block text-lg font-semibold text-gray-800 mb-3">
                {t('ai_tools_used')}
              </label>
              <input
                type="text"
                value={formData.aiTools.join(', ')}
                onChange={e =>
                  updateField(
                    'aiTools',
                    e.target.value.split(',').map(t => t.trim())
                  )
                }
                className="input"
                placeholder="ChatGPT, Midjourney, etc."
              />
              <p className="text-sm text-gray-500 mt-1">{t('ai_tools_help')}</p>
            </div>
          </div>
        )}

        {/* Step 4: Verification */}
        {currentStep === 4 && (
          <div className="space-y-8">
            <div className="text-center">
              <h2 className="text-3xl font-bold text-gray-900 mb-3">{t('step4_title')}</h2>
              <p className="text-lg text-gray-600">{t('step4_description')}</p>
            </div>

            <div>
              <label className="block text-lg font-semibold text-gray-800 mb-3">
                {t('real_name')} <span className="text-sm text-gray-500 font-normal">({tCommon('required')})</span>
              </label>
              <input
                type="text"
                value={formData.realName}
                onChange={e => updateField('realName', e.target.value)}
                className="input"
                placeholder={t('real_name_placeholder')}
              />
              <p className="text-sm text-gray-500 mt-1">{t('real_name_help')}</p>
            </div>

            <div>
              <label className="block text-lg font-semibold text-gray-800 mb-3">
                {t('verification_proof')}
              </label>
              <input
                type="url"
                value={formData.verificationProof}
                onChange={e => updateField('verificationProof', e.target.value)}
                className="input"
                placeholder="https://..."
              />
              <p className="text-sm text-gray-500 mt-1">{t('verification_proof_help')}</p>
            </div>
          </div>
        )}

        {/* Navigation Buttons */}
        <div className="flex justify-between mt-8 pt-6 border-t border-gray-200">
          <button
            onClick={prevStep}
            disabled={currentStep === 1 || submitSuccess}
            className="btn-secondary disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {t('previous')}
          </button>

          {currentStep === totalSteps ? (
            <div className="flex flex-col items-end">
              {submitError && (
                <p className="text-red-600 text-sm mb-2">{submitError}</p>
              )}
              {submitSuccess && (
                <div className="bg-green-50 border border-green-300 rounded-lg p-4 mb-4">
                  <p className="text-green-800 font-semibold text-center">
                    ✅ Verification request submitted! Redirecting to your dashboard...
                  </p>
                </div>
              )}
              <button
                onClick={handleSubmit}
                disabled={!isStepValid() || isSubmitting || submitSuccess}
                className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? 'Submitting...' : t('submit_application')}
              </button>
            </div>
          ) : (
            <button
              onClick={nextStep}
              disabled={!isStepValid()}
              className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {t('next')}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
