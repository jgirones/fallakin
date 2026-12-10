import Box from '@mui/material/Box';
import GlobalStyles from '@mui/material/GlobalStyles';
import {brand} from './theme';
import NavBar from './components/NavBar';
import Hero from './components/Hero';
import Facts from './components/Facts';
import Features from './components/Features';
import Showcase from './components/Showcase';
import Roles from './components/Roles';
import AiSection from './components/AiSection';
import Steps from './components/Steps';
import Faq from './components/Faq';
import FinalCta from './components/FinalCta';
import Footer from './components/Footer';

/** Web comercial de Fallakin: una sola página con sus secciones. */
export default function App() {
    return (
        <>
            <GlobalStyles styles={{
                ':root': {'--fk-gradient': brand.gradient, '--fk-night': brand.night},
                html: {scrollBehavior: 'smooth'},
                '@media (prefers-reduced-motion: reduce)': {html: {scrollBehavior: 'auto'}},
                '::selection': {background: 'rgba(255,87,34,0.22)'},
            }}/>
            <Box id="top">
                <NavBar/>
                <main>
                    <Hero/>
                    <Facts/>
                    <Features/>
                    <Showcase/>
                    <Roles/>
                    <AiSection/>
                    <Steps/>
                    <Faq/>
                    <FinalCta/>
                </main>
                <Footer/>
            </Box>
        </>
    );
}
