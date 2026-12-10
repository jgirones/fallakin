import {defineConfig} from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
    plugins: [react()],
    build: {
        rolldownOptions: {
            output: {
                // React y MUI cambian poco: en su propio fichero, el navegador los conserva en caché entre versiones.
                codeSplitting: {
                    groups: [
                        {name: 'react', test: /node_modules[\\/](react|react-dom|scheduler)[\\/]/},
                        {name: 'mui', test: /node_modules[\\/](@mui|@emotion)[\\/]/},
                    ],
                },
            },
        },
    },
    test: {
        environment: 'jsdom',
        setupFiles: ['./src/test/setup.js'],
        css: false,
    },
});
