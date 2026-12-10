<?php

declare(strict_types=1);

namespace Fallakin\Contact;

use Throwable;

/**
 * Recibe el formulario «Pide una demo»: solo POST (JSON o formulario), descarta a los robots del campo trampa,
 * limita los envíos por IP, valida y manda el correo. Respuestas en JSON:
 * 200 {ok}, 422 {ok:false, errors}, 405, 415, 429 y 500 (sin detalles del fallo, que van al registro de errores).
 * Si la web está en otro dominio, `allowed_origins` de la configuración habilita CORS para esos orígenes.
 */
final class ContactHandler
{
    private const MAX_BODY = 20_000;

    /** @param string[] $allowedOrigins */
    public function __construct(
        private readonly Mailer $mailer,
        private readonly RateLimiter $limiter,
        private readonly array $allowedOrigins = [],
        private readonly ?\Closure $log = null,
    ) {
    }

    /**
     * @param array<string, mixed> $form los campos de un envío como formulario ($_POST)
     */
    public function handle(string $method, string $contentType, string $rawBody, array $form, string $ip, ?string $origin = null): Response
    {
        $cors = $this->corsHeaders($origin);

        if ($method === 'OPTIONS') {
            return (new Response(204))->withHeaders($cors);
        }
        if ($method !== 'POST') {
            return (new Response(405, ['ok' => false, 'error' => 'method_not_allowed'], ['Allow' => 'POST, OPTIONS']))->withHeaders($cors);
        }
        if ($origin !== null && $origin !== '' && $this->allowedOrigins !== [] && $cors === []) {
            return new Response(403, ['ok' => false, 'error' => 'origin_not_allowed']);
        }

        $input = $this->input($contentType, $rawBody, $form);
        if ($input === null) {
            return (new Response(415, ['ok' => false, 'error' => 'unsupported_body']))->withHeaders($cors);
        }

        // Al robot se le contesta como si hubiera ido bien, para que no insista.
        if (DemoRequest::isSpam($input)) {
            return (new Response(200, ['ok' => true]))->withHeaders($cors);
        }
        if (!$this->limiter->hit($ip)) {
            return (new Response(429, ['ok' => false, 'error' => 'too_many_requests'], ['Retry-After' => '3600']))->withHeaders($cors);
        }

        try {
            $request = DemoRequest::fromInput($input);
        } catch (InvalidDemoRequest $e) {
            return (new Response(422, ['ok' => false, 'errors' => $e->errors]))->withHeaders($cors);
        }

        try {
            $this->mailer->send(new DemoMessage($request), $request);
        } catch (Throwable $e) {
            ($this->log ?? static fn(string $m) => error_log($m))('[fallakin-contact] ' . $e->getMessage());

            return (new Response(500, ['ok' => false, 'error' => 'send_failed']))->withHeaders($cors);
        }

        return (new Response(200, ['ok' => true]))->withHeaders($cors);
    }

    /** @return array<string, mixed>|null */
    private function input(string $contentType, string $rawBody, array $form): ?array
    {
        if (str_contains(strtolower($contentType), 'application/json')) {
            if (strlen($rawBody) > self::MAX_BODY) {
                return null;
            }
            $data = json_decode($rawBody, true);

            return is_array($data) ? $data : null;
        }

        return $form !== [] ? $form : null;
    }

    /** @return array<string, string> */
    private function corsHeaders(?string $origin): array
    {
        if ($origin === null || !in_array($origin, $this->allowedOrigins, true)) {
            return [];
        }

        return [
            'Access-Control-Allow-Origin' => $origin,
            'Access-Control-Allow-Methods' => 'POST, OPTIONS',
            'Access-Control-Allow-Headers' => 'Content-Type, Accept',
            'Access-Control-Max-Age' => '86400',
            'Vary' => 'Origin',
        ];
    }
}
