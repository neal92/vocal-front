# Vocal.io Frontend - Architecture Guide

## System Overview

The Vocal.io frontend is a real-time audio translation web application using a **3-tier component architecture**:

```
┌─────────────────────────────────────────┐
│         Pages & Layouts                  │
│  (Home, Studio, NotFound)               │
├─────────────────────────────────────────┤
│         Feature Components               │
│  (AudioUploader, AudioRecorder,         │
│   AudioPlayer, LanguageSelector,        │
│   TranslationResult)                     │
├─────────────────────────────────────────┤
│         Common Components                │
│  (Header, Footer, Loading, Alert)       │
├─────────────────────────────────────────┤
│    Hooks (State + Side Effects)         │
│  (useTranslation, useAudio, useForm)    │
├─────────────────────────────────────────┤
│    State Management (Zustand)            │
│  (translationStore, audioStore)         │
├─────────────────────────────────────────┤
│    Services (Business Logic)             │
│  (apiService, audioService)             │
├─────────────────────────────────────────┤
│    Utilities & Types                     │
│  (validators, formatters, errors, api)  │
└─────────────────────────────────────────┘
```

## Data Flow

### Translation Workflow
```
Studio Page
    ↓
useTranslation Hook
    ├─→ Sets language pair
    ├─→ Accepts audio file (upload/record)
    └─→ Validates & prepares FormData
        ↓
    apiService.translateAudio()
        ├─→ POST /api/translate-audio
        ├─→ Track progress (STT→Translation→TTS)
        └─→ Handle errors
        ↓
    translationStore Updated
        ├─→ originalText
        ├─→ translatedText
        ├─→ resultAudioUrl
        └─→ progress & step
        ↓
    TranslationResult Component
        ├─→ Display translations
        ├─→ Play audio
        └─→ Download MP3
```

### Audio Recording Workflow
```
AudioRecorder Component
    ↓
useAudio Hook
    ├─→ MediaRecorder.start()
    ├─→ Track duration with setInterval
    ├─→ Collect audio chunks
    └─→ Stop recording
        ↓
    audioStore Updated
        ├─→ recordedBlob (Blob)
        ├─→ audioUrl (Object URL)
        └─→ duration (seconds)
        ↓
    Available for:
        ├─→ Preview via AudioPlayer
        └─→ Submit for translation
```

## State Management

### Store: translationStore (Zustand)

**State:**
```typescript
{
  sourceLanguage: string;      // 'EN', 'FR', etc.
  targetLanguage: string;      // 'EN', 'FR', etc.
  audioFile: File | null;      // Uploaded/recorded audio
  originalText: string;        // STT result
  translatedText: string;      // Translation result
  resultAudioUrl: string;      // TTS audio URL
  isLoading: boolean;          // Translation in progress
  error: string | null;        // Error message
  progress: number;            // 0-100%
  step: 'idle' | 'stt' | 'translation' | 'tts' | 'complete';
  successMessage: string;      // Auto-dismiss after 3s
}
```

**Actions:**
```typescript
setLanguages(source: string, target: string);
setAudioFile(file: File | null);
setProgress(progress: number | ((prev: number) => number));
setStep(step: string);
setError(error: string | null);
setResult(data: {originalText, translatedText, resultAudioUrl});
reset();
```

### Store: audioStore (Zustand)

**State:**
```typescript
{
  isRecording: boolean;        // Recording active
  duration: number;            // Seconds elapsed
  recordedBlob: Blob | null;   // Recorded audio buffer
  audioUrl: string;            // Object URL for playback
  isPlaying: boolean;          // Playback active
  currentTime: number;         // Current playback position
  volume: number;              // 0-100
}
```

**Actions:**
```typescript
setIsRecording(isRecording: boolean);
setDuration(duration: number | ((prev: number) => number));
setRecordedBlob(blob: Blob | null);
setAudioUrl(url: string);
setIsPlaying(isPlaying: boolean);
setCurrentTime(time: number);
setVolume(volume: number);
reset();
```

## Component Architecture

### Page Components

