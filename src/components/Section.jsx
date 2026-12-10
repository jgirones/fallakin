import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';

/** Encabezado de sección: antetítulo, título y entradilla, centrados o a la izquierda. */
export function SectionHeading({eyebrow, title, subtitle, align = 'center', inverse = false, id}) {
    return (
        <Box sx={{textAlign: align, maxWidth: align === 'center' ? 760 : 'none', mx: align === 'center' ? 'auto' : 0, mb: {xs: 5, md: 7}}}>
            {eyebrow && (
                <Typography variant="overline" component="p" sx={{
                    display: 'inline-block', backgroundImage: 'var(--fk-gradient)', backgroundClip: 'text',
                    WebkitBackgroundClip: 'text', color: 'transparent', mb: 1.5,
                }}>
                    {eyebrow}
                </Typography>
            )}
            <Typography id={id} variant="h2" component="h2" sx={{fontSize: {xs: '2rem', md: '2.9rem'}, color: inverse ? '#fff' : 'text.primary'}}>
                {title}
            </Typography>
            {subtitle && (
                <Typography sx={{mt: 2, fontSize: {xs: '1.05rem', md: '1.15rem'}, color: inverse ? 'rgba(255,255,255,0.72)' : 'text.secondary'}}>
                    {subtitle}
                </Typography>
            )}
        </Box>
    );
}

/** Sección a ancho completo con su contenedor; `dark` usa el azul marino del logotipo. */
export default function Section({id, children, dark = false, sx, labelledBy}) {
    return (
        <Box component="section" id={id} aria-labelledby={labelledBy} sx={{
            py: {xs: 9, md: 14}, scrollMarginTop: 72, position: 'relative', overflow: 'hidden',
            ...(dark && {background: 'var(--fk-night)', color: '#fff'}),
            ...sx,
        }}>
            <Container maxWidth="lg" sx={{position: 'relative'}}>{children}</Container>
        </Box>
    );
}
