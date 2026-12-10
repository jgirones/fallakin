<?php

declare(strict_types=1);

namespace Fallakin\Contact;

use InvalidArgumentException;

/** Datos del formulario que no pasan la validación; `errors` va campo => motivo (required | invalid). */
final class InvalidDemoRequest extends InvalidArgumentException
{
    /** @param array<string, string> $errors */
    public function __construct(public readonly array $errors)
    {
        parent::__construct('Solicitud de demo no válida');
    }
}
