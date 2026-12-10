import '@testing-library/jest-dom/vitest';
import {afterEach} from 'vitest';
import {cleanup} from '@testing-library/react';

// Sin `globals`, Testing Library no desmonta solo entre pruebas.
afterEach(() => {
    cleanup();
    window.localStorage.clear();
});

// jsdom no trae IntersectionObserver ni matchMedia: las animaciones de entrada los usan.
class NoopObserver {
    observe() {}
    unobserve() {}
    disconnect() {}
}
globalThis.IntersectionObserver ??= NoopObserver;
window.matchMedia ??= (query) => ({matches: false, media: query, addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {}});
window.scrollTo ??= () => {};
