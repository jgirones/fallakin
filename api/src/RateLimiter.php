<?php

declare(strict_types=1);

namespace Fallakin\Contact;

/**
 * Límite de envíos por IP en una ventana de tiempo, guardado en ficheros (sin base de datos). La IP no se guarda
 * tal cual: el fichero lleva su hash.
 */
final class RateLimiter
{
    public function __construct(
        private readonly string $directory,
        private readonly int $max = 5,
        private readonly int $perSeconds = 3600,
        private readonly ?\Closure $now = null,
    ) {
    }

    /** Apunta un intento y dice si cabe en el límite. */
    public function hit(string $ip): bool
    {
        if ($this->max <= 0) {
            return true;
        }
        if (!is_dir($this->directory) && !@mkdir($this->directory, 0700, true) && !is_dir($this->directory)) {
            return true; // Sin dónde guardar, mejor no bloquear a nadie.
        }

        $now = $this->now ? ($this->now)() : time();
        $file = $this->directory . '/' . hash('sha256', $ip) . '.json';
        $handle = fopen($file, 'c+');
        if ($handle === false) {
            return true;
        }

        try {
            flock($handle, LOCK_EX);
            $hits = json_decode((string)stream_get_contents($handle), true);
            $hits = array_values(array_filter(is_array($hits) ? $hits : [], fn($t) => is_int($t) && $t > $now - $this->perSeconds));
            $allowed = count($hits) < $this->max;
            if ($allowed) {
                $hits[] = $now;
            }
            ftruncate($handle, 0);
            rewind($handle);
            fwrite($handle, json_encode($hits));

            return $allowed;
        } finally {
            flock($handle, LOCK_UN);
            fclose($handle);
        }
    }
}
