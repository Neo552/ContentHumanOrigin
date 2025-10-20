import { getMarkdownContent } from '@/lib/markdown';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import Link from 'next/link';

export default async function ManifestPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const { content } = await getMarkdownContent('manifest', locale);

  return (
    <div className="bg-white min-h-screen">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-32">
          <div className="text-center">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full mb-8">
              <span className="text-sm font-semibold text-white/90">
                {locale === 'de' ? 'Version 1.0' : 'Version 1.0'}
              </span>
            </div>

            {/* Main Title */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              Human Origin Content
              <br />
              <span className="text-primary-400">Manifest</span>
            </h1>

            {/* Subtitle */}
            <p className="text-xl sm:text-2xl text-gray-300 max-w-3xl mx-auto leading-relaxed mb-8">
              {locale === 'de'
                ? 'Für Authentizität, Verantwortung und kreative Integrität in Zeiten künstlicher Intelligenz'
                : 'For Authenticity, Responsibility and Creative Integrity in Times of Artificial Intelligence'}
            </p>

            {/* Quick Stats */}
            <div className="flex flex-wrap justify-center gap-8 mt-12">
              <div className="text-center">
                <div className="text-3xl font-bold text-primary-400">8</div>
                <div className="text-sm text-gray-400 mt-1">
                  {locale === 'de' ? 'Prinzipien' : 'Principles'}
                </div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary-400">1</div>
                <div className="text-sm text-gray-400 mt-1">
                  {locale === 'de' ? 'Bewegung' : 'Movement'}
                </div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary-400">∞</div>
                <div className="text-sm text-gray-400 mt-1">
                  {locale === 'de' ? 'Möglichkeiten' : 'Possibilities'}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Wave Divider */}
        <div className="relative">
          <svg className="w-full h-12 text-white" preserveAspectRatio="none" viewBox="0 0 1200 120">
            <path d="M0,0 C300,80 600,80 900,40 C1050,20 1150,0 1200,0 L1200,120 L0,120 Z" fill="currentColor"/>
          </svg>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <article className="prose prose-lg max-w-none">
          <ReactMarkdown
            remarkPlugins={[remarkGfm]}
            components={{
              h1: () => null, // Hide h1 as we have custom hero
              h2: ({ children }) => {
                const text = String(children);
                const isPraeambel = text.toLowerCase().includes('präambel') || text.toLowerCase().includes('preamble');
                const isPrinciple = /^\d+\./.test(text);
                const isConclusion = text.toLowerCase().includes('abschluss') || text.toLowerCase().includes('closing');

                // Präambel
                if (isPraeambel) {
                  return (
                    <div className="mb-16">
                      <div className="flex items-center gap-4 mb-8">
                        <div className="h-1 flex-1 bg-gradient-to-r from-transparent via-primary-300 to-transparent"></div>
                        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 m-0">
                          {children}
                        </h2>
                        <div className="h-1 flex-1 bg-gradient-to-r from-transparent via-primary-300 to-transparent"></div>
                      </div>
                    </div>
                  );
                }

                // Principles
                if (isPrinciple) {
                  const number = text.match(/^(\d+)\./)?.[1];
                  const title = text.replace(/^\d+\.\s*/, '');
                  const principleNumber = parseInt(number || '0');

                  // Color schemes for different principles
                  const colorSchemes = [
                    'from-blue-50 to-blue-100/50 border-blue-200',
                    'from-purple-50 to-purple-100/50 border-purple-200',
                    'from-green-50 to-green-100/50 border-green-200',
                    'from-orange-50 to-orange-100/50 border-orange-200',
                    'from-pink-50 to-pink-100/50 border-pink-200',
                    'from-indigo-50 to-indigo-100/50 border-indigo-200',
                    'from-teal-50 to-teal-100/50 border-teal-200',
                    'from-primary-100 to-primary-200/50 border-primary-300', // Special for #8
                  ];

                  const colorScheme = colorSchemes[(principleNumber - 1) % colorSchemes.length];
                  const isLast = principleNumber === 8;

                  return (
                    <div className={`relative rounded-2xl p-8 sm:p-10 mt-12 border-2 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 bg-gradient-to-br ${colorScheme} ${
                      isLast ? 'ring-2 ring-primary-400 ring-offset-4' : ''
                    }`}>
                      {/* Number Badge */}
                      <div className="absolute -top-6 left-8">
                        <div className="w-12 h-12 bg-gradient-to-br from-primary-600 to-primary-700 text-white rounded-2xl flex items-center justify-center font-bold text-xl shadow-lg transform rotate-3">
                          {number}
                        </div>
                      </div>

                      {/* Special badge for last principle */}
                      {isLast && (
                        <div className="absolute -top-3 -right-3 bg-primary-600 text-white px-3 py-1 rounded-full text-xs font-semibold shadow-lg">
                          ⭐ {locale === 'de' ? 'Kernprinzip' : 'Core Principle'}
                        </div>
                      )}

                      <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mt-2 mb-6">
                        {title}
                      </h2>
                    </div>
                  );
                }

                // Conclusion
                if (isConclusion) {
                  return (
                    <div className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 rounded-3xl p-10 sm:p-16 text-white shadow-2xl mt-20 mb-16 relative overflow-hidden">
                      {/* Decorative elements */}
                      <div className="absolute top-0 right-0 w-64 h-64 bg-primary-500/10 rounded-full blur-3xl"></div>
                      <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl"></div>

                      <div className="relative">
                        <div className="text-center mb-8">
                          <div className="text-5xl mb-6">✨</div>
                          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-0">
                            {children}
                          </h2>
                        </div>
                      </div>
                    </div>
                  );
                }

                return <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mt-12 mb-6">{children}</h2>;
              },

              p: ({ children }) => {
                const text = String(children);
                // Check if this is a key statement
                if (text.includes('Pro-Mensch') || text.includes('pro-human')) {
                  return (
                    <div className="bg-primary-50 border-l-4 border-primary-600 p-6 rounded-r-xl my-8">
                      <p className="text-xl font-bold text-gray-900 m-0">{children}</p>
                    </div>
                  );
                }
                return <p className="text-gray-700 leading-relaxed mb-4">{children}</p>;
              },

              blockquote: ({ children }) => (
                <blockquote className="relative border-none pl-0 my-12">
                  <div className="bg-gradient-to-r from-primary-50 to-transparent p-8 rounded-2xl border-l-4 border-primary-600">
                    <div className="text-5xl text-primary-300 mb-4">&ldquo;</div>
                    <div className="text-lg italic text-gray-800 font-medium leading-relaxed">
                      {children}
                    </div>
                  </div>
                </blockquote>
              ),

              ul: ({ children }) => (
                <ul className="space-y-3 my-6 list-none pl-0">
                  {children}
                </ul>
              ),

              li: ({ children }) => (
                <li className="flex items-start gap-3 text-gray-700">
                  <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary-100 text-primary-600 flex items-center justify-center text-sm font-bold mt-0.5">
                    ✓
                  </span>
                  <span className="flex-1">{children}</span>
                </li>
              ),

              strong: ({ children }) => {
                const text = String(children);
                if (text.includes('Darum') || text.includes('Therefore')) {
                  return (
                    <div className="bg-gray-50 border-l-4 border-gray-900 p-6 rounded-r-xl my-6">
                      <strong className="text-xl font-bold text-gray-900 block">{children}</strong>
                    </div>
                  );
                }
                return <strong className="font-semibold text-gray-900">{children}</strong>;
              },

              hr: () => (
                <div className="flex justify-center my-16">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-primary-300"></div>
                    <div className="w-2 h-2 rounded-full bg-primary-400"></div>
                    <div className="w-2 h-2 rounded-full bg-primary-500"></div>
                  </div>
                </div>
              ),
            }}
          >
            {content}
          </ReactMarkdown>
        </article>

        {/* Final CTA Section */}
        <div className="mt-20 mb-16">
          <div className="bg-gradient-to-br from-primary-600 to-primary-700 rounded-3xl p-10 sm:p-16 text-center text-white shadow-2xl relative overflow-hidden">
            {/* Decorative background */}
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-0 left-0 w-full h-full" style={{
                backgroundImage: 'radial-gradient(circle at 20% 50%, white 1px, transparent 1px), radial-gradient(circle at 80% 80%, white 1px, transparent 1px)',
                backgroundSize: '50px 50px'
              }}></div>
            </div>

            <div className="relative">
              <div className="text-5xl mb-6">🤝</div>
              <h3 className="text-3xl sm:text-4xl font-bold mb-4">
                {locale === 'de' ? 'Bereit, Teil der Bewegung zu werden?' : 'Ready to Join the Movement?'}
              </h3>
              <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
                {locale === 'de'
                  ? 'Unterzeichne das Manifest und zeige der Welt deine Haltung für authentische, menschliche Kreativität'
                  : 'Sign the manifesto and show the world your commitment to authentic, human creativity'}
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  href={`/${locale}/sign-manifest`}
                  className="inline-block bg-white text-primary-700 font-bold px-10 py-5 rounded-xl text-lg shadow-xl hover:shadow-2xl transition-all transform hover:scale-105 hover:-translate-y-1"
                >
                  {locale === 'de' ? '✨ Manifest unterzeichnen' : '✨ Sign Manifesto'}
                </Link>
                <Link
                  href={`/${locale}/members`}
                  className="inline-block bg-primary-800/50 backdrop-blur text-white font-semibold px-10 py-5 rounded-xl text-lg border-2 border-white/20 hover:bg-primary-800/70 transition-all"
                >
                  {locale === 'de' ? 'Members ansehen' : 'View Members'}
                </Link>
              </div>

              {/* Trust indicators */}
              <div className="mt-10 pt-8 border-t border-white/20">
                <p className="text-sm text-primary-100 mb-3">
                  {locale === 'de' ? 'Bereits dabei:' : 'Already joined:'}
                </p>
                <div className="flex justify-center gap-8 text-center">
                  <div>
                    <div className="text-2xl font-bold text-white">∞</div>
                    <div className="text-xs text-primary-200">{locale === 'de' ? 'Creators' : 'Creators'}</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-white">∞</div>
                    <div className="text-xs text-primary-200">{locale === 'de' ? 'Werke' : 'Works'}</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-white">100%</div>
                    <div className="text-xs text-primary-200">{locale === 'de' ? 'Authentisch' : 'Authentic'}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
