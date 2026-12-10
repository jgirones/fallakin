import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import {useLanguage} from '../i18n/LanguageContext';
import {brand} from '../theme';

/** Franja oscura con lo esencial: pagos, remesas, códigos QR e idiomas. */
export default function Facts() {
    const {t} = useLanguage();
    return (
        <Box sx={{background: brand.night, color: '#fff', py: {xs: 4, md: 5}}}>
            <Container maxWidth="lg">
                <Box component="ul" sx={{
                    m: 0, p: 0, listStyle: 'none', display: 'grid', gap: {xs: 3, md: 2},
                    gridTemplateColumns: {xs: 'repeat(2, 1fr)', md: 'repeat(4, 1fr)'},
                }}>
                    {t.facts.map((f) => (
                        <Box component="li" key={f.title} sx={{textAlign: 'center'}}>
                            <Typography sx={{
                                fontSize: {xs: '1.6rem', md: '2rem'}, fontWeight: 800, letterSpacing: '-0.03em',
                                backgroundImage: brand.gradient, backgroundClip: 'text', WebkitBackgroundClip: 'text', color: 'transparent',
                            }}>
                                {f.title}
                            </Typography>
                            <Typography sx={{fontSize: 14, color: 'rgba(255,255,255,0.72)'}}>{f.text}</Typography>
                        </Box>
                    ))}
                </Box>
            </Container>
        </Box>
    );
}
