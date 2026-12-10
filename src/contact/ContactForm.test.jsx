import {describe, expect, it, vi} from 'vitest';
import {fireEvent, render, screen, waitFor} from '@testing-library/react';
import {ThemeProvider} from '@mui/material/styles';
import theme from '../theme';
import {LanguageProvider} from '../i18n/LanguageContext';
import es from '../i18n/es';
import va from '../i18n/va';
import ContactForm from './ContactForm';

const f = es.form;

const renderForm = (send, initial = 'es') => render(
    <ThemeProvider theme={theme}><LanguageProvider initial={initial}><ContactForm send={send}/></LanguageProvider></ThemeProvider>,
);

const type = (label, value) => fireEvent.change(screen.getByLabelText(label, {exact: false}), {target: {value}});

const fill = (form = f) => {
    type(form.name, 'Amparo Ferrer');
    type(form.organization, 'Falla Plaça Major');
    type(form.email, 'amparo@example.com');
    type(form.phone, '600 000 000');
    fireEvent.mouseDown(screen.getByRole('combobox', {name: new RegExp(form.members)}));
    fireEvent.click(screen.getByRole('option', {name: form.membersOptions[1].label}));
    type(form.message, 'Nos interesa la gestión de cuotas.');
    fireEvent.click(screen.getByRole('checkbox'));
};

const submit = () => fireEvent.click(screen.getByRole('button', {name: f.submit}));

describe('Formulario de demo', () => {
    it('no envía nada si faltan datos y dice qué falta', () => {
        const send = vi.fn();
        renderForm(send);

        submit();

        expect(send).not.toHaveBeenCalled();
        expect(screen.getAllByText(f.required)).toHaveLength(4);
        expect(screen.getByText(f.consentRequired)).toBeInTheDocument();
        expect(document.activeElement).toBe(document.getElementById('demo-name'));
    });

    it('avisa de un correo mal escrito', () => {
        renderForm(vi.fn());
        type(f.email, 'amparo@');

        submit();

        expect(screen.getByText(f.invalidEmail)).toBeInTheDocument();
    });

    it('envía la solicitud con el código del rango de socios y el idioma', async () => {
        const send = vi.fn().mockResolvedValue(undefined);
        renderForm(send, 'va');
        fill(va.form);

        fireEvent.click(screen.getByRole('button', {name: va.form.submit}));

        expect(await screen.findByRole('status')).toHaveTextContent(va.form.successTitle);
        expect(send).toHaveBeenCalledWith({
            name: 'Amparo Ferrer',
            email: 'amparo@example.com',
            phone: '600 000 000',
            organization: 'Falla Plaça Major',
            members: '100-250',
            message: 'Nos interesa la gestión de cuotas.',
            consent: true,
            language: 'va',
        });
    });

    it('si el envío falla lo dice y conserva lo escrito', async () => {
        vi.spyOn(console, 'error').mockImplementation(() => {});
        renderForm(vi.fn().mockRejectedValue(new Error('500')));
        fill();

        submit();

        expect(await screen.findByText(f.error)).toBeInTheDocument();
        expect(screen.getByLabelText(f.name, {exact: false})).toHaveValue('Amparo Ferrer');
    });

    it('si un robot rellena el campo trampa no se envía nada', async () => {
        const send = vi.fn();
        renderForm(send);
        fill();
        fireEvent.change(document.getElementById('demo-website'), {target: {value: 'http://spam.example'}});

        submit();

        await waitFor(() => expect(screen.getByRole('status')).toBeInTheDocument());
        expect(send).not.toHaveBeenCalled();
    });
});
