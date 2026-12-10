import {useState} from 'react';
import Accordion from '@mui/material/Accordion';
import AccordionDetails from '@mui/material/AccordionDetails';
import AccordionSummary from '@mui/material/AccordionSummary';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import AddRoundedIcon from '@mui/icons-material/AddRounded';
import {useLanguage} from '../i18n/LanguageContext';
import Section, {SectionHeading} from './Section';

/** Preguntas frecuentes en acordeón (una abierta cada vez). */
export default function Faq() {
    const {t} = useLanguage();
    const f = t.faq;
    const [open, setOpen] = useState(0);
    return (
        <Section id="faq" labelledBy="faq-title" sx={{bgcolor: '#fff'}}>
            <SectionHeading id="faq-title" eyebrow={f.eyebrow} title={f.title}/>
            <Box sx={{maxWidth: 820, mx: 'auto'}}>
                {f.items.map((item, i) => (
                    <Accordion key={item.q} disableGutters elevation={0} expanded={open === i} onChange={(_e, isOpen) => setOpen(isOpen ? i : -1)} sx={{
                        bgcolor: 'transparent', borderBottom: '1px solid', borderColor: 'divider', '&::before': {display: 'none'},
                    }}>
                        <AccordionSummary expandIcon={<AddRoundedIcon/>} sx={{
                            px: 0, py: 1, '& .MuiAccordionSummary-expandIconWrapper.Mui-expanded': {transform: 'rotate(45deg)'},
                        }}>
                            <Typography component="h3" sx={{fontWeight: 700, fontSize: {xs: 16.5, md: 18}}}>{item.q}</Typography>
                        </AccordionSummary>
                        <AccordionDetails sx={{px: 0, pt: 0, pb: 2.5}}>
                            <Typography sx={{color: 'text.secondary', fontSize: 16}}>{item.a}</Typography>
                        </AccordionDetails>
                    </Accordion>
                ))}
            </Box>
        </Section>
    );
}
