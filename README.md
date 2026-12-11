<div align="center">

# Portfolio — Isaac Acevedo · Desarrollador Web Full-Stack

**Desarrollador Web Full-Stack · Analista en Sistemas**
Vue 3 · TypeScript · ASP.NET Core · SQL Server / PostgreSQL

<a href="https://isaacjesusacevedo.github.io/Portfolio/">
  <img src="https://img.shields.io/badge/Ver%20sitio-2563EB?style=for-the-badge&logo=googlechrome&logoColor=white" alt="Ver sitio" />
</a>
<a href="https://isaacjesusacevedo.github.io/Portfolio/sistema-industrial.html">
  <img src="https://img.shields.io/badge/Caso%20de%20estudio-F59E0B?style=for-the-badge&logoColor=black" alt="Caso de estudio de Sistema Industrial" />
</a>
<a href="https://www.linkedin.com/in/isaac-acevedo-9a41a4282/">
  <img src="https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white" alt="LinkedIn" />
</a>

<img src="media/proyectos/portfolio.webp" alt="Captura del portfolio con la identidad visual Navy Blue" width="820" />

</div>

## Sobre este proyecto

Es mi portfolio personal. Lo hice desde cero para mostrar mis proyectos, mi experiencia y mi forma de trabajar,
con la identidad visual de **Navy Blue**, mi marca de sistemas web para PyMEs.

El proyecto principal es **Sistema Industrial**: una app web que reemplazó las planillas de Excel de la producción
semanal de una planta y se usa todos los días desde 2023. Tiene su propio [caso de estudio](https://isaacjesusacevedo.github.io/Portfolio/sistema-industrial.html).

## Stack

| Capa | Tecnología |
| --- | --- |
| Estructura | HTML5 semántico |
| Estilos | CSS3 propio (variables, Grid, Flexbox) + Bootstrap 5.3.3 (grilla, navbar, formulario) |
| Lógica | JavaScript sin framework ni build |
| Formulario | EmailJS |
| Tipografías | Montserrat (títulos) + Inter (texto), Google Fonts |
| Hosting | GitHub Pages |

## Funcionalidades

- **Tema oscuro por defecto y tema claro**, persistente en `localStorage`. La primera vez respeta `prefers-color-scheme` y se aplica antes de pintar, sin parpadeo.
- **Español e inglés**: versión en inglés en `/en/` con selector ES/EN en la barra de navegación, `hreflang` en cada página y en el `sitemap.xml`. Los textos del formulario y del lightbox se toman de `<html lang>`.
- **Caso de estudio** de Sistema Industrial con galería y lightbox accesible (`<dialog>`, teclado, flechas y ESC).
- **Formulario de contacto** con validación en tiempo real, mensajes de estado accesibles y envío real con EmailJS.
- **SEO**: meta description, canonical, Open Graph y Twitter Card con imagen 1200x630, JSON-LD (`Person` y `SoftwareApplication`), `sitemap.xml` y `404.html`.
- **Accesibilidad**: un solo `h1` por página, foco visible en ámbar, skip link, `aria-*` en el menú, el tema, el lightbox y el formulario, y contraste AA en los dos temas.
- **Rendimiento**: imágenes WebP con `width`/`height` y `loading="lazy"`, scripts con `defer`, fuentes sin bloquear el render y respaldo con métricas ajustadas para evitar saltos de layout.
- **Movimiento reducido**: las animaciones se desactivan con `prefers-reduced-motion`.

## Estructura

```text
Portfolio/
├── index.html                  # Página principal
├── sistema-industrial.html     # Caso de estudio de Sistema Industrial
├── en/                         # Versión en inglés (index.html y sistema-industrial.html)
├── 404.html                    # Página de error (GitHub Pages), con link a la versión en inglés
├── site.webmanifest            # Manifest (theme_color #04060C)
├── sitemap.xml · robots.txt
├── css/
│   ├── base/                   # global.css (tokens Navy Blue, reset, a11y, toasts) y main.css (índice)
│   ├── components/             # buttons, cards, tags (chips), lightbox
│   ├── layout/                 # navbar, section, footer
│   ├── pages/                  # hero, about, experience, skills, projects, navyblue, contact, case-study
│   └── vendor/                 # bootstrap.min.css 5.3.3
├── js/
│   ├── theme.js                # Tema, navbar, aparición al hacer scroll, año del footer
│   ├── form.js                 # Validación y envío con EmailJS
│   ├── toast.js                # Notificaciones no bloqueantes (aria-live)
│   ├── lightbox.js             # Lightbox accesible del caso de estudio
│   └── vendor/                 # bootstrap.bundle.min.js 5.3.3
├── media/
│   ├── brand/                  # Logos de Navy Blue y Sistema Industrial (color y negativo)
│   ├── favicon/                # svg, ico, png 32, apple-touch-icon, 192 y 512
│   ├── og/                     # og-image.jpg (1200x630)
│   ├── proyectos/              # Capturas de los proyectos (WebP + PNG originales)
│   ├── sistema-industrial/     # capturas/ y diagramas/ (UML, actividad, PERT, Gantt)
│   ├── fotocv.webp             # Foto del hero (+ versión 360 px)
│   └── cvisaacjesusacevedo.pdf # CV descargable
└── deuda-tecnica/              # Documentación técnica histórica
```

## Cómo ejecutarlo localmente

No necesita dependencias ni build, pero conviene usar un servidor local (las rutas son relativas y el lightbox usa `<dialog>`):

```bash
git clone https://github.com/Isaacjesusacevedo/Portfolio.git
cd Portfolio
python -m http.server 8000
# Abrí http://localhost:8000
```

También funciona con la extensión Live Server de VS Code.

> **404.html** usa `<base href="/Portfolio/">` para funcionar en cualquier ruta de GitHub Pages. Para verla localmente, serví la carpeta padre y entrá a `/Portfolio/una-ruta-que-no-existe`.

### Nota sobre EmailJS

El formulario usa EmailJS con una clave pública (`emailjs.init` en `js/form.js`), pensada para usarse en el navegador: no es un secreto. Desde el panel de EmailJS se puede restringir el envío a los dominios del sitio. Si clonás el repo, usá tus propias claves (servicio, plantilla y clave pública) para no enviar mensajes a mi cuenta.

## Próximos pasos

- CV en inglés para enlazarlo desde la versión `/en/` (hoy enlaza el CV en español).
- Botón "Copiar email" en Contacto.
- Sumar el caso de estudio de Sistema Industrial v2.0 (multiempresa, reportes en PDF y modo sin conexión) cuando se lance, previsto para feb. 2027.

## Contacto

| Canal | Link |
| --- | --- |
| Email | <isaac.acevedor1610@gmail.com> |
| LinkedIn | [linkedin.com/in/isaac-acevedo-9a41a4282](https://www.linkedin.com/in/isaac-acevedo-9a41a4282/) |
| GitHub | [github.com/Isaacjesusacevedo](https://github.com/Isaacjesusacevedo) |
| Portfolio | [isaacjesusacevedo.github.io/Portfolio](https://isaacjesusacevedo.github.io/Portfolio/) |

## Créditos

Identidad visual: **Navy Blue** (logo, paleta azul marino + ámbar y tipografías), diseñada por Isaac Acevedo.
Instagram: [@navyblue.sistemas](https://www.instagram.com/navyblue.sistemas/) · navyblue.sistemas@gmail.com

<div align="center">

© Isaac Acevedo · Desarrollador Web Full-Stack · Analista en Sistemas

</div>
