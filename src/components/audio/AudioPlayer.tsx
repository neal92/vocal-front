import React, { useEffect, useRef } from 'react';
import { formatDurationShort } from '../../utils/formatters';
import { useAudio } from '../../hooks/useAudio';

interface AudioPlayerProps {
  audioUrl: string;
  title?: string;
  onDownload?: () => void;
}

export const AudioPlayer: React.FC<AudioPlayerProps> = ({
  audioUrl,
  title = 'Translated Audio',
  onDownload
}) => {
  const {
    isPlaying,
    currentTime,
    volume,
    playAudio,
    pauseAudio,
    updateCurrentTime,
    updateVolume
  } = useAudio();

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [duration, setDuration] = React.useState(0);

  useEffect(() => {
    const audio = new Audio(audioUrl);
    audioRef.current = audio;

    const handleLoadedMetadata = () => {
      setDuration(audio.duration);
    };

    const handleTimeUpdate = () => {
      updateCurrentTime(audio.currentTime);
    };

    audio.addEventListener('loadedmetadata', handleLoadedMetadata);
    audio.addEventListener('timeupdate', handleTimeUpdate);

    return () => {
      audio.removeEventListener('loadedmetadata', handleLoadedMetadata);
      audio.removeEventListener('timeupdate', handleTimeUpdate);
    };
  }, [audioUrl, updateCurrentTime]);

  const handlePlay = () => {
    playAudio(audioUrl);
  };

  const handlePause = () => {
    pauseAudio();
  };

  const handleProgressChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const time = parseFloat(e.currentTarget.value);
    updateCurrentTime(time);
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const vol = parseFloat(e.currentTarget.value);
    updateVolume(vol);
  };

  return (
    <div className="bg-gradient-to-br from-blue-50 to-green-50 dark:from-blue-900/20 dark:to-green-900/20 rounded-lg p-6 space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{title}</h3>
        {onDownload && (
          <button
            onClick={onDownload}
            className="p-2 hover:bg-white dark:hover:bg-gray-800 rounded-lg transition-colors text-blue-600 dark:text-blue-400"
            title="Download audio"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path d="M2 9.5A3.5 3.5 0 005.5 13H9v2.793a.5.5 0 00.854.353l2.853-2.853a.5.5 0 00-.353-.854H9v-2h1.5a.5.5 0 000-1H2a.5.5 0 000 1z" />
              <path d="M14 14V9h-4a.5.5 0 00-.5.5v4a.5.5 0 00.5.5h4z" />
            </svg>
          </button>
        )}
      </div>

      {/* Play/Pause Controls */}
      <div className="flex items-center gap-4">
        <button
          onClick={isPlaying ? handlePause : handlePlay}
          className="flex-shrink-0 w-12 h-12 bg-blue-500 hover:bg-blue-600 text-white rounded-full flex items-center justify-center transition-colors shadow-lg hover:shadow-xl"
        >
          {isPlaying ? (
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
              <path d="M5.75 1.172A.5.5 0 005 1.65v16.7a.5.5 0 00.75.478l10.67-8.35a.5.5 0 000-.796L5.75 1.172z" />
            </svg>
          ) : (
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
              <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
            </svg>
          )}
        </button>

        {/* Progress */}
        <div className="flex-grow space-y-1">
          <input
            type="range"
            min="0"
            max={duration || 0}
            value={currentTime}
            onChange={handleProgressChange}
            className="w-full h-2 bg-gray-300 dark:bg-gray-600 rounded-lg appearance-none cursor-pointer"
          />
          <div className="flex justify-between text-xs text-gray-600 dark:text-gray-400">
            <span>{formatDurationShort(currentTime)}</span>
            <span>{formatDurationShort(duration)}</span>
          </div>
        </div>
      </div>

      {/* Volume Control */}
      <div className="flex items-center gap-3">
        <svg className="w-5 h-5 text-gray-600 dark:text-gray-400" fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.383 3.076A1 1 0 0110 4v12a1 1 0 01-1.707.707L4.586 13H2a1 1 0 01-1-1V8a1 1 0 011-1h2.586l3.707-3.707a1 1 0 011.09-.217zM14.657 2.172a1 1 0 011.414 0A6.972 6.972 0 0110 16.97a1 1 0 11-1.414-1.414 5.972 5.972 0 005.071-9.858.996.996 0 01.21-1.189z" />
        </svg>
        <input
          type="range"
          min="0"
          max="1"
          step="0.1"
          value={volume}
          onChange={handleVolumeChange}
          className="flex-grow h-2 bg-gray-300 dark:bg-gray-600 rounded-lg appearance-none cursor-pointer"
        />
        <span className="text-xs text-gray-600 dark:text-gray-400 w-8">
          {Math.round(volume * 100)}%
        </span>
      </div>
    </div>
  );
};
