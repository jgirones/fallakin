import {useId} from 'react';
import Box from '@mui/material/Box';
import {colors, flameOrange, flameRed, markViewBox, navyBase} from './marks';

/** Símbolo del logotipo: las llamas con su base y los tres puntos. */
export function LogoMark({size = 36, title}) {
    // Ids únicos: la página pinta el símbolo varias veces y los degradados no deben pisarse.
    const id = useId().replace(/:/g, '');
    return (
        <svg width={size} height={size} viewBox={markViewBox} role={title ? 'img' : undefined} aria-hidden={title ? undefined : true} aria-label={title}>
            <defs>
                <linearGradient id={`${id}o`} x1="0%" y1="100%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor={colors.orange}/>
                    <stop offset="100%" stopColor={colors.orangeDeep}/>
                </linearGradient>
                <linearGradient id={`${id}r`} x1="0%" y1="100%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor={colors.red}/>
                    <stop offset="100%" stopColor={colors.redDeep}/>
                </linearGradient>
                <linearGradient id={`${id}n`} x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor={colors.navy}/>
                    <stop offset="100%" stopColor={colors.navyDeep}/>
                </linearGradient>
            </defs>
            <path d={flameOrange} fill={`url(#${id}o)`}/>
            <path d={flameRed} fill={`url(#${id}r)`} opacity="0.92"/>
            <path d={navyBase} fill={`url(#${id}n)`}/>
            <circle cx="-2" cy="-58" r="11" fill={colors.red}/>
            <circle cx="-48" cy="12" r="11" fill={colors.orange}/>
            <circle cx="48" cy="12" r="11" fill={colors.redDeep}/>
        </svg>
    );
}

/**
 * Logotipo horizontal para la cabecera y el pie: símbolo + «Fallakin». En fondo oscuro (`inverse`) la base azul
 * se pierde, así que el símbolo va sobre una pastilla clara.
 */
export default function Logo({size = 36, inverse = false}) {
    return (
        <Box sx={{display: 'inline-flex', alignItems: 'center', gap: 1}}>
            <Box sx={{
                display: 'grid', placeItems: 'center', borderRadius: '30%',
                ...(inverse && {bgcolor: colors.paper, p: 0.4}),
            }}>
                <LogoMark size={inverse ? size - 6 : size}/>
            </Box>
            <Box component="span" sx={{
                fontWeight: 700, fontSize: size * 0.68, letterSpacing: '-0.03em', lineHeight: 1,
                color: inverse ? '#fff' : colors.ink,
            }}>
                Fallakin
            </Box>
        </Box>
    );
}
