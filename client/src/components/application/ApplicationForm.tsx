'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { submitApplication } from '@/actions/application';

// Types
interface ApplicationData {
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

  // Step 5: Manifest
  manifestAccepted: boolean;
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
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<ApplicationData>({
    artistName: '',
    contentType: '',
    topics: [],
    portfolioLinks: [''],
    contentExamples: ['', '', ''],
    aiUsageDescription: '',
    aiTools: [],
    realName: '',
    verificationProof: '',
    manifestAccepted: false,
  });

  const totalSteps = 5;

  const updateField = (field: keyof ApplicationData, value: string | string[] | boolean) => {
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

  const handleSubmit = async () => {
    setIsSubmitting(true);
    setSubmitError(null);

    try {
      const result = await submitApplication(formData);

      if (!result.success) {
        setSubmitError(result.error || 'Failed to submit application');
        return;
      }

      setSubmitSuccess(true);
      // TODO: Redirect to success page or dashboard
      // router.push('/dashboard');
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : 'An error occurred');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto">
      {/* Progress Steps */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          {Array.from({ length: totalSteps }, (_, i) => i + 1).map(step => (
            <div key={step} className="flex-1">
              <div className="flex items-center">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all ${
                    step === currentStep
                      ? 'bg-primary-600 text-white scale-110'
                      : step < currentStep
                      ? 'bg-primary-200 text-primary-700'
                      : 'bg-gray-200 text-gray-500'
                  }`}
                >
                  {step < currentStep ? '✓' : step}
                </div>
                {step < totalSteps && (
                  <div
                    className={`flex-1 h-1 mx-2 transition-all ${
                      step < currentStep ? 'bg-primary-200' : 'bg-gray-200'
                    }`}
                  />
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Form Content */}
      <div className="card">
        {/* Step 1: Basic Info */}
        {currentStep === 1 && (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">{t('step1_title')}</h2>
              <p className="text-gray-600">{t('step1_description')}</p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {t('artist_name')}
              </label>
              <input
                type="text"
                value={formData.artistName}
                onChange={e => updateField('artistName', e.target.value)}
                className="input"
                placeholder={t('artist_name_placeholder')}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {t('content_type')}
              </label>
              <select
                value={formData.contentType}
                onChange={e => updateField('contentType', e.target.value)}
                className="input"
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
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">{t('step2_title')}</h2>
              <p className="text-gray-600">{t('step2_description')}</p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">
                {t('topics_label')}
              </label>
              <div className="flex flex-wrap gap-2">
                {COMMON_TOPICS.map(topic => (
                  <button
                    key={topic}
                    type="button"
                    onClick={() => toggleTopic(topic)}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                      formData.topics.includes(topic)
                        ? 'bg-primary-600 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {topic}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {t('portfolio_links')}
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
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {t('content_examples')}
              </label>
              <p className="text-sm text-gray-500 mb-3">{t('content_examples_help')}</p>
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
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">{t('step3_title')}</h2>
              <p className="text-gray-600">{t('step3_description')}</p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {t('ai_usage_description')}
              </label>
              <textarea
                value={formData.aiUsageDescription}
                onChange={e => updateField('aiUsageDescription', e.target.value)}
                className="input min-h-[120px]"
                placeholder={t('ai_usage_placeholder')}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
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
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">{t('step4_title')}</h2>
              <p className="text-gray-600">{t('step4_description')}</p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {t('real_name')}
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
              <label className="block text-sm font-medium text-gray-700 mb-2">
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

        {/* Step 5: Manifest */}
        {currentStep === 5 && (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">{t('step5_title')}</h2>
              <p className="text-gray-600">{t('step5_description')}</p>
            </div>

            <div className="bg-gray-50 rounded-lg p-6">
              <h3 className="font-bold text-lg mb-4">{t('manifest_title')}</h3>
              <ul className="space-y-3">
                {t('manifest_points')
                  .split('|')
                  .map((point, index) => (
                    <li key={index} className="flex items-start">
                      <span className="text-primary-600 mr-2">✓</span>
                      <span className="text-sm text-gray-700">{point}</span>
                    </li>
                  ))}
              </ul>
            </div>

            <div className="flex items-start">
              <input
                type="checkbox"
                id="manifest"
                checked={formData.manifestAccepted}
                onChange={e => updateField('manifestAccepted', e.target.checked)}
                className="mt-1 mr-3"
              />
              <label htmlFor="manifest" className="text-sm text-gray-700 cursor-pointer">
                {t('accept_manifest')}
              </label>
            </div>
          </div>
        )}

        {/* Navigation Buttons */}
        <div className="flex justify-between mt-8 pt-6 border-t border-gray-200">
          <button
            onClick={prevStep}
            disabled={currentStep === 1}
            className="btn-secondary disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {t('previous')}
          </button>

          {currentStep < totalSteps ? (
            <button onClick={nextStep} className="btn-primary">
              {t('next')}
            </button>
          ) : (
            <div className="flex flex-col items-end">
              {submitError && (
                <p className="text-red-600 text-sm mb-2">{submitError}</p>
              )}
              {submitSuccess && (
                <p className="text-green-600 text-sm mb-2">{t('application_submitted')}</p>
              )}
              <button
                onClick={handleSubmit}
                disabled={!formData.manifestAccepted || isSubmitting || submitSuccess}
                className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? 'Submitting...' : t('submit_application')}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
