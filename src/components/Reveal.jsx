import {useEffect, useRef, useState} from 'react';
import Box from '@mui/material/Box';

/**
 * Aparece con un leve desplazamiento al entrar en pantalla. Respeta «reducir movimiento» y, si el navegador no
 * tiene IntersectionObserver, se muestra sin más.
 */
export default function Reveal({children, delay = 0, sx}) {
    const ref = useRef(null);
    const [visible, setVisible] = useState(() => typeof window === 'undefined'
        || !('IntersectionObserver' in window)
        || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches);

    useEffect(() => {
        if (visible || !ref.current) return undefined;
        const observer = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) {
                setVisible(true);
                observer.disconnect();
            }
        }, {rootMargin: '0px 0px -10% 0px'});
        observer.observe(ref.current);
        return () => observer.disconnect();
    }, [visible]);

    return (
        <Box ref={ref} sx={{
            opacity: visible ? 1 : 0,
            transform: visible ? 'none' : 'translateY(24px)',
            transition: `opacity .7s ease ${delay}ms, transform .7s cubic-bezier(.2,.7,.2,1) ${delay}ms`,
            ...sx,
        }}>
            {children}
        </Box>
    );
}
