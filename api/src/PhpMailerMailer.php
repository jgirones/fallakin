<?php

declare(strict_types=1);

namespace Fallakin\Contact;

use PHPMailer\PHPMailer\Exception as PhpMailerException;
use PHPMailer\PHPMailer\PHPMailer;
use RuntimeException;

/**
 * Envía la solicitud con PHPMailer a los destinatarios de la configuración, por SMTP (o con mail() de PHP si no
 * hay SMTP). Responder al correo contesta a quien pidió la demo (Reply-To).
 */
final class PhpMailerMailer implements Mailer
{
    /** @param array<string, mixed> $config la sección `mail` de config.php */
    public function __construct(private readonly array $config)
    {
    }

    public function send(DemoMessage $message, DemoRequest $request): void
    {
        $mail = new PHPMailer(true);
        $mail->CharSet = PHPMailer::CHARSET_UTF8;

        try {
            $smtp = $this->config['smtp'] ?? null;
            if (is_array($smtp) && ($smtp['host'] ?? '') !== '') {
                $mail->isSMTP();
                $mail->Host = (string)$smtp['host'];
                $mail->Port = (int)($smtp['port'] ?? 587);
                $mail->SMTPAuth = ($smtp['username'] ?? '') !== '';
                $mail->Username = (string)($smtp['username'] ?? '');
                $mail->Password = (string)($smtp['password'] ?? '');
                $mail->SMTPSecure = match ($smtp['encryption'] ?? 'tls') {
                    'ssl', 'smtps' => PHPMailer::ENCRYPTION_SMTPS,
                    'none', '' => '',
                    default => PHPMailer::ENCRYPTION_STARTTLS,
                };
                $mail->SMTPAutoTLS = $mail->SMTPSecure !== '';
                $mail->Timeout = (int)($smtp['timeout'] ?? 15);
            }

            $mail->setFrom((string)$this->config['from']['address'], (string)($this->config['from']['name'] ?? 'Fallakin'));
            foreach ((array)$this->config['to'] as $address) {
                $mail->addAddress((string)$address);
            }
            $mail->addReplyTo($request->email, $request->name);

            $mail->Subject = $message->subject();
            $mail->isHTML(true);
            $mail->Body = $message->html();
            $mail->AltBody = $message->text();

            $mail->send();
        } catch (PhpMailerException $e) {
            throw new RuntimeException('No se ha podido enviar el correo: ' . $mail->ErrorInfo, 0, $e);
        }
    }
}
