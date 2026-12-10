/* Tema claro/oscuro, navbar, aparición al hacer scroll y año del footer.
   El tema inicial se aplica en un <script> inline del <head> para evitar parpadeo. */
(() => {
  const root = document.documentElement;
  const toggleBtn = document.getElementById('theme-toggle');
  const themeColor = document.querySelector('meta[name="theme-color"]');
  const COLORS = { dark: '#04060C', light: '#F3F6FB' };

  const currentTheme = () => (root.getAttribute('data-theme') === 'light' ? 'light' : 'dark');

  // Aplica el tema y sincroniza aria-pressed (botón "Tema claro") y theme-color
  function applyTheme(theme) {
    root.setAttribute('data-theme', theme);
    root.setAttribute('data-bs-theme', theme);
    if (themeColor) themeColor.setAttribute('content', COLORS[theme]);
    if (toggleBtn) toggleBtn.setAttribute('aria-pressed', String(theme === 'light'));
  }

  applyTheme(currentTheme());

  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      const next = currentTheme() === 'light' ? 'dark' : 'light';
      root.classList.add('theme-switching');
      applyTheme(next);
      try { localStorage.setItem('theme', next); } catch (e) { /* modo privado */ }
      requestAnimationFrame(() => requestAnimationFrame(() => root.classList.remove('theme-switching')));
    });
  }

  // Navbar con fondo más sólido al hacer scroll
  const navbar = document.querySelector('.navbar-nb');
  if (navbar) {
    const onScroll = () => navbar.classList.toggle('scrolled', window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  // Cerrar el menú móvil al elegir un link
  const collapseEl = document.getElementById('navcol');
  if (collapseEl) {
    collapseEl.querySelectorAll('a.nav-link').forEach((link) => {
      link.addEventListener('click', () => {
        if (collapseEl.classList.contains('show') && window.bootstrap) {
          window.bootstrap.Collapse.getOrCreateInstance(collapseEl).hide();
        }
      });
    });
  }

  // Aparición suave al hacer scroll (sin animación si el usuario pidió menos movimiento)
  const reveals = document.querySelectorAll('.reveal');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduceMotion || !('IntersectionObserver' in window)) {
    reveals.forEach((el) => el.classList.add('is-visible'));
  } else {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });
    reveals.forEach((el) => observer.observe(el));
  }

  // Año actual en el footer
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();
