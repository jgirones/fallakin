import {useState} from 'react';
import Button from '@mui/material/Button';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import TranslateRoundedIcon from '@mui/icons-material/TranslateRounded';
import CheckRoundedIcon from '@mui/icons-material/CheckRounded';
import KeyboardArrowDownRoundedIcon from '@mui/icons-material/KeyboardArrowDownRounded';
import {useLanguage} from '../i18n/LanguageContext';
import {languages} from '../i18n/languages';

const htmlLang = (code) => (code === 'va' ? 'ca-ES-valencia' : code);

/** Selector de idioma: botón con el idioma actual («Castellano», «Valencià») y menú con todos. */
export default function LanguageSwitch({inverse = false, sx}) {
    const {lang, setLang, t} = useLanguage();
    const [anchor, setAnchor] = useState(null);
    const current = languages.find((l) => l.code === lang);

    return (
        <>
            <Button
                aria-label={`${t.nav.language}: ${current.label}`} aria-haspopup="menu" aria-expanded={Boolean(anchor)}
                onClick={(e) => setAnchor(e.currentTarget)} color="inherit"
                startIcon={<TranslateRoundedIcon sx={{fontSize: 18}}/>} endIcon={<KeyboardArrowDownRoundedIcon/>}
                sx={{
                    px: 1.75, fontWeight: 600, borderRadius: 99, whiteSpace: 'nowrap',
                    color: inverse ? 'rgba(255,255,255,0.86)' : 'text.primary',
                    bgcolor: inverse ? 'rgba(255,255,255,0.08)' : 'rgba(17,24,39,0.05)',
                    '&:hover': {bgcolor: inverse ? 'rgba(255,255,255,0.14)' : 'rgba(17,24,39,0.09)'},
                    ...sx,
                }}
            >
                <span lang={htmlLang(lang)}>{current.label}</span>
            </Button>
            <Menu anchorEl={anchor} open={Boolean(anchor)} onClose={() => setAnchor(null)}
                  slotProps={{paper: {sx: {mt: 1, minWidth: 190, borderRadius: 3}}}}>
                {languages.map((l) => (
                    <MenuItem key={l.code} selected={l.code === lang} lang={htmlLang(l.code)}
                              onClick={() => {
                                  setLang(l.code);
                                  setAnchor(null);
                              }}>
                        <ListItemText>{l.label}</ListItemText>
                        {l.code === lang && <ListItemIcon sx={{minWidth: 0, ml: 2, color: 'primary.main'}}><CheckRoundedIcon fontSize="small"/></ListItemIcon>}
                    </MenuItem>
                ))}
            </Menu>
        </>
    );
}
