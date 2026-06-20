/* ===== Main Application Logic ===== */

// --- DAM Competencies Data ---
const SKILLS = [
  {
    category: 'programacion',
    icon: '☕',
    name: 'Programación en Java',
    module: 'Programación',
    desc: 'POO, colecciones, excepciones, threads, JDBC y patrones de diseño básicos.',
    tags: ['Java 17', 'OOP', 'Collections', 'JDBC', 'JUnit'],
    level: 85
  },
  {
    category: 'programacion',
    icon: '🐍',
    name: 'Programación en Python',
    module: 'Programación',
    desc: 'Scripting, automatización, estructuras de datos y programación orientada a objetos.',
    tags: ['Python 3', 'pip', 'venv', 'pytest'],
    level: 75
  },
  {
    category: 'programacion',
    icon: '⚡',
    name: 'C# y .NET',
    module: 'Programación',
    desc: 'Desarrollo de aplicaciones de escritorio con Windows Forms y consola.',
    tags: ['C#', '.NET 8', 'LINQ', 'Entity Framework'],
    level: 70
  },
  {
    category: 'programacion',
    icon: '🟣',
    name: 'Kotlin — Android nativo',
    module: 'Prog. Móvil',
    desc: 'Activities, Fragments, ViewModel, LiveData, Room y Material Design.',
    tags: ['Kotlin', 'Android SDK', 'Room', 'Retrofit'],
    level: 80
  },
  {
    category: 'web',
    icon: '🌐',
    name: 'Desarrollo Web Frontend',
    module: 'Desarrollo Web',
    desc: 'HTML5 semántico, CSS3 (Flexbox, Grid), JavaScript ES6+ y accesibilidad.',
    tags: ['HTML5', 'CSS3', 'JavaScript', 'Responsive'],
    level: 88
  },
  {
    category: 'web',
    icon: '⚛️',
    name: 'Frameworks JavaScript',
    module: 'Desarrollo Web',
    desc: 'SPA con React, gestión de estado, componentes reutilizables y routing.',
    tags: ['React', 'Vue', 'npm', 'Vite'],
    level: 72
  },
  {
    category: 'web',
    icon: '🐘',
    name: 'Backend Web con PHP',
    module: 'Desarrollo Web',
    desc: 'PHP procedural y orientado a objetos, sesiones, formularios y MVC básico.',
    tags: ['PHP 8', 'MySQL', 'Apache', 'MVC'],
    level: 78
  },
  {
    category: 'movil',
    icon: '📱',
    name: 'Desarrollo Multiplataforma',
    module: 'Prog. Móvil',
    desc: 'Flutter y React Native para apps iOS/Android con un solo código base.',
    tags: ['Flutter', 'Dart', 'React Native'],
    level: 65
  },
  {
    category: 'movil',
    icon: '🍎',
    name: 'Fundamentos iOS',
    module: 'Prog. Móvil',
    desc: 'Swift básico, Xcode, Storyboards y publicación en App Store Connect.',
    tags: ['Swift', 'Xcode', 'UIKit'],
    level: 55
  },
  {
    category: 'datos',
    icon: '🗄️',
    name: 'Bases de Datos Relacionales',
    module: 'Bases de Datos',
    desc: 'Modelado ER, normalización, SQL (DML, DDL, DCL) y procedimientos almacenados.',
    tags: ['MySQL', 'PostgreSQL', 'SQL Server', 'SQL'],
    level: 82
  },
  {
    category: 'datos',
    icon: '🍃',
    name: 'Bases de Datos NoSQL',
    module: 'Bases de Datos',
    desc: 'MongoDB: documentos, agregaciones, índices y integración con Node.js.',
    tags: ['MongoDB', 'Mongoose', 'JSON'],
    level: 68
  },
  {
    category: 'datos',
    icon: '📊',
    name: 'Lenguajes de Marcas',
    module: 'Lenguajes de Marcas',
    desc: 'XML (DOM, SAX, XPath, XSLT), JSON, YAML y validación con DTD/XSD.',
    tags: ['XML', 'JSON', 'XPath', 'XSLT'],
    level: 80
  },
  {
    category: 'web',
    icon: '🔗',
    name: 'Servicios Web & APIs REST',
    module: 'Servicios Web',
    desc: 'Diseño RESTful, HTTP methods, status codes, JSON/XML y autenticación JWT.',
    tags: ['REST', 'JSON', 'Postman', 'Swagger', 'OAuth'],
    level: 78
  },
  {
    category: 'devops',
    icon: '🔧',
    name: 'Entornos de Desarrollo',
    module: 'Entornos de Desarrollo',
    desc: 'IDEs (IntelliJ, VS Code, Android Studio), depuración, build tools y Maven/Gradle.',
    tags: ['Git', 'Maven', 'Gradle', 'Docker'],
    level: 85
  },
  {
    category: 'devops',
    icon: '🐧',
    name: 'Sistemas Informáticos',
    module: 'Sistemas Informáticos',
    desc: 'Linux (bash, permisos, servicios), virtualización y redes básicas.',
    tags: ['Linux', 'Bash', 'VirtualBox', 'TCP/IP'],
    level: 70
  },
  {
    category: 'devops',
    icon: '🐳',
    name: 'Contenedores & CI/CD',
    module: 'Entornos de Desarrollo',
    desc: 'Docker básico, docker-compose, GitHub Actions y despliegue automatizado.',
    tags: ['Docker', 'GitHub Actions', 'CI/CD'],
    level: 60
  },
  {
    category: 'soft',
    icon: '🔄',
    name: 'Metodologías Ágiles',
    module: 'Proyecto',
    desc: 'Scrum, Kanban, historias de usuario, sprints y herramientas de gestión.',
    tags: ['Scrum', 'Jira', 'Trello', 'Agile'],
    level: 75
  },
  {
    category: 'soft',
    icon: '🎨',
    name: 'Diseño UX/UI',
    module: 'Interfaces',
    desc: 'Wireframes, prototipos en Figma, usabilidad, accesibilidad WCAG y design systems.',
    tags: ['Figma', 'WCAG', 'Mobile-first'],
    level: 72
  },
  {
    category: 'soft',
    icon: '🔒',
    name: 'Seguridad Informática',
    module: 'Sistemas',
    desc: 'OWASP Top 10, cifrado, hashing, HTTPS, inyección SQL y XSS.',
    tags: ['OWASP', 'HTTPS', 'bcrypt', 'CORS'],
    level: 68
  },
  {
    category: 'soft',
    icon: '🌍',
    name: 'Inglés Técnico',
    module: 'Transversal',
    desc: 'Lectura de documentación, commits, code review y comunicación en equipos internacionales.',
    tags: ['B1-B2', 'Documentación', 'Technical writing'],
    level: 70
  },
  {
    category: 'programacion',
    icon: '🧩',
    name: 'Estructuras de Datos & Algoritmos',
    module: 'Programación',
    desc: 'Arrays, listas, pilas, colas, árboles, grafos y complejidad Big-O.',
    tags: ['Big-O', 'Recursión', 'Sorting', 'HashMap'],
    level: 75
  },
  {
    category: 'web',
    icon: '🎮',
    name: 'Desarrollo de Videojuegos',
    module: 'Extra',
    desc: 'Unity básico, C# para games, físicas 2D y publicación multiplataforma.',
    tags: ['Unity', 'C#', '2D/3D'],
    level: 55
  }
];

