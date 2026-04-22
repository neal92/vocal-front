# Vocal.io Frontend - Troubleshooting Guide

## Build & Compilation Issues

### ❌ Problem: "Cannot find module 'rolldown'"
**Cause:** Native module binding issue with Vite 8+

**Solution:**
```bash
# Clean and reinstall with downgraded Vite
rm -rf node_modules package-lock.json
npm install --legacy-peer-deps
npm run build
```

### ❌ Problem: TypeScript Compilation Errors
**Cause:** Strict mode enabled, missing type definitions

**Solutions:**
```bash
# Option 1: Check specific errors
npx tsc --noEmit

# Option 2: Fix all fixable issues
npx tsc --noEmit --allowJs --skipLibCheck

# Option 3: Regenerate tsconfig
rm tsconfig.* tsconfig.node.json
npx tsc --init --strict --target ES2020 --module ESNext
```

### ❌ Problem: "EBADENGINE: Unsupported engine" Warnings
**Cause:** Vite 8 requires Node 20.19.0+, you have 20.18.0

**Solution:**
```bash
# Downgrade Vite to 5.0.0 (stable alternative)
npm install vite@5.0.0 @vitejs/plugin-react@4.2.0 --save-dev --legacy-peer-deps
npm run build
```

### ❌ Problem: Tailwind CSS Not Loading
**Cause:** Version mismatch in PostCSS plugin

**Solutions:**
```bash
# Verify Tailwind version 3.x (not 4.x)
npm list tailwindcss

# If on v4, downgrade
npm install tailwindcss@3.4.1 --save-dev

# Verify postcss.config.js has:
# module.exports = {
#   plugins: {
#     tailwindcss: {},
#     autoprefixer: {},
#   },
# }
```

### ❌ Problem: Port 5173 Already in Use
**Cause:** Dev server already running

**Solution:**
```bash
# Windows: Kill process on port 5173
netstat -ano | findstr :5173
taskkill /PID <PID> /F

# macOS/Linux: Kill process on port 5173
lsof -i :5173 | grep LISTEN
kill -9 <PID>

# Or use different port
npm run dev -- --port 3001
```

---

## Runtime Issues

### ❌ Problem: "Cannot connect to backend API"
**Cause:** Backend URL misconfiguration or CORS issue

**Debugging Steps:**
```bash
# Step 1: Check .env.local
cat .env.local

# Step 2: Verify API URL in code
node -e "console.log(import.meta.env.VITE_API_URL)"

# Step 3: Test connectivity from browser console
fetch('http://localhost:3000/health')
  .then(r => r.json())
  .then(console.log)
  .catch(e => console.error('Error:', e.message))

# Step 4: Check if backend is running
curl http://localhost:3000/health
```

**Solutions:**
1. Verify backend is running: `http://localhost:3000` should be accessible
2. Check CORS headers on backend - should include:
   ```
   Access-Control-Allow-Origin: http://localhost:5173
   Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS
   ```
3. Update `.env.local`:
   ```
   VITE_API_URL=http://your-backend-domain.com
   ```

### ❌ Problem: Audio File Upload Fails
**Cause:** File size, format, or duration validation

**Check These:**
```javascript
// In browser console:
const file = event.target.files[0];

// Check file size (must be < 10MB)
console.log('Size (MB):', (file.size / 1024 / 1024).toFixed(2));

// Check MIME type (must be audio/*)
console.log('Type:', file.type);

// Check duration (must be < 30 minutes)
const audio = new Audio(URL.createObjectURL(file));
audio.onloadedmetadata = () => console.log('Duration (sec):', audio.duration);
```

**Solutions:**
1. Use MP3 format (smaller file size)
2. Check file size: `ls -lh your-audio-file`
3. Convert audio: `ffmpeg -i input.wav -b:a 128k output.mp3`
4. Increase limits in `src/utils/validators.ts` (if needed)

### ❌ Problem: Audio Recording Not Working
**Cause:** Browser doesn't support MediaRecorder or missing permissions

**Check Browser Support:**
```javascript
// In browser console:
console.log('MediaRecorder:', typeof MediaRecorder !== 'undefined');
console.log('getUserMedia:', typeof navigator.mediaDevices !== 'undefined');
```

