<?php

/**
 * Punto de entrada del formulario «Pide una demo» (POST /api/contact.php).
 *
 * La configuración (destinatarios y SMTP) se lee de config.php, junto a este fichero, o de la ruta que indique la
 * variable de entorno FALLAKIN_CONTACT_CONFIG (recomendable: fuera de la carpeta pública).
 */

declare(strict_types=1);

use Fallakin\Contact\ContactHandler;
use Fallakin\Contact\PhpMailerMailer;
use Fallakin\Contact\RateLimiter;
use Fallakin\Contact\Response;

require __DIR__ . '/vendor/autoload.php';

$configFile = getenv('FALLAKIN_CONTACT_CONFIG') ?: __DIR__ . '/config.php';
if (!is_file($configFile)) {
    error_log("[fallakin-contact] Falta la configuración: {$configFile}");
    (new Response(500, ['ok' => false, 'error' => 'not_configured']))->emit();
    exit;
}
$config = require $configFile;

$handler = new ContactHandler(
    new PhpMailerMailer($config['mail']),
    new RateLimiter(
        $config['rate_limit']['directory'] ?? sys_get_temp_dir() . '/fallakin-contact',
        (int)($config['rate_limit']['max'] ?? 5),
        (int)($config['rate_limit']['per_seconds'] ?? 3600),
    ),
    $config['allowed_origins'] ?? [],
);

$handler->handle(
    $_SERVER['REQUEST_METHOD'] ?? 'GET',
    $_SERVER['CONTENT_TYPE'] ?? '',
    (string)file_get_contents('php://input', length: 20_001),
    $_POST,
    $_SERVER['REMOTE_ADDR'] ?? 'unknown',
    $_SERVER['HTTP_ORIGIN'] ?? null,
)->emit();
