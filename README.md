# Fallakin · Web comercial

Web estática que presenta **Fallakin**, la aplicación de gestión para fallas y asociaciones:
socios, cuotas, eventos, entradas, lotería, monedero, tienda y tesorería, con un portal para cada socio.

Una sola página en **castellano y valencià**, con un formulario «Solicita tu demo» que llega por correo
(PHP + PHPMailer). El menú de idioma está en la cabecera, el menú móvil y el pie; recuerda la elección y, la
primera vez, usa el idioma del navegador.

## Tecnología

- [Node.js](https://nodejs.org) ≥ 20.19
- [React 19](https://react.dev) + [Vite 8](https://vite.dev)
- [Material UI 9](https://mui.com) con los iconos de `@mui/icons-material`
- Letra Inter (`@fontsource-variable/inter`, servida desde la propia web, sin CDN)
- [Vitest](https://vitest.dev) + Testing Library para las pruebas
- Formulario de contacto: PHP ≥ 8.1, [PHPMailer](https://github.com/PHPMailer/PHPMailer) con
  [Composer](https://getcomposer.org) y PHPUnit para sus pruebas

## Puesta en marcha

```bash
npm install
npm run dev       # servidor de desarrollo en http://localhost:5173
npm run build     # web estática en dist/
npm run preview   # sirve dist/ para revisarla
npm run lint
npm test
```

Para probar el formulario en local hace falta PHP y su configuración (ver más abajo):

```bash
cd api && composer install && cp config.example.php config.php && cd ..
npm run api       # PHP en http://127.0.0.1:8080; Vite le pasa las peticiones a /api
npm run test:api  # pruebas de PHPUnit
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
  contact/              Formulario «Solicita tu demo»: validación y envío
  config.js             Dirección a la que se envía el formulario
api/
  contact.php           Recibe el formulario y manda el correo
  src/                  Validación, mensaje, PHPMailer y límite de envíos por IP
  tests/                Pruebas de PHPUnit
  config.example.php    Plantilla de la configuración (destinatarios y SMTP)
```

## Cambiar los textos

Todo el contenido está en `src/i18n/es.js` y `src/i18n/va.js`. Los dos ficheros deben tener exactamente las
mismas claves: una prueba lo comprueba. Para añadir otro idioma, crea su fichero y regístralo en
`src/i18n/languages.js`.

## Formulario de demo

El formulario manda los datos en JSON a `/api/contact.php`, que los valida otra vez y envía un correo (texto y
HTML) con PHPMailer. Al responder a ese correo se contesta directamente a quien pidió la demo.

Para configurarlo, copia `api/config.example.php` como `api/config.php` y rellena:

- `mail.to`: uno o varios correos donde se reciben las solicitudes.
- `mail.from`: remitente; mejor una dirección del dominio del servidor SMTP, para que no acabe en spam.
- `mail.smtp`: servidor, puerto, cifrado (`tls`, `ssl` o `none`), usuario y contraseña. Con `host` vacío usa
  `mail()` de PHP.
- `rate_limit`: envíos por IP permitidos (por defecto 5 por hora).
- `allowed_origins`: solo si la web y el PHP están en dominios distintos.

`config.php` no se sube al repositorio. También se puede guardar fuera de la carpeta pública e indicar su ruta en
la variable de entorno `FALLAKIN_CONTACT_CONFIG`.

Además del límite por IP, hay un campo oculto que solo rellenan los robots: esas solicitudes se dan por enviadas
sin mandar nada. Si el PHP está en otra dirección, compila con `VITE_CONTACT_FORM_URL=https://… npm run build`.

## Publicar

`npm run build` deja en `dist/` la web estática. En un alojamiento con PHP (Apache):

1. Sube el contenido de `dist/` a la raíz de la web.
2. Sube la carpeta `api/` a `/api`, después de ejecutar dentro `composer install --no-dev` (incluye `vendor/`).
3. Crea `api/config.php` en el servidor.

El `.htaccess` de `api/` solo deja servir `contact.php`; en Nginx hay que configurar lo mismo (denegar todo
`/api` salvo `contact.php`), para que `config.php` y `vendor/` no sean accesibles. La web puede ir también en
un alojamiento estático (Netlify, Cloudflare Pages…) con el PHP en otro servidor: usa entonces
`VITE_CONTACT_FORM_URL` y `allowed_origins`. Si se publica en una subcarpeta, ajusta `base` en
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
