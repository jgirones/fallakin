/**
 * Adónde se envía el formulario de «Pide una demo»: el script PHP de `api/` (PHPMailer), publicado junto a la web
 * en /api/contact.php. Si se publica en otra dirección o en otro dominio, se cambia al compilar con
 * VITE_CONTACT_FORM_URL (por ejemplo en un fichero .env.local).
 */
export const contactFormUrl = import.meta.env.VITE_CONTACT_FORM_URL || '/api/contact.php';

/** Ancla de la sección del formulario: los botones «Pide una demo» llevan aquí. */
export const DEMO_ANCHOR = '#contact';
