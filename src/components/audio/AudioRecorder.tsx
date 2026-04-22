import React from 'react';
import { useAudio } from '../../hooks/useAudio';
import { formatDurationShort } from '../../utils/formatters';

interface AudioRecorderProps {
  onRecordingComplete?: (blob: Blob) => void;
}

export const AudioRecorder: React.FC<AudioRecorderProps> = ({ onRecordingComplete }) => {
  const { isRecording, duration, startRecording, stopRecording, cancelRecording } = useAudio();

  const handleStart = async () => {
    await startRecording();
  };

  const handleStop = async () => {
    await stopRecording();
    onRecordingComplete?.({} as Blob);
  };

  return (
    <div className="flex flex-col items-center gap-4 p-6 bg-gray-50 dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
      <div className="flex items-center gap-4">
        {isRecording && (
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
            <span className="text-sm font-medium text-gray-600 dark:text-gray-300">
              Recording...
            </span>
          </div>
        )}

        <div className="text-3xl font-mono font-bold text-gray-900 dark:text-white min-w-20 text-center">
          {formatDurationShort(duration)}
        </div>
      </div>

      <div className="flex gap-3">
        {!isRecording ? (
          <button
            onClick={handleStart}
            className="px-6 py-2 bg-red-500 hover:bg-red-600 text-white font-medium rounded-lg transition-colors"
          >
            Start Recording
          </button>
        ) : (
          <>
            <button
              onClick={handleStop}
              className="px-6 py-2 bg-green-500 hover:bg-green-600 text-white font-medium rounded-lg transition-colors"
            >
              Stop
            </button>
            <button
              onClick={cancelRecording}
              className="px-6 py-2 bg-gray-500 hover:bg-gray-600 text-white font-medium rounded-lg transition-colors"
            >
              Cancel
            </button>
          </>
        )}
      </div>
    </div>
  );
};
