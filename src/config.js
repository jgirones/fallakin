/**
 * Datos de contacto de la web. El correo se puede fijar al compilar con VITE_CONTACT_EMAIL
 * (por ejemplo en un fichero .env.local); si no, se usa este por defecto.
 */
export const contactEmail = import.meta.env.VITE_CONTACT_EMAIL || 'hola@fallakin.com';

export const demoHref = (subject) => `mailto:${contactEmail}?subject=${encodeURIComponent(subject)}`;
