import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import PictureAsPdfRoundedIcon from '@mui/icons-material/PictureAsPdfRounded';
import TableChartRoundedIcon from '@mui/icons-material/TableChartRounded';
import {useLanguage} from '../../i18n/LanguageContext';
import {brand} from '../../theme';
import {BrowserFrame, SampleBadge} from './Frames';

/** Resumen para cocina: comensales por menú y, en cada menú, los acompañantes bajo su socio. */
export default function KitchenMock() {
    const {t} = useLanguage();
    const k = t.kitchen;
    const pill = (Icon, label) => (
        <Stack direction="row" spacing={0.5} sx={{alignItems: 'center', px: 1.1, py: 0.35, borderRadius: 99, border: '1px solid #e2e8f0', bgcolor: '#fff', fontSize: 11, fontWeight: 700, color: brand.slate}}>
            <Icon sx={{fontSize: 14, color: brand.redDeep}}/><span>{label}</span>
        </Stack>
    );
    return (
        <BrowserFrame sx={{position: 'relative'}}>
            <SampleBadge label={t.hero.sample}/>
            <Box sx={{p: 2.5, bgcolor: '#F8FAFC'}}>
                <Stack direction="row" sx={{alignItems: 'flex-end', justifyContent: 'space-between', mb: 2, mt: 1, gap: 1, flexWrap: 'wrap'}}>
                    <Box>
                        <Typography variant="h6" sx={{lineHeight: 1.2}}>{k.title}</Typography>
                        <Typography sx={{fontSize: 12, color: 'text.secondary'}}>{k.subtitle}</Typography>
                    </Box>
                    <Stack direction="row" spacing={0.75}>{pill(PictureAsPdfRoundedIcon, k.pdf)}{pill(TableChartRoundedIcon, k.csv)}</Stack>
                </Stack>
                <Box sx={{display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 1.25, mb: 1.5}}>
                    {k.menus.map((m, i) => (
                        <Box key={m.name} sx={{p: 1.5, borderRadius: 3, bgcolor: '#fff', border: '1px solid #e2e8f0', borderTop: `3px solid ${[brand.orangeDeep, brand.orange, brand.redDeep][i]}`, minWidth: 0}}>
                            <Typography noWrap sx={{fontSize: 12, fontWeight: 700}}>{m.name}</Typography>
                            <Typography sx={{fontSize: 28, fontWeight: 800, letterSpacing: '-0.03em', lineHeight: 1.2}}>{m.count}</Typography>
                            <Typography sx={{fontSize: 10, color: 'text.secondary', lineHeight: 1.3}}>{m.detail}</Typography>
                        </Box>
                    ))}
                </Box>
                <Box sx={{p: 1.75, borderRadius: 3, bgcolor: '#fff', border: '1px solid #e2e8f0'}}>
                    <Typography sx={{fontSize: 13, fontWeight: 700, mb: 0.75}}>{k.listTitle}</Typography>
                    <Box component="ul" sx={{m: 0, pl: 2.25}}>
                        {k.diners.map((d) => (
                            <Box component="li" key={d.name} sx={{fontSize: 12.5, py: 0.2}}>
                                {d.name}
                                {d.guests.length > 0 && (
                                    <Box component="ul" sx={{m: 0, pl: 2.25, listStyleType: 'circle', color: 'text.secondary', fontStyle: 'italic'}}>
                                        {d.guests.map((g) => <Box component="li" key={g} sx={{fontSize: 12}}>{g}</Box>)}
                                    </Box>
                                )}
                            </Box>
                        ))}
                    </Box>
                </Box>
            </Box>
        </BrowserFrame>
    );
}
