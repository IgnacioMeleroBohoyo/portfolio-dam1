/* ===== Panel de Administración ===== */

const ADMIN_SESSION_KEY = 'portfolio_admin_session';
const ADMIN_HASH = '9eb516d846405f3b5ce0c7287cdbdca7b3ee660a83dea3331a7f3164524100df';
const PROJECTS_STORAGE_KEY = 'portfolio_projects_ignacio';

let adminLoggedIn = false;

document.addEventListener('DOMContentLoaded', () => {
  checkExistingSession();
  initAdminLogin();
  initAdminPanel();
  initProjectAdmin();
});

window.isAdmin = () => adminLoggedIn;

async function hashPassword(pwd) {
  const data = new TextEncoder().encode(pwd);
  const hash = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(hash)).map(b => b.toString(16).padStart(2, '0')).join('');
}

function checkExistingSession() {
  const session = sessionStorage.getItem(ADMIN_SESSION_KEY);
  if (session === ADMIN_HASH) {
    setAdminMode(true);
  } else {
    setAdminMode(false);
  }
}

function initAdminLogin() {
  document.getElementById('adminNavBtn').addEventListener('click', e => {
    e.preventDefault();
    if (adminLoggedIn) {
      openAdminPanel();
    } else {
      openLoginModal();
    }
  });

  document.getElementById('adminLoginForm').addEventListener('submit', async e => {
    e.preventDefault();
    const pwd = document.getElementById('adminPassword').value;
    const error = document.getElementById('loginError');
    const hash = await hashPassword(pwd);

    if (hash === ADMIN_HASH) {
      sessionStorage.setItem(ADMIN_SESSION_KEY, ADMIN_HASH);
      setAdminMode(true);
      closeLoginModal();
      openAdminPanel();
      error.textContent = '';
      document.getElementById('adminPassword').value = '';
    } else {
      error.textContent = 'Contraseña incorrecta. Inténtalo de nuevo.';
      document.getElementById('adminPassword').value = '';
    }
  });

  document.getElementById('loginModalClose').addEventListener('click', closeLoginModal);
  document.getElementById('adminLoginModal').addEventListener('click', e => {
    if (e.target.id === 'adminLoginModal') closeLoginModal();
  });

  document.getElementById('adminLogout').addEventListener('click', logout);
  document.getElementById('adminPanelClose').addEventListener('click', closeAdminPanel);
  document.getElementById('adminPanelOpen')?.addEventListener('click', openAdminPanel);
}

function openLoginModal() {
  document.getElementById('adminLoginModal').classList.add('open');
  document.getElementById('adminPassword').focus();
}

function closeLoginModal() {
  document.getElementById('adminLoginModal').classList.remove('open');
}

function openAdminPanel() {
  document.getElementById('adminPanel').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeAdminPanel() {
  document.getElementById('adminPanel').classList.remove('open');
  document.body.style.overflow = '';
}

function logout() {
  sessionStorage.removeItem(ADMIN_SESSION_KEY);
  setAdminMode(false);
  closeAdminPanel();
}

function setAdminMode(active) {
  adminLoggedIn = active;
  document.body.classList.toggle('admin-mode', active);

  const btn = document.getElementById('adminNavBtn');
  btn.textContent = active ? 'Admin ✓' : 'Admin';
  btn.classList.toggle('admin-active', active);

  const bar = document.getElementById('adminBar');
  if (bar) bar.classList.toggle('visible', active);

  window.dispatchEvent(new CustomEvent('adminStateChange', { detail: { active } }));
}

function initAdminPanel() {
  document.querySelectorAll('.admin-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.admin-tab').forEach(t => t.classList.remove('active'));
      document.querySelectorAll('.admin-tab-panel').forEach(p => p.classList.remove('active'));
      tab.classList.add('active');
      document.getElementById('admin-tab-' + tab.dataset.tab).classList.add('active');
    });
  });

  document.getElementById('exportAllData').addEventListener('click', exportAllData);

  document.querySelector('[data-tab="certs"]')?.addEventListener('click', () => {
    setTimeout(() => {
      closeAdminPanel();
      document.getElementById('certificaciones')?.scrollIntoView({ behavior: 'smooth' });
    }, 200);
  });
}

// --- Gestión de Proyectos ---
let projects = [];

