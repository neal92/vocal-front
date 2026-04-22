# Vocal.io Frontend - Next Steps & Enhancement Guide

## 🎯 Immediate Next Steps (Day 1)

### 1. Start Development Server
```bash
npm run dev
```
- Visit `http://localhost:5173`
- Test audio upload and recording
- Verify theme toggle works

### 2. Connect Backend API
Update `.env.local`:
```
VITE_API_URL=http://your-backend-url
```
Test health check via browser console:
```javascript
fetch('http://your-backend-url/health').then(r => r.json()).then(console.log)
```

### 3. Test Translation Workflow
1. Upload an audio file or record
2. Select source/target languages
3. Submit for translation
4. Verify progress tracking (STT → Translation → TTS)
5. Download translated audio

---

## 📋 Prioritized Enhancement Roadmap

### Phase 1: Core Features (Week 1)
- [ ] **Backend Integration Testing**
  - Real audio translation end-to-end
  - Error handling for timeout/network failures
  - Progress tracking accuracy

- [ ] **Audio File Validation**
  - More comprehensive format detection
  - Better error messages for unsupported formats
  - Compression recommendations for large files

- [ ] **Performance Monitoring**
  - Add analytics for translation latency
  - Monitor bundle size in production
  - Track browser compatibility issues

### Phase 2: User Experience (Week 2)
- [ ] **Advanced Options**
  - Speaker identification toggle
  - Accent preservation option
  - Custom terminology dictionary
  - **Files to update:** `src/components/translation/AdvancedOptions.tsx` (component exists, needs backend integration)

- [ ] **Translation History**
  - Store recent translations in localStorage
  - Quick retry with same settings
  - **New Store:** `src/store/historyStore.ts`

- [ ] **Share Functionality**
  - Generate shareable links
  - Copy translation to clipboard
  - Email translation results
  - **New Component:** `src/components/translation/ShareModal.tsx`

### Phase 3: Accessibility & Polish (Week 3)
- [ ] **Accessibility Audit**
  - Add ARIA labels to all interactive elements
  - Keyboard navigation (Tab, Enter, Esc)
  - Screen reader support
  - High contrast mode

- [ ] **Internationalization (i18n)**
  - Multi-language UI (English, French, Spanish, German)
  - **Library:** `i18next`
  - **Files to create:** `src/i18n/` folder with language JSONs

- [ ] **Error Recovery**
  - Retry mechanism for failed translations
  - Graceful degradation for unsupported features
  - Network status detection

### Phase 4: Advanced Features (Month 1-2)

#### Authentication & User Profiles
```typescript
// New Store: src/store/authStore.ts
{
  user: { id, email, name, plan } | null
  isAuthenticated: boolean
  actions: login, logout, register, updateProfile
}

// New Pages: 
// - src/pages/Login.tsx
// - src/pages/Register.tsx
// - src/pages/Profile.tsx
```

#### Translation History & Saved Items
```typescript
// src/store/translationHistoryStore.ts
{
  translations: {
    id, timestamp, sourceLanguage, targetLanguage, 
    originalText, translatedText, audioUrls
  }[]
  actions: saveTranslation, deleteTranslation, export
}

// New Page: src/pages/History.tsx
```

#### Batch Processing
- Upload multiple audio files
- Process in parallel
- Download results as ZIP
- **New Component:** `src/components/audio/BatchUploader.tsx`

#### Real-time WebSocket Support
```typescript
// src/services/websocketService.ts
- Progressive streaming of translation results
- Live transcription as it happens
- Status updates without polling
```

#### Batch API
```
POST /api/translate-batch
{
  files: File[]
  sourceLanguage: string
  targetLanguage: string
}

Response: { jobId: string, status: 'queued' | 'processing' | 'complete' }
WebSocket: /ws/jobs/{jobId} → { progress, status, results }
```

---

## 🔧 Implementation Guide by Feature

### Example: Adding Translation History

