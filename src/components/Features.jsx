import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import GroupsRoundedIcon from '@mui/icons-material/GroupsRounded';
import AutorenewRoundedIcon from '@mui/icons-material/AutorenewRounded';
import ReceiptLongRoundedIcon from '@mui/icons-material/ReceiptLongRounded';
import RestaurantRoundedIcon from '@mui/icons-material/RestaurantRounded';
import EventSeatRoundedIcon from '@mui/icons-material/EventSeatRounded';
import AccountBalanceWalletRoundedIcon from '@mui/icons-material/AccountBalanceWalletRounded';
import StorefrontRoundedIcon from '@mui/icons-material/StorefrontRounded';
import ConfirmationNumberRoundedIcon from '@mui/icons-material/ConfirmationNumberRounded';
import AccountBalanceRoundedIcon from '@mui/icons-material/AccountBalanceRounded';
import QueryStatsRoundedIcon from '@mui/icons-material/QueryStatsRounded';
import QrCode2RoundedIcon from '@mui/icons-material/QrCode2Rounded';
import NotificationsActiveRoundedIcon from '@mui/icons-material/NotificationsActiveRounded';
import {useLanguage} from '../i18n/LanguageContext';
import {brand} from '../theme';
import Section, {SectionHeading} from './Section';
import Reveal from './Reveal';

const ICONS = {
    census: GroupsRoundedIcon,
    renewal: AutorenewRoundedIcon,
    fees: ReceiptLongRoundedIcon,
    events: RestaurantRoundedIcon,
    tickets: EventSeatRoundedIcon,
    wallet: AccountBalanceWalletRoundedIcon,
    store: StorefrontRoundedIcon,
    lottery: ConfirmationNumberRoundedIcon,
    banking: AccountBalanceRoundedIcon,
    budget: QueryStatsRoundedIcon,
    card: QrCode2RoundedIcon,
    notifications: NotificationsActiveRoundedIcon,
};

/** Rejilla con los módulos de la aplicación y, debajo, el resto de funciones. */
export default function Features() {
    const {t} = useLanguage();
    const f = t.features;
    return (
        <Section id="features" labelledBy="features-title">
            <SectionHeading id="features-title" eyebrow={f.eyebrow} title={f.title} subtitle={f.subtitle}/>
            <Box sx={{display: 'grid', gap: 2.5, gridTemplateColumns: {xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(3, 1fr)'}}}>
                {f.items.map((item, i) => {
                    const Icon = ICONS[item.key];
                    return (
                        <Reveal key={item.key} delay={(i % 3) * 80}>
                            <Box component="article" sx={{
                                height: '100%', p: 3, borderRadius: 4, bgcolor: '#fff', border: '1px solid', borderColor: 'divider',
                                transition: 'transform .25s ease, box-shadow .25s ease, border-color .25s ease',
                                '&:hover': {transform: 'translateY(-4px)', boxShadow: '0 24px 48px -28px rgba(15,23,42,0.35)', borderColor: 'rgba(255,87,34,0.35)'},
                            }}>
                                <Box sx={{
                                    width: 48, height: 48, borderRadius: 3, display: 'grid', placeItems: 'center', mb: 2,
                                    color: '#fff', backgroundImage: brand.gradient, boxShadow: '0 10px 20px -10px rgba(211,47,47,0.7)',
                                }}>
                                    <Icon/>
                                </Box>
                                <Typography variant="h6" component="h3" sx={{mb: 1}}>{item.title}</Typography>
                                <Typography sx={{color: 'text.secondary', fontSize: 15}}>{item.text}</Typography>
                            </Box>
                        </Reveal>
                    );
                })}
            </Box>
            <Stack direction={{xs: 'column', sm: 'row'}} spacing={2} sx={{mt: 5, alignItems: {sm: 'center'}, justifyContent: 'center'}}>
                <Typography sx={{fontWeight: 700, color: 'text.secondary', flexShrink: 0}}>{f.moreTitle}</Typography>
                <Box sx={{display: 'flex', flexWrap: 'wrap', gap: 1}}>
                    {f.more.map((label) => <Chip key={label} label={label} variant="outlined" sx={{bgcolor: '#fff'}}/>)}
                </Box>
            </Stack>
        </Section>
    );
}
