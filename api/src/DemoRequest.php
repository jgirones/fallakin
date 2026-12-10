<?php

declare(strict_types=1);

namespace Fallakin\Contact;

/**
 * Solicitud de demo validada: los mismos campos y reglas que el formulario de la web. Los textos se limpian de
 * saltos de línea donde irán a cabeceras (nombre, asociación) y se recortan a una longitud razonable.
 */
final class DemoRequest
{
    /** Códigos del desplegable «Número de socios» de la web y cómo se leen en el correo. */
    public const MEMBER_RANGES = [
        'lt100' => 'Menos de 100',
        '100-250' => 'Entre 100 y 250',
        '250-500' => 'Entre 250 y 500',
        'gt500' => 'Más de 500',
    ];

    private function __construct(
        public readonly string $name,
        public readonly string $email,
        public readonly string $phone,
        public readonly string $organization,
        public readonly string $members,
        public readonly string $message,
        public readonly string $language,
    ) {
    }

    /**
     * @param array<string, mixed> $input
     * @throws InvalidDemoRequest con los errores por campo
     */
    public static function fromInput(array $input): self
    {
        $line = static fn(string $key, int $max): string => mb_substr(trim(preg_replace('/[\r\n\t]+/u', ' ', self::text($input, $key))), 0, $max);

        $name = $line('name', 120);
        $email = $line('email', 190);
        $phone = $line('phone', 40);
        $organization = $line('organization', 160);
        $members = $line('members', 40);
        $message = mb_substr(trim(str_replace("\r\n", "\n", self::text($input, 'message'))), 0, 3000);
        $language = in_array($input['language'] ?? null, ['es', 'va'], true) ? $input['language'] : 'es';

        $errors = [];
        foreach (['name' => $name, 'email' => $email, 'organization' => $organization, 'members' => $members] as $field => $value) {
            if ($value === '') {
                $errors[$field] = 'required';
            }
        }
        if (!isset($errors['email']) && filter_var($email, FILTER_VALIDATE_EMAIL) === false) {
            $errors['email'] = 'invalid';
        }
        if (!isset($errors['members']) && !array_key_exists($members, self::MEMBER_RANGES)) {
            $errors['members'] = 'invalid';
        }
        if (!filter_var($input['consent'] ?? false, FILTER_VALIDATE_BOOL)) {
            $errors['consent'] = 'required';
        }
        if ($errors !== []) {
            throw new InvalidDemoRequest($errors);
        }

        return new self($name, $email, $phone, $organization, self::MEMBER_RANGES[$members], $message, $language);
    }

    /** Un robot ha rellenado el campo trampa `website` (oculto a las personas). */
    public static function isSpam(array $input): bool
    {
        return trim(self::text($input, 'website')) !== '';
    }

    private static function text(array $input, string $key): string
    {
        $value = $input[$key] ?? '';

        return is_scalar($value) ? (string)$value : '';
    }
}