// --- Init ---
document.addEventListener('DOMContentLoaded', () => {
  applyConfig();
  initCanvas();
  initNavbar();
  initTerminal();
  renderSkills();
  initSkillFilter();
  initDemos();
  renderEducation();
  initContactForm();
  initScrollAnimations();
  initCounters();
  document.getElementById('footerYear').textContent = new Date().getFullYear();
});

function applyConfig() {
  const cfg = PORTFOLIO_CONFIG;
  document.getElementById('heroName').textContent = cfg.name;
  document.getElementById('heroBadge').textContent = cfg.cycle;
  document.getElementById('heroSubtitle').textContent = cfg.subtitle;
  document.getElementById('heroAvatar').textContent = cfg.initials;
  document.getElementById('navAvatar').textContent = cfg.initials;
  document.getElementById('contactEmail').textContent = cfg.email;
  document.getElementById('contactEmail').href = `mailto:${cfg.email}`;
  document.getElementById('contactLinkedin').href = cfg.linkedin;
  document.getElementById('contactGithub').href = cfg.github;
  document.getElementById('contactLocation').textContent = cfg.location;
  document.getElementById('footerName').textContent = cfg.name;
  document.title = `${cfg.name} | Desarrollador DAM`;
}

function renderEducation() {
  const timeline = document.getElementById('educationTimeline');
  if (!timeline || !PORTFOLIO_CONFIG.education) return;
  timeline.innerHTML = PORTFOLIO_CONFIG.education.map((edu, i) => `
    <article class="timeline-item ${edu.highlight ? 'highlight' : ''} fade-in" style="--delay:${i * 0.15}s">
      <div class="timeline-marker">
        <span class="timeline-icon">${edu.icon}</span>
      </div>
      <div class="timeline-card glass-card">
        <div class="timeline-header">
          <span class="timeline-type">${edu.type}</span>
          <span class="timeline-period">${edu.period}</span>
        </div>
        <h3>${edu.degree}</h3>
        <p class="timeline-school">${edu.school}</p>
        <p class="timeline-desc">${edu.description}</p>
      </div>
    </article>
  `).join('');
}