**Solutions:**
1. Use a modern browser (Chrome, Firefox, Edge, Safari 14+)
2. Ensure HTTPS in production (some browsers require it)
3. Grant microphone permissions when prompted
4. Check browser console for security warnings

### ❌ Problem: Dark Mode Not Toggling
**Cause:** Theme class not applied to `<html>` element

**Debug:**
```javascript
// In browser console:
console.log('HTML dark class:', document.documentElement.classList.contains('dark'));
console.log('Stored theme:', localStorage.getItem('theme-preference'));
```

**Solutions:**
1. Open DevTools → Elements → Check `<html>` tag for `class="dark"`
2. Click theme toggle and verify class changes
3. Clear localStorage and retry:
   ```javascript
   localStorage.clear();
   location.reload();
   ```

### ❌ Problem: Components Not Rendering
**Cause:** Import path issues or React cache

**Solutions:**
```bash
# Clear React cache
rm -rf dist/ node_modules/.vite

# Restart dev server
npm run dev

# Check import paths in component files
grep -r "from '../" src/components/*.tsx | grep -v "components/"
```

---

## Performance Issues

### ❌ Problem: App Loads Slowly
**Cause:** Large bundle size or missing code splitting

**Check Bundle Size:**
```bash
npm run build

# See assets sizes
ls -lh dist/assets/

# Analyze with Vite plugin
npm install -D rollup-plugin-visualizer
```

**Solutions:**
1. Enable code splitting: See `vite.config.ts`
2. Lazy load routes:
   ```typescript
   const Studio = React.lazy(() => import('./pages/Studio'));
   ```
3. Optimize images and fonts

### ❌ Problem: Audio Playback Stuttering
**Cause:** Large audio file or browser performance

**Solutions:**
1. Convert to MP3 for smaller size
2. Test in Chrome (best audio support)
3. Check browser DevTools Performance tab:
   - F12 → Performance → Record → Play audio → Stop
   - Look for long-running tasks

### ❌ Problem: Form Submission Takes Too Long
**Cause:** Network latency or backend processing

**Debug:**
```javascript
// In browser console during submission:
// Open DevTools → Network tab
// Watch for /api/translate-audio request
// Check Response time and latency
```

**Solutions:**
1. Add loading indicator (already implemented)
2. Increase timeout: Edit `src/services/api.ts`:
   ```typescript
   const REQUEST_TIMEOUT = 180000; // 3 minutes
   ```
3. Implement retry logic (see ARCHITECTURE.md)

---

## Browser Compatibility

### ❌ Problem: "Web Audio API not supported"
**Cause:** Older browser or missing permissions

**Check Support:**
```javascript
const audioContext = new (window.AudioContext || window.webkitAudioContext)();
console.log('Audio Context available:', !!audioContext);
```

**Solutions:**
1. Update to modern browser:
   - Chrome 14+
   - Firefox 25+
   - Safari 14.1+
   - Edge 79+
2. Test in multiple browsers

### ❌ Problem: CSS Not Loading in Specific Browser
**Cause:** CSS feature not supported (e.g., CSS Grid)

**Solutions:**
1. Check device in DevTools: F12 → Device toolbar
2. Test on actual mobile device
3. Check Tailwind CSS browser support (covers 99% of users)

---

## Development Server Issues

### ❌ Problem: Hot Module Replacement (HMR) Not Working
**Cause:** WebSocket connection issue

**Solutions:**
```bash
# Restart dev server
npm run dev

# Check for WebSocket errors in DevTools console
# Network tab → WS (WebSocket) connections

# Manually reload page with Ctrl+F5 (hard refresh)
```

### ❌ Problem: Changes Not Reflecting in Browser
**Cause:** File watcher issue

**Solutions:**
```bash
# Restart dev server
npm run dev

# Check file permissions (Unix/Mac)
chmod +x src/**/*.tsx

# Check VSCode watcher limits (macOS)
echo fs.inotify.max_user_watches=524288 | sudo tee -a /etc/sysctl.conf
sudo sysctl -p
```

