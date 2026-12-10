import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import CheckRoundedIcon from '@mui/icons-material/CheckRounded';
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded';
import {useLanguage} from '../i18n/LanguageContext';
import {demoHref} from '../config';
import {brand} from '../theme';
import DashboardMock from './mockups/DashboardMock';
import PhoneMock from './mockups/PhoneMock';

/** Portada: titular, llamadas a la acción y la aplicación (panel y móvil). */
export default function Hero() {
    const {t} = useLanguage();
    const h = t.hero;
    return (
        <Box component="header" sx={{position: 'relative', overflow: 'hidden', pt: {xs: 6, md: 10}, pb: {xs: 10, md: 14}}}>
            {/* Resplandor de fuego de fondo */}
            <Box aria-hidden sx={{
                position: 'absolute', inset: 0, pointerEvents: 'none',
                background: `radial-gradient(600px 380px at 85% 10%, rgba(255,152,0,0.20), transparent 70%),
                             radial-gradient(520px 360px at 65% 55%, rgba(244,67,54,0.14), transparent 70%),
                             radial-gradient(500px 300px at 0% 0%, rgba(26,35,58,0.06), transparent 70%)`,
            }}/>
            <Container maxWidth="lg" sx={{position: 'relative'}}>
                <Box sx={{display: 'grid', gridTemplateColumns: {xs: '1fr', md: '1fr 1.05fr'}, gap: {xs: 7, md: 6}, alignItems: 'center'}}>
                    <Box>
                        <Box sx={{
                            display: 'inline-flex', alignItems: 'center', gap: 1, px: 1.5, py: 0.6, mb: 3, borderRadius: 99,
                            bgcolor: '#fff', border: '1px solid', borderColor: 'divider', boxShadow: '0 4px 14px -8px rgba(15,23,42,0.25)',
                        }}>
                            <Box sx={{width: 8, height: 8, borderRadius: '50%', backgroundImage: brand.gradient}}/>
                            <Typography sx={{fontSize: 13, fontWeight: 600, color: 'text.secondary'}}>{h.eyebrow}</Typography>
                        </Box>
                        <Typography variant="h1" sx={{fontSize: {xs: '2.6rem', sm: '3.4rem', md: '4.1rem'}}}>
                            {h.titleStart}{' '}
                            <Box component="span" sx={{backgroundImage: brand.gradient, backgroundClip: 'text', WebkitBackgroundClip: 'text', color: 'transparent'}}>
                                {h.titleHighlight}
                            </Box>
                        </Typography>
                        <Typography sx={{mt: 3, fontSize: {xs: '1.1rem', md: '1.25rem'}, color: 'text.secondary', maxWidth: 560}}>
                            {h.subtitle}
                        </Typography>
                        <Stack direction={{xs: 'column', sm: 'row'}} spacing={1.5} sx={{mt: 4}}>
                            <Button variant="contained" size="large" href={demoHref(t.cta.subject)} endIcon={<ArrowForwardRoundedIcon/>}>
                                {h.primary}
                            </Button>
                            <Button variant="outlined" size="large" href="#features" color="inherit" sx={{borderColor: 'divider', bgcolor: '#fff'}}>
                                {h.secondary}
                            </Button>
                        </Stack>
                        <Stack component="ul" spacing={1} sx={{mt: 4, p: 0, listStyle: 'none'}}>
                            {h.points.map((point) => (
                                <Stack component="li" key={point} direction="row" spacing={1} sx={{alignItems: 'center'}}>
                                    <Box sx={{width: 22, height: 22, borderRadius: '50%', display: 'grid', placeItems: 'center', bgcolor: '#fff3e0', color: brand.orangeDeep}}>
                                        <CheckRoundedIcon sx={{fontSize: 15}}/>
                                    </Box>
                                    <Typography sx={{fontSize: 15, fontWeight: 500}}>{point}</Typography>
                                </Stack>
                            ))}
                        </Stack>
                    </Box>

                    <Box sx={{position: 'relative', pr: {xs: 0, sm: 6, md: 4}, pb: {xs: 0, sm: 10}}}>
                        <DashboardMock/>
                        <Box sx={{
                            display: {xs: 'none', sm: 'block'}, position: 'absolute', right: {sm: -8, md: -40}, bottom: {sm: -40, md: -70},
                            transform: 'rotate(4deg) scale(0.86)', transformOrigin: 'bottom right',
                        }}>
                            <PhoneMock/>
                        </Box>
                    </Box>
                </Box>
            </Container>
        </Box>
    );
}
