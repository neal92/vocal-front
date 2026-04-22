import React from 'react';
import { AudioPlayer } from '../audio/AudioPlayer';
import { copyToClipboard } from '../../utils/formatters';

interface TranslationResultProps {
  originalText: string;
  translatedText: string;
  audioUrl: string;
  onDownload?: () => void;
  onNewTranslation?: () => void;
}

export const TranslationResult: React.FC<TranslationResultProps> = ({
  originalText,
  translatedText,
  audioUrl,
  onDownload,
  onNewTranslation
}) => {
  const [copiedText, setCopiedText] = React.useState<'original' | 'translated' | null>(null);

  const handleCopyText = async (text: string, type: 'original' | 'translated') => {
    const success = await copyToClipboard(text);
    if (success) {
      setCopiedText(type);
      setTimeout(() => setCopiedText(null), 2000);
    }
  };

  return (
    <div className="space-y-6">
      {/* Text Results */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Original Text */}
        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              Original Text
            </h3>
            <button
              onClick={() => handleCopyText(originalText, 'original')}
              className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors text-gray-600 dark:text-gray-400"
              title="Copy text"
            >
              {copiedText === 'original' ? (
                <svg className="w-5 h-5 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
              ) : (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
              )}
            </button>
          </div>
          <div className="bg-gray-50 dark:bg-gray-900 rounded p-4 max-h-64 overflow-y-auto">
            <p className="text-gray-700 dark:text-gray-300 whitespace-pre-wrap leading-relaxed">
              {originalText}
            </p>
          </div>
        </div>

        {/* Translated Text */}
        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              Translated Text
            </h3>
            <button
              onClick={() => handleCopyText(translatedText, 'translated')}
              className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors text-gray-600 dark:text-gray-400"
              title="Copy text"
            >
              {copiedText === 'translated' ? (
                <svg className="w-5 h-5 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
              ) : (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
              )}
            </button>
          </div>
          <div className="bg-gray-50 dark:bg-gray-900 rounded p-4 max-h-64 overflow-y-auto">
            <p className="text-gray-700 dark:text-gray-300 whitespace-pre-wrap leading-relaxed">
              {translatedText}
            </p>
          </div>
        </div>
      </div>

      {/* Audio Player */}
      <AudioPlayer
        audioUrl={audioUrl}
        title="Translated Audio"
        onDownload={onDownload}
      />

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-3">
        {onDownload && (
          <button
            onClick={onDownload}
            className="flex items-center justify-center gap-2 px-6 py-3 bg-green-500 hover:bg-green-600 text-white font-medium rounded-lg transition-colors"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path d="M2 9.5A3.5 3.5 0 005.5 13H9v2.793a.5.5 0 00.854.353l2.853-2.853a.5.5 0 00-.353-.854H9v-2h1.5a.5.5 0 000-1H2a.5.5 0 000 1z" />
            </svg>
            Download Audio
          </button>
        )}

        {onNewTranslation && (
          <button
            onClick={onNewTranslation}
            className="flex items-center justify-center gap-2 px-6 py-3 bg-blue-500 hover:bg-blue-600 text-white font-medium rounded-lg transition-colors"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M4 2a1 1 0 011 1v2.101a7.002 7.002 0 1111.601 2.566 1 1 0 11-1.885.666A5.002 5.002 0 105.199 7.09V4a1 1 0 011-1h5a1 1 0 011 1v3a1 1 0 11-2 0V4H4z" clipRule="evenodd" />
            </svg>
            New Translation
          </button>
        )}
      </div>
    </div>
  );
};
