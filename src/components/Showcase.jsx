import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import CheckCircleRoundedIcon from '@mui/icons-material/CheckCircleRounded';
import {useLanguage} from '../i18n/LanguageContext';
import {brand} from '../theme';
import Section, {SectionHeading} from './Section';
import Reveal from './Reveal';
import KitchenMock from './mockups/KitchenMock';
import PhoneMock from './mockups/PhoneMock';
import BudgetMock from './mockups/BudgetMock';

/** Texto y lista de ventajas de un bloque destacado. */
function ShowcaseText({id, block, inverse}) {
    return (
        <Box>
            <SectionHeading id={id} align="left" eyebrow={block.eyebrow} title={block.title} subtitle={block.text} inverse={inverse}/>
            <Stack component="ul" spacing={1.5} sx={{m: 0, mt: -3, p: 0, listStyle: 'none'}}>
                {block.points.map((point) => (
                    <Stack component="li" key={point} direction="row" spacing={1.25} sx={{alignItems: 'flex-start'}}>
                        <CheckCircleRoundedIcon sx={{color: brand.orangeDeep, mt: '2px'}}/>
                        <Typography sx={{fontSize: 16, color: inverse ? 'rgba(255,255,255,0.86)' : 'text.primary'}}>{point}</Typography>
                    </Stack>
                ))}
            </Stack>
        </Box>
    );
}

/** Bloque a dos columnas: texto a un lado y la maqueta al otro (alternando). */
function ShowcaseRow({id, block, visual, reverse = false, dark = false}) {
    return (
        <Section id={id} dark={dark} labelledBy={`${id}-title`} sx={dark ? undefined : {bgcolor: reverse ? '#fff' : 'transparent'}}>
            <Box sx={{display: 'grid', gridTemplateColumns: {xs: '1fr', md: '1fr 1fr'}, gap: {xs: 6, md: 8}, alignItems: 'center'}}>
                <Box sx={{order: {md: reverse ? 2 : 1}}}>
                    <ShowcaseText id={`${id}-title`} block={block} inverse={dark}/>
                </Box>
                <Reveal sx={{order: {md: reverse ? 1 : 2}}}>{visual}</Reveal>
            </Box>
        </Section>
    );
}

/** Eventos, portal del socio y tesorería, cada uno con su maqueta. */
export default function Showcase() {
    const {t} = useLanguage();
    const s = t.showcase;
    return (
        <>
            <ShowcaseRow id="events" block={s.events} visual={<KitchenMock/>} reverse/>
            <ShowcaseRow id="portal" block={s.portal} dark visual={(
                <Box sx={{display: 'flex', justifyContent: 'center', gap: 3, alignItems: 'flex-start'}}>
                    <PhoneMock/>
                    <PhoneMock variant="card" sx={{display: {xs: 'none', sm: 'block'}, mt: 6}}/>
                </Box>
            )}/>
            <ShowcaseRow id="treasury" block={s.treasury} visual={<BudgetMock/>} reverse/>
        </>
    );
}
