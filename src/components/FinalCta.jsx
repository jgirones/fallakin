import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import CheckRoundedIcon from '@mui/icons-material/CheckRounded';
import {useLanguage} from '../i18n/LanguageContext';
import {brand} from '../theme';
import {LogoMark} from '../brand/Logo';
import ContactForm from '../contact/ContactForm';

/** Llamada final: sobre el degradado de fuego, por qué pedir la demo y el formulario para pedirla. */
export default function FinalCta() {
    const {t} = useLanguage();
    const c = t.cta;
    return (
        <Box component="section" id="contact" aria-labelledby="contact-title" sx={{py: {xs: 8, md: 12}, scrollMarginTop: 72}}>
            <Container maxWidth="lg">
                <Box sx={{
                    position: 'relative', overflow: 'hidden', borderRadius: {xs: '28px', md: '48px'}, p: {xs: 2, sm: 4, md: 6},
                    color: '#fff', backgroundImage: brand.gradient,
                }}>
                    <Box aria-hidden sx={{position: 'absolute', inset: 0, background: 'radial-gradient(700px 300px at 20% -20%, rgba(255,255,255,0.35), transparent 70%)'}}/>
                    <Box sx={{position: 'relative', display: 'grid', gridTemplateColumns: {xs: '1fr', md: '0.9fr 1.1fr'}, gap: {xs: 4, md: 6}, alignItems: 'center'}}>
                        <Box sx={{px: {xs: 1.5, sm: 0}, pt: {xs: 2, sm: 0}}}>
                            <Box sx={{display: 'inline-grid', placeItems: 'center', bgcolor: brand.paper, borderRadius: '30%', p: 1, mb: 3, boxShadow: '0 16px 30px -14px rgba(15,23,42,0.6)'}}>
                                <LogoMark size={44}/>
                            </Box>
                            <Typography id="contact-title" variant="h2" sx={{fontSize: {xs: '2rem', md: '2.75rem'}}}>{c.title}</Typography>
                            <Typography sx={{mt: 2, fontSize: {xs: '1.05rem', md: '1.15rem'}, opacity: 0.92}}>{c.text}</Typography>
                            <Stack component="ul" spacing={1.25} sx={{m: 0, mt: 3, p: 0, listStyle: 'none'}}>
                                {c.points.map((point) => (
                                    <Stack component="li" key={point} direction="row" spacing={1.25} sx={{alignItems: 'center'}}>
                                        <Box sx={{width: 24, height: 24, borderRadius: '50%', display: 'grid', placeItems: 'center', bgcolor: 'rgba(255,255,255,0.22)'}}>
                                            <CheckRoundedIcon sx={{fontSize: 16}}/>
                                        </Box>
                                        <Typography sx={{fontWeight: 600}}>{point}</Typography>
                                    </Stack>
                                ))}
                            </Stack>
                        </Box>
                        <Paper elevation={0} sx={{p: {xs: 2.5, sm: 4}, borderRadius: '20px', color: 'text.primary', boxShadow: '0 30px 60px -30px rgba(15,23,42,0.6)'}}>
                            <ContactForm/>
                        </Paper>
                    </Box>
                </Box>
            </Container>
        </Box>
    );
}
