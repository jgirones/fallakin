import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import {useLanguage} from '../i18n/LanguageContext';
import {contactEmail} from '../config';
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
                        <Link href={`mailto:${contactEmail}`} sx={{display: 'block', color: 'rgba(255,255,255,0.82)'}}>{contactEmail}</Link>
                        <LanguageSwitch inverse sx={{mt: 2.5}}/>
                    </Box>
                </Box>
                <Typography sx={{mt: 6, pt: 3, borderTop: '1px solid rgba(255,255,255,0.1)', fontSize: 13, color: 'rgba(255,255,255,0.5)'}}>
                    © {year} Fallakin. {f.rights}
                </Typography>
            </Container>
        </Box>
    );
}
