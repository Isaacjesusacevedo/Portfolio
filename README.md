<div align="center">
Portfolio Personal — Isaac Acevedo
Desarrollador Web Full-Stack · Técnico Superior en Análisis de Sistemas | JavaScript · Node.js · React · Vue.js · SQL Server · Git · APIs REST
<a href="https://isaacjesusacevedo.github.io/Portfolio/">
  <img src="https://img.shields.io/badge/🔗%20Ver%20Demo%20en%20Vivo-2563EB?style=for-the-badge&logo=google-chrome&logoColor=white" />
</a>
<a href="mailto:isaac.acevedor1610@gmail.com">
  <img src="https://img.shields.io/badge/📧%20Email-D14836?style=for-the-badge&logo=gmail&logoColor=white" />
</a>
<a href="https://www.linkedin.com/in/isaac-acevedo-9a41a4282/">
  <img src="https://img.shields.io/badge/💼%20LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white" />
</a>
<a href="https://github.com/Isaacjesusacevedo">
  <img src="https://img.shields.io/badge/⚡%20GitHub-181717?style=for-the-badge&logo=github&logoColor=white" />
</a>
</div>

📋 Sobre este proyecto
Este es mi portfolio personal como Desarrollador Web Full-Stack y Técnico Superior en Análisis de Sistemas. Lo construí desde cero para mostrar mis habilidades técnicas, proyectos personales y trayectoria profesional de forma clara, accesible y responsive.
El sitio está desarrollado con HTML5 semántico, CSS3 custom y Bootstrap 5.3, complementado con JavaScript vanilla para funcionalidades interactivas como el cambio de tema (claro/oscuro), validación de formularios y envío de emails mediante EmailJS.
Cada sección del portfolio refleja mi enfoque en el código limpio, la experiencia de usuario y la documentación técnica.

🛠️ Stack Tecnológico
<p align="left">
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white" />
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white" />
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black" />
  <img src="https://img.shields.io/badge/Bootstrap%205.3-7952B3?style=flat-square&logo=bootstrap&logoColor=white" />
  <img src="https://img.shields.io/badge/Git-F05032?style=flat-square&logo=git&logoColor=white" />
  <img src="https://img.shields.io/badge/GitHub%20Pages-181717?style=flat-square&logo=github&logoColor=white" />
  <img src="https://img.shields.io/badge/EmailJS-FF6C37?style=flat-square&logo=mail.ru&logoColor=white" />
</p>
Metodologías aplicadas
Responsive Design — Adaptación completa a mobile, tablet y desktop
Mobile-First — Desarrollo priorizando dispositivos móviles
Accesibilidad Web (a11y) — Atributos ARIA, contraste, navegación por teclado
SEO — Meta tags Open Graph, Twitter Cards, Schema.org

📂 Estructura del proyecto
```text
Portfolio/
├── index.html                  # Página principal (HTML5 semántico, SEO-friendly)
├── js/
│   ├── form.js                 # Validación en tiempo real + envío (EmailJS) + toasts
│   ├── theme.js                # Tema claro/oscuro (localStorage + sistema), scrollspy, animaciones
│   └── toast.js                # Notificaciones no bloqueantes (aria-live)
├── css/
│   ├── base/                   # main.css, global.css (variables, reset, a11y, toasts)
│   ├── components/             # buttons.css, cards.css, tags.css
│   ├── layout/                 # navbar.css, footer.css, section.css
│   └── pages/                  # hero.css, about.css, skills.css, projects.css, contact.css, experience.css
├── media/
│   ├── fotocv.jpeg             # Foto de perfil (hero)
│   ├── about-imagen.png        # Imagen "Sobre mí"
│   ├── SistemaIndustrialFotoM.png      # Banner: Sistema Industrial
│   ├── SistemaIndustrialFotoProducto.png # Hover: Sistema Industrial
│   ├── Sistema-Academico.png   # Banner: Gestión Institucional
│   ├── Sistema-academico-Formulario.png # Hover: Gestión Institucional
│   ├── Brana.png               # Banner: Brana
│   ├── Brana-Filisofia.png     # Hover: Brana
│   ├── MYMQueens.png           # Banner: MyMQueens
│   ├── MYMQueens-Turnos.png    # Hover: MyMQueens
│   ├── orange-blue.png         # Imagen: Este portfolio
│   └── cvisaacjesusacevedo.pdf # CV descargable
└── README.md                   # Este archivo
```



✨ Funcionalidades destacadas
| Funcionalidad              | Descripción                                           | Tecnología                       |
| -------------------------- | ----------------------------------------------------- | -------------------------------- |
| **Tema claro/oscuro**      | Alternancia dinámica con persistencia en localStorage | JavaScript + CSS variables       |
| **Formulario de contacto** | Validación en tiempo real + envío real de emails      | JavaScript + EmailJS API         |
| **Diseño responsive**      | Adaptación completa a mobile, tablet y desktop        | Bootstrap 5.3 + CSS Grid/Flexbox |
| **SEO optimizado**         | Meta tags Open Graph, Twitter Cards, Schema.org       | HTML5 semántico                  |
| **Accesibilidad**          | Atributos ARIA, contraste, navegación por teclado     | WCAG 2.1                         |
| **Lazy loading**           | Carga diferida de imágenes para mejor rendimiento     | Native lazy loading              |
| **Scroll spy**             | Navegación activa que resalta la sección visible      | Bootstrap ScrollSpy              |
| **Hover image swap**       | Las tarjetas de proyecto cambian de imagen al hover   | CSS (opacity + transform)        |


🖼️ Secciones del portfolio
Hero — Presentación con nombre, stack técnico y CTAs
Sobre mí — Perfil profesional, motivación y tecnologías en formación
Experiencia — Tutor de Programación + Operario y Desarrollador de Sistemas Internos
Tecnologías — Grid visual de skills con nivel de dominio
Proyectos — Tarjetas con capturas, descripciones y links a demos/repos
Educación — Técnico Superior en Análisis de Sistemas (egresado 2026) + Curso Municipalidad Gral. San Martín
Contacto — Formulario funcional + links a email, LinkedIn y GitHub

🚀 Cómo ejecutar localmente
Este proyecto no requiere dependencias ni servidor. Solo necesitás un navegador web.
# Clonar el repositorio
git clone https://github.com/Isaacjesusacevedo/Portfolio.git

# Entrar al directorio
cd Portfolio

# Abrir en el navegador
# macOS:
open index.html

# Windows:
start index.html

# Linux:
xdg-open index.html
Nota: El formulario de contacto requiere una clave de EmailJS para funcionar en local. En la demo en vivo ya está configurado.

🚧 Próximos pasos
- Testing automatizado (MSTest + Moq en .NET, Vitest/Playwright en frontend)
- PWA / modo offline-first
- Gráficos en dashboards (Chart.js)
- Reportes exportables a PDF

📬 Contacto
| Canal         | Link                                                                                            |
| ------------- | ----------------------------------------------------------------------------------------------- |
| **Email**     | <isaac.acevedor1610@gmail.com>                                                                  |
| **LinkedIn**  | [linkedin.com/in/isaac-acevedo-9a41a4282](https://www.linkedin.com/in/isaac-acevedo-9a41a4282/) |
| **GitHub**    | [github.com/Isaacjesusacevedo](https://github.com/Isaacjesusacevedo)                            |
| **Portfolio** | [isaacjesusacevedo.github.io/Portfolio/](https://isaacjesusacevedo.github.io/Portfolio/)        |

<div align="center">
© Isaac Acevedo — Desarrollador Web Full-Stack
Hecho con ❤️ y mucho ☕
</div>
