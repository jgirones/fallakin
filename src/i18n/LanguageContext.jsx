import {createContext, useContext, useEffect, useMemo, useState} from 'react';
import {dictionaries, initialLanguage, STORAGE_KEY} from './languages';

const LanguageContext = createContext(null);

export function LanguageProvider({children, initial}) {
    const [lang, setLang] = useState(() => initial ?? initialLanguage());
    const t = dictionaries[lang];

    useEffect(() => {
        // En valenciano, el atributo lang estándar es «ca-ES-valencia».
        document.documentElement.lang = lang === 'va' ? 'ca-ES-valencia' : 'es';
        document.title = t.meta.title;
        document.querySelector('meta[name="description"]')?.setAttribute('content', t.meta.description);
        try {
            window.localStorage.setItem(STORAGE_KEY, lang);
        } catch {
            // Sin almacenamiento: el idioma vale para esta visita.
        }
    }, [lang, t]);

    const value = useMemo(() => ({lang, setLang, t}), [lang, t]);
    return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useLanguage() {
    const value = useContext(LanguageContext);
    if (!value) throw new Error('useLanguage necesita un LanguageProvider');
    return value;
}