#### Home.tsx
- **Purpose:** Marketing landing page
- **Sections:** Hero, Features (6 cards), FAQ (4 items), CTA
- **Interactions:** CTA buttons navigate to `/studio`

#### Studio.tsx (Main Application)
- **Purpose:** Core translation interface
- **Layout:** 
  - Left: Input mode toggle (Upload/Record), Language selector with swap
  - Center/Right: Audio upload/recorder or processor
  - Bottom: Results display
- **State Management:** `useTranslation()`, `useAudio()`
- **Flow:** Input → Processing (with progress) → Results

#### NotFound.tsx
- **Purpose:** 404 error page
- **Content:** Error message, CTAs to Home and Studio

### Feature Components

#### AudioUploader.tsx
```typescript
Props: {
  onFileSelect: (file: File) => void;
  isLoading?: boolean;
  audioFile?: File | null;
}
// Drag-and-drop zone, file info display, format validation
```

#### AudioRecorder.tsx
```typescript
Props: {
  onStart?: () => void;
  onStop?: (blob: Blob) => void;
  isLoading?: boolean;
}
// Buttons: Start/Stop/Cancel, duration display, recording indicator
```

#### AudioPlayer.tsx
```typescript
Props: {
  audioFile?: File | null;
  audioUrl?: string;
  isPlaying?: boolean;
  onPlay?: () => void;
  onPause?: () => void;
  onTimeChange?: (time: number) => void;
  onVolumeChange?: (volume: number) => void;
}
// Play/Pause, progress slider, volume control, time display
```

#### LanguageSelector.tsx
```typescript
Props: {
  value: string;
  onChange: (language: string) => void;
  disabled?: boolean;
}
// Dropdown with all supported languages
```

#### TranslationResult.tsx
```typescript
Props: {
  originalText: string;
  translatedText: string;
  audioUrl?: string;
  isLoading?: boolean;
  onNewTranslation?: () => void;
}
// Side-by-side text display, copy buttons, audio player, download, new translation CTA
```

### Common Components

#### Header.tsx
- Logo, navigation links (Home, Studio), theme toggle
- Theme: persisted to localStorage, applies `dark` class to `<html>`

#### Footer.tsx
- 4-column layout (Company, Product, Support, Legal)
- Links and social media references

#### Loading.tsx
- Spinner component
- LoadingOverlay (full-screen modal with spinner)

#### Alert.tsx
- Success, error, warning, info types
- Dynamic styling per type
- Used for success messages and error notifications

## Services

### apiService.ts (Axios Client)

**Configuration:**
```typescript
- Base URL: import.meta.env.VITE_API_URL || 'http://localhost:3000'
- Timeout: 120000ms (2 minutes)
- Request/Response interceptors with logging
```

**Methods:**
```typescript
translateAudio(formData: FormData): Promise<TranslationResponse>
  // POST /api/translate-audio
  // Handles multi-step progress (STT → Translation → TTS)

healthCheck(): Promise<HealthStatus>
  // GET /health
  // Verify backend connectivity
```

**Error Handling:**
- Custom ApiClient wrapper
- Network error detection
- Timeout detection
- Response status validation

### audioService.ts (Web Audio API)

**Methods:**
```typescript
startRecording(): Promise<MediaRecorder>
  // Initialize recording stream and recorder

stopRecording(): Promise<Blob>
  // Stop recording, return audio blob

getAudioDuration(file: File): Promise<number>
  // Parse audio duration in seconds

playAudio(url: string | Blob): Promise<HTMLAudioElement>
  // Create audio element and play

pauseAudio(element: HTMLAudioElement): void
  // Pause playback

downloadAudio(blob: Blob, filename: string): void
  // Trigger browser download
```

## Custom Hooks

### useTranslation()
```typescript
Returns: {
  sourceLanguage, targetLanguage, audioFile, originalText, translatedText,
  resultAudioUrl, isLoading, error, progress, step, successMessage,
  // Actions:
  translateAudio, setLanguages, setAudioFile, reset
}
```
**Logic:**
- Validates audio file (size, duration, format)
- Creates FormData with multipart/form-data encoding
- Makes API call with progress simulation (STT: 10%, Translation: 45%, TTS: 90%, Complete: 100%)
- Auto-dismisses success message after 3 seconds