### ❌ Problem: Source Maps Missing in DevTools
**Cause:** Build configuration

**Solutions:**
1. Ensure `vite.config.ts` has sourcemaps enabled
2. Dev server should generate maps automatically
3. Check Network tab → find `.js` file → check if `.map` file loaded

---

## Git & Version Control Issues

### ❌ Problem: "dist/ is committed but should be in .gitignore"
**Cause:** File tracked before .gitignore update

**Solution:**
```bash
git rm -r --cached dist/
git commit -m "Remove dist from tracking"

# Or update .gitignore and force remove:
echo "dist/" >> .gitignore
git rm -r --cached dist/
git commit -m "Add dist to .gitignore"
```

### ❌ Problem: "node_modules/ is too large in git"
**Solution:**
```bash
# Add to .gitignore
echo "node_modules/" >> .gitignore

# Remove from git
git rm -r --cached node_modules/
git commit -m "Remove node_modules from tracking"

# Or create .gitignore before initial commit
```

---

## Environment & Dependencies

### ❌ Problem: "Command 'npm' not found"
**Cause:** Node/npm not installed or not in PATH

**Solution:**
```bash
# Check if installed
npm --version
node --version

# If not installed:
# Windows/Mac: Download from https://nodejs.org
# Ubuntu/Debian: sudo apt-get install nodejs npm
# macOS: brew install node
```

### ❌ Problem: Multiple Node Versions Installed
**Cause:** Using wrong Node version

**Solution:**
```bash
# Check current version
node --version

# List installed versions (if using nvm)
nvm list

# Switch to correct version
nvm use 20.18.0

# Or use fnm/other version manager
```

### ❌ Problem: Package Not Found After npm install
**Cause:** Incomplete installation or corrupted cache

**Solution:**
```bash
# Clean reinstall
npm cache clean --force
rm -rf node_modules package-lock.json
npm install --legacy-peer-deps

# Verify installation
npm ls package-name
```

---

## Error Messages & Solutions

| Error | Cause | Solution |
|-------|-------|----------|
| `ENOENT: no such file or directory` | Missing file/folder | Check path, reinstall deps |
| `ERR! 404 Not Found` | Package doesn't exist | Check package name spelling |
| `ERR! ERESOLVE unable to resolve dependency tree` | Version conflict | Add `--legacy-peer-deps` |
| `SyntaxError: Unexpected token` | Invalid TypeScript/JSX | Check syntax, run tsc |
| `Cannot find module '@types/...'` | Missing type definitions | `npm install -D @types/package` |
| `WebSocket connection failed` | Network/CORS issue | Check dev server, clear cache |
| `CORS error in console` | Backend CORS misconfigured | Add headers to backend response |
| `Audio not playing` | File format/codec unsupported | Convert to MP3 |

---

## Getting Help

### Resources
- [Vite Troubleshooting](https://vitejs.dev/guide/troubleshooting.html)
- [React Debugging](https://react.dev/learn/react-developer-tools)
- [TypeScript Errors](https://www.typescriptlang.org/docs/handbook/2/narrowing.html)
- [MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/API/MediaRecorder_API)

### Debug Mode
Add this to `src/main.tsx` for verbose logging:
```typescript
window.__DEBUG__ = true;

// Then in services/api.ts:
if (window.__DEBUG__) {
  console.log('API Call:', method, endpoint, data);
}
```

### Create Minimal Reproduction
When reporting issues:
1. Note exact error message (copy from console)
2. Note steps to reproduce
3. Share `.env.local` (without secrets)
4. Attach screenshot of error
5. Note browser and OS version

---

## Quick Fix Checklist

- [ ] Have you tried `npm install --legacy-peer-deps`?
- [ ] Have you cleared browser cache (Ctrl+Shift+Delete)?
- [ ] Have you restarted the dev server?
- [ ] Have you checked the browser console (F12)?
- [ ] Have you verified the backend API is running?
- [ ] Have you hardcoded `VITE_API_URL` to test?
- [ ] Have you tested in Incognito mode (no extensions)?
- [ ] Have you tried a different browser?

---

**Still stuck?** Check ARCHITECTURE.md for system overview or create a GitHub issue with the details above!
