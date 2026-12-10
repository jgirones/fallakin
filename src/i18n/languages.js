import es from './es';
import va from './va';

export const dictionaries = {es, va};
export const languages = [
    {code: 'es', label: 'Castellano'},
    {code: 'va', label: 'Valencià'},
];

export const STORAGE_KEY = 'fallakin.lang';

/** El guardado; si no hay, el del navegador (catalán o valenciano → valencià); si no, castellano. */
export function initialLanguage() {
    try {
        const saved = window.localStorage.getItem(STORAGE_KEY);
        if (saved && dictionaries[saved]) return saved;
    } catch {
        // Sin almacenamiento (modo privado estricto): se decide por el navegador.
    }
    const browser = (navigator.languages?.[0] ?? navigator.language ?? '').toLowerCase();
    return browser.startsWith('ca') || browser.startsWith('va') ? 'va' : 'es';
}
