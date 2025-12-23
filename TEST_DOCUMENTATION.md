# Testing Framework Documentation

## Overview
This project now uses **Vitest** as the testing framework with assertions and HTML reporting.

## Test Results
**All 4 tests passed!**

1. ✓ Should navigate to registration page successfully
2. ✓ Should fill in registration form with valid data
3. ✓ Should accept privacy policy
4. ✓ Should submit the registration form

---

## How to Run Tests

### Run all tests once:
```bash
npm test
```

### Run tests with interactive UI:
```bash
npm run test:ui
```

### Run tests in watch mode (re-runs on file changes):
```bash
npm run test:watch
```

---

## Test Reports

### HTML Report
After running tests, an HTML report is generated at:
```
test-results/index.html
```

To view the HTML report in your browser:
```bash
npx vite preview --outDir test-results
```

### Screenshots
Test screenshots are saved to:
- `test-results/before-submit.png` - Screenshot before form submission
- `test-results/after-submit.png` - Screenshot after form submission

---

## Test Structure

The test file (`tests/test.spec.ts`) uses Vitest's testing API:

```typescript
describe('Test Suite Name', () => {
  beforeAll(async () => {
    // Runs once before all tests
    // - Launches browser
    // - Creates test-results directory
  })

  afterAll(async () => {
    // Runs once after all tests
    // - Closes browser
  })

  it('should do something', async () => {
    // Individual test case
    // - Performs actions
    // - Makes assertions with expect()
  })
})
```

---

## Assertions Used

- `expect(value).toBeDefined()` - Checks if element/value exists
- `expect(value).toBe(expected)` - Checks exact equality
- `expect(string).toContain(substring)` - Checks string contains text

---

## Test Features

###  Proper Test Structure
- Tests are organized in `describe` blocks
- Each test is independent with `it` blocks
- Setup/teardown with `beforeAll`/`afterAll`

###  Assertions
- Every action is verified with assertions
- Tests fail if assertions don't pass

###  Reporting
- Verbose console output
- HTML report with test results
- Screenshots for visual verification

###  Unique Email Generation
- Uses timestamp to avoid duplicate email errors
- `nirmal.kumar+${Date.now()}@example.com`

---

## Configuration

### vitest.config.ts
```typescript
{
  test: {
    globals: true,
    environment: 'node',
    testTimeout: 60000,  // 60 seconds for browser tests
    hookTimeout: 30000,  // 30 seconds for setup/teardown
    reporters: ['verbose', 'html']
  }
}
```

---

## Files Created/Modified

### New Files:
- `tests/test.spec.ts` - Test file with assertions
- `vitest.config.ts` - Vitest configuration
- `test-results/` - Directory for reports and screenshots
- `TEST_DOCUMENTATION.md` - This file

### Backup:
- `tests/test-original.ts` - Original test file (backup)

### Modified:
- `package.json` - Added test scripts

---

## Dependencies Installed

```json
{
  "devDependencies": {
    "vitest": "^4.0.16",
    "@vitest/ui": "^4.0.16"
  }
}
```

---

## Next Steps

### Add More Tests
You can add more test files in the `tests/` directory:
- Name them `*.spec.ts` or `*.test.ts`
- Vitest will automatically discover and run them

### Example: Login Test
```typescript
describe('User Login', () => {
  it('should login with valid credentials', async () => {
    // Your test here
  })
})
```

### Run Specific Test File
```bash
npx vitest run tests/test.spec.ts
```

### Debug Failed Tests
```bash
npm run test:ui
```
Then open the UI in your browser to see detailed failure information.

---

## Benefits of This Setup

| Feature | Benefit |
|---------|---------|
| **Assertions** | Tests verify actual vs expected behavior |
| **Structured Tests** | Clear, organized, maintainable |
| **HTML Reports** | Visual test results, easy to share |
| **Screenshots** | Visual proof of test execution |
| **Watch Mode** | Fast feedback during development |
| **Interactive UI** | Debug and explore test results |

---

## Date Setup Completed
December 23, 2025

## Status
✅ **All tests passing with full reporting!**