### useAudio()
```typescript
Returns: {
  isRecording, duration, recordedBlob, audioUrl, isPlaying, currentTime, volume,
  // Actions:
  startRecording, stopRecording, cancelRecording, playAudio, pauseAudio,
  updateCurrentTime, updateVolume, downloadAudio, clearRecording
}
```
**Logic:**
- MediaRecorder with audio/webm codec
- Duration tracking with setInterval
- Audio element lifecycle management
- Cleanup on unmount

### useForm()
```typescript
Returns: register, handleSubmit, watch, formState, reset, getValues, setValue
```
**Implementation:**
Wrapper around react-hook-form for form state management in future features.

## Type Definitions

### src/types/api.ts
```typescript
interface TranslationResponse {
  success: boolean;
  data: {
    originalText: string;
    translatedText: string;
    audioUrl: string;
    sourceLanguage: string;
    targetLanguage: string;
  };
}

interface HealthStatus {
  status: string;
  message: string;
}

interface ApiError {
  code?: string;
  message: string;
  details?: unknown;
}
```

### src/types/audio.ts
```typescript
enum LanguageCode {
  EN = 'EN', FR = 'FR', DE = 'DE', ES = 'ES', IT = 'IT',
  PT = 'PT', JA = 'JA', ZH = 'ZH', AR = 'AR', RU = 'RU'
}

const LANGUAGES: Record<LanguageCode, string> = {
  EN: 'English', FR: 'Français', DE: 'Deutsch', // etc.
}

const SUPPORTED_AUDIO_FORMATS = ['audio/mpeg', 'audio/wav', 'audio/ogg', 'audio/aac', 'audio/flac']
```

## Styling Strategy

### Tailwind Configuration
- **Dark Mode:** Class strategy (toggle `dark` on `<html>`)
- **Custom Colors:**
  - Primary: `#3B82F6` (Blue)
  - Secondary: `#10B981` (Green)
  - Error: `#EF4444` (Red)
- **Responsive Breakpoints:** sm (640px), md (768px), lg (1024px), xl (1280px)

### CSS Architecture
- **Utility-First:** Tailwind for 90% of styling
- **Custom Scrollbar:** Light/dark mode variants in `index.css`
- **Focus States:** Enhanced keyboard navigation
- **PostCSS:** Autoprefixer for browser compatibility

## Development Workflow

### Adding a New Feature

1. **Define Types:**
   ```typescript
   // src/types/myFeature.ts
   export interface MyFeatureState { /* ... */ }
   ```

2. **Create Store (if needed):**
   ```typescript
   // src/store/myFeatureStore.ts
   export const useMyFeatureStore = create<MyFeatureState>((set) => ({
     // ... initial state and actions
   }))
   ```

3. **Create Hook:**
   ```typescript
   // src/hooks/useMyFeature.ts
   export const useMyFeature = () => {
     const store = useMyFeatureStore();
     // ... logic combining store, effects, etc.
     return { /* ... */ };
   }
   ```

4. **Create Component:**
   ```typescript
   // src/components/MyFeature.tsx
   export const MyFeature: React.FC<Props> = (props) => {
     const { /* ... */ } = useMyFeature();
     return ( /* JSX */ );
   }
   ```

5. **Integrate in Page/Parent:**
   ```typescript
   // src/pages/Studio.tsx
   import { MyFeature } from '../components/MyFeature';
   ```

## Performance Optimizations

- **Code Splitting:** Route-based lazy loading ready (use `React.lazy()`)
- **Tree Shaking:** Unused code removed during build
- **Image Optimization:** Vite auto-optimizes imports
- **Bundle Size:** 
  - CSS: 5.26 kB (gzipped)
  - JS: 101.40 kB (gzipped)
  - Total: ~107 kB over network

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Requires Web Audio API support (all modern browsers)

---

**For questions:** Refer to inline component documentation or TypeScript types for detailed parameter contracts.