async function loadProjects() {
  try {
    const res = await fetch('data/projects.json');
    if (res.ok) projects = await res.json();
  } catch (_) {
    projects = [];
  }

  const stored = localStorage.getItem(PROJECTS_STORAGE_KEY);
  if (stored) {
    try {
      projects = mergeById(projects, JSON.parse(stored));
    } catch (_) { /* ignore */ }
  }

  if (window.renderProjectsList) window.renderProjectsList(projects);
  return projects;
}

function mergeById(existing, incoming) {
  const map = new Map(existing.map(p => [p.id, p]));
  incoming.forEach(p => {
    if (!p.id) p.id = 'proj-' + Date.now();
    map.set(p.id, { ...map.get(p.id), ...p });
  });
  return Array.from(map.values());
}

function saveProjects() {
  localStorage.setItem(PROJECTS_STORAGE_KEY, JSON.stringify(projects));
  if (window.renderProjectsList) window.renderProjectsList(projects);
}

function initProjectAdmin() {
  loadProjects().then(() => {
    if (window.renderProjectsList) window.renderProjectsList(projects);
  });

  document.getElementById('projectForm').addEventListener('submit', e => {
    e.preventDefault();
    if (!adminLoggedIn) return;

    const project = {
      id: 'proj-' + Date.now(),
      title: document.getElementById('projTitle').value.trim(),
      description: document.getElementById('projDescription').value.trim(),
      tech: document.getElementById('projTech').value.split(',').map(t => t.trim()).filter(Boolean),
      module: document.getElementById('projModule').value.trim(),
      github: document.getElementById('projGithub').value.trim() || null,
      demo: document.getElementById('projDemo').value.trim() || null
    };

    projects.unshift(project);
    saveProjects();
    e.target.reset();
    showAdminToast('Proyecto añadido correctamente.');
  });

  document.getElementById('exportProjects').addEventListener('click', () => {
    downloadJSON(projects, 'projects.json');
    showAdminToast('projects.json descargado. Súbelo a data/ en GitHub.');
  });
}

window.deleteProject = function(id) {
  if (!adminLoggedIn) return;
  if (!confirm('¿Eliminar este proyecto?')) return;
  projects = projects.filter(p => p.id !== id);
  saveProjects();
  renderAdminProjectList();
  showAdminToast('Proyecto eliminado.');
};

function renderAdminProjectList() {
  const list = document.getElementById('adminProjectsList');
  if (!list) return;

  if (projects.length === 0) {
    list.innerHTML = '<p class="admin-empty">No hay proyectos. Añade el primero con el formulario.</p>';
    return;
  }

  list.innerHTML = projects.map(p => `
    <div class="admin-list-item">
      <div>
        <strong>${escapeHtml(p.title)}</strong>
        <span class="admin-list-meta">${escapeHtml(p.module || '')}</span>
      </div>
      <button class="admin-delete-btn" onclick="deleteProject('${p.id}')">Eliminar</button>
    </div>
  `).join('');
}

window.renderProjectsList = function(data) {
  projects = data || projects;
  renderAdminProjectList();

  const grid = document.getElementById('projectsGrid');
  if (!grid) return;

  if (projects.length === 0) {
    grid.innerHTML = '<p class="projects-empty">Proyectos próximamente.</p>';
    return;
  }

  grid.innerHTML = projects.map(p => `
    <article class="project-card fade-in visible">
      <div class="project-module">${escapeHtml(p.module || 'Proyecto')}</div>
      <h3>${escapeHtml(p.title)}</h3>
      <p>${escapeHtml(p.description)}</p>
      <div class="skill-tags">${(p.tech || []).map(t => `<span class="tag">${escapeHtml(t)}</span>`).join('')}</div>
      <div class="project-links">
        ${p.github ? `<a href="${escapeHtml(p.github)}" target="_blank" rel="noopener">GitHub</a>` : ''}
        ${p.demo ? `<a href="${escapeHtml(p.demo)}" target="_blank" rel="noopener">Demo</a>` : ''}
      </div>
    </article>
  `).join('');
};

function exportAllData() {
  downloadJSON(projects, 'projects.json');
  if (window.exportCertificatesData) window.exportCertificatesData();
  showAdminToast('Datos exportados. Sube projects.json y certificates.json a GitHub.');
}

function downloadJSON(data, filename) {
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = filename;
  a.click();
}

function showAdminToast(msg) {
  const toast = document.getElementById('adminToast');
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 4000);
}

function escapeHtml(str) {
  if (!str) return '';
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

window.getProjects = () => projects;
