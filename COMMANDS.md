# Vocal.io Frontend - Development Commands & Cheat Sheet

## 📦 Dependency Management

```bash
# Install all dependencies
npm install

# Install specific package
npm install package-name

# Install dev dependency
npm install -D dev-package-name

# Update all dependencies
npm update

# Clean reinstall (useful for fixing issues)
rm -rf node_modules package-lock.json && npm install --legacy-peer-deps

# Check for security vulnerabilities
npm audit

# Fix security vulnerabilities
npm audit fix
```

## 🚀 Development Commands

```bash
# Start development server (http://localhost:5173 with HMR)
npm run dev

# Build for production
npm run build

# Preview production build locally
npm run preview

# TypeScript type-check without emitting
npx tsc --noEmit

# Check TypeScript compilation
npx tsc

# Format code (if Prettier configured)
npm run format

# Lint code (if ESLint configured)
npm run lint

# Create production build and preview
npm run build && npm run preview
```

## 🧪 Testing Commands (To Configure)

```bash
# Run tests with Vitest (after installing)
npm run test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test:coverage

# Run E2E tests with Cypress
npm run cypress:open

# Run Cypress headless
npm run cypress:run
```

## 🔧 Utility Commands

```bash
# Clean build output
rm -rf dist/

# List all npm scripts
npm run

# Check npm version
npm -v

# Check Node version
node -v

# Clear npm cache
npm cache clean --force

# Update npm globally
npm install -g npm@latest

# See what would be installed (without installing)
npm install --dry-run package-name
```

## 📊 Debugging & Troubleshooting

```bash
# See npm logs
npm logs

# Check if package is installed
npm ls package-name

# See all globally installed packages
npm list -g --depth=0

# See package.json dependencies tree
npm ls

# Check for duplicate dependencies
npm ls --all | grep "UNMET"

# Verify package integrity
npm ls --integrity

# Get detailed info about a package
npm view package-name

# Check outdated packages
npm outdated
```

## 🌐 Environment & Configuration

```bash
# Check environment variables (from .env files)
node -e "console.log(process.env.VITE_API_URL)"

# List available TypeScript versions
npm ls typescript

# Validate tsconfig.json
npx -p typescript tsc --version
```

## 📱 Browser Testing

```bash
# Test on different viewport sizes (DevTools)
# - Mobile: 375×667 (iPhone SE)
# - Tablet: 768×1024 (iPad)
# - Desktop: 1440×900

# Lighthouse audit in Chrome DevTools:
# Ctrl+Shift+I → Lighthouse tab → Analyze page load

# Test dark mode:
# Open DevTools → 3 dots → Rendering → Emulate CSS media feature prefers-color-scheme
```

## 🔍 Quick Debugging Tips

### Check API Connectivity
```javascript
// Run in browser console at http://localhost:5173
fetch('http://localhost:3000/health')
  .then(r => r.json())
  .then(console.log)
  .catch(e => console.error('API Error:', e))
```

### Inspect Zustand Stores
```javascript
// src/store/translationStore.ts exports useTranslationStore
// In console after app loads:
document.store = window.__ZUSTAND_STORE__
// (This requires adding debug middleware - see ARCHITECTURE.md)
```

### Check Local Storage
```javascript
// View all stored data
console.log(JSON.parse(localStorage.getItem('theme-preference')))

// Clear all storage
localStorage.clear()

// Clear specific item
localStorage.removeItem('theme-preference')
```

### Monitor Network Requests
```javascript
// DevTools Network tab:
// 1. Open DevTools (F12)
// 2. Go to Network tab
// 3. Perform an action
// 4. Check request/response details
```

## 📝 File Operations

```bash
# Count lines of code
find src -name "*.ts" -o -name "*.tsx" | xargs wc -l | tail -1

# Find files with specific pattern
find src -name "*Component*" -type f

# Show file size of dist/
du -sh dist/

# Compare file sizes
ls -lh dist/assets/

# Tree view of src/ directory
tree src/ -L 3

# (On Windows, use 'dir /s' or install tree utility)
```

## 🐛 Common Fix Commands

```bash
# Fix peer dependency warnings
npm install --legacy-peer-deps

# Reset to tracked files (discard local changes)
git checkout .

# See what changed since last commit
git diff

# Unstage all files
git reset

# Create new branch
git checkout -b feature/my-feature

# Merge feature branch
git checkout main && git merge feature/my-feature
```

## 📋 File Structure Verification

```bash
# Verify all expected directories exist
ls -la src/{components,hooks,pages,services,store,types,utils}

# Check file counts by type
echo "TypeScript files:" && find src -name "*.ts" -o -name "*.tsx" | wc -l
echo "CSS files:" && find src -name "*.css" | wc -l
echo "JSON config files:" && find . -maxdepth 1 -name "*.json" | wc -l
```

## 🎯 Pre-Commit Checklist

```bash
# Before committing, run:
npm run build          # Verify build succeeds
npm run lint           # Check code style
npm run test           # Run all tests (when configured)
npm audit              # Check security

# Then commit safely
git add .
git commit -m "feat: add new translation history feature"
git push
```

## 📦 Dependency Version Management

```bash
# See package.json syntax
cat package.json | grep -A 20 '"dependencies"'

# List current versions
npm list --depth=0

# Update to minor/patch versions safely
npm update

# Update to latest major version (more risky)
npm install package-name@latest

# Install specific version
npm install package-name@5.0.0

# Downgrade package
npm install package-name@4.0.0 --save
```

## 🔐 Security & Maintenance

```bash
# Regular maintenance
npm audit
npm audit fix
npm outdated
npm update --save

# Check for security vulnerabilities in build
npm install -D snyk
npx snyk test

# Generate Software Bill of Materials (SBOM)
npm install -g @cyclonedx/npm
cyclonedx-npm --output-file sbom.json
```

## 🌟 Project Statistics

```bash
# Count components
find src/components -name "*.tsx" | wc -l

# Total lines of TypeScript
find src -name "*.ts" -o -name "*.tsx" | xargs wc -l

# Get bundle analysis (after build)
ls -lh dist/assets/
```

## 💡 Pro Tips

1. **Use `npm run` without arguments** to see all available scripts
2. **Ctrl+Shift+Delete in DevTools** to clear cache properly
3. **Use DevTools' "Disable cache" checkbox** while dev tools open
4. **Add `debugger;` statement** then press F5 to pause in code
5. **Use React DevTools** to inspect component tree and props
6. **Use Network tab "Offline" mode** to test error handling
7. **Test with `npm run preview`** before deployment to catch build issues
8. **Keep `.env.local` local** - never commit it!

---

**Last Updated:** Build successful ✅ | Bundle: 27.51 kB CSS + 318.79 kB JS (gzipped)
