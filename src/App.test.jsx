import {describe, expect, it} from 'vitest';
import {fireEvent, render, screen, within} from '@testing-library/react';
import {ThemeProvider} from '@mui/material/styles';
import theme from './theme';
import App from './App';
import {LanguageProvider} from './i18n/LanguageContext';
import es from './i18n/es';
import va from './i18n/va';

const renderApp = (initial = 'es') => render(
    <ThemeProvider theme={theme}><LanguageProvider initial={initial}><App/></LanguageProvider></ThemeProvider>,
);

/** Rutas de todas las claves hoja de un objeto (los arrays cuentan por posición). */
const keysOf = (value, prefix = '') => (value && typeof value === 'object'
    ? Object.entries(value).flatMap(([k, v]) => keysOf(v, prefix ? `${prefix}.${k}` : k))
    : [prefix]);

describe('Web de Fallakin', () => {
    it('enseña el titular, las secciones y la llamada a pedir una demo', () => {
        renderApp();

        expect(screen.getByRole('heading', {level: 1})).toHaveTextContent(es.hero.titleHighlight);
        for (const id of ['features', 'events', 'portal', 'treasury', 'faq', 'contact']) {
            expect(document.getElementById(id)).toBeInTheDocument();
        }
        const demo = screen.getAllByRole('link', {name: /Pide una demo/})[0];
        expect(demo.getAttribute('href')).toBe('#contact');
        expect(screen.getByRole('form', {name: es.form.title})).toBeInTheDocument();
        expect(document.body.textContent).not.toMatch(/NFC|pulsera/i);
        expect(screen.getAllByRole('heading', {level: 3, name: es.features.items[0].title})).toHaveLength(1);
    });

    it('cambia a valenciano y lo recuerda', () => {
        renderApp();

        fireEvent.click(screen.getAllByRole('button', {name: 'Idioma: Castellano'})[0]);
        fireEvent.click(screen.getByRole('menuitem', {name: 'Valencià'}));

        expect(screen.getByRole('heading', {level: 1})).toHaveTextContent(va.hero.titleHighlight);
        expect(document.documentElement.lang).toBe('ca-ES-valencia');
        expect(document.title).toBe(va.meta.title);
        expect(window.localStorage.getItem('fallakin.lang')).toBe('va');
        expect(screen.getAllByRole('button', {name: 'Idioma: Valencià'}).length).toBeGreaterThan(0);
    });

    it('abre las preguntas frecuentes de una en una', () => {
        renderApp();
        const faq = document.getElementById('faq');

        fireEvent.click(within(faq).getByText(es.faq.items[2].q));

        expect(within(faq).getByText(es.faq.items[2].q).closest('button')).toHaveAttribute('aria-expanded', 'true');
        expect(within(faq).getByText(es.faq.items[0].q).closest('button')).toHaveAttribute('aria-expanded', 'false');
    });

    it('los dos idiomas tienen exactamente los mismos textos', () => {
        expect(keysOf(va)).toEqual(keysOf(es));
    });
});
