import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import AutoAwesomeRoundedIcon from '@mui/icons-material/AutoAwesomeRounded';
import CheckRoundedIcon from '@mui/icons-material/CheckRounded';
import {useLanguage} from '../i18n/LanguageContext';
import {brand} from '../theme';
import Section, {SectionHeading} from './Section';
import Reveal from './Reveal';

/** Bocadillo de la conversación con el asistente. */
function Bubble({who, children, mine = false}) {
    return (
        <Box sx={{display: 'flex', flexDirection: 'column', alignItems: mine ? 'flex-end' : 'flex-start'}}>
            <Typography sx={{fontSize: 11.5, fontWeight: 700, color: 'rgba(255,255,255,0.55)', mb: 0.5, mx: 1}}>{who}</Typography>
            <Box sx={{
                maxWidth: '88%', px: 2, py: 1.5, borderRadius: 4, fontSize: 15, lineHeight: 1.5,
                ...(mine
                    ? {backgroundImage: brand.gradient, color: '#fff', borderBottomRightRadius: 6}
                    : {bgcolor: 'rgba(255,255,255,0.08)', color: '#fff', border: '1px solid rgba(255,255,255,0.12)', borderBottomLeftRadius: 6}),
            }}>
                {children}
            </Box>
        </Box>
    );
}

/** Consultas en lenguaje natural con un asistente de IA conectado por MCP. */
export default function AiSection() {
    const {t} = useLanguage();
    const a = t.ai;
    return (
        <Section id="ai" dark labelledBy="ai-title">
            <Box aria-hidden sx={{position: 'absolute', top: -120, right: -80, width: 420, height: 420, borderRadius: '50%', backgroundImage: brand.gradient, opacity: 0.16, filter: 'blur(60px)'}}/>
            <Box sx={{display: 'grid', gridTemplateColumns: {xs: '1fr', md: '1fr 1fr'}, gap: {xs: 6, md: 8}, alignItems: 'center'}}>
                <Box>
                    <SectionHeading id="ai-title" align="left" inverse eyebrow={a.eyebrow} title={a.title} subtitle={a.text}/>
                    <Stack component="ul" spacing={1.25} sx={{m: 0, mt: -3, p: 0, listStyle: 'none'}}>
                        {a.points.map((point) => (
                            <Stack component="li" key={point} direction="row" spacing={1.25} sx={{alignItems: 'center'}}>
                                <CheckRoundedIcon sx={{color: brand.orange}}/>
                                <Typography sx={{color: 'rgba(255,255,255,0.86)'}}>{point}</Typography>
                            </Stack>
                        ))}
                    </Stack>
                </Box>
                <Reveal>
                    <Box sx={{p: {xs: 2, sm: 3}, borderRadius: 5, bgcolor: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.1)', backdropFilter: 'blur(6px)'}}>
                        <Stack direction="row" spacing={1} sx={{alignItems: 'center', mb: 2.5}}>
                            <AutoAwesomeRoundedIcon sx={{color: brand.orange}}/>
                            <Typography sx={{fontWeight: 700}}>{a.assistant}</Typography>
                        </Stack>
                        <Stack spacing={2}>
                            <Bubble who={a.you} mine>{a.question}</Bubble>
                            <Bubble who={a.assistant}>{a.answer}</Bubble>
                        </Stack>
                    </Box>
                </Reveal>
            </Box>
        </Section>
    );
}
