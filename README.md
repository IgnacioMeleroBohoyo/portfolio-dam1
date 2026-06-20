# Portfolio — Ignacio Melero Bohoyo

Portfolio interactivo profesional para **Desarrollador de Aplicaciones Multiplataforma** (IES Valle Inclán).

## Qué incluye

- **22 competencias DAM** con filtros, barras de nivel y tecnologías
- **6 demos en vivo**: validador JSON, generador de contraseñas, escapador HTML, simulador de algoritmos, cliente REST simulado, generador de paletas UX
- **5 minijuegos**: memoria, quiz técnico, typing code, caza el bug, empareja tecnologías
- **Proyectos destacados** editables
- **Sección de formación** para añadir cursos y títulos con imagen
- **Metodologías ágiles**, testing, Git, accesibilidad
- Diseño **responsive** y tema oscuro moderno

## Panel de administración

1. Pulsa **Admin** en la barra de navegación
2. Introduce tu contraseña de administrador
3. Gestiona **proyectos** y **certificaciones**
4. Exporta los JSON y súbelos a GitHub para que las empresas vean los cambios

> Los visitantes solo ven el contenido publicado en GitHub. El panel admin guarda cambios en tu navegador hasta que exportes y hagas commit.

## Contacto en el portfolio

- Email: ignaciomelerobohoyo@gmail.com
- LinkedIn: [ignacio-melero-503258416](https://www.linkedin.com/in/ignacio-melero-503258416/)
- GitHub: [IgnacioMeleroBohoyo](https://github.com/IgnacioMeleroBohoyo)

## Subir a GitHub Pages

```bash
cd portfolio-dam
git init
git add .
git commit -m "Portfolio interactivo DAM"
git branch -M main
git remote add origin https://github.com/TU-USUARIO/portfolio-dam.git
git push -u origin main
```

Luego en GitHub:
1. Ve a **Settings → Pages**
2. Source: **Deploy from branch**
3. Branch: **main** / carpeta **/ (root)**
4. Guarda

Tu URL será: `https://TU-USUARIO.github.io/portfolio-dam/`

## Añadir cursos y títulos

### Opción A — Desde la web (rápido)
1. Rellena el formulario en la sección "Formación & Títulos"
2. Pulsa **Exportar JSON**
3. Copia el contenido a `data/certificates.json`
4. Haz commit y push a GitHub

### Opción B — Editar JSON directamente
Edita `data/certificates.json`:

```json
{
  "id": "aws-cloud",
  "title": "AWS Cloud Practitioner",
  "institution": "Amazon Web Services",
  "date": "2026-03",
  "type": "certificacion",
  "hours": 40,
  "description": "Fundamentos de cloud computing",
  "image": "assets/certs/aws.png"
}
```

## Probar en local

Abre `index.html` con Live Server (VS Code) o:

```bash
npx serve .
```

> Nota: algunas funciones (fetch de certificates.json) requieren un servidor local, no funcionan abriendo el archivo directamente.

## Poner en el CV

Añade en tu curriculum:

```
Portfolio interactivo: https://TU-USUARIO.github.io/portfolio-dam/
```

## Estructura

```
portfolio-dam/
├── index.html
├── css/styles.css
├── js/
│   ├── config.js        ← TUS DATOS (edita esto)
│   ├── main.js
│   ├── minigames.js
│   └── certificates.js
├── data/
│   └── certificates.json ← Títulos públicos
├── assets/certs/         ← Imágenes de diplomas
└── README.md
```

## Licencia

Libre para uso personal y profesional.
