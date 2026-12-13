import '@testing-library/jest-dom/vitest';

// Node 22+ exposes an experimental localStorage that is undefined unless
// --localstorage-file is passed, shadowing the one jsdom provides. Give tests a
// minimal in-memory implementation so they behave like a browser.
if (typeof globalThis.localStorage === 'undefined') {
  const store = new Map();
  Object.defineProperty(globalThis, 'localStorage', {
    configurable: true,
    value: {
      getItem: (key) => (store.has(key) ? store.get(key) : null),
      setItem: (key, value) => store.set(key, String(value)),
      removeItem: (key) => store.delete(key),
      clear: () => store.clear(),
    },
  });
}

window.matchMedia = window.matchMedia || (() => ({
  matches: false,
  addListener: () => {},
  removeListener: () => {},
  addEventListener: () => {},
  removeEventListener: () => {},
}));
