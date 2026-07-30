// Expose shared backend test utilities for Jest-based tests.
try {
  global.testUtils = require('./tests/utils');
} catch {
  // tests/utils/mocks.js uses vitest ESM syntax; silently ignore in jest runs.
  global.testUtils = {};
}

// Suppress console.error during tests to reduce noise from expected validation errors
jest.spyOn(console, 'error').mockImplementation(() => {});

// ── Global test timeout ───────────────────────────────────────────────────
jest.setTimeout(15000);

// ── Global afterEach ───────────────────────────────────────────────────────
// Ensure fake timers are always restored after each test, even if the test
// times out or throws before calling jest.useRealTimers().  Without this,
// a timed-out fake-timer test poisons all subsequent tests in the suite.
afterEach(() => {
  if (typeof jest.isFakeTimers === 'function' && jest.isFakeTimers()) {
    jest.useRealTimers();
  }
});
/**
 * .toBeValidJwt()
 * Asserts that a value is a string with the three-part JWT structure.
 */
expect.extend({
  toBeValidJwt(received) {
    const pass =
      typeof received === 'string' &&
      received.split('.').length === 3 &&
      received.length > 20;
    return {
      pass,
      message: () =>
        pass
          ? `expected "${received}" NOT to be a valid JWT`
          : `expected a three-part JWT string, received: ${JSON.stringify(received)}`,
    };
  },
});
