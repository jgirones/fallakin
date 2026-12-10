<?php

declare(strict_types=1);

namespace Fallakin\Contact;

/** Puerto de envío: PHPMailerMailer en producción y uno falso en las pruebas. */
interface Mailer
{
    /** @throws \RuntimeException si el correo no se puede enviar */
    public function send(DemoMessage $message, DemoRequest $request): void;
}
