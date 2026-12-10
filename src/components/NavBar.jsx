import {useEffect, useState} from 'react';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import Drawer from '@mui/material/Drawer';
import IconButton from '@mui/material/IconButton';
import List from '@mui/material/List';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemText from '@mui/material/ListItemText';
import Stack from '@mui/material/Stack';
import Toolbar from '@mui/material/Toolbar';
import {alpha} from '@mui/material/styles';
import MenuRoundedIcon from '@mui/icons-material/MenuRounded';
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';
import Logo from '../brand/Logo';
import {useLanguage} from '../i18n/LanguageContext';
import {SECTIONS} from '../sections';
import LanguageSwitch from './LanguageSwitch';
import {DEMO_ANCHOR} from '../config';

/** Cabecera fija: logotipo, secciones, idioma y llamada a la acción; en el móvil, menú lateral. */
export default function NavBar() {
    const {t} = useLanguage();
    const [open, setOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 8);
        onScroll();
        window.addEventListener('scroll', onScroll, {passive: true});
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    return (
        <AppBar position="sticky" elevation={0} color="transparent" sx={{
            backdropFilter: 'saturate(180%) blur(14px)',
            bgcolor: (th) => alpha(th.palette.background.default, scrolled ? 0.86 : 0.6),
            borderBottom: (th) => `1px solid ${scrolled ? th.palette.divider : 'transparent'}`,
            transition: 'border-color .2s, background-color .2s',
        }}>
            <Container maxWidth="lg">
                <Toolbar disableGutters sx={{minHeight: {xs: 64, md: 72}, gap: 2}}>
                    <Box component="a" href="#top" aria-label="Fallakin" sx={{display: 'flex', textDecoration: 'none'}}>
                        <Logo size={34}/>
                    </Box>
                    <Stack component="nav" direction="row" spacing={0.5} sx={{display: {xs: 'none', md: 'flex'}, mx: 'auto'}}>
                        {SECTIONS.map((key) => (
                            <Button key={key} href={`#${key}`} color="inherit" sx={{color: 'text.secondary', '&:hover': {color: 'text.primary'}}}>
                                {t.nav[key]}
                            </Button>
                        ))}
                    </Stack>
                    <Stack direction="row" spacing={1.5} sx={{alignItems: 'center', ml: {xs: 'auto', md: 0}}}>
                        <LanguageSwitch sx={{display: {xs: 'none', sm: 'inline-flex'}}}/>
                        <Button variant="contained" href={DEMO_ANCHOR} sx={{display: {xs: 'none', sm: 'inline-flex'}}}>
                            {t.nav.demo}
                        </Button>
                        <IconButton aria-label={t.nav.menu} onClick={() => setOpen(true)} sx={{display: {md: 'none'}}}>
                            <MenuRoundedIcon/>
                        </IconButton>
                    </Stack>
                </Toolbar>
            </Container>

            <Drawer anchor="right" open={open} onClose={() => setOpen(false)} slotProps={{paper: {sx: {width: 290, p: 2}}}}>
                <Stack direction="row" sx={{alignItems: 'center', justifyContent: 'space-between', mb: 2}}>
                    <Logo size={30}/>
                    <IconButton aria-label={t.nav.close} onClick={() => setOpen(false)}><CloseRoundedIcon/></IconButton>
                </Stack>
                <List component="nav">
                    {SECTIONS.map((key) => (
                        <ListItemButton key={key} component="a" href={`#${key}`} onClick={() => setOpen(false)} sx={{borderRadius: 2}}>
                            <ListItemText primary={t.nav[key]} slotProps={{primary: {sx: {fontWeight: 600}}}}/>
                        </ListItemButton>
                    ))}
                </List>
                <LanguageSwitch sx={{my: 2, alignSelf: 'flex-start'}}/>
                <Button variant="contained" size="large" href={DEMO_ANCHOR} onClick={() => setOpen(false)}>{t.nav.demo}</Button>
            </Drawer>
        </AppBar>
    );
}
