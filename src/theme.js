import {alpha, createTheme} from '@mui/material/styles';
import {colors} from './brand/marks';

/**
 * Colores de marca, sacados del logotipo: las dos llamas (naranja y roja), la base azul marino y el fondo y los
 * textos del rótulo.
 */
export const brand = {
    ...colors,
    /** Fuego: de la llama roja a la naranja. */
    gradient: `linear-gradient(120deg, ${colors.redDeep} 0%, ${colors.red} 30%, ${colors.orangeDeep} 65%, ${colors.orange} 100%)`,
    /** Azul marino de la base, para las secciones oscuras. */
    night: `linear-gradient(160deg, ${colors.navy} 0%, ${colors.navyDeep} 100%)`,
};

const theme = createTheme({
    palette: {
        mode: 'light',
        primary: {main: colors.orangeDeep, dark: '#E64A19', light: colors.orange, contrastText: '#fff'},
        secondary: {main: colors.redDeep, light: colors.red, contrastText: '#fff'},
        warning: {main: colors.orange},
        error: {main: colors.redDeep},
        background: {default: colors.paper, paper: '#ffffff'},
        text: {primary: colors.ink, secondary: colors.slate},
        divider: alpha(colors.ink, 0.08),
    },
    shape: {borderRadius: 14},
    typography: {
        // La misma letra que el rótulo del logotipo.
        fontFamily: "'Inter Variable', 'Inter', 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
        h1: {fontWeight: 800, letterSpacing: '-0.04em', lineHeight: 1.05},
        h2: {fontWeight: 800, letterSpacing: '-0.035em', lineHeight: 1.1},
        h3: {fontWeight: 700, letterSpacing: '-0.025em'},
        h4: {fontWeight: 700, letterSpacing: '-0.02em'},
        h5: {fontWeight: 700, letterSpacing: '-0.01em'},
        h6: {fontWeight: 700},
        overline: {fontWeight: 700, letterSpacing: '0.16em'},
        button: {textTransform: 'none', fontWeight: 600},
    },
    components: {
        MuiButton: {
            defaultProps: {disableElevation: true},
            styleOverrides: {
                root: {borderRadius: 999, paddingInline: 22},
                sizeLarge: {paddingBlock: 12, paddingInline: 28, fontSize: '1rem'},
                containedPrimary: {
                    backgroundImage: brand.gradient,
                    boxShadow: `0 12px 30px -12px ${alpha(colors.redDeep, 0.65)}`,
                    '&:hover': {backgroundImage: brand.gradient, filter: 'brightness(1.06)'},
                },
            },
        },
        MuiPaper: {styleOverrides: {root: {backgroundImage: 'none'}}},
        MuiChip: {styleOverrides: {root: {fontWeight: 600}}},
        MuiLink: {defaultProps: {underline: 'hover'}},
    },
});

export default theme;
