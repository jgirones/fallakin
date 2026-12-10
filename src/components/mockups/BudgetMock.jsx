import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import ShowChartRoundedIcon from '@mui/icons-material/ShowChartRounded';
import {useLanguage} from '../../i18n/LanguageContext';
import {brand} from '../../theme';
import {BrowserFrame, SampleBadge} from './Frames';

const fmt = (lang, n) => new Intl.NumberFormat(lang === 'va' ? 'ca-ES' : 'es-ES', {maximumFractionDigits: 0, useGrouping: 'always'}).format(n);

/** Presupuesto frente a lo ejecutado por partida, con la previsión de tesorería. */
export default function BudgetMock() {
    const {t, lang} = useLanguage();
    const b = t.budget;
    const max = Math.max(...b.lines.map((l) => l.budget));
    return (
        <BrowserFrame sx={{position: 'relative'}}>
            <SampleBadge label={t.hero.sample}/>
            <Box sx={{p: 2.5, bgcolor: '#F8FAFC'}}>
                <Typography variant="h6" sx={{lineHeight: 1.2, mt: 1}}>{b.title}</Typography>
                <Typography sx={{fontSize: 12, color: 'text.secondary', mb: 1.5}}>{b.subtitle}</Typography>
                <Stack direction="row" spacing={2} sx={{mb: 1.5}}>
                    {[[brand.navy, b.budgetLabel], [null, b.actualLabel]].map(([c, label]) => (
                        <Stack key={label} direction="row" spacing={0.75} sx={{alignItems: 'center'}}>
                            <Box sx={{width: 12, height: 8, borderRadius: 1, ...(c ? {bgcolor: c, opacity: 0.18} : {backgroundImage: brand.gradient})}}/>
                            <Typography sx={{fontSize: 11.5, fontWeight: 600, color: 'text.secondary'}}>{label}</Typography>
                        </Stack>
                    ))}
                </Stack>
                <Stack spacing={1.25} sx={{p: 1.75, borderRadius: 3, bgcolor: '#fff', border: '1px solid #e2e8f0'}}>
                    {b.lines.map((l) => (
                        <Box key={l.name}>
                            <Stack direction="row" sx={{justifyContent: 'space-between', mb: 0.4}}>
                                <Typography sx={{fontSize: 12, fontWeight: 700}}>{l.name}</Typography>
                                <Typography sx={{fontSize: 11.5, color: 'text.secondary'}}>
                                    {fmt(lang, l.actual)} € / {fmt(lang, l.budget)} €
                                </Typography>
                            </Stack>
                            <Box sx={{position: 'relative', height: 10, borderRadius: 99, bgcolor: 'rgba(26,35,58,0.08)', width: `${(l.budget / max) * 100}%`}}>
                                <Box sx={{position: 'absolute', inset: 0, width: `${(l.actual / l.budget) * 100}%`, borderRadius: 99, backgroundImage: brand.gradient}}/>
                            </Box>
                        </Box>
                    ))}
                </Stack>
                <Stack direction="row" spacing={1} sx={{mt: 1.5, alignItems: 'center', p: 1.25, borderRadius: 3, bgcolor: '#ecfdf5', border: '1px solid #a7f3d0'}}>
                    <ShowChartRoundedIcon sx={{color: '#059669'}}/>
                    <Typography sx={{fontSize: 12.5, fontWeight: 600, flex: 1}}>{b.forecast}</Typography>
                    <Typography sx={{fontSize: 14, fontWeight: 800, color: '#047857'}}>{b.forecastValue}</Typography>
                </Stack>
            </Box>
        </BrowserFrame>
    );
}
