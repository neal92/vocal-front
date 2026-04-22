import { create } from 'zustand';
import { LanguageCode } from '../types/audio';
import { TranslationResponse } from '../types/api';

export type TranslationStep = 'idle' | 'stt' | 'translation' | 'tts' | 'complete';

interface TranslationState {
  // Input state
  sourceLanguage: LanguageCode;
  targetLanguage: LanguageCode;
  audioFile: File | null;
  audioUrl: string | null;

  // Output state
  originalText: string;
  translatedText: string;
  resultAudioUrl: string | null;
  duration: number;

  // UI state
  isLoading: boolean;
  error: string | null;
  progress: number;
  step: TranslationStep;
  successMessage: string | null;

  // Actions
  setLanguages: (source: LanguageCode, target: LanguageCode) => void;
  setAudioFile: (file: File | null) => void;
  setAudioUrl: (url: string | null) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  setProgress: (progress: number | ((prev: number) => number)) => void;
  setStep: (step: TranslationStep) => void;
  setSuccessMessage: (message: string | null) => void;
  setResult: (data: TranslationResponse) => void;
  reset: () => void;
}

const initialState = {
  sourceLanguage: 'EN' as LanguageCode,
  targetLanguage: 'FR' as LanguageCode,
  audioFile: null,
  audioUrl: null,
  originalText: '',
  translatedText: '',
  resultAudioUrl: null,
  duration: 0,
  isLoading: false,
  error: null,
  progress: 0,
  step: 'idle' as TranslationStep,
  successMessage: null
};

export const useTranslationStore = create<TranslationState>((set) => ({
  ...initialState,

  setLanguages: (source, target) =>
    set({ sourceLanguage: source, targetLanguage: target }),

  setAudioFile: (file) =>
    set({ audioFile: file }),

  setAudioUrl: (url) =>
    set({ audioUrl: url }),

  setLoading: (loading) =>
    set({ isLoading: loading }),

  setError: (error) =>
    set({ error }),

  setProgress: (progress: number | ((prev: number) => number)) =>
    set((state) => ({
      progress: Math.min(
        Math.max(
          typeof progress === 'function' ? progress(state.progress) : progress,
          0
        ),
        100
      )
    })),

  setStep: (step) =>
    set({ step }),

  setSuccessMessage: (message) =>
    set({ successMessage: message }),

  setResult: (data) =>
    set({
      originalText: data.originalText,
      translatedText: data.translatedText,
      resultAudioUrl: data.audioUrl,
      duration: data.duration,
      step: 'complete',
      isLoading: false,
      error: null,
      progress: 100
    }),

  reset: () =>
    set(initialState)
}));
