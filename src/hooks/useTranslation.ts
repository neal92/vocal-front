import { useCallback } from 'react';
import { useTranslationStore } from '../store/translationStore';
import { useAudioStore } from '../store/audioStore';
import apiClient from '../services/api';
import audioService from '../services/audioService';
import { validateAudioFile, validateAudioDuration } from '../utils/validators';
import { LanguageCode } from '../types/audio';

export const useTranslation = () => {
  const translationStore = useTranslationStore();
  const audioStore = useAudioStore();

  const handleTranslateAudio = useCallback(async () => {
    const { audioFile, sourceLanguage, targetLanguage } = translationStore;

    if (!audioFile) {
      translationStore.setError('Please select or record an audio file');
      return;
    }

    try {
      translationStore.setError(null);
      translationStore.setLoading(true);
      translationStore.setProgress(10);
      translationStore.setStep('stt');

      // Validate audio file
      const validation = validateAudioFile(audioFile);
      if (!validation.valid) {
        throw new Error(validation.error);
      }

      // Get audio duration
      const duration = await audioService.getAudioDuration(audioFile);
      const durationValidation = validateAudioDuration(duration);
      if (!durationValidation.valid) {
        throw new Error(durationValidation.error);
      }

      translationStore.setProgress(20);

      // Create FormData
      const formData = new FormData();
      formData.append('audio', audioFile);
      formData.append('sourceLanguage', sourceLanguage);
      formData.append('targetLanguage', targetLanguage);

      // Simulate progress steps
      const progressInterval = setInterval(() => {
        translationStore.setProgress((prev: number) => {
          if (prev < 90) return prev + Math.random() * 20;
          return prev;
        });
      }, 1000);

      // Make API call
      const result = await apiClient.translateAudio(formData);

      clearInterval(progressInterval);
      translationStore.setProgress(100);
      translationStore.setResult(result);
      translationStore.setSuccessMessage('Translation completed successfully!');

      // Auto-hide success message after 3 seconds
      setTimeout(() => {
        translationStore.setSuccessMessage(null);
      }, 3000);
    } catch (error) {
      translationStore.setError((error as Error).message);
      translationStore.setLoading(false);
      translationStore.setProgress(0);
      translationStore.setStep('idle');
    }
  }, [translationStore]);

  const handleSetLanguages = useCallback(
    (source: LanguageCode, target: LanguageCode) => {
      translationStore.setLanguages(source, target);
    },
    [translationStore]
  );

  const handleSetAudioFile = useCallback(
    (file: File | null) => {
      translationStore.setAudioFile(file);
      if (file) {
        const url = audioService.getAudioUrl(file);
        translationStore.setAudioUrl(url);
      } else {
        if (translationStore.audioUrl) {
          audioService.revokeAudioUrl(translationStore.audioUrl);
        }
        translationStore.setAudioUrl(null);
      }
    },
    [translationStore]
  );

  const handleReset = useCallback(() => {
    if (translationStore.audioUrl) {
      audioService.revokeAudioUrl(translationStore.audioUrl);
    }
    translationStore.reset();
    audioStore.reset();
  }, [translationStore, audioStore]);

  return {
    // State
    sourceLanguage: translationStore.sourceLanguage,
    targetLanguage: translationStore.targetLanguage,
    audioFile: translationStore.audioFile,
    audioUrl: translationStore.audioUrl,
    originalText: translationStore.originalText,
    translatedText: translationStore.translatedText,
    resultAudioUrl: translationStore.resultAudioUrl,
    duration: translationStore.duration,
    isLoading: translationStore.isLoading,
    error: translationStore.error,
    progress: translationStore.progress,
    step: translationStore.step,
    successMessage: translationStore.successMessage,

    // Actions
    translateAudio: handleTranslateAudio,
    setLanguages: handleSetLanguages,
    setAudioFile: handleSetAudioFile,
    reset: handleReset
  };
};
