<?php

/**
 * Configuración del formulario «Pide una demo». Cópialo como config.php (no se sube al repositorio) o guárdalo
 * fuera de la carpeta pública e indica su ruta en la variable de entorno FALLAKIN_CONTACT_CONFIG.
 */
return [
    'mail' => [
        // Adónde llegan las solicitudes (uno o varios correos).
        'to' => ['demo@tudominio.com'],

        // Remitente: mejor una dirección del mismo dominio que el servidor SMTP, para que no acabe en spam.
        // Al responder al correo se contesta a quien pidió la demo (Reply-To).
        'from' => ['address' => 'web@tudominio.com', 'name' => 'Web de Fallakin'],

        // Servidor SMTP. Con 'host' vacío se usa mail() de PHP.
        'smtp' => [
            'host' => 'smtp.tudominio.com',
            'port' => 587,
            'encryption' => 'tls', // tls (STARTTLS, puerto 587) | ssl (puerto 465) | none
            'username' => 'web@tudominio.com',
            'password' => 'cambia-esto',
            'timeout' => 15,
        ],
    ],

    // Envíos por IP: como mucho 'max' cada 'per_seconds'. 'directory' guarda los contadores (por defecto, en el
    // temporal del sistema).
    'rate_limit' => ['max' => 5, 'per_seconds' => 3600],

    // Solo si la web y este script están en dominios distintos: orígenes que pueden enviar el formulario.
    // Ejemplo: ['https://fallakin.com', 'https://www.fallakin.com']
    'allowed_origins' => [],
];