#### Step 1: Create Store
```typescript
// src/store/historyStore.ts
import { create } from 'zustand';

interface HistoryItem {
  id: string;
  timestamp: Date;
  sourceLanguage: string;
  targetLanguage: string;
  originalText: string;
  translatedText: string;
  audioUrl: string;
}

export const useHistoryStore = create<HistoryState>((set) => ({
  history: [],
  addToHistory: (item: HistoryItem) => {
    set((state) => ({
      history: [item, ...state.history].slice(0, 50) // Keep last 50
    }));
    // Persist to localStorage
    localStorage.setItem('translation-history', JSON.stringify(history));
  },
  clearHistory: () => set({ history: [] }),
  loadHistoryFromStorage: () => {
    const stored = localStorage.getItem('translation-history');
    if (stored) set({ history: JSON.parse(stored) });
  }
}));
```

#### Step 2: Update Translation Service
```typescript
// src/services/api.ts - Add to translateAudio():
const result = await apiClient.post('/api/translate-audio', formData);
const historyItem: HistoryItem = {
  id: crypto.randomUUID(),
  timestamp: new Date(),
  sourceLanguage: formData.get('sourceLanguage'),
  targetLanguage: formData.get('targetLanguage'),
  originalText: result.data.originalText,
  translatedText: result.data.translatedText,
  audioUrl: result.data.audioUrl
};
useHistoryStore.getState().addToHistory(historyItem);
```

#### Step 3: Create History Component
```typescript
// src/components/translation/HistoryPanel.tsx
export const HistoryPanel: React.FC = () => {
  const { history } = useHistoryStore();
  return (
    <div className="space-y-2">
      {history.map(item => (
        <div key={item.id} className="p-3 border rounded cursor-pointer hover:bg-gray-100">
          <p className="text-sm font-semibold">
            {item.sourceLanguage} → {item.targetLanguage}
          </p>
          <p className="text-xs text-gray-600 truncate">{item.originalText}</p>
          <p className="text-xs text-gray-500">{new Date(item.timestamp).toLocaleString()}</p>
        </div>
      ))}
    </div>
  );
};
```

#### Step 4: Add to Studio Page
```typescript
// src/pages/Studio.tsx
import { HistoryPanel } from '../components/translation/HistoryPanel';

// Add to sidebar or modal:
<HistoryPanel />
```

---

## 🧪 Testing Strategy

### Unit Tests (with Vitest)
```bash
npm install -D vitest @testing-library/react @testing-library/user-event
```

**Test files structure:**
```
src/
├── hooks/__tests__/
│   ├── useTranslation.test.ts
│   ├── useAudio.test.ts
│   └── useForm.test.ts
├── utils/__tests__/
│   ├── validators.test.ts
│   └── formatters.test.ts
└── services/__tests__/
    └── api.test.ts
```

**Example Test:**
```typescript
// src/utils/__tests__/validators.test.ts
import { describe, it, expect } from 'vitest';
import { validateAudioFile } from '../validators';

describe('validateAudioFile', () => {
  it('accepts valid MP3 files', () => {
    const file = new File([''], 'test.mp3', { type: 'audio/mpeg' });
    expect(validateAudioFile(file)).toBe(true);
  });

  it('rejects files over 10MB', () => {
    const file = new File(new Array(11 * 1024 * 1024), 'large.mp3', { type: 'audio/mpeg' });
    expect(validateAudioFile(file)).toBe(false);
  });
});
```

### E2E Tests (with Cypress)
```bash
npm install -D cypress
npx cypress open
```

**Test files:**
```
cypress/e2e/
├── upload.cy.ts        # Audio upload workflow
├── recording.cy.ts     # Recording workflow
└── translation.cy.ts   # Full translation flow
```

---

## 📊 Monitoring & Analytics

### Add Google Analytics
```typescript
// src/utils/analytics.ts
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export const useAnalytics = () => {
  const location = useLocation();
  
  useEffect(() => {
    window.gtag?.pageview(location.pathname);
  }, [location]);
};

// Use in App.tsx
export function App() {
  useAnalytics();
  // ...
}
```

### Error Tracking (with Sentry)
```bash
npm install @sentry/react
```

