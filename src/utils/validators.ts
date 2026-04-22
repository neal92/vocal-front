import { SUPPORTED_AUDIO_FORMATS, LANGUAGES, LanguageCode, SupportedAudioFormat } from '../types/audio';

const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10 MB
const MAX_DURATION = 30 * 60; // 30 minutes

export const validateAudioFile = (file: File): { valid: boolean; error?: string } => {
  // Check file size
  if (file.size > MAX_FILE_SIZE) {
    return {
      valid: false,
      error: `File size must be less than 10MB. Current: ${(file.size / 1024 / 1024).toFixed(2)}MB`
    };
  }

  // Check file type
  const isValidType = Object.values(SUPPORTED_AUDIO_FORMATS).includes(file.type);
  if (!isValidType) {
    return {
      valid: false,
      error: `Unsupported audio format. Supported: MP3, WAV, OGG, AAC, FLAC`
    };
  }

  return { valid: true };
};

export const validateAudioDuration = (duration: number): { valid: boolean; error?: string } => {
  if (duration > MAX_DURATION) {
    return {
      valid: false,
      error: `Audio duration must be less than 30 minutes. Current: ${(duration / 60).toFixed(2)}m`
    };
  }

  return { valid: true };
};

export const validateLanguageCode = (code: string): code is LanguageCode => {
  return code in LANGUAGES;
};

export const getAudioFormatFromMimeType = (mimeType: string): SupportedAudioFormat | null => {
  const entry = Object.entries(SUPPORTED_AUDIO_FORMATS).find(
    ([_, mime]) => mime === mimeType
  );
  return (entry?.[0] as SupportedAudioFormat) || null;
};

export const isValidLanguagePair = (source: string, target: string): boolean => {
  return validateLanguageCode(source) && validateLanguageCode(target) && source !== target;
};
