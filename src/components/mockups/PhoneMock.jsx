import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import NotificationsActiveRoundedIcon from '@mui/icons-material/NotificationsActiveRounded';
import RestaurantRoundedIcon from '@mui/icons-material/RestaurantRounded';
import EventSeatRoundedIcon from '@mui/icons-material/EventSeatRounded';
import ReceiptLongRoundedIcon from '@mui/icons-material/ReceiptLongRounded';
import StorefrontRoundedIcon from '@mui/icons-material/StorefrontRounded';
import CheckCircleRoundedIcon from '@mui/icons-material/CheckCircleRounded';
import HomeRoundedIcon from '@mui/icons-material/HomeRounded';
import AccountBalanceWalletRoundedIcon from '@mui/icons-material/AccountBalanceWalletRounded';
import QrCode2RoundedIcon from '@mui/icons-material/QrCode2Rounded';
import PersonRoundedIcon from '@mui/icons-material/PersonRounded';
import {useLanguage} from '../../i18n/LanguageContext';
import {brand} from '../../theme';
import {LogoMark} from '../../brand/Logo';
import {FakeQr, PhoneFrame} from './Frames';

const SECTION_ICONS = [RestaurantRoundedIcon, EventSeatRoundedIcon, ReceiptLongRoundedIcon, StorefrontRoundedIcon];

const TABS = [HomeRoundedIcon, AccountBalanceWalletRoundedIcon, QrCode2RoundedIcon, PersonRoundedIcon];

/** Barra de pestañas al pie del portal. */
function TabBar({active}) {
    return (
        <Stack direction="row" sx={{
            position: 'absolute', left: 0, right: 0, bottom: 0, justifyContent: 'space-around', py: 1.25, pb: 1.75,
            bgcolor: '#fff', borderTop: '1px solid #e2e8f0',
        }}>
            {TABS.map((Icon, i) => <Icon key={i} sx={{fontSize: 22, color: i === active ? brand.orangeDeep : '#94a3b8'}}/>)}
        </Stack>
    );
}

/** Portal del socio en el móvil: monedero, aviso de pago, accesos y carné. `variant="card"` enseña el carné. */
export default function PhoneMock({variant = 'home', sx}) {
    const {t} = useLanguage();
    const p = t.phone;

    if (variant === 'card') {
        return (
            <PhoneFrame sx={sx}>
                <Box sx={{pt: 6, px: 2, pb: 3}}>
                    <Typography sx={{fontSize: 18, fontWeight: 800, mb: 2}}>{p.cardTitle}</Typography>
                    <Box sx={{borderRadius: 4, p: 2, color: '#fff', background: brand.night, position: 'relative', overflow: 'hidden'}}>
                        <Box sx={{position: 'absolute', inset: 'auto -40px -60px auto', width: 160, height: 160, borderRadius: '50%', backgroundImage: brand.gradient, opacity: 0.35, filter: 'blur(10px)'}}/>
                        <Stack direction="row" spacing={1} sx={{alignItems: 'center', mb: 2}}>
                            <Box sx={{bgcolor: '#F8FAFC', borderRadius: 1.5, p: 0.3, display: 'grid'}}><LogoMark size={22}/></Box>
                            <Typography sx={{fontWeight: 700, fontSize: 14}}>Fallakin</Typography>
                        </Stack>
                        <Typography sx={{fontWeight: 700, fontSize: 16}}>{p.cardName}</Typography>
                        <Typography sx={{fontSize: 12, opacity: 0.7}}>{p.cardSeason}</Typography>
                        <Box sx={{mt: 2, display: 'grid', placeItems: 'center', bgcolor: '#fff', borderRadius: 3, p: 1.5}}>
                            <FakeQr size={150}/>
                        </Box>
                    </Box>
                </Box>
                <TabBar active={2}/>
            </PhoneFrame>
        );
    }

    return (
        <PhoneFrame sx={sx}>
            <Box sx={{pt: 5.5, px: 1.75, pb: 2}}>
                <Stack direction="row" sx={{alignItems: 'center', justifyContent: 'space-between', mb: 1.5}}>
                    <Typography sx={{fontSize: 17, fontWeight: 800}}>{p.greeting}</Typography>
                    <Box sx={{position: 'relative', color: brand.slate}}>
                        <NotificationsActiveRoundedIcon sx={{fontSize: 21}}/>
                        <Box sx={{position: 'absolute', top: 0, right: 0, width: 8, height: 8, borderRadius: '50%', bgcolor: brand.red}}/>
                    </Box>
                </Stack>

                <Box sx={{borderRadius: 4, p: 1.75, color: '#fff', backgroundImage: brand.gradient, mb: 1.25}}>
                    <Typography sx={{fontSize: 11.5, opacity: 0.9, fontWeight: 600}}>{p.balanceLabel}</Typography>
                    <Stack direction="row" sx={{alignItems: 'flex-end', justifyContent: 'space-between'}}>
                        <Typography sx={{fontSize: 26, fontWeight: 800, letterSpacing: '-0.03em'}}>{p.balance}</Typography>
                        <Box sx={{px: 1.25, py: 0.4, borderRadius: 99, bgcolor: 'rgba(255,255,255,0.22)', fontSize: 11.5, fontWeight: 700}}>{p.topUp}</Box>
                    </Stack>
                </Box>

                <Box sx={{borderRadius: 3, p: 1.25, mb: 1.25, bgcolor: '#fff7ed', border: '1px solid #fed7aa'}}>
                    <Typography sx={{fontSize: 11.5, lineHeight: 1.35, mb: 0.75}}>{p.notice}</Typography>
                    <Box sx={{display: 'inline-block', px: 1.5, py: 0.35, borderRadius: 99, bgcolor: brand.orangeDeep, color: '#fff', fontSize: 11.5, fontWeight: 700}}>{p.pay}</Box>
                </Box>

                <Box sx={{display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 0.75, mb: 1.25}}>
                    {p.sections.map((label, i) => {
                        const Icon = SECTION_ICONS[i];
                        return (
                            <Box key={label} sx={{textAlign: 'center', p: 0.75, borderRadius: 3, bgcolor: '#fff', border: '1px solid #e2e8f0', minWidth: 0}}>
                                <Icon sx={{fontSize: 20, color: i % 2 ? brand.redDeep : brand.orangeDeep}}/>
                                <Typography noWrap sx={{fontSize: 9.5, fontWeight: 600}}>{label}</Typography>
                            </Box>
                        );
                    })}
                </Box>

                <Box sx={{borderRadius: 3, p: 1.25, bgcolor: '#fff', border: '1px solid #e2e8f0', display: 'flex', gap: 1.25, alignItems: 'center'}}>
                    <Box sx={{flex: 1, minWidth: 0}}>
                        <Typography noWrap sx={{fontSize: 12.5, fontWeight: 700}}>{p.upcoming}</Typography>
                        <Stack direction="row" spacing={0.5} sx={{alignItems: 'center', color: '#16a34a'}}>
                            <CheckCircleRoundedIcon sx={{fontSize: 13}}/>
                            <Typography noWrap sx={{fontSize: 10.5, fontWeight: 600}}>{p.upcomingInfo}</Typography>
                        </Stack>
                    </Box>
                    <FakeQr size={44}/>
                </Box>
            </Box>
            <TabBar active={0}/>
        </PhoneFrame>
    );
}
