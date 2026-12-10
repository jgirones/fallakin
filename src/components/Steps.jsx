import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import {useLanguage} from '../i18n/LanguageContext';
import {brand} from '../theme';
import Section, {SectionHeading} from './Section';
import Reveal from './Reveal';

/** Cómo se empieza, en tres pasos numerados. */
export default function Steps() {
    const {t} = useLanguage();
    const s = t.steps;
    return (
        <Section id="steps" labelledBy="steps-title">
            <SectionHeading id="steps-title" eyebrow={s.eyebrow} title={s.title}/>
            <Box component="ol" sx={{m: 0, p: 0, listStyle: 'none', display: 'grid', gap: 3, gridTemplateColumns: {xs: '1fr', md: 'repeat(3, 1fr)'}}}>
                {s.items.map((item, i) => (
                    <Reveal key={item.title} delay={i * 100}>
                        <Box component="li" sx={{p: 3.5, borderRadius: 4, bgcolor: '#fff', border: '1px solid', borderColor: 'divider', height: '100%'}}>
                            <Box aria-hidden sx={{
                                width: 44, height: 44, mb: 2.5, borderRadius: '50%', display: 'grid', placeItems: 'center',
                                color: '#fff', fontWeight: 800, fontSize: 18, backgroundImage: brand.gradient,
                                boxShadow: '0 10px 20px -10px rgba(211,47,47,0.7)',
                            }}>
                                {i + 1}
                            </Box>
                            <Typography variant="h5" component="h3" sx={{mb: 1}}>{item.title}</Typography>
                            <Typography sx={{color: 'text.secondary'}}>{item.text}</Typography>
                        </Box>
                    </Reveal>
                ))}
            </Box>
        </Section>
    );
}
