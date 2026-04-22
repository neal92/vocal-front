import { useCallback, useEffect, useRef } from 'react';
import { useAudioStore } from '../store/audioStore';
import audioService from '../services/audioService';

export const useAudio = () => {
  const audioStore = useAudioStore();
  const durationIntervalRef = useRef<number | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Start recording
  const handleStartRecording = useCallback(async () => {
    try {
      await audioService.startRecording();
      audioStore.setIsRecording(true);
      audioStore.setDuration(0);

      // Increment duration every second
      durationIntervalRef.current = window.setInterval(() => {
        audioStore.setDuration((prev: number) => prev + 1);
      }, 1000);
    } catch (error) {
      console.error((error as Error).message);
    }
  }, [audioStore]);

  // Stop recording
  const handleStopRecording = useCallback(async () => {
    try {
      if (durationIntervalRef.current) {
        clearInterval(durationIntervalRef.current);
        durationIntervalRef.current = null;
      }

      const blob = await audioService.stopRecording();
      const url = audioService.getAudioUrl(blob);

      audioStore.setRecordedBlob(blob);
      audioStore.setAudioUrl(url);
      audioStore.setIsRecording(false);
    } catch (error) {
      console.error((error as Error).message);
    }
  }, [audioStore]);

  // Cancel recording
  const handleCancelRecording = useCallback(() => {
    if (durationIntervalRef.current) {
      clearInterval(durationIntervalRef.current);
      durationIntervalRef.current = null;
    }

    audioService.cancelRecording();
    audioStore.setIsRecording(false);
    audioStore.setDuration(0);
  }, [audioStore]);

  // Play audio
  const handlePlayAudio = useCallback(
    (url: string) => {
      audioRef.current = audioService.playAudio(url, () => {
        audioStore.setIsPlaying(false);
        audioStore.setCurrentTime(0);
      });

      audioStore.setIsPlaying(true);
    },
    [audioStore]
  );

  // Pause audio
  const handlePauseAudio = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioStore.setIsPlaying(false);
    }
  }, [audioStore]);

  // Update current time
  const handleUpdateCurrentTime = useCallback(
    (time: number) => {
      audioStore.setCurrentTime(time);
      if (audioRef.current) {
        audioRef.current.currentTime = time;
      }
    },
    [audioStore]
  );

  // Update volume
  const handleUpdateVolume = useCallback(
    (volume: number) => {
      audioStore.setVolume(volume);
      if (audioRef.current) {
        audioRef.current.volume = volume;
      }
    },
    [audioStore]
  );

  // Download audio
  const handleDownloadAudio = useCallback((blob: Blob, filename: string) => {
    audioService.downloadAudio(blob, filename);
  }, []);

  // Clear recording
  const handleClearRecording = useCallback(() => {
    if (audioStore.audioUrl) {
      audioService.revokeAudioUrl(audioStore.audioUrl);
    }
    audioStore.reset();
  }, [audioStore]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (durationIntervalRef.current) {
        clearInterval(durationIntervalRef.current);
      }
      if (audioRef.current) {
        audioRef.current.pause();
      }
    };
  }, []);

  return {
    // State
    isRecording: audioStore.isRecording,
    duration: audioStore.duration,
    recordedBlob: audioStore.recordedBlob,
    audioUrl: audioStore.audioUrl,
    isPlaying: audioStore.isPlaying,
    currentTime: audioStore.currentTime,
    volume: audioStore.volume,

    // Actions
    startRecording: handleStartRecording,
    stopRecording: handleStopRecording,
    cancelRecording: handleCancelRecording,
    playAudio: handlePlayAudio,
    pauseAudio: handlePauseAudio,
    updateCurrentTime: handleUpdateCurrentTime,
    updateVolume: handleUpdateVolume,
    downloadAudio: handleDownloadAudio,
    clearRecording: handleClearRecording
  };
};