function initCanvas() {
  const canvas = document.getElementById('bgCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let w, h, particles = [];

  function resize() {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
  }

  function initParticles() {
    particles = Array.from({ length: 60 }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() * 1.5 + 0.5,
      dx: (Math.random() - 0.5) * 0.3,
      dy: (Math.random() - 0.5) * 0.3,
      opacity: Math.random() * 0.4 + 0.1
    }));
  }

  function draw() {
    ctx.clearRect(0, 0, w, h);
    particles.forEach(p => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(99, 102, 241, ${p.opacity})`;
      ctx.fill();
      p.x += p.dx;
      p.y += p.dy;
      if (p.x < 0 || p.x > w) p.dx *= -1;
      if (p.y < 0 || p.y > h) p.dy *= -1;
    });
    requestAnimationFrame(draw);
  }

  resize();
  initParticles();
  draw();
  window.addEventListener('resize', () => { resize(); initParticles(); });
}

function initNavbar() {
  const toggle = document.getElementById('navToggle');
  const links = document.getElementById('navLinks');
  const navbar = document.getElementById('navbar');
  toggle.addEventListener('click', () => links.classList.toggle('open'));
  links.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => links.classList.remove('open'));
  });
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 40);
  });
}

function initTerminal() {
  const lines = [
    '$ whoami',
    `> ${PORTFOLIO_CONFIG.name}`,
    '$ cat formacion.txt',
    '> ESO · IES Antonio Machado',
    '> Bachillerato · IES Complutense',
    '> DAM · IES Valle Inclán',
    '$ npm run portfolio',
    '> ✓ 22 competencias cargadas',
    '> ✓ 5 minijuegos listos',
    '$ _'
  ];
  const el = document.getElementById('terminalBody');
  let i = 0;
  const type = () => {
    if (i < lines.length) {
      el.textContent += (i > 0 ? '\n' : '') + lines[i];
      i++;
      setTimeout(type, i === 1 ? 400 : 280);
    }
  };
  setTimeout(type, 600);
}

function renderSkills(filter = 'all') {
  const grid = document.getElementById('skillsGrid');
  const filtered = filter === 'all' ? SKILLS : SKILLS.filter(s => s.category === filter);
  grid.innerHTML = filtered.map(s => `
    <article class="skill-card fade-in" data-category="${s.category}">
      <div class="skill-header">
        <span class="skill-icon">${s.icon}</span>
        <h3>${s.name}</h3>
        <span class="skill-module">${s.module}</span>
      </div>
      <p class="skill-desc">${s.desc}</p>
      <div class="skill-tags">${s.tags.map(t => `<span class="tag">${t}</span>`).join('')}</div>
      <div class="skill-bar"><div class="skill-fill" data-level="${s.level}" style="width:0"></div></div>
      <div class="skill-level"><span>Nivel estimado</span><span>${s.level}%</span></div>
    </article>
  `).join('');
  observeSkillBars();
}

function observeSkillBars() {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.querySelectorAll('.skill-fill').forEach(bar => {
          bar.style.width = bar.dataset.level + '%';
        });
      }
    });
  }, { threshold: 0.2 });
  document.querySelectorAll('.skill-card').forEach(c => observer.observe(c));
}

function initSkillFilter() {
  document.getElementById('skillFilter').addEventListener('click', e => {
    const btn = e.target.closest('.filter-btn');
    if (!btn) return;
    document.querySelectorAll('#skillFilter .filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderSkills(btn.dataset.filter);
  });
}

// --- Interactive Demos ---
function initDemos() {
  // JSON Validator
  document.getElementById('validateJson').addEventListener('click', () => {
    const input = document.getElementById('jsonInput').value.trim();
    const result = document.getElementById('jsonResult');
    if (!input) {
      result.className = 'demo-result error';
      result.textContent = 'Introduce un JSON para validar.';
      return;
    }
    try {
      const parsed = JSON.parse(input);
      result.className = 'demo-result success';
      result.textContent = '✓ JSON válido — ' + Object.keys(parsed).length + ' clave(s) en la raíz.';
    } catch (err) {
      result.className = 'demo-result error';
      result.textContent = '✗ Error: ' + err.message;
    }
  });

  // Password Generator
  const pwdLen = document.getElementById('pwdLength');
  const pwdLenVal = document.getElementById('pwdLengthVal');
  pwdLen.addEventListener('input', () => pwdLenVal.textContent = pwdLen.value);

  document.getElementById('generatePwd').addEventListener('click', generatePassword);
  generatePassword();

  function generatePassword() {
    const len = parseInt(pwdLen.value);
    let chars = '';
    if (document.getElementById('pwdUpper').checked) chars += 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    if (document.getElementById('pwdLower').checked) chars += 'abcdefghijklmnopqrstuvwxyz';
    if (document.getElementById('pwdNumbers').checked) chars += '0123456789';
    if (document.getElementById('pwdSymbols').checked) chars += '!@#$%^&*()_+-=[]{}|;:,.<>?';
    if (!chars) { document.getElementById('pwdOutput').textContent = 'Selecciona al menos un tipo'; return; }

    const arr = new Uint32Array(len);
    crypto.getRandomValues(arr);
    let pwd = '';
    for (let i = 0; i < len; i++) pwd += chars[arr[i] % chars.length];

    document.getElementById('pwdOutput').textContent = pwd;
    updateStrength(pwd);
  }

  function updateStrength(pwd) {
    let score = 0;
    if (pwd.length >= 12) score += 25;
    if (pwd.length >= 16) score += 15;
    if (/[a-z]/.test(pwd)) score += 15;
    if (/[A-Z]/.test(pwd)) score += 15;
    if (/[0-9]/.test(pwd)) score += 15;
    if (/[^a-zA-Z0-9]/.test(pwd)) score += 15;

    const fill = document.getElementById('strengthFill');
    const label = document.getElementById('strengthLabel');
    fill.style.width = score + '%';
    if (score < 40) { fill.style.background = 'var(--danger)'; label.textContent = 'Fuerza: Débil'; }
    else if (score < 70) { fill.style.background = 'var(--warning)'; label.textContent = 'Fuerza: Media'; }
    else { fill.style.background = 'var(--success)'; label.textContent = 'Fuerza: Fuerte'; }
  }

  // HTML Escaper
  document.getElementById('escapeHtml').addEventListener('click', () => {
    const input = document.getElementById('htmlInput').value;
    const escaped = input
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
    document.getElementById('htmlOutput').textContent = escaped;
  });

  // Algorithm simulator
  const algoSize = document.getElementById('algoSize');
  const algoSizeVal = document.getElementById('algoSizeVal');
  algoSize.addEventListener('input', () => algoSizeVal.textContent = algoSize.value);

  document.getElementById('runAlgo').addEventListener('click', () => {
    const n = parseInt(algoSize.value);
    const arr = Array.from({ length: n }, () => Math.random());
    const t0 = performance.now();
    arr.reduce((a, b) => a + b, 0);
    const linear = (performance.now() - t0).toFixed(3);

    const t1 = performance.now();
    for (let i = 0; i < n; i++) {
      for (let j = 0; j < Math.min(n, 500); j++) { /* capped for browser */ }
    }
    const quadratic = (performance.now() - t1).toFixed(3);

    document.getElementById('algoResults').innerHTML = `
      <div class="algo-row"><span>O(n) — Suma lineal</span><span>${linear} ms</span></div>
      <div class="algo-row"><span>O(n²) — Bucle anidado</span><span>${quadratic} ms</span></div>
      <div class="algo-row"><span>Elementos procesados</span><span>${n.toLocaleString()}</span></div>
    `;
  });

  // Mock REST API
  const mockData = {
    users: [{ id: 1, name: 'Ana García', role: 'Frontend Dev' }, { id: 2, name: 'Carlos Ruiz', role: 'Backend Dev' }],
    products: [{ id: 1, name: 'Laptop DAM Pro', price: 899.99 }, { id: 2, name: 'Monitor 27"', price: 249.99 }],
    orders: [{ id: 101, user: 'Ana', total: 1149.98, status: 'shipped' }]
  };

  document.getElementById('fetchApi').addEventListener('click', async () => {
    const endpoint = document.getElementById('apiEndpoint').value;
    const output = document.getElementById('apiOutput');
    output.textContent = '⏳ GET /api/' + endpoint + ' ...';
    await new Promise(r => setTimeout(r, 600));
    output.textContent = JSON.stringify({
      status: 200,
      headers: { 'Content-Type': 'application/json' },
      data: mockData[endpoint]
    }, null, 2);
  });

  // Color palette
  document.getElementById('genPalette').addEventListener('click', () => {
    const base = document.getElementById('baseColor').value;
    const hsl = hexToHsl(base);
    const palette = [
      hslToHex((hsl.h + 330) % 360, hsl.s, hsl.l),
      hslToHex((hsl.h + 30) % 360, hsl.s, hsl.l),
      base,
      hslToHex(hsl.h, hsl.s, Math.max(hsl.l - 15, 10)),
      hslToHex(hsl.h, hsl.s, Math.min(hsl.l + 20, 90))
    ];
    document.getElementById('paletteDisplay').innerHTML = palette.map(c =>
      `<div class="palette-swatch" style="background:${c}">${c}</div>`
    ).join('');
  });
  document.getElementById('genPalette').click();
}

function hexToHsl(hex) {
  const r = parseInt(hex.slice(1, 3), 16) / 255;
  const g = parseInt(hex.slice(3, 5), 16) / 255;
  const b = parseInt(hex.slice(5, 7), 16) / 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  let h, s, l = (max + min) / 2;
  if (max === min) { h = s = 0; }
  else {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    if (max === r) h = ((g - b) / d + (g < b ? 6 : 0)) / 6;
    else if (max === g) h = ((b - r) / d + 2) / 6;
    else h = ((r - g) / d + 4) / 6;
  }
  return { h: Math.round(h * 360), s: Math.round(s * 100), l: Math.round(l * 100) };
}

function hslToHex(h, s, l) {
  s /= 100; l /= 100;
  const a = s * Math.min(l, 1 - l);
  const f = n => {
    const k = (n + h / 30) % 12;
    return l - a * Math.max(Math.min(k - 3, 9 - k, 1), -1);
  };
  const toHex = x => Math.round(x * 255).toString(16).padStart(2, '0');
  return `#${toHex(f(0))}${toHex(f(8))}${toHex(f(4))}`;
}

function initContactForm() {
  document.getElementById('contactForm').addEventListener('submit', e => {
    e.preventDefault();
    alert('¡Mensaje simulado enviado! Conecta Formspree o EmailJS para recibir emails reales.');
    e.target.reset();
  });
}

function initScrollAnimations() {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
  }, { threshold: 0.1 });
  document.querySelectorAll('.fade-in, .project-card, .demo-card, .method-card').forEach(el => {
    el.classList.add('fade-in');
    observer.observe(el);
  });
}

function initCounters() {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const el = e.target;
      const target = parseInt(el.dataset.target);
      let current = 0;
      const step = Math.ceil(target / 30);
      const timer = setInterval(() => {
        current += step;
        if (current >= target) { current = target; clearInterval(timer); }
        el.textContent = current;
      }, 40);
    });
  }, { threshold: 0.5 });
  document.querySelectorAll('.stat-num').forEach(el => observer.observe(el));
}
