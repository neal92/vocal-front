interface AudioServiceState {
  mediaRecorder: MediaRecorder | null;
  audioContext: AudioContext | null;
  audioChunks: Blob[];
}

class AudioService {
  private state: AudioServiceState = {
    mediaRecorder: null,
    audioContext: null,
    audioChunks: []
  };

  async getAudioDuration(file: File): Promise<number> {
    return new Promise((resolve, reject) => {
      const audio = new Audio();
      const url = URL.createObjectURL(file);

      audio.addEventListener('loadedmetadata', () => {
        URL.revokeObjectURL(url);
        resolve(audio.duration);
      });

      audio.addEventListener('error', () => {
        URL.revokeObjectURL(url);
        reject(new Error('Failed to load audio metadata'));
      });

      audio.src = url;
    });
  }

  async startRecording(): Promise<void> {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
      const mediaRecorder = new MediaRecorder(stream);

      this.state.audioContext = audioContext;
      this.state.mediaRecorder = mediaRecorder;
      this.state.audioChunks = [];

      mediaRecorder.addEventListener('dataavailable', (event) => {
        this.state.audioChunks.push(event.data);
      });

      mediaRecorder.start();
    } catch (error) {
      throw new Error('Failed to start recording: ' + (error as Error).message);
    }
  }

  stopRecording(): Promise<Blob> {
    return new Promise((resolve, reject) => {
      const mediaRecorder = this.state.mediaRecorder;

      if (!mediaRecorder) {
        reject(new Error('Recording has not been started'));
        return;
      }

      mediaRecorder.addEventListener('stop', () => {
        const audioBlob = new Blob(this.state.audioChunks, { type: 'audio/webm' });
        resolve(audioBlob);

        // Stop all audio tracks
        mediaRecorder.stream.getTracks().forEach(track => track.stop());
      });

      mediaRecorder.stop();
    });
  }

  cancelRecording(): void {
    const mediaRecorder = this.state.mediaRecorder;

    if (mediaRecorder && mediaRecorder.state !== 'inactive') {
      mediaRecorder.stop();
      mediaRecorder.stream.getTracks().forEach(track => track.stop());
    }

    this.state.audioChunks = [];
  }

  playAudio(url: string, onEnded?: () => void): HTMLAudioElement {
    const audio = new Audio(url);

    if (onEnded) {
      audio.addEventListener('ended', onEnded);
    }

    audio.play().catch(error => {
      console.error('Failed to play audio:', error);
    });

    return audio;
  }

  downloadAudio(data: Blob | ArrayBuffer, filename: string): void {
    const url = typeof data === 'object' && data instanceof Blob
      ? URL.createObjectURL(data)
      : URL.createObjectURL(new Blob([data]));

    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }

  getAudioUrl(blob: Blob): string {
    return URL.createObjectURL(blob);
  }

  revokeAudioUrl(url: string): void {
    URL.revokeObjectURL(url);
  }
}

export default new AudioService();
