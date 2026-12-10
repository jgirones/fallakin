<?php

declare(strict_types=1);

namespace Fallakin\Contact\Tests;

use Fallakin\Contact\ContactHandler;
use Fallakin\Contact\DemoMessage;
use Fallakin\Contact\DemoRequest;
use Fallakin\Contact\Mailer;
use Fallakin\Contact\RateLimiter;
use PHPUnit\Framework\TestCase;
use RuntimeException;

final class ContactHandlerTest extends TestCase
{
    private string $dir;
    /** @var DemoMessage[] */
    private array $sent = [];
    private bool $fail = false;
    /** @var string[] */
    private array $logged = [];

    protected function setUp(): void
    {
        $this->dir = sys_get_temp_dir() . '/fallakin-contact-test-' . bin2hex(random_bytes(4));
    }

    protected function tearDown(): void
    {
        array_map('unlink', glob("{$this->dir}/*") ?: []);
        @rmdir($this->dir);
    }

    private function handler(array $origins = [], int $max = 5): ContactHandler
    {
        $mailer = new class($this) implements Mailer {
            public function __construct(private ContactHandlerTest $test)
            {
            }

            public function send(DemoMessage $message, DemoRequest $request): void
            {
                $this->test->record($message);
            }
        };

        return new ContactHandler($mailer, new RateLimiter($this->dir, $max), $origins, function (string $m) {
            $this->logged[] = $m;
        });
    }

    public function record(DemoMessage $message): void
    {
        if ($this->fail) {
            throw new RuntimeException('SMTP Error: could not authenticate');
        }
        $this->sent[] = $message;
    }

    private function valid(array $overrides = []): array
    {
        return [
            'name' => 'Marta Soler', 'email' => 'marta@example.com', 'phone' => '600 000 000',
            'organization' => 'Falla Plaça del Mercat', 'members' => '100-250',
            'message' => "Nos interesa la lotería.\n¿Y los eventos?", 'consent' => true, 'language' => 'va',
            ...$overrides,
        ];
    }

    private function postJson(ContactHandler $handler, array $data, string $ip = '1.2.3.4', ?string $origin = null)
    {
        return $handler->handle('POST', 'application/json', json_encode($data), [], $ip, $origin);
    }

    public function test_a_valid_request_sends_the_mail(): void
    {
        $response = $this->postJson($this->handler(), $this->valid());

        $this->assertSame(200, $response->status);
        $this->assertSame(['ok' => true], $response->body);
        $this->assertCount(1, $this->sent);
        $message = $this->sent[0];
        $this->assertSame('Solicitud de demo de Fallakin: Falla Plaça del Mercat', $message->subject());
        $this->assertStringContainsString('Correo: marta@example.com', $message->text());
        $this->assertStringContainsString('Idioma de la web: Valencià', $message->text());
        $this->assertStringContainsString('Número de socios: Entre 100 y 250', $message->text());
        $this->assertStringContainsString('¿Y los eventos?', $message->text());
    }

    public function test_it_also_accepts_a_classic_form_post(): void
    {
        $response = $this->handler()->handle('POST', 'application/x-www-form-urlencoded', '', $this->valid(['consent' => 'on']), '1.2.3.4');

        $this->assertSame(200, $response->status);
        $this->assertCount(1, $this->sent);
    }

    public function test_invalid_data_is_rejected_field_by_field(): void
    {
        $response = $this->postJson($this->handler(), $this->valid([
            'name' => '  ', 'email' => 'no-es-un-correo', 'members' => 'Mil', 'consent' => false,
        ]));

        $this->assertSame(422, $response->status);
        $this->assertSame(['name' => 'required', 'email' => 'invalid', 'members' => 'invalid', 'consent' => 'required'], $response->body['errors']);
        $this->assertSame([], $this->sent);
    }

    public function test_html_is_escaped_and_header_fields_lose_line_breaks(): void
    {
        $this->postJson($this->handler(), $this->valid([
            'organization' => "Falla <b>X</b>\r\nBcc: otro@example.com", 'message' => '<script>alert(1)</script>',
        ]));

        $message = $this->sent[0];
        $this->assertSame('Solicitud de demo de Fallakin: Falla <b>X</b> Bcc: otro@example.com', $message->subject());
        $this->assertStringNotContainsString('<script>', $message->html());
        $this->assertStringContainsString('&lt;script&gt;', $message->html());
        $this->assertStringContainsString('Falla &lt;b&gt;X&lt;/b&gt;', $message->html());
    }

    public function test_the_honeypot_pretends_success_without_sending(): void
    {
        $response = $this->postJson($this->handler(), $this->valid(['website' => 'http://spam.example']));

        $this->assertSame(200, $response->status);
        $this->assertSame([], $this->sent);
    }

    public function test_each_ip_has_a_limit(): void
    {
        $handler = $this->handler(max: 2);

        $this->assertSame(200, $this->postJson($handler, $this->valid())->status);
        $this->assertSame(200, $this->postJson($handler, $this->valid())->status);
        $limited = $this->postJson($handler, $this->valid());
        $this->assertSame(429, $limited->status);
        $this->assertSame('3600', $limited->headers['Retry-After']);
        // Otra IP no se ve afectada.
        $this->assertSame(200, $this->postJson($handler, $this->valid(), '5.6.7.8')->status);
        $this->assertCount(3, $this->sent);
    }

    public function test_only_post_with_a_readable_body(): void
    {
        $handler = $this->handler();

        $this->assertSame(405, $handler->handle('GET', '', '', [], '1.2.3.4')->status);
        $this->assertSame(415, $handler->handle('POST', 'application/json', '{roto', [], '1.2.3.4')->status);
        $this->assertSame(415, $handler->handle('POST', 'application/json', str_repeat('a', 20_001), [], '1.2.3.4')->status);
    }

    public function test_a_mail_failure_answers_500_and_logs_the_reason_without_exposing_it(): void
    {
        $this->fail = true;

        $response = $this->postJson($this->handler(), $this->valid());

        $this->assertSame(500, $response->status);
        $this->assertSame(['ok' => false, 'error' => 'send_failed'], $response->body);
        $this->assertStringContainsString('could not authenticate', $this->logged[0]);
    }

    public function test_cors_only_for_the_configured_origins(): void
    {
        $handler = $this->handler(['https://fallakin.com']);

        $preflight = $handler->handle('OPTIONS', '', '', [], '1.2.3.4', 'https://fallakin.com');
        $this->assertSame(204, $preflight->status);
        $this->assertSame('https://fallakin.com', $preflight->headers['Access-Control-Allow-Origin']);

        $this->assertSame(200, $this->postJson($handler, $this->valid(), origin: 'https://fallakin.com')->status);
        $this->assertSame(403, $this->postJson($handler, $this->valid(), origin: 'https://evil.example')->status);
        // Sin orígenes configurados (misma web), no se añaden cabeceras CORS.
        $this->assertSame([], $this->postJson($this->handler(), $this->valid(), origin: 'https://fallakin.com')->headers);
    }
}
