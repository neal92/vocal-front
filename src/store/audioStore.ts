import { create } from 'zustand';
import { RecordingState } from '../types/audio';

interface AudioState extends RecordingState {
  audioUrl: string | null;
  isPlaying: boolean;
  currentTime: number;
  volume: number;

  // Actions
  setIsRecording: (recording: boolean) => void;
  setDuration: (duration: number | ((prev: number) => number)) => void;
  setRecordedBlob: (blob: Blob | null) => void;
  setAudioUrl: (url: string | null) => void;
  setIsPlaying: (playing: boolean) => void;
  setCurrentTime: (time: number) => void;
  setVolume: (volume: number) => void;
  reset: () => void;
}

const initialState: RecordingState = {
  isRecording: false,
  duration: 0,
  recordedBlob: null
};

export const useAudioStore = create<AudioState>((set) => ({
  ...initialState,
  audioUrl: null,
  isPlaying: false,
  currentTime: 0,
  volume: 1,

  setIsRecording: (recording) =>
    set({ isRecording: recording }),

  setDuration: (duration: number | ((prev: number) => number)) =>
    set((state) => ({
      duration: typeof duration === 'function' ? duration(state.duration) : duration
    })),

  setRecordedBlob: (blob) =>
    set({ recordedBlob: blob }),

  setAudioUrl: (url) =>
    set({ audioUrl: url }),

  setIsPlaying: (playing) =>
    set({ isPlaying: playing }),

  setCurrentTime: (time) =>
    set({ currentTime: time }),

  setVolume: (volume) =>
    set({ volume: Math.min(Math.max(volume, 0), 1) }),

  reset: () =>
    set({
      ...initialState,
      audioUrl: null,
      isPlaying: false,
      currentTime: 0,
      volume: 1
    })
}));
