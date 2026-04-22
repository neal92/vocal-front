import React from 'react';
import { Link } from 'react-router-dom';

export const Home: React.FC = () => {
  return (
    <main className="flex-1">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h1 className="text-5xl md:text-6xl font-bold text-gray-900 dark:text-white leading-tight">
                Real-time Call
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-green-600">
                  {' '}Translation
                </span>
              </h1>

              <p className="text-xl text-gray-600 dark:text-gray-300 leading-relaxed">
                Break language barriers with AI-powered audio translation. Translate your calls, meetings, and recordings instantly.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  to="/studio"
                  className="inline-flex items-center justify-center px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-colors"
                >
                  Get Started
                  <svg className="w-5 h-5 ml-2" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                </Link>

                <a
                  href="#features"
                  className="inline-flex items-center justify-center px-8 py-3 border border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-800 text-gray-900 dark:text-white font-semibold rounded-lg transition-colors"
                >
                  Learn More
                </a>
              </div>

              <div className="flex items-center gap-6 pt-4">
                <div className="flex -space-x-2">
                  {[...Array(3)].map((_, i) => (
                    <div
                      key={i}
                      className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-400 to-green-400 border-2 border-white dark:border-gray-900"
                    ></div>
                  ))}
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  <strong>10,000+</strong> users already translating
                </p>
              </div>
            </div>

            {/* Illustration */}
            <div className="hidden md:block">
              <div className="relative w-full h-96 bg-gradient-to-br from-blue-100 dark:from-blue-900/30 to-green-100 dark:to-green-900/30 rounded-2xl flex items-center justify-center">
                <div className="absolute inset-0 opacity-20">
                  <div className="absolute top-10 left-10 w-20 h-20 bg-blue-400 rounded-lg blur-3xl"></div>
                  <div className="absolute bottom-10 right-10 w-32 h-32 bg-green-400 rounded-full blur-3xl"></div>
                </div>
                <svg
                  className="w-40 h-40 text-blue-600 dark:text-blue-400 relative z-10"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm3.5-9c.83 0 1.5-.67 1.5-1.5S16.33 8 15.5 8 14 8.67 14 9.5s.67 1.5 1.5 1.5zm-7 0c.83 0 1.5-.67 1.5-1.5S9.33 8 8.5 8 7 8.67 7 9.5 7.67 11 8.5 11zm3.5 6.5c2.33 0 4.31-1.46 5.11-3.5H6.89c.8 2.04 2.78 3.5 5.11 3.5z" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50 dark:bg-gray-800">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Powerful Features
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300">
              Everything you need to translate audio in seconds
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: '🚀',
                title: 'Lightning Fast',
                description: 'Translate audio in seconds with our optimized engine'
              },
              {
                icon: '🌍',
                title: '10+ Languages',
                description: 'Support for English, French, German, Spanish, and more'
              },
              {
                icon: '🔒',
                title: 'Secure & Private',
                description: 'Your audio data is encrypted and processed securely'
              },
              {
                icon: '🎯',
                title: 'Accurate Transcription',
                description: 'AI-powered speech-to-text with 99%+ accuracy'
              },
              {
                icon: '🔊',
                title: 'Natural TTS',
                description: 'High-quality text-to-speech in multiple voices'
              },
              {
                icon: '📱',
                title: 'Works Everywhere',
                description: 'Web, mobile, and API access to your translations'
              }
            ].map((feature, i) => (
              <div
                key={i}
                className="bg-white dark:bg-gray-900 rounded-lg p-8 border border-gray-200 dark:border-gray-700 hover:shadow-lg dark:hover:shadow-lg/30 transition-shadow"
              >
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-6">
            {[
              {
                q: 'What audio formats do you support?',
                a: 'We support MP3, WAV, OGG, AAC, and FLAC formats. Maximum file size is 10MB per translation.'
              },
              {
                q: 'Is my audio data private?',
                a: 'Yes, all audio files are encrypted and processed securely. We never store your data without permission.'
              },
              {
                q: 'How long does translation take?',
                a: 'Most translations complete within 30 seconds, depending on audio length and selected languages.'
              },
              {
                q: 'Can I use this for commercial purposes?',
                a: 'Yes, our Pro plan includes commercial usage rights. Check our pricing for details.'
              }
            ].map((faq, i) => (
              <details key={i} className="group border border-gray-200 dark:border-gray-700 rounded-lg">
                <summary className="flex justify-between items-center cursor-pointer p-6 font-semibold text-gray-900 dark:text-white hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                  <span>{faq.q}</span>
                  <svg className="w-5 h-5 transform group-open:rotate-180 transition-transform" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                </summary>
                <div className="px-6 pb-6 text-gray-600 dark:text-gray-400">
                  {faq.a}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-blue-600 to-green-600">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Ready to break language barriers?
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Start translating your audio right now
          </p>
          <Link
            to="/studio"
            className="inline-flex items-center justify-center px-8 py-4 bg-white hover:bg-gray-100 text-blue-600 font-bold rounded-lg transition-colors"
          >
            Go to Studio
            <svg className="w-5 h-5 ml-2" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
          </Link>
        </div>
      </section>
    </main>
  );
};
