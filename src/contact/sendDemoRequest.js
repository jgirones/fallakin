import {contactFormUrl} from '../config';

/**
 * Envía la solicitud de demo como JSON por POST al script PHP (api/contact.php), que la manda por correo.
 * Falla si el servidor no responde 2xx (422 datos no válidos, 429 demasiados envíos, 500 correo no enviado).
 */
export async function sendDemoRequest(data, {url = contactFormUrl, fetchImpl = globalThis.fetch} = {}) {
    const response = await fetchImpl(url, {
        method: 'POST',
        headers: {'Content-Type': 'application/json', Accept: 'application/json'},
        body: JSON.stringify(data),
    });
    if (!response.ok) throw new Error(`El formulario respondió ${response.status}`);
}
