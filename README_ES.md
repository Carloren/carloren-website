# Sitio Web de Carloren

Sitio web profesional de portafolio de actuación de voz para Carlos Lorenzo (Carloren), mostrando su extenso trabajo de doblaje en series, películas, documentales, locuciones y audiolibros.

## 🎯 Descripción General

Esta es una aplicación web estática de una sola página que presenta el portafolio profesional de actuación de voz de Carlos Lorenzo. Construida con tecnologías web modernas, el sitio cuenta con un diseño responsivo con soporte para tema oscuro/claro, capacidades de filtrado avanzadas, y una presentación limpia con estándares de la industria perfecta para mostrar trabajo de actuación de voz.

## 🛠️ Stack Tecnológico

### Frontend
- **React 18.2.0** - Biblioteca UI moderna para construir interfaces de usuario
- **Vite 8** - Herramienta de construcción rápida y servidor de desarrollo
- **React Router DOM 7.9.3** - Enrutamiento y navegación del lado del cliente
- **CSS3** - Estilos personalizados con variables CSS para temas

### Datos
- Todo el contenido del portafolio vive en [`frontend/src/data/doblajes.json`](frontend/src/data/doblajes.json) y se empaqueta en el build — no hay backend ni base de datos. Las imágenes/vídeos se alojan externamente (Cloudinary/YouTube) y se referencian por URL.

### DevOps y Despliegue
- **Netlify** - Hosting estático, construye y despliega automáticamente en cada push

## 🚀 Inicio Rápido

### Requisitos Previos
- Node.js (v18 o superior)

### Instalación

1. **Clonar el repositorio:**
   ```bash
   git clone https://github.com/Carloren/carloren-website.git
   cd carloren-website
   ```

2. **Configuración del Frontend:**
   ```bash
   cd frontend
   npm install
   npm run dev
   ```
   El sitio se ejecutará en http://localhost:5173

### Construcción de Producción
```bash
cd frontend
npm run build
npm run preview # para probar el build de producción en local
```

## 📁 Estructura del Proyecto

```
carloren-website/
├── 📄 README.md                    # Documentación del proyecto
├── 📄 netlify.toml                 # Configuración de despliegue en Netlify
│
└── ⚛️ frontend/                   # Aplicación React
    ├── 📄 package.json            # Dependencias y scripts del frontend
    ├── 📄 vite.config.js          # Configuración de construcción de Vite
    ├── 📄 index.html              # Punto de entrada HTML
    │
    ├── 📁 public/                 # Recursos públicos estáticos
    │   ├── 📄 _headers             # Configuración de headers de Netlify
    │   └── 📄 robots.txt            # Rastreadores: buscadores e IA que citan sí, entrenamiento de IA no
    │
    └── 📁 src/                    # Código fuente de React
        ├── 📄 main.jsx            # Punto de entrada de la aplicación
        ├── 📄 App.jsx             # Componente principal de la app con enrutamiento
        ├── 📄 index.css           # Estilos globales y variables CSS
        │
        ├── 📁 components/         # Componentes React reutilizables
        │   ├── 📄 Navbar.jsx      # Navegación con toggle de tema
        │   ├── 📄 Footer.jsx      # Pie de página del sitio
        │   ├── 📄 DubCard.jsx     # Tarjeta de proyecto de portafolio
        │   ├── 📄 BrandCarousel.jsx # Carrusel de logos de clientes/compañías (desplazamiento continuo)
        │   └── 📄 ScrollToTop.jsx # Funcionalidad de scroll automático
        │
        ├── 📁 pages/              # Componentes de páginas de ruta
        │   ├── 📄 Inicio.jsx      # Página de inicio (trabajos destacados)
        │   ├── 📄 Doblajes.jsx    # Portafolio completo con filtros
        │   ├── 📄 Contacto.jsx    # Página de información de contacto
        │   └── 📄 LegalPage.jsx   # Privacidad y cookies, y aviso legal
        │
        ├── 📁 data/               # Contenido del portafolio
        │   ├── 📄 doblajes.json   # Todos los trabajos de doblaje/locución
        │   └── 📄 profile.js      # Datos de contacto y perfiles públicos
        │
        ├── 📁 styles/             # Estilos específicos de componentes
        │   └── 📄 style.css       # Estilos adicionales
        │
        ├── 📁 utils/              # Funciones utilitarias
        │   └── 📄 translations.js # Helpers de idioma/traducción
        │
        └── 📁 assets/             # Recursos multimedia estáticos
            ├── 📁 images/         # Branding del sitio (logo, favicon)
            └── 📁 logos/          # Logos de marcas y compañías
```

