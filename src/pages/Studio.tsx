import React, { useState } from 'react';
import { useTranslation } from '../hooks/useTranslation';
import { AudioUploader } from '../components/audio/AudioUploader';
import { AudioRecorder } from '../components/audio/AudioRecorder';
import { TranslationResult } from '../components/translation/TranslationResult';
import { LanguageSelector } from '../components/translation/LanguageSelector';
import { Alert } from '../components/common/Alert';
import { LoadingOverlay } from '../components/common/Loading';
import { formatFileSize, generateTimestamp } from '../utils/formatters';
import { LanguageCode } from '../types/audio';
import audioService from '../services/audioService';

type InputMode = 'upload' | 'record';

export const Studio: React.FC = () => {
  const [inputMode, setInputMode] = useState<InputMode>('upload');

  const {
    sourceLanguage,
    targetLanguage,
    audioFile,
    originalText,
    translatedText,
    resultAudioUrl,
    isLoading,
    error,
    progress,
    step,
    successMessage,
    translateAudio,
    setLanguages,
    setAudioFile,
    reset
  } = useTranslation();

  const handleAudioFileSelect = (file: File) => {
    setAudioFile(file);
  };

  const handleLanguageChange = (type: 'source' | 'target', language: LanguageCode) => {
    if (type === 'source') {
      setLanguages(language, targetLanguage);
    } else {
      setLanguages(sourceLanguage, language);
    }
  };

  const handleSwapLanguages = () => {
    setLanguages(targetLanguage, sourceLanguage);
  };

  const handleTranslate = async () => {
    if (audioFile) {
      await translateAudio();
    }
  };

  const handleDownloadAudio = () => {
    if (resultAudioUrl) {
      const timestamp = generateTimestamp().replace(/[^\d]/g, '');
      // Convert base64 or URL to blob for download
      fetch(resultAudioUrl)
        .then(res => res.blob())
        .then(blob => audioService.downloadAudio(blob, `vocal-io-${timestamp}.mp3`))
        .catch(err => console.error('Download failed:', err));
    }
  };

  const handleNewTranslation = () => {
    reset();
    setInputMode('upload');
  };

  // Show results if translation is complete
  if (originalText && translatedText && resultAudioUrl) {
    return (
      <main className="flex-1">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
              Translation Complete
            </h1>
            <p className="text-gray-600 dark:text-gray-400">
              Your audio has been successfully translated
            </p>
          </div>

          {/* Results */}
          <TranslationResult
            originalText={originalText}
            translatedText={translatedText}
            audioUrl={resultAudioUrl}
            onDownload={handleDownloadAudio}
            onNewTranslation={handleNewTranslation}
          />
        </div>
      </main>
    );
  }

  return (
    <main className="flex-1">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
            Translation Studio
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Upload or record audio to get started with translation
          </p>
        </div>

        {/* Messages */}
        {successMessage && (
          <div className="mb-6">
            <Alert type="success" message={successMessage} />
          </div>
        )}

        {error && (
          <div className="mb-6">
            <Alert type="error" message={error} />
          </div>
        )}

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Input */}
          <div className="lg:col-span-1 space-y-6">
            {/* Input Mode Toggle */}
            <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Input Source
              </h2>

              <div className="grid grid-cols-2 gap-3 mb-6">
                <button
                  onClick={() => setInputMode('upload')}
                  className={`py-2 px-3 rounded-lg font-medium transition-colors ${
                    inputMode === 'upload'
                      ? 'bg-blue-500 text-white'
                      : 'bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white hover:bg-gray-200 dark:hover:bg-gray-600'
                  }`}
                >
                  Upload
                </button>
                <button
                  onClick={() => setInputMode('record')}
                  className={`py-2 px-3 rounded-lg font-medium transition-colors ${
                    inputMode === 'record'
                      ? 'bg-blue-500 text-white'
                      : 'bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white hover:bg-gray-200 dark:hover:bg-gray-600'
                  }`}
                >
                  Record
                </button>
              </div>

              {/* File Info */}
              {audioFile && (
                <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4 mb-4">
                  <p className="text-sm font-medium text-blue-900 dark:text-blue-100 mb-1">
                    Selected File
                  </p>
                  <p className="text-sm text-blue-700 dark:text-blue-200 break-words">
                    {audioFile.name}
                  </p>
                  <p className="text-xs text-blue-600 dark:text-blue-300 mt-1">
                    {formatFileSize(audioFile.size)}
                  </p>
                </div>
              )}
            </div>

            {/* Language Configuration */}
            <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Languages
              </h2>

              <div className="space-y-4">
                <LanguageSelector
                  value={sourceLanguage}
                  onChange={(lang) => handleLanguageChange('source', lang)}
                  label="From"
                  disabled={isLoading}
                />

                <button
                  onClick={handleSwapLanguages}
                  disabled={isLoading}
                  className="w-full py-2 px-4 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-900 dark:text-white rounded-lg font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M7 16a1 1 0 11-2 0 1 1 0 012 0zM7 4a1 1 0 11-2 0 1 1 0 012 0zm6 0a1 1 0 11-2 0 1 1 0 012 0zm2 6a1 1 0 100-2 1 1 0 000 2zm0-6a1 1 0 11-2 0 1 1 0 012 0zM9 6a1 1 0 11-2 0 1 1 0 012 0zm0 8a1 1 0 11-2 0 1 1 0 012 0zm6 4a1 1 0 11-2 0 1 1 0 012 0zm0-8a1 1 0 11-2 0 1 1 0 002 0z" />
                  </svg>
                  Swap
                </button>

                <LanguageSelector
                  value={targetLanguage}
                  onChange={(lang) => handleLanguageChange('target', lang)}
                  label="To"
                  disabled={isLoading}
                />
              </div>

              {/* Advanced Options */}
              <details className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                <summary className="cursor-pointer font-medium text-gray-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                  Advanced Options
                </summary>
                <div className="mt-4 space-y-3">
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      defaultChecked
                      className="w-4 h-4 text-blue-600 rounded"
                    />
                    <span className="text-sm text-gray-700 dark:text-gray-300">
                      Enable speaker identification
                    </span>
                  </label>
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      defaultChecked
                      className="w-4 h-4 text-blue-600 rounded"
                    />
                    <span className="text-sm text-gray-700 dark:text-gray-300">
                      Preserve original accent in TTS
                    </span>
                  </label>
                </div>
              </details>
            </div>

            {/* Action Button */}
            <button
              onClick={handleTranslate}
              disabled={!audioFile || isLoading}
              className="w-full py-3 px-4 bg-gradient-to-r from-blue-600 to-green-600 hover:from-blue-700 hover:to-green-700 disabled:from-gray-400 disabled:to-gray-400 disabled:cursor-not-allowed text-white font-bold rounded-lg transition-all shadow-lg hover:shadow-xl disabled:shadow-none flex items-center justify-center gap-2"
            >
              {isLoading ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  Translating...
                </>
              ) : (
                <>
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M5.5 13a3.5 3.5 0 01-.369-6.98 4 4 0 117.753-1.3A4.5 4.5 0 1113.5 13H11V9.413l1.293 1.293a1 1 0 001.414-1.414l-3-3a1 1 0 00-1.414 0l-3 3a1 1 0 001.414 1.414L9 9.414V13H5.5z" />
                  </svg>
                  Start Translation
                </>
              )}
            </button>
          </div>

          {/* Right Column - Input Area */}
          <div className="lg:col-span-2 space-y-6">
            {inputMode === 'upload' ? (
              <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-8">
                <AudioUploader
                  onFileSelect={handleAudioFileSelect}
                  isLoading={isLoading}
                />
              </div>
            ) : (
              <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-8">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">
                  Record Audio
                </h3>
                <AudioRecorder
                  onRecordingComplete={(blob) => {
                    const file = new File([blob], `recording-${generateTimestamp()}.webm`, {
                      type: 'audio/webm'
                    });
                    setAudioFile(file);
                  }}
                />
              </div>
            )}

            {/* Processing Status */}
            {isLoading && (
              <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-8">
                <div className="space-y-6">
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                        Processing Progress
                      </h3>
                      <span className="text-sm font-medium text-gray-600 dark:text-gray-400">
                        {progress}%
                      </span>
                    </div>

                    {/* Progress Bar */}
                    <div className="w-full h-3 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-blue-500 to-green-500 transition-all duration-500"
                        style={{ width: `${progress}%` }}
                      ></div>
                    </div>
                  </div>

                  {/* Steps */}
                  <div className="space-y-3">
                    {['stt', 'translation', 'tts'].map((stepName) => (
                      <div key={stepName} className="flex items-center gap-3">
                        <div
                          className={`w-8 h-8 rounded-full flex items-center justify-center font-medium text-sm ${
                            step === stepName || (step === 'complete')
                              ? 'bg-green-500 text-white'
                              : step > stepName
                              ? 'bg-green-500 text-white'
                              : 'bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-400'
                          }`}
                        >
                          {step === stepName || step > stepName ? '✓' : '○'}
                        </div>
                        <div>
                          <p className="font-medium text-gray-900 dark:text-white capitalize">
                            {stepName === 'stt'
                              ? 'Speech to Text'
                              : stepName === 'translation'
                              ? 'Translation'
                              : 'Text to Speech'}
                          </p>
                          <p className="text-sm text-gray-500 dark:text-gray-400">
                            {step === stepName ? 'In progress...' : 'Complete'}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <LoadingOverlay isVisible={false} />
    </main>
  );
};
