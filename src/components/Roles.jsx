import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import AdminPanelSettingsRoundedIcon from '@mui/icons-material/AdminPanelSettingsRounded';
import AssignmentIndRoundedIcon from '@mui/icons-material/AssignmentIndRounded';
import SavingsRoundedIcon from '@mui/icons-material/SavingsRounded';
import CelebrationRoundedIcon from '@mui/icons-material/CelebrationRounded';
import ConfirmationNumberRoundedIcon from '@mui/icons-material/ConfirmationNumberRounded';
import PhoneIphoneRoundedIcon from '@mui/icons-material/PhoneIphoneRounded';
import {useLanguage} from '../i18n/LanguageContext';
import {brand} from '../theme';
import Section, {SectionHeading} from './Section';
import Reveal from './Reveal';

const ICONS = {
    admin: AdminPanelSettingsRoundedIcon,
    secretary: AssignmentIndRoundedIcon,
    treasury: SavingsRoundedIcon,
    events: CelebrationRoundedIcon,
    lottery: ConfirmationNumberRoundedIcon,
    member: PhoneIphoneRoundedIcon,
};

/** Qué ve cada cargo de la junta (y los socios). */
export default function Roles() {
    const {t} = useLanguage();
    const r = t.roles;
    return (
        <Section id="roles" labelledBy="roles-title" sx={{bgcolor: '#fff'}}>
            <SectionHeading id="roles-title" eyebrow={r.eyebrow} title={r.title} subtitle={r.subtitle}/>
            <Box sx={{display: 'grid', gap: 2, gridTemplateColumns: {xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(3, 1fr)'}}}>
                {r.items.map((item, i) => {
                    const Icon = ICONS[item.key];
                    return (
                        <Reveal key={item.key} delay={(i % 3) * 80}>
                            <Box sx={{display: 'flex', gap: 2, p: 2.5, borderRadius: 4, height: '100%', bgcolor: brand.paper, border: '1px solid', borderColor: 'divider'}}>
                                <Box sx={{width: 44, height: 44, flexShrink: 0, borderRadius: '50%', display: 'grid', placeItems: 'center', bgcolor: brand.navyDeep, color: brand.orange}}>
                                    <Icon/>
                                </Box>
                                <Box>
                                    <Typography variant="h6" component="h3" sx={{fontSize: 17}}>{item.title}</Typography>
                                    <Typography sx={{color: 'text.secondary', fontSize: 14.5, mt: 0.5}}>{item.text}</Typography>
                                </Box>
                            </Box>
                        </Reveal>
                    );
                })}
            </Box>
        </Section>
    );
}