## ✨ Características

### Funcionalidad Principal
- **Exhibición de Portafolio**: Navegar por trabajos de actuación de voz categorizados por tipo:
  - 📺 **Series** - Proyectos de doblaje de programas de TV
  - 🎬 **Películas** - Trabajo de doblaje de películas
  - 📚 **Documentales** - Narraciones de documentales
  - 🎤 **Locuciones** - Trabajo de voice-over y comerciales
  - 📖 **Audiolibros** - Narraciones de audiolibros
  - 🎮 **Videojuegos** - Trabajo de doblaje de videojuegos

### Experiencia de Usuario y Características
- 🌟 **Trabajos Destacados**: Proyectos importantes cuidadosamente seleccionados mostrados en la página principal
- 🌓 **Toggle de Tema**: Cambio fluido entre modo oscuro/claro con persistencia en localStorage
- 📱 **Diseño Responsivo**: Enfoque mobile-first asegurando visualización óptima en todos los dispositivos
- 🔍 **Filtrado Avanzado**: Filtrado del lado del cliente por categoría, año e importancia
- ⚡ **Rendimiento Optimizado**: Construcción potenciada por Vite, totalmente estática, sin llamadas a backend
- 🎨 **UI Profesional**: Diseño limpio y moderno que resalta el contenido del portafolio
- 🎯 **Navegación Intuitiva**: Interfaz amigable diseñada para directores de casting y profesionales de la industria

### Características Técnicas
- 🏢 **Integración de Marca**: Carrusel en desplazamiento continuo mostrando colaboración con redes y compañías importantes
- 🔄 **Filtrado en Tiempo Real**: Filtrado del lado del cliente con resultados instantáneos, sin peticiones de red
- 🗂️ **Gestión de Categorías**: Contenido organizado a través de múltiples disciplinas de actuación de voz

## 🛣️ Rutas de la Aplicación

| Ruta | Componente | Descripción |
|------|-----------|-------------|
| `/` | `Inicio.jsx` | Página de inicio con trabajos destacados/importantes |
| `/proyectos` | `Doblajes.jsx` | Portafolio completo, «Proyectos» (abre la pestaña Series) |
| `/proyectos/:categoria` | `Doblajes.jsx` | Una pestaña por categoría: `series`, `peliculas`, `documentales`, `locuciones`, `audiolibros`, `videojuegos` |
| `/contacto` | `Contacto.jsx` | Información de contacto y formulario |
| `/privacidad` | `LegalPage.jsx` | Privacidad y cookies (enlazada desde el pie y desde los vídeos de YouTube) |
| `/aviso-legal` | `LegalPage.jsx` | Aviso legal: titular, propiedad intelectual y condiciones de uso, enlazado desde el pie |

Cada ruta existe también en inglés bajo `/en` (`/en`, `/en/proyectos/series`…): el idioma lo marca la URL ([`frontend/src/utils/locale.js`](frontend/src/utils/locale.js)), y el menú de idioma lleva a la misma página en el otro. Si se elige inglés, se recuerda: en una visita posterior a una URL en español se abre su versión en inglés. La página de trabajos antes era `/doblajes`: esas URL (y sus categorías) redirigen a `/proyectos` con un 301 (`WORKS_PATH` y `OLD_WORKS_PATH` en `categories.js`).

El título, la descripción y la URL de cada página están en [`frontend/src/utils/seo.js`](frontend/src/utils/seo.js), y las categorías en [`frontend/src/data/categories.js`](frontend/src/data/categories.js). En cada build, `frontend/plugins/prerenderPages.js` escribe el HTML propio de cada página en cada idioma con esas etiquetas (para que la vista previa al compartir un enlace por WhatsApp, LinkedIn, etc. sea la de esa página), el `_redirects` de Netlify y el `sitemap.xml`. La imagen de la vista previa de cada categoría la dibuja Cloudinary con sus primeras portadas en el orden de «Destacados» ([`shareImage.js`](frontend/src/utils/shareImage.js)), sobre la imagen `carloren_og_base` subida allí; el resto de páginas usan `page_logo.jpg`. Una categoría nueva solo hay que añadirla a `categories.js` y a las traducciones; una página nueva en `App.jsx`, también a `PAGE_PATHS` en `seo.js`.

