import {defineConfig} from 'vite';
import react from '@vitejs/plugin-react';

// En desarrollo, /api/* va al servidor de PHP de `npm run api` (php -S sobre la carpeta api/).
const apiProxy = {
    '/api': {target: 'http://127.0.0.1:8080', changeOrigin: true, rewrite: (path) => path.replace(/^\/api/, '')},
};

export default defineConfig({
    plugins: [react()],
    server: {proxy: apiProxy},
    preview: {proxy: apiProxy},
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
