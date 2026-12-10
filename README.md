# Fallakin · Web comercial

Web estática que presenta **Fallakin**, la aplicación de gestión para fallas y asociaciones:
socios, cuotas, eventos, entradas, lotería, monedero, tienda y tesorería, con un portal para cada socio.

Una sola página en **castellano y valencià** (menú de idioma en la cabecera, el menú móvil y el pie; recuerda la elección y, la
primera vez, usa el idioma del navegador).

## Tecnología

- [Node.js](https://nodejs.org) ≥ 20.19
- [React 19](https://react.dev) + [Vite 8](https://vite.dev)
- [Material UI 9](https://mui.com) con los iconos de `@mui/icons-material`
- Letra Inter (`@fontsource-variable/inter`, servida desde la propia web, sin CDN)
- [Vitest](https://vitest.dev) + Testing Library para las pruebas

## Puesta en marcha

```bash
npm install
npm run dev       # servidor de desarrollo en http://localhost:5173
npm run build     # web estática en dist/
npm run preview   # sirve dist/ para revisarla
npm run lint
npm test
```

## Estructura

```
public/                 Logotipo (logo.svg), favicon, iconos, manifiesto e imagen para redes (og-image.png)
src/
  brand/                Logotipo: piezas del símbolo (marks.js) y componentes Logo y LogoMark
  theme.js              Tema de MUI con los colores del logotipo (llamas naranja y roja, azul marino)
  i18n/                 Textos: es.js y va.js (mismas claves), idiomas y contexto
  components/           Secciones de la página (cabecera, portada, funciones, eventos, portal, tesorería,
                        roles, IA, cómo empezar, preguntas, contacto y pie)
  components/mockups/   Maquetas de la aplicación (panel, móvil, resumen para cocina, presupuesto) con datos de ejemplo
  config.js             Correo de contacto
```

## Cambiar los textos

Todo el contenido está en `src/i18n/es.js` y `src/i18n/va.js`. Los dos ficheros deben tener exactamente las
mismas claves: una prueba lo comprueba. Para añadir otro idioma, crea su fichero y regístralo en
`src/i18n/languages.js`.

## Correo de contacto

Los botones «Pide una demo» abren un correo a la dirección de `src/config.js`. Se puede cambiar al compilar sin
tocar el código:

```bash
VITE_CONTACT_EMAIL=demo@tudominio.com npm run build
```

## Publicar

`npm run build` deja en `dist/` una web estática que se puede servir desde cualquier alojamiento (Netlify,
Vercel, Cloudflare Pages, GitHub Pages, un Nginx…). Si se publica en una subcarpeta, ajusta `base` en
`vite.config.js` y las rutas absolutas de `index.html` y `public/site.webmanifest`.

## Colores de marca

Sacados de `public/logo.svg`:

| Uso                 | Color                 |
|---------------------|-----------------------|
| Llama naranja       | `#FF9800` → `#FF5722` |
| Llama roja          | `#F44336` → `#D32F2F` |
| Base azul marino    | `#1A233A` → `#0F172A` |
| Fondo               | `#F8FAFC`             |
| Texto               | `#111827` / `#374151` |
