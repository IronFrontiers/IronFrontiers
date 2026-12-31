# ADR 0001: Web-first platform

Status: accepted provisionally.

Develop exclusively from iPhone via GitHub. Start with browser-native ES modules, JSDoc and Node test runner; no runtime dependencies. Add TypeScript/PixiJS only when migration benefits justify build complexity. Target Safari PWA, not native iOS. Hosting and service worker come after a working vertical slice. Keep repository private until owner decides otherwise.
