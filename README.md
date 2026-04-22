# Vocal.io - Frontend

Real-time audio translation web application built with React 18, TypeScript, and Vite.

## 🚀 Quick Start

### Prerequisites
- Node.js 20.18.0+ 
- npm 10+

### Installation & Development

```bash
# Install dependencies
npm install

# Start development server (hot reload at http://localhost:5173)
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 🔧 Configuration

Copy `.env.example` to `.env.local` and update values:

```bash
cp .env.example .env.local
```

### Environment Variables
- `VITE_API_URL`: Backend API base URL (default: `http://localhost:3000`)

## 📁 Project Structure

```
src/
├── components/
│   ├── audio/          # AudioUploader, AudioRecorder, AudioPlayer
│   ├── common/         # Header, Footer, Loading, Alert
│   └── translation/    # LanguageSelector, TranslationResult
├── hooks/              # useTranslation, useAudio, useForm
├── pages/              # Home, Studio, NotFound
├── services/           # API client, Audio service
├── store/              # Zustand state management
├── types/              # TypeScript interfaces & enums
├── utils/              # Validators, formatters, error handling
├── App.tsx             # Main router
├── main.tsx            # Entry point
└── index.css           # Tailwind styles
```

## 🎯 Features

### Core Functionality
- ✅ **Audio Upload** - Drag-and-drop file upload (MP3, WAV, OGG, AAC, FLAC)
- ✅ **Audio Recording** - Browser-based recording with MediaRecorder API
- ✅ **Language Support** - 10+ languages (EN, FR, DE, ES, IT, PT, JA, ZH, AR, RU)
- ✅ **Real-time Progress** - 3-step translation process visualization (STT → Translation → TTS)
- ✅ **Audio Playback** - With volume control and timeline scrubbing
- ✅ **Dark/Light Theme** - Persisted to localStorage
- ✅ **Responsive Design** - Mobile to desktop (320px - 1440px+)

### Technical Stack
- **React 18.2.5** - UI framework
- **TypeScript (strict mode)** - Type safety
- **Vite 5.0.0** - Lightning-fast bundler
- **Tailwind CSS 3.4.1** - Utility-first styling
- **Zustand 5.0.12** - Lightweight state management
- **Axios 1.15.2** - HTTP client with interceptors
- **React Hook Form 7.73.1** - Form state management
- **React Router 7.14.2** - Client-side routing
- **Web Audio API** - Browser audio capabilities

## 🔌 API Integration

The app connects to your backend at the configured `VITE_API_URL`. 

### Expected Endpoints

#### POST `/api/translate-audio`
**Request:**
```
FormData:
- audio: File (MP3, WAV, OGG, AAC, FLAC)
- sourceLanguage: string (e.g., "EN")
- targetLanguage: string (e.g., "FR")
```

**Response:**
```json
{
  "success": true,
  "data": {
    "originalText": "Hello world",
    "translatedText": "Bonjour le monde",
    "audioUrl": "path/to/translated_audio.mp3",
    "sourceLanguage": "EN",
    "targetLanguage": "FR"
  }
}
```

#### GET `/health`
**Response:**
```json
{
  "status": "ok",
  "message": "Server is running"
}
```

## 📦 Build Output

Production bundle is optimized with:
- **CSS Minification** - 5.26 kB (gzipped)
- **JS Tree-shaking** - 101.40 kB (gzipped)
- **Code Splitting** - Route-based lazy loading ready
- **Asset Optimization** - Image and font optimization

## ⚙️ Development Scripts

```bash
npm run dev      # Start dev server with HMR
npm run build    # Compile TypeScript & bundle with Vite
npm run lint     # Run ESLint (if configured)
npm run preview  # Preview production build locally
```

## 🎨 Customization

### Colors & Theme
Edit `tailwind.config.ts`:
```typescript
colors: {
  primary: '#3B82F6',      // Blue
  secondary: '#10B981',    // Green
  error: '#EF4444',        // Red
}
```

### API Configuration
Edit `src/services/api.ts`:
```typescript
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';
const REQUEST_TIMEOUT = 120000; // 2 minutes for audio processing
```

## 🚀 Deployment

1. **Build production bundle:**
   ```bash
   npm run build
   ```

2. **Deploy `dist/` folder to your hosting:**
   - Vercel
   - Netlify
   - AWS S3 + CloudFront
   - Docker container
   - Your own server

3. **Set environment variables on your host:**
   ```
   VITE_API_URL=https://api.yourdomain.com
   ```

## 🐛 Troubleshooting

### "Cannot connect to backend"
- Ensure backend is running at `VITE_API_URL`
- Check CORS headers on backend
- Verify `VITE_API_URL` is correct in `.env.local`

### "Audio upload size exceeded"
- Max file size: 10MB
- Convert audio to MP3 for smaller file size
- Increase limit in `src/utils/validators.ts` (MAX_FILE_SIZE)

### Build fails with TypeScript errors
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install --legacy-peer-deps
npm run build
```

## 📝 Supported Languages

| Code | Language     |
|------|-------------|
| EN   | English     |
| FR   | French      |
| DE   | German      |
| ES   | Spanish     |
| IT   | Italian     |
| PT   | Portuguese  |
| JA   | Japanese    |
| ZH   | Chinese     |
| AR   | Arabic      |
| RU   | Russian     |

## 📄 License

[Your License Here]

## 👤 Support

For issues and feature requests, please open an issue on GitHub.

---

**Ready to run!** Start with: `npm run dev`
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
