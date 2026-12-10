import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import {useLanguage} from '../i18n/LanguageContext';
import {DEMO_ANCHOR} from '../config';
import {brand} from '../theme';
import Logo from '../brand/Logo';
import {SECTIONS} from '../sections';
import LanguageSwitch from './LanguageSwitch';

/** Pie: logotipo, enlaces a las secciones, contacto e idioma. */
export default function Footer() {
    const {t} = useLanguage();
    const f = t.footer;
    const year = new Date().getFullYear();
    const heading = {fontSize: 13, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.5)', mb: 1.5};
    return (
        <Box component="footer" sx={{background: brand.night, color: '#fff', pt: 8, pb: 4}}>
            <Container maxWidth="lg">
                <Box sx={{display: 'grid', gap: 5, gridTemplateColumns: {xs: '1fr', md: '2fr 1fr 1fr'}}}>
                    <Box>
                        <Logo size={36} inverse/>
                        <Typography sx={{mt: 2, color: 'rgba(255,255,255,0.7)', maxWidth: 360}}>{f.tagline}</Typography>
                    </Box>
                    <Box>
                        <Typography component="h2" sx={heading}>{f.product}</Typography>
                        <Stack spacing={1}>
                            {SECTIONS.map((key) => (
                                <Link key={key} href={`#${key}`} sx={{color: 'rgba(255,255,255,0.82)'}}>{t.nav[key]}</Link>
                            ))}
                        </Stack>
                    </Box>
                    <Box>
                        <Typography component="h2" sx={heading}>{f.contact}</Typography>
                        <Typography sx={{color: 'rgba(255,255,255,0.72)', fontSize: 15, maxWidth: 280}}>{f.contactText}</Typography>
                        <Button variant="contained" href={DEMO_ANCHOR} sx={{mt: 2}}>{t.nav.demo}</Button>
                        <Box sx={{mt: 2.5}}><LanguageSwitch inverse/></Box>
                    </Box>
                </Box>
                <Typography sx={{mt: 6, pt: 3, borderTop: '1px solid rgba(255,255,255,0.1)', fontSize: 13, color: 'rgba(255,255,255,0.5)'}}>
                    © {year} Fallakin. {f.rights}
                </Typography>
            </Container>
        </Box>
    );
}