Los buscadores y asistentes de IA (ChatGPT, Claude, Perplexity…) no ejecutan JavaScript, así que el build también escribe en cada página, desde los mismos datos ([`frontend/plugins/staticContent.js`](frontend/plugins/staticContent.js)):
- **Su contenido en HTML**, dentro de `#root`: presentación, «Sobre mí» y preguntas frecuentes, trabajos con personaje y año, y contacto. React lo sustituye al arrancar; con JavaScript nunca se ve (la clase `js` de `index.html` lo oculta antes de pintar).
- **Datos estructurados** (JSON-LD de schema.org): Carlos Lorenzo como persona, con sus perfiles (`sameAs`, también ElDoblaje.com), las preguntas frecuentes de la portada, y en cada categoría cada trabajo con su personaje y año.
- **[`/llms.txt`](https://carlorenvoice.com/llms.txt)**: resumen del sitio para asistentes de IA, con todos los trabajos y el contacto.

Los textos de «Sobre mí» y de las preguntas frecuentes de la portada (`about`) y los de las páginas legales (`privacy` y `legal`) están en `translations.js`, en los dos idiomas. Admiten `*Título*` (cursiva, para obras) y `[texto](/ruta o URL)` (enlace), y `{email}`, `{legalName}` y las rutas (`{worksPath}`, `{contactPath}`, `{privacyPath}`, `{legalPath}`) se rellenan solos ([`frontend/src/utils/richText.js`](frontend/src/utils/richText.js)). En «Sobre mí», «más de {works} trabajos» se calcula de `doblajes.json`, redondeado a la decena inferior ([`about.js`](frontend/src/utils/about.js)). La foto es `carloren_sobre_mi` en Cloudinary (subida sin metadatos), que la recorta alrededor de la cara: va a la izquierda del primer párrafo, en dos columnas en todos los tamaños, y ocupa el alto del párrafo (`object-fit: cover`). «Sobre mí» del menú lleva a esa sección (`/#sobre-mi`).

**Privacidad y cookies:** la web no usa cookies, ni analítica, ni publicidad, así que no necesita banner. Solo guarda en el navegador las preferencias que elige el visitante (`theme` al cambiar el tema y `language` al elegir inglés). Los vídeos de YouTube se cargan al pulsar reproducir, en modo de privacidad mejorada, y llevan un aviso con enlace a `/privacidad#youtube`, porque YouTube guarda datos en el navegador al reproducir. Si se añade algo que guarde datos (analítica, otro reproductor, un formulario…), hay que reflejarlo en la página de privacidad y quizá pedir consentimiento.

**Aviso legal:** nombre completo, email y web del titular (el nombre completo está en [`profile.js`](frontend/src/data/profile.js)), más propiedad intelectual y condiciones de uso. No lleva NIF ni dirección: la web es informativa y no vende nada. Las páginas con `noindex` en `seo.js` quedan fuera del sitemap.

El email, WhatsApp, Telegram y las redes sociales están en [`frontend/src/data/profile.js`](frontend/src/data/profile.js): de ahí los toman la página de contacto y todo lo anterior.

[`frontend/public/robots.txt`](frontend/public/robots.txt) deja entrar a los buscadores y a los asistentes de IA que buscan y citan fuentes (ChatGPT, Claude, Perplexity, Gemini…) y cierra el paso a los rastreadores que solo recogen contenido para entrenar IA (GPTBot, ClaudeBot, Common Crawl…), en línea con la cláusula PASAVE. `Google-Extended` está permitido a propósito: además de entrenar Gemini, decide si la app de Gemini puede usar la web para responder. Solo afecta a carlorenvoice.com: los audios y vídeos están en Cloudinary y YouTube.

## 📊 Añadir un trabajo nuevo

No hay base de datos ni API que actualizar. Edita [`frontend/src/data/doblajes.json`](frontend/src/data/doblajes.json) directamente y añade una entrada nueva:

```json
{
  "id": 163,
  "title": "Nombre del trabajo",
  "year": 2026,
  "month": 3,
  "category": "Series",
  "image": "https://res.cloudinary.com/.../imagen.jpg",
  "video": "",
  "mainCharacter": "Personaje (Actor original)",
  "important": 1
}
```

- `id`: el siguiente número libre (el `id` más alto actual + 1).
- `month` (opcional, 1–12): no se muestra; solo sirve para ordenar dentro del mismo año. El orden es año → mes → `id` (de más reciente a más antiguo), y los trabajos sin mes van detrás de los que lo tienen.
- `category`: debe coincidir exactamente con una de `Series`, `Películas`, `Documentales`, `Locuciones`, `Audiolibros`, `Videojuegos`.
- `image` / `video`: sube el archivo a Cloudinary (o enlaza un embed de YouTube) y pega aquí la URL resultante. `video` tiene prioridad visual sobre `image` cuando ambos están presentes. Sube la imagen en su tamaño original: la web pide a Cloudinary copias del ancho de cada tarjeta (`frontend/src/utils/images.js`).
- Audio o vídeo propio: si `video` es un archivo de Cloudinary (`https://res.cloudinary.com/.../video/upload/....mp4` o `.mp3`), se reproduce con el reproductor de la web (un clic, pausa real, ±10 s, vertical entero). Súbelo con `node scripts/cloudinary.mjs upload <archivo|url> --type video` (el audio también se sube como `video`). El audio se sirve con el volumen normalizado y en el mejor formato para cada navegador.
- `poster` (opcional): imagen de portada del vídeo o audio; si no hay, se usa `image` (en los audiolibros, su banner). Para usar un fotograma del propio vídeo de Cloudinary: `https://res.cloudinary.com/<cloud>/video/upload/so_10,h_480,c_limit,q_auto,f_auto/<public_id>.jpg` (`so_10` = segundo 10).
- `important`: `1` si quieres que aparezca en la home, `0` si no.
- Comprobación: `npm run build` (y `npm run dev`, en la terminal y sobre la página) revisa el archivo y, si algo está mal (falta un campo o hay uno mal escrito, `id` repetido, categoría o mes no válidos, imagen local que no existe, vídeo de YouTube que no está en formato `https://www.youtube.com/embed/<id>`…), el build se para y dice qué ficha corregir (`frontend/plugins/validateWorks.js`).

Haz commit y push — Netlify reconstruye automáticamente.

## 🎨 Estilos y Temas

### Propiedades Personalizadas CSS
La aplicación usa propiedades personalizadas CSS para el cambio de temas:

**Tema Claro:**
- Colores primarios con alto contraste
- Apariencia limpia y profesional

**Tema Oscuro:**
- Fondos oscuros con texto claro
- Reducción de fatiga visual para visualización nocturna

### Breakpoints Responsivos
- **Móvil**: < 768px
- **Tablet**: 768px - 1024px
- **Escritorio**: > 1024px

## 🚀 Despliegue

El sitio es un build estático desplegado en **Netlify**:
- Comando de construcción: `cd frontend && npm ci && npm run build`
- Directorio de publicación: `frontend/dist`
- Se despliega automáticamente en cada push (configurado en `netlify.toml`)
- Las rutas y la página 404 las sirve el archivo `_redirects` que genera el build

### Entorno
- **Node.js**: versión 22 (especificado en `netlify.toml`)

## 🤝 Contribuyendo

¡Damos la bienvenida a las contribuciones para mejorar el Sitio Web de Carloren! Por favor sigue estas directrices:

### Empezando
1. **Fork** el repositorio a tu cuenta de GitHub
2. **Clona** tu fork localmente: `git clone https://github.com/tuusuario/carloren-website.git`
3. **Crea** una rama de característica: `git checkout -b feature/nombre-de-tu-caracteristica`

### Flujo de Trabajo de Desarrollo
1. Realiza tus cambios siguiendo el estilo de código existente
2. Prueba tus cambios exhaustivamente
3. Actualiza la documentación si es necesario
4. **Confirma** tus cambios: `git commit -am 'Add: descripción breve de tu característica'`
5. **Empuja** a tu rama: `git push origin feature/nombre-de-tu-caracteristica`
6. **Envía** un Pull Request con una descripción clara de tus cambios

### Directrices de Estilo de Código
- Usa indentación consistente (2 espacios para JavaScript/CSS)
- Sigue las mejores prácticas de React y patrones de hooks
- Escribe mensajes de commit descriptivos
- Incluye comentarios para lógica compleja

## 📄 Licencia

Este proyecto es software propietario propiedad de Carlos Lorenzo (Carloren). Todos los derechos reservados. Ninguna parte de este software puede ser reproducida, distribuida, o transmitida sin permiso escrito explícito del propietario.

## 📞 Contacto y Soporte

**Consultas Profesionales**: Visita la página [/contacto](frontend/src/pages/Contacto.jsx) en el sitio web

**Soporte Técnico**: Para problemas técnicos o preguntas sobre la implementación de este proyecto

**Redes Sociales**: Conéctate con Carlos Lorenzo a través de los enlaces proporcionados en el sitio web

---

*Creado con ❤️ para mostrar talento de actuación de voz de clase mundial* • **Actualizado Agosto 2026**
