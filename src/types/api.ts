// API Response Types

export interface TranslationResponse {
  originalText: string;
  translatedText: string;
  audioUrl: string;
  sourceLanguage: string;
  targetLanguage: string;
  duration: number;
}

export interface HealthStatus {
  status: 'ok' | 'error';
  message: string;
}

export interface ApiError {
  status: number;
  message: string;
  code?: string;
}
