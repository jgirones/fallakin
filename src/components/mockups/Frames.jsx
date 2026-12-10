import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import {alpha} from '@mui/material/styles';

/** Ventana de navegador con su barra: enmarca las maquetas de la aplicación. */
export function BrowserFrame({children, url = 'app.fallakin.com', sx}) {
    return (
        <Box sx={{
            borderRadius: 4, overflow: 'hidden', bgcolor: '#fff', color: 'text.primary',
            border: (t) => `1px solid ${alpha(t.palette.text.primary, 0.08)}`,
            boxShadow: '0 40px 80px -30px rgba(15,23,42,0.45), 0 12px 24px -12px rgba(15,23,42,0.18)',
            ...sx,
        }}>
            <Box sx={{display: 'flex', alignItems: 'center', gap: 1, px: 2, py: 1.25, bgcolor: '#f1f5f9', borderBottom: '1px solid #e2e8f0'}}>
                {['#F44336', '#FF9800', '#22c55e'].map((c) => <Box key={c} sx={{width: 10, height: 10, borderRadius: '50%', bgcolor: c, opacity: 0.85}}/>)}
                <Box sx={{ml: 1.5, flex: 1, maxWidth: 260, px: 1.5, py: 0.4, borderRadius: 99, bgcolor: '#fff', border: '1px solid #e2e8f0'}}>
                    <Typography variant="caption" sx={{color: 'text.secondary', fontSize: 11}}>{url}</Typography>
                </Box>
            </Box>
            {children}
        </Box>
    );
}

/** Marco de móvil para el portal del socio. */
export function PhoneFrame({children, sx}) {
    return (
        <Box sx={{
            width: 272, borderRadius: '40px', p: 1.1, bgcolor: '#0F172A',
            boxShadow: '0 40px 80px -24px rgba(15,23,42,0.55), inset 0 0 0 2px #2b3550',
            ...sx,
        }}>
            <Box sx={{position: 'relative', borderRadius: '32px', overflow: 'hidden', bgcolor: '#F8FAFC', color: 'text.primary', minHeight: 520}}>
                <Box sx={{position: 'absolute', top: 8, left: '50%', transform: 'translateX(-50%)', width: 86, height: 22, borderRadius: 99, bgcolor: '#0F172A', zIndex: 2}}/>
                {children}
            </Box>
        </Box>
    );
}

/** Rótulo pequeño que avisa de que las cifras de la maqueta son inventadas. */
export function SampleBadge({label}) {
    return (
        <Box component="span" sx={{
            position: 'absolute', top: 12, right: 12, zIndex: 3, px: 1.2, py: 0.3, borderRadius: 99,
            fontSize: 11, fontWeight: 600, color: 'text.secondary', bgcolor: alpha('#F8FAFC', 0.92),
            border: '1px solid #e2e8f0',
        }}>
            {label}
        </Box>
    );
}

/** QR decorativo (no codifica nada): cuadrícula fija con los tres marcadores de esquina. */
export function FakeQr({size = 72}) {
    const n = 21;
    const cells = [];
    for (let y = 0; y < n; y++) {
        for (let x = 0; x < n; x++) {
            const inFinder = (x < 7 && y < 7) || (x >= n - 7 && y < 7) || (x < 7 && y >= n - 7);
            if (!inFinder && ((x * 7 + y * 13 + x * y) % 5 < 2)) cells.push([x, y]);
        }
    }
    const finder = (x, y) => (
        <g key={`${x}-${y}`}>
            <rect x={x} y={y} width="7" height="7" fill="#0F172A"/>
            <rect x={x + 1} y={y + 1} width="5" height="5" fill="#fff"/>
            <rect x={x + 2} y={y + 2} width="3" height="3" fill="#0F172A"/>
        </g>
    );
    return (
        <svg width={size} height={size} viewBox={`-1 -1 ${n + 2} ${n + 2}`} aria-hidden="true" shapeRendering="crispEdges">
            <rect x="-1" y="-1" width={n + 2} height={n + 2} fill="#fff"/>
            {cells.map(([x, y]) => <rect key={`${x}.${y}`} x={x} y={y} width="1" height="1" fill="#0F172A"/>)}
            {finder(0, 0)}{finder(n - 7, 0)}{finder(0, n - 7)}
        </svg>
    );
}
