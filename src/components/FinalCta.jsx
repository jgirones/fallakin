import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import Link from '@mui/material/Link';
import Typography from '@mui/material/Typography';
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded';
import {useLanguage} from '../i18n/LanguageContext';
import {contactEmail, demoHref} from '../config';
import {brand} from '../theme';
import {LogoMark} from '../brand/Logo';

/** Llamada final a pedir una demo, sobre el degradado de fuego. */
export default function FinalCta() {
    const {t} = useLanguage();
    const c = t.cta;
    return (
        <Box component="section" id="contact" aria-labelledby="contact-title" sx={{py: {xs: 8, md: 12}, scrollMarginTop: 72}}>
            <Container maxWidth="lg">
                <Box sx={{
                    position: 'relative', overflow: 'hidden', borderRadius: {xs: 5, md: 8}, px: {xs: 3, md: 8}, py: {xs: 6, md: 9},
                    textAlign: 'center', color: '#fff', backgroundImage: brand.gradient,
                }}>
                    <Box aria-hidden sx={{position: 'absolute', inset: 0, background: 'radial-gradient(700px 300px at 50% -20%, rgba(255,255,255,0.35), transparent 70%)'}}/>
                    <Box sx={{position: 'relative'}}>
                        <Box sx={{display: 'inline-grid', placeItems: 'center', bgcolor: brand.paper, borderRadius: '30%', p: 1, mb: 3, boxShadow: '0 16px 30px -14px rgba(15,23,42,0.6)'}}>
                            <LogoMark size={48}/>
                        </Box>
                        <Typography id="contact-title" variant="h2" sx={{fontSize: {xs: '2rem', md: '3rem'}, maxWidth: 760, mx: 'auto'}}>{c.title}</Typography>
                        <Typography sx={{mt: 2, fontSize: {xs: '1.05rem', md: '1.2rem'}, opacity: 0.92, maxWidth: 620, mx: 'auto'}}>{c.text}</Typography>
                        <Button size="large" variant="contained" color="inherit" href={demoHref(c.subject)} endIcon={<ArrowForwardRoundedIcon/>} sx={{
                            mt: 4, bgcolor: brand.navyDeep, color: '#fff', '&:hover': {bgcolor: brand.navy},
                        }}>
                            {c.button}
                        </Button>
                        <Typography sx={{mt: 2, fontSize: 14.5, opacity: 0.92}}>
                            {c.or}{' '}
                            <Link href={`mailto:${contactEmail}`} sx={{color: '#fff', fontWeight: 700}}>{contactEmail}</Link>
                        </Typography>
                    </Box>
                </Box>
            </Container>
        </Box>
    );
}
