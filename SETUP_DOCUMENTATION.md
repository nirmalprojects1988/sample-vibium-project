# Vibium Script Setup Documentation

## Overview
This document outlines all the changes and steps taken to make the vibium browser automation script (`tests/test.ts`) work successfully.

---

## Initial Problem
The TypeScript file had an import error:
```typescript
import { writeFile } from 'fs/promises'
```
**Error:** `Cannot find module 'fs/promises' or its corresponding type declarations.`

---

## Changes Made

### 1. **Installed TypeScript Type Definitions for Node.js**
**Command:**
```bash
npm install --save-dev @types/node
```

**Purpose:** Provides TypeScript type declarations for Node.js built-in modules like `fs/promises`.

**Result:** Fixed the import error for `fs/promises`.

---

### 2. **Installed TypeScript Execution Tool (tsx)**
**Command:**
```bash
npm install --save-dev tsx
```

**Purpose:** `tsx` allows running TypeScript files directly with support for:
- ES modules
- Top-level `await` (used extensively in the vibium script)
- Modern TypeScript features

**Why needed:** The script uses top-level `await` statements (e.g., `const vibe = await browser.launch()`), which require ES module support.

---

### 3. **Configured package.json for ES Modules**
**Addition to package.json:**
```json
{
  "type": "module",
  ...
}
```

**Purpose:** Tells Node.js to treat `.js` files as ES modules, enabling:
- Top-level `await`
- ES6 `import`/`export` syntax
- Compatibility with vibium's module structure

**Why needed:** Without this, running the script would fail with the error:
```
Top-level await is currently not supported with the "cjs" output format
```

---

### 4. **Installed Platform-Specific Vibium Binary**
**Command:**
```bash
npm install @vibium/darwin-arm64
```

**Purpose:** Vibium requires a platform-specific browser binary to control the browser. For macOS ARM64 (Apple Silicon), this is `@vibium/darwin-arm64`.

**Other platforms:**
- macOS Intel: `@vibium/darwin-x64`
- Linux ARM64: `@vibium/linux-arm64`
- Linux x64: `@vibium/linux-x64`
- Windows x64: `@vibium/win32-x64`

**Why needed:** Without this, the script fails with:
```
Error: Could not find clicker binary. Set CLICKER_PATH environment variable or install @vibium/darwin-arm64
```

---

### 5. **Running the Script**

**⚠️ IMPORTANT:** Due to the space in the folder name ("sample execution"), vibium cannot auto-detect the binary. You **MUST** use one of these commands:

**Option 1 - Using npm script (RECOMMENDED):**
```bash
npm test
```

**Option 2 - Direct command:**
```bash
CLICKER_PATH="./node_modules/@vibium/darwin-arm64/bin/clicker" npx tsx tests/test.ts
```

**❌ This will NOT work:**
```bash
npx tsx tests/test.ts  # This fails due to folder name with space
```

---

## Final package.json Structure
```json
{
  "type": "module",
  "scripts": {
    "test": "CLICKER_PATH=./node_modules/@vibium/darwin-arm64/bin/clicker tsx tests/test.ts"
  },
  "dependencies": {
    "@vibium/darwin-arm64": "^0.1.2",
    "vibium": "^0.1.2"
  },
  "devDependencies": {
    "@types/node": "^25.0.3",
    "tsx": "^4.21.0"
  }
}
```

---

## Script Functionality
The `tests/test.ts` script performs the following actions:

1. **Launches a browser** instance
2. **Navigates** to https://google.com
3. **Finds** the first link (`<a>` element) on the page
4. **Logs** the link's text content to console
5. **Clicks** the link
6. **Takes a screenshot** of the page
7. **Saves** the screenshot as `screenshot.png`
8. **Closes** the browser

---

## Summary of Installations

| Package | Type | Purpose |
|---------|------|---------|
| `@types/node` | devDependency | TypeScript types for Node.js modules |
| `tsx` | devDependency | TypeScript execution with ES module support |
| `@vibium/darwin-arm64` | dependency | Browser binary for macOS ARM64 |
| `vibium` | dependency | Browser automation library (already present) |

---

## Troubleshooting

### If the script fails to find the binary:
Set the `CLICKER_PATH` environment variable:
```bash
export CLICKER_PATH="./node_modules/@vibium/darwin-arm64/bin/clicker"
npx tsx tests/test.ts
```

### If you're on a different platform:
Replace `@vibium/darwin-arm64` with the appropriate package for your system (see section 4 above).

### If you get module resolution errors:
Ensure `"type": "module"` is present in package.json.

---

## Date of Setup
December 23, 2025

## Status
✅ **Script is fully functional and tested successfully**
- Screenshot created: `screenshot.png` (79KB)
- No errors or warnings

---

## Testing Framework Added (December 23, 2025)

### New: Vitest Testing with Assertions and Reporting

The project now includes a complete testing framework with:

✅ **4 Test Cases:**
1. Navigate to registration page
2. Fill registration form
3. Accept privacy policy
4. Submit form

✅ **Features:**
- Proper assertions with `expect()`
- HTML test reports
- Screenshots before/after submission
- Watch mode for development
- Interactive UI for debugging

### Running Tests:
```bash
# Run all tests
npm test

# Run with interactive UI
npm run test:ui

# Run in watch mode
npm run test:watch
```

### View HTML Report:
```bash
npx vite preview --outDir test-results
```

**See `TEST_DOCUMENTATION.md` for complete testing documentation.**
