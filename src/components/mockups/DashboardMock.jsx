import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import TrendingUpRoundedIcon from '@mui/icons-material/TrendingUpRounded';
import EventRoundedIcon from '@mui/icons-material/EventRounded';
import {useLanguage} from '../../i18n/LanguageContext';
import {brand} from '../../theme';
import {BrowserFrame, SampleBadge} from './Frames';

const INCOME = [62, 48, 70, 84, 58, 92];
const SPEND = [40, 52, 46, 60, 66, 54];

/** Panel principal de la aplicación, con cifras de ejemplo. */
export default function DashboardMock() {
    const {t} = useLanguage();
    const d = t.dashboard;
    return (
        <BrowserFrame sx={{position: 'relative'}}>
            <SampleBadge label={t.hero.sample}/>
            <Box sx={{p: {xs: 2, sm: 2.5}, bgcolor: '#F8FAFC'}}>
                <Typography variant="caption" sx={{color: 'text.secondary', fontWeight: 600}}>{d.season}</Typography>
                <Typography variant="h6" sx={{mb: 2, lineHeight: 1.2}}>{d.title}</Typography>

                <Box sx={{display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 1.25, mb: 1.5}}>
                    {d.kpis.map((k) => (
                        <Box key={k.label} sx={{p: 1.5, borderRadius: 3, bgcolor: '#fff', border: '1px solid #e2e8f0', minWidth: 0}}>
                            <Typography noWrap sx={{fontSize: 11, color: 'text.secondary', fontWeight: 600}}>{k.label}</Typography>
                            <Typography sx={{fontSize: {xs: 18, sm: 22}, fontWeight: 800, letterSpacing: '-0.03em', my: 0.25}}>{k.value}</Typography>
                            <Stack direction="row" spacing={0.5} sx={{alignItems: 'center', color: '#16a34a'}}>
                                <TrendingUpRoundedIcon sx={{fontSize: 14}}/>
                                <Typography noWrap sx={{fontSize: 10.5, fontWeight: 600}}>{k.trend}</Typography>
                            </Stack>
                        </Box>
                    ))}
                </Box>

                <Box sx={{display: 'grid', gridTemplateColumns: {xs: '1fr', sm: '1.35fr 1fr'}, gap: 1.25}}>
                    <Box sx={{p: 1.5, borderRadius: 3, bgcolor: '#fff', border: '1px solid #e2e8f0'}}>
                        <Typography sx={{fontSize: 12, fontWeight: 700, mb: 1}}>{d.chartTitle}</Typography>
                        <Box sx={{display: 'flex', alignItems: 'flex-end', gap: 1.2, height: 96}}>
                            {INCOME.map((v, i) => (
                                <Box key={d.months[i]} sx={{flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 0.5}}>
                                    <Box sx={{display: 'flex', alignItems: 'flex-end', gap: '3px', height: 78}}>
                                        <Box sx={{width: 8, height: `${v}%`, borderRadius: 4, backgroundImage: brand.gradient}}/>
                                        <Box sx={{width: 8, height: `${SPEND[i]}%`, borderRadius: 4, bgcolor: brand.navy, opacity: 0.85}}/>
                                    </Box>
                                    <Typography sx={{fontSize: 9.5, color: 'text.secondary'}}>{d.months[i]}</Typography>
                                </Box>
                            ))}
                        </Box>
                    </Box>
                    <Box sx={{p: 1.5, borderRadius: 3, bgcolor: '#fff', border: '1px solid #e2e8f0', display: {xs: 'none', sm: 'block'}}}>
                        <Typography sx={{fontSize: 12, fontWeight: 700, mb: 1}}>{d.nextTitle}</Typography>
                        <Stack spacing={1}>
                            {d.events.map((e) => (
                                <Stack key={e.name} direction="row" spacing={1} sx={{alignItems: 'center'}}>
                                    <Box sx={{width: 30, height: 30, borderRadius: 2, display: 'grid', placeItems: 'center', bgcolor: '#fff3e0', color: brand.orangeDeep, flexShrink: 0}}>
                                        <EventRoundedIcon sx={{fontSize: 17}}/>
                                    </Box>
                                    <Box sx={{minWidth: 0}}>
                                        <Typography noWrap sx={{fontSize: 11.5, fontWeight: 700}}>{e.name}</Typography>
                                        <Typography noWrap sx={{fontSize: 10.5, color: 'text.secondary'}}>{e.date} · {e.info}</Typography>
                                    </Box>
                                </Stack>
                            ))}
                        </Stack>
                    </Box>
                </Box>
            </Box>
        </BrowserFrame>
    );
}