```typescript
// src/main.tsx
import * as Sentry from '@sentry/react';

Sentry.init({
  dsn: import.meta.env.VITE_SENTRY_DSN,
  environment: import.meta.env.MODE,
});
```

---

## 🚀 Deployment Checklist

### Pre-Deployment
- [ ] Update `VITE_API_URL` to production backend
- [ ] Update `.env.production` with production secrets
- [ ] Run `npm run build` and verify dist/ size
- [ ] Test in production mode: `npm run preview`
- [ ] Run Lighthouse audit (target: 90+ scores)

### Deployment Targets

#### Vercel (Recommended for React)
```bash
npm install -g vercel
vercel
```

#### Netlify
```bash
npm install -D netlify-cli
netlify deploy --prod --dir=dist
```

#### AWS S3 + CloudFront
```bash
aws s3 sync dist/ s3://your-bucket-name/
aws cloudfront create-invalidation --distribution-id YOUR_ID --paths "/*"
```

### Post-Deployment
- [ ] Verify health check: `/health` endpoint
- [ ] Test audio upload on production backend
- [ ] Check error tracking (Sentry)
- [ ] Monitor performance metrics
- [ ] Test on multiple browsers and devices

---

## 📚 Code Cleanup & Optimization

### Currently Unused Files to Remove (If Not Planning to Use):
- `src/hooks/useForm.ts` - Can be removed if react-hook-form not actively used

### Future Refactoring:
- **Extract Constants:** Move hardcoded values to `src/constants/` folder
- **Create Utils:** Audio-specific utilities into `src/utils/audio/`
- **Optimize Bundles:** Consider code-splitting per route with `React.lazy()`
- **Add Error Boundaries:** Wrap major components with error handling

---

## 🔐 Security Considerations

- [ ] **Sanitize User Input:** Use `DOMPurify` for any user-generated content
- [ ] **CORS Configuration:** Ensure backend only accepts requests from your domain
- [ ] **CSP Headers:** Set Content Security Policy on hosting
- [ ] **Rate Limiting:** Implement on backend to prevent abuse
- [ ] **API Keys:** Never commit `.env.local` - use `.env.example`

---

## 📞 Support & Resources

### Documentation
- [React 18 Docs](https://react.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [Zustand](https://github.com/pmndrs/zustand)
- [Vite Guide](https://vitejs.dev/guide)

### Debugging
- React DevTools (Chrome Extension)
- Redux DevTools for Zustand (via middleware)
- Network tab in DevTools for API calls
- Console for error tracking

### Common Issues
- **Build fails:** Delete `node_modules` and `package-lock.json`, reinstall with `--legacy-peer-deps`
- **Theme not applying:** Check if `dark` class is on `<html>` element
- **Audio not recording:** Verify HTTPS (required for some browsers)
- **API returns CORS error:** Ensure backend has `Access-Control-Allow-Origin` headers

---

## ✅ Current Feature Status

| Feature | Status | Priority | Notes |
|---------|--------|----------|-------|
| Audio Upload | ✅ Done | High | Drag-drop, formats: MP3, WAV, OGG, AAC, FLAC |
| Audio Recording | ✅ Done | High | Browser MediaRecorder API |
| Language Selection | ✅ Done | High | 10 languages with swap button |
| Translation API | ✅ Ready | High | Awaits backend endpoint |
| Audio Playback | ✅ Done | High | Volume, seek, time display |
| Download Audio | ✅ Done | Medium | MP3 format |
| Dark/Light Theme | ✅ Done | Medium | Persisted to localStorage |
| Responsive Design | ✅ Done | High | Mobile to desktop |
| Error Handling | ✅ Done | High | User-friendly messages |
| Advanced Options | 🟡 UI Only | Low | Backend integration needed |
| Translation History | ⏳ Planned | Medium | Ready to implement |
| User Auth | ⏳ Planned | Low | For future versions |
| Share Results | ⏳ Planned | Low | Backend integration needed |
| Batch Processing | ⏳ Planned | Low | For enterprise users |

---

**Ready to enhance?** Pick a feature from the roadmap and follow the implementation guide above!
