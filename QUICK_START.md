# 🚀 Vocal.io Frontend - Quick Start (5 minutes)

## Step 1: Start the Development Server - 1 minute

```bash
npm run dev
```

✅ You should see:
```
  VITE v5.0.0  ready in XXX ms

  ➜  Local:   http://localhost:5173/
  ➜  press h to show help
```

🌐 Open browser: **http://localhost:5173**

---

## Step 2: Explore the App - 2 minutes

### Home Page
- Click on "Try It Now" CTA button
- Review the features showcase
- Read the FAQ section

### Studio Page
- You're now on the main translation interface
- Try uploading a test audio file (or recording)
- Select languages
- See the processing workflow

---

## Step 3: Configure Backend - 1 minute

Edit `.env.local`:
```
VITE_API_URL=http://localhost:3000
```

To test backend connectivity, open browser **Developer Console** (F12) and run:
```javascript
fetch('http://localhost:3000/health')
  .then(r => r.json())
  .then(console.log)
```

---

## Step 4: Try Translation - 1 minute

1. **Get an audio file:**
   - Use any MP3, WAV, or OGG file
   - Or record one using the app

2. **Select languages:**
   - Source: English
   - Target: French

3. **Submit:**
   - Click "Translate" button
   - Watch progress (STT → Translation → TTS)
   - See results appear

4. **Download:**
   - Click "Download MP3" to save result
   - Or click theme toggle to test dark mode

---

## 📋 First Development Checklist

- [ ] `npm run dev` is running
- [ ] App loads at http://localhost:5173
- [ ] Theme toggle works (click moon/sun icon)
- [ ] Navigation works (click Home/Studio links)
- [ ] Backend API URL is configured

---

## 🎯 Common Next Steps

### Connect Real Backend
Edit `.env.local` with your backend URL:
```
VITE_API_URL=https://your-api-server.com
```

### Build for Production
```bash
npm run build
```
output goes to `dist/` folder

### Deploy
Choose your platform:
- **Vercel** (Recommended): `npm install -g vercel && vercel`
- **Netlify**: `npm run build && netlify deploy --dir=dist`
- **Docker**: Add Dockerfile for containerization

---

## 💡 Pro Tips

### 1. Use Dark Mode for Extended Sessions
Click theme toggle (🌙/☀️) in header to persist dark mode to localStorage

### 2. Test Offline
In DevTools (F12 → Network tab), check "Offline" to test error handling

### 3. Monitor Network Requests
```
F12 → Network tab → Submit translation
Watch the POST /api/translate-audio request details
```

### 4. Preview Production Build
After building:
```bash
npm run preview
```

Opens http://localhost:4173 with production optimizations

### 5. Clear Cache if UI Looks Wrong
```bash
Ctrl+Shift+Delete (or Cmd+Shift+Delete on Mac)
→ Select "Cached images and files"
→ Clear
```

---

## ⚡ Debug Shortcuts

| Action | Shortcut |
|--------|----------|
| Open DevTools | F12 or Ctrl+Shift+I |
| Hard Refresh | Ctrl+Shift+R or Cmd+Shift+R |
| Console | F12 → Console tab |
| Network Monitor | F12 → Network tab |
| Inspect Element | Ctrl+Shift+C or Cmd+Shift+C |
| Toggle Dark Mode | Click 🌙/☀️ in header |

---

## 📞 Having Issues?

Before getting help, try:

1. ✅ Restart dev server: `npm run dev`
2. ✅ Clear cache: Ctrl+Shift+Delete
3. ✅ Check console: F12 → Console tab
4. ✅ Verify backend: http://localhost:3000/health
5. ✅ See TROUBLESHOOTING.md for solutions

---

## 📚 Full Documentation

- **README.md** - Complete project overview
- **ARCHITECTURE.md** - System design deep dive
- **NEXT_STEPS.md** - Enhancement roadmap
- **TROUBLESHOOTING.md** - Problem solving guide
- **COMMANDS.md** - All development commands
- **PROJECT_INVENTORY.md** - Complete file listing

---

## 🎉 You're All Set!

Your production-ready Vocal.io frontend is ready to go! 

**Your app is at:** http://localhost:5173 (dev) or `dist/` folder (production)

Happy coding! 🚀

---

**Need help?** Run: `npm run` to see all available commands
