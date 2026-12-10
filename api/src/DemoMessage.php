<?php

declare(strict_types=1);

namespace Fallakin\Contact;

/** Asunto y cuerpo (HTML y texto) del correo que recibe el equipo con la solicitud. */
final class DemoMessage
{
    public function __construct(private readonly DemoRequest $request)
    {
    }

    public function subject(): string
    {
        return "Solicitud de demo de Fallakin: {$this->request->organization}";
    }

    /** @return array<string, string> etiqueta => valor, en el orden en que se muestran */
    public function fields(): array
    {
        $r = $this->request;

        return [
            'Nombre' => $r->name,
            'Correo' => $r->email,
            'Teléfono' => $r->phone !== '' ? $r->phone : '—',
            'Falla o asociación' => $r->organization,
            'Número de socios' => $r->members,
            'Idioma de la web' => $r->language === 'va' ? 'Valencià' : 'Castellano',
        ];
    }

    public function text(): string
    {
        $lines = ['Nueva solicitud de demo desde la web de Fallakin.', ''];
        foreach ($this->fields() as $label => $value) {
            $lines[] = "{$label}: {$value}";
        }
        $lines[] = '';
        $lines[] = 'Mensaje:';
        $lines[] = $this->request->message !== '' ? $this->request->message : '—';

        return implode("\n", $lines) . "\n";
    }

    public function html(): string
    {
        $e = static fn(string $value): string => htmlspecialchars($value, ENT_QUOTES | ENT_HTML5, 'UTF-8');
        $rows = '';
        foreach ($this->fields() as $label => $value) {
            $rows .= '<tr><th style="text-align:left;padding:6px 16px 6px 0;color:#374151;font-weight:600;vertical-align:top">'
                . $e($label) . '</th><td style="padding:6px 0;color:#111827">' . $e($value) . '</td></tr>';
        }
        $message = $this->request->message !== '' ? nl2br($e($this->request->message)) : '—';

        return <<<HTML
            <!doctype html>
            <html lang="es"><body style="margin:0;padding:24px;background:#F8FAFC;font-family:Inter,Segoe UI,Arial,sans-serif">
            <div style="max-width:560px;margin:0 auto;background:#fff;border-radius:14px;padding:28px;border:1px solid #e5e7eb">
              <div style="height:4px;border-radius:4px;background:linear-gradient(90deg,#D32F2F,#FF5722,#FF9800);margin-bottom:20px"></div>
              <h1 style="font-size:20px;margin:0 0 16px;color:#111827">Nueva solicitud de demo</h1>
              <table style="border-collapse:collapse;font-size:15px">{$rows}</table>
              <h2 style="font-size:15px;margin:20px 0 6px;color:#374151">Mensaje</h2>
              <p style="margin:0;font-size:15px;color:#111827;line-height:1.5">{$message}</p>
            </div>
            </body></html>
            HTML;
    }
}
