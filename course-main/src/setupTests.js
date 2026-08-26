import '@testing-library/jest-dom';

// jsdom doesn't support matchMedia — stub it so hooks that check
// for reduced motion / coarse pointer don't crash in tests.
Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: (query) => ({
    matches: true, // treat all media queries as "reduced-motion" in tests
    media: query,
    onchange: null,
    addListener: () => {},
    removeListener: () => {},
    addEventListener: () => {},
    removeEventListener: () => {},
    dispatchEvent: () => {},
  }),
});