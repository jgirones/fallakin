import {useState} from 'react';
import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Checkbox from '@mui/material/Checkbox';
import FormControlLabel from '@mui/material/FormControlLabel';
import FormHelperText from '@mui/material/FormHelperText';
import MenuItem from '@mui/material/MenuItem';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import CheckCircleRoundedIcon from '@mui/icons-material/CheckCircleRounded';
import SendRoundedIcon from '@mui/icons-material/SendRounded';
import {useLanguage} from '../i18n/LanguageContext';
import {sendDemoRequest} from './sendDemoRequest';
import {validate} from './validate';

const EMPTY = {name: '', email: '', phone: '', organization: '', members: '', message: '', consent: false, website: ''};

/**
 * Formulario «Solicita tu demo». Envía los datos a api/contact.php, que los manda por correo con PHPMailer; el
 * campo oculto `website` es una trampa para robots: si llega relleno, se da por enviado sin mandar nada.
 */
export default function ContactForm({send = sendDemoRequest}) {
    const {t, lang} = useLanguage();
    const f = t.form;
    const [values, setValues] = useState(EMPTY);
    const [errors, setErrors] = useState({});
    const [status, setStatus] = useState('idle'); // idle | sending | sent | error

    const set = (key) => (e) => {
        const value = key === 'consent' ? e.target.checked : e.target.value;
        setValues((v) => ({...v, [key]: value}));
        if (errors[key]) setErrors(({[key]: _gone, ...rest}) => rest);
    };

    const submit = async (e) => {
        e.preventDefault();
        const found = validate(values, f);
        setErrors(found);
        if (Object.keys(found).length) {
            document.getElementById(`demo-${Object.keys(found)[0]}`)?.focus();
            return;
        }
        if (values.website) {
            setStatus('sent');
            return;
        }

        setStatus('sending');
        try {
            await send({
                name: values.name.trim(),
                email: values.email.trim(),
                phone: values.phone.trim(),
                organization: values.organization.trim(),
                members: values.members,
                message: values.message.trim(),
                consent: true,
                language: lang,
            });
            setStatus('sent');
            setValues(EMPTY);
        } catch (error) {
            console.error(error);
            setStatus('error');
        }
    };

    if (status === 'sent') {
        return (
            <Box role="status" sx={{textAlign: 'center', py: {xs: 4, md: 6}}}>
                <CheckCircleRoundedIcon sx={{fontSize: 56, color: 'success.main'}}/>
                <Typography variant="h5" component="p" sx={{mt: 1.5}}>{f.successTitle}</Typography>
                <Typography sx={{mt: 1, color: 'text.secondary'}}>{f.successText}</Typography>
                <Button sx={{mt: 3}} onClick={() => setStatus('idle')}>{f.another}</Button>
            </Box>
        );
    }

    const field = (key, props = {}) => ({
        id: `demo-${key}`,
        name: key,
        label: f[key],
        value: values[key],
        onChange: set(key),
        error: Boolean(errors[key]),
        helperText: errors[key] || ' ',
        fullWidth: true,
        ...props,
    });

    return (
        <Box component="form" noValidate onSubmit={submit} aria-label={f.title}>
            <Typography variant="h5" component="h3" sx={{mb: 2.5}}>{f.title}</Typography>
            <Box sx={{display: 'grid', gridTemplateColumns: {xs: '1fr', sm: '1fr 1fr'}, columnGap: 2}}>
                <TextField {...field('name', {required: true, autoComplete: 'name'})}/>
                <TextField {...field('organization', {required: true, autoComplete: 'organization'})}/>
                <TextField {...field('email', {required: true, type: 'email', autoComplete: 'email'})}/>
                <TextField {...field('phone', {type: 'tel', autoComplete: 'tel'})}/>
                <TextField {...field('members', {required: true, select: true})} sx={{gridColumn: {sm: '1 / -1'}}}>
                    {f.membersOptions.map((option) => <MenuItem key={option.value} value={option.value}>{option.label}</MenuItem>)}
                </TextField>
                <TextField {...field('message', {multiline: true, minRows: 3})} sx={{gridColumn: {sm: '1 / -1'}}}/>
            </Box>

            {/* Trampa para robots: oculta a las personas y a los lectores de pantalla. */}
            <Box aria-hidden sx={{position: 'absolute', left: '-10000px', width: 1, height: 1, overflow: 'hidden'}}>
                <label htmlFor="demo-website">Website</label>
                <input id="demo-website" name="website" tabIndex={-1} autoComplete="off" value={values.website} onChange={set('website')}/>
            </Box>

            <FormControlLabel
                control={<Checkbox id="demo-consent" checked={values.consent} onChange={set('consent')}/>}
                label={<Typography sx={{fontSize: 14, color: 'text.secondary'}}>{f.consent}</Typography>}
                sx={{alignItems: 'flex-start', mr: 0, '& .MuiCheckbox-root': {pt: 0.25}}}
            />
            <FormHelperText error sx={{minHeight: 20, ml: 4}}>{errors.consent || ' '}</FormHelperText>

            {status === 'error' && <Alert severity="error" sx={{mb: 2}}>{f.error}</Alert>}

            <Stack direction="row" sx={{justifyContent: 'flex-end'}}>
                <Button type="submit" variant="contained" size="large" loading={status === 'sending'} loadingPosition="end"
                        endIcon={<SendRoundedIcon/>} sx={{width: {xs: '100%', sm: 'auto'}}}>
                    {status === 'sending' ? f.sending : f.submit}
                </Button>
            </Stack>
        </Box>
    );
}
