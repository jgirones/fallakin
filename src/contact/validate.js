const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Comprueba los obligatorios, el formato del correo y el consentimiento; devuelve los errores por campo. */
export function validate(values, f) {
    const errors = {};
    for (const key of ['name', 'email', 'organization', 'members']) {
        if (!String(values[key]).trim()) errors[key] = f.required;
    }
    if (!errors.email && !EMAIL.test(values.email.trim())) errors.email = f.invalidEmail;
    if (!values.consent) errors.consent = f.consentRequired;
    return errors;
}
