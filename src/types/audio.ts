// Audio Types

export interface AudioFile {
  file: File;
  name: string;
  size: number;
  duration?: number;
  mimeType: string;
}

export interface RecordingState {
  isRecording: boolean;
  duration: number;
  recordedBlob: Blob | null;
}

export interface AudioPlayerState {
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  volume: number;
}

export type SupportedAudioFormat = 'mp3' | 'wav' | 'ogg' | 'aac' | 'flac';
export type LanguageCode = 'EN' | 'FR' | 'DE' | 'ES' | 'IT' | 'PT' | 'JA' | 'ZH' | 'AR' | 'RU';

export const SUPPORTED_AUDIO_FORMATS: { [key in SupportedAudioFormat]: string } = {
  mp3: 'audio/mpeg',
  wav: 'audio/wav',
  ogg: 'audio/ogg',
  aac: 'audio/aac',
  flac: 'audio/flac'
};

export const LANGUAGES: { [key in LanguageCode]: string } = {
  EN: 'English',
  FR: 'Français',
  DE: 'Deutsch',
  ES: 'Español',
  IT: 'Italiano',
  PT: 'Português',
  JA: '日本語',
  ZH: '中文',
  AR: 'العربية',
  RU: 'Русский'
};
