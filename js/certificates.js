/* ===== Gestión de Certificaciones — Ignacio Melero Bohoyo ===== */

const STORAGE_KEY = 'portfolio_certificates_ignacio';
let certificates = [];
let certFilter = 'all';
let pendingFile = null;
let pendingFileData = null;

document.addEventListener('DOMContentLoaded', () => {
  loadCertificates();
  initCertForm();
  initDropZone();
  initCertFilter();
  initModal();
  initAdminVisibility();
});

function initAdminVisibility() {
  updateAdminUI(window.isAdmin?.() || false);
  window.addEventListener('adminStateChange', e => updateAdminUI(e.detail.active));
}

function updateAdminUI(isAdmin) {
  document.querySelectorAll('.admin-only').forEach(el => {
    el.classList.toggle('hidden', !isAdmin);
  });
  renderCertificates();
}

async function loadCertificates() {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored) {
    try {
      certificates = JSON.parse(stored);
      renderCertificates();
      updateStats();
      return;
    } catch (_) { /* fall through */ }
  }

  try {
    const res = await fetch('data/certificates.json');
    if (res.ok) certificates = mergeCerts(certificates, await res.json());
  } catch (_) { /* offline */ }

  if (PORTFOLIO_CONFIG.defaultCertificates) {
    certificates = mergeCerts(certificates, PORTFOLIO_CONFIG.defaultCertificates);
  }

  renderCertificates();
  updateStats();
}

function mergeCerts(existing, incoming) {
  const map = new Map(existing.map(c => [c.id, c]));
  incoming.forEach(c => {
    if (!c.id) c.id = 'cert-' + Date.now() + '-' + Math.random().toString(36).slice(2, 6);
    map.set(c.id, { ...map.get(c.id), ...c });
  });
  return Array.from(map.values());
}

function saveToLocalStorage() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(certificates));
}

function initDropZone() {
  const dropZone = document.getElementById('dropZone');
  const fileInput = document.getElementById('certFile');
  const browseBtn = document.getElementById('browseCert');
  const clearBtn = document.getElementById('clearPreview');

  browseBtn.addEventListener('click', () => fileInput.click());
  clearBtn.addEventListener('click', clearPreview);
  fileInput.addEventListener('change', e => {
    if (e.target.files[0]) handleFile(e.target.files[0]);
  });

  ['dragenter', 'dragover'].forEach(ev => {
    dropZone.addEventListener(ev, e => {
      e.preventDefault();
      dropZone.classList.add('drag-over');
    });
  });

  ['dragleave', 'drop'].forEach(ev => {
    dropZone.addEventListener(ev, e => {
      e.preventDefault();
      dropZone.classList.remove('drag-over');
    });
  });

  dropZone.addEventListener('drop', e => {
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  });
}

async function handleFile(file) {
  const valid = file.type.startsWith('image/') || file.type === 'application/pdf';
  if (!valid) {
    showNote('Formato no válido. Usa PNG, JPG o PDF.');
    return;
  }
  if (file.size > 5 * 1024 * 1024) {
    showNote('Archivo muy grande. Máximo recomendado: 5 MB.');
    return;
  }

  pendingFile = file;
  pendingFileData = await fileToBase64(file);
  showPreview(file, pendingFileData);
}

function showPreview(file, dataUrl) {
  document.getElementById('dropZoneContent').classList.add('hidden');
  document.getElementById('dropPreview').classList.remove('hidden');
  document.getElementById('previewName').textContent = file.name;

  const img = document.getElementById('previewImage');
  if (file.type === 'application/pdf') {
    img.src = '';
    img.alt = 'PDF';
    img.style.display = 'none';
    document.getElementById('dropPreview').querySelector('.drop-icon-fallback')?.remove();
    const fallback = document.createElement('div');
    fallback.className = 'drop-icon-fallback';
    fallback.textContent = '📑 PDF';
    img.parentNode.insertBefore(fallback, img);
  } else {
    document.getElementById('dropPreview').querySelector('.drop-icon-fallback')?.remove();
    img.style.display = 'block';
    img.src = dataUrl;
  }
}

function clearPreview() {
  pendingFile = null;
  pendingFileData = null;
  document.getElementById('certFile').value = '';
  document.getElementById('dropZoneContent').classList.remove('hidden');
  document.getElementById('dropPreview').classList.add('hidden');
  document.getElementById('dropPreview').querySelector('.drop-icon-fallback')?.remove();
}

function initCertForm() {
  document.getElementById('certForm').addEventListener('submit', async e => {
    e.preventDefault();
    if (!window.isAdmin?.()) {
      showNote('Inicia sesión como administrador para añadir certificaciones.');
      return;
    }

    const cert = {
      id: 'cert-' + Date.now(),
      title: document.getElementById('certTitle').value.trim(),
      institution: document.getElementById('certInstitution').value.trim(),
      date: document.getElementById('certDate').value || null,
      type: document.getElementById('certType').value,
      hours: parseInt(document.getElementById('certHours').value) || null,
      description: document.getElementById('certDescription').value.trim(),
      image: pendingFileData || null,
      imageName: pendingFile?.name || null,
      _userAdded: true
    };

    certificates.unshift(cert);
    saveToLocalStorage();
    renderCertificates();
    updateStats();
    e.target.reset();
    clearPreview();
    showNote('✓ Certificación guardada. Exporta el JSON para publicarla en GitHub Pages.');
  });

  document.getElementById('exportCerts').addEventListener('click', exportCertificates);

  document.getElementById('importCerts').addEventListener('change', e => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = ev => {
      try {
        certificates = mergeCerts(certificates, JSON.parse(ev.target.result));
        saveToLocalStorage();
        renderCertificates();
        updateStats();
        showNote('Certificados importados correctamente.');
      } catch {
        alert('Error al leer el archivo JSON.');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  });
}

function fileToBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

function exportCertificates() {
  const exportData = certificates.map(({ _userAdded, ...rest }) => rest);
  downloadCertJSON(exportData);
  showNote('JSON exportado. Súbelo a data/certificates.json en GitHub.');
}

window.exportCertificatesData = exportCertificates;

function downloadCertJSON(data) {
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'certificates-ignacio-melero.json';
  a.click();
}

function initCertFilter() {
  document.querySelector('.certs-filter').addEventListener('click', e => {
    const btn = e.target.closest('.filter-btn');
    if (!btn) return;
    document.querySelectorAll('.certs-filter .filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    certFilter = btn.dataset.certFilter;
    renderCertificates();
  });
}

function updateStats() {
  document.getElementById('statTotal').textContent = certificates.length;
  document.getElementById('statTitulos').textContent = certificates.filter(c => c.type === 'titulo').length;
  document.getElementById('statCursos').textContent = certificates.filter(c => c.type === 'curso').length;
  document.getElementById('statCerts').textContent = certificates.filter(c => c.type === 'certificacion').length;
}

function renderCertificates() {
  const grid = document.getElementById('certsGrid');
  const filtered = certFilter === 'all' ? certificates : certificates.filter(c => c.type === certFilter);

  if (filtered.length === 0) {
    grid.innerHTML = `
      <div class="certs-empty">
        <span class="certs-empty-icon">🏆</span>
        <p>No hay certificaciones en esta categoría.</p>
        <p class="certs-empty-sub">Sube tu primera certificación con el formulario de arriba.</p>
      </div>`;
    return;
  }

  const typeIcons = { titulo: '🎓', curso: '📚', certificacion: '🏆', bootcamp: '🚀', otro: '📄' };
  const typeLabels = { titulo: 'Título', curso: 'Curso', certificacion: 'Certificación', bootcamp: 'Bootcamp', otro: 'Otro' };

  grid.innerHTML = filtered.map((cert, i) => {
    const dateStr = cert.date ? formatDate(cert.date) : '';
    const hoursStr = cert.hours ? `${cert.hours}h` : '';
    const hasImage = cert.image && !cert.image.startsWith('data:application/pdf');

    return `
      <article class="cert-card glass-card fade-in" style="--delay:${i * 0.08}s">
        <div class="cert-thumb">
          ${hasImage
            ? `<img src="${cert.image}" alt="${escapeHtml(cert.title)}" loading="lazy">`
            : `<div class="cert-thumb-placeholder">${typeIcons[cert.type] || '📄'}</div>`}
          <div class="cert-thumb-overlay">
            ${cert.image ? `<button class="cert-view-btn" onclick="viewCert('${cert.id}')">Ver documento</button>` : ''}
          </div>
        </div>
        <div class="cert-body">
          <span class="cert-type-badge ${cert.type}">${typeLabels[cert.type] || cert.type}</span>
          <h4>${escapeHtml(cert.title)}</h4>
          <p class="cert-institution">${escapeHtml(cert.institution)}</p>
          <p class="cert-meta">${[dateStr, hoursStr].filter(Boolean).join(' · ')}</p>
          ${cert.description ? `<p class="cert-desc">${escapeHtml(cert.description)}</p>` : ''}
          ${(cert._userAdded || window.isAdmin?.()) ? `
            <div class="cert-actions">
              <button onclick="deleteCert('${cert.id}')">Eliminar</button>
            </div>` : ''}
        </div>
      </article>`;
  }).join('');
}

function formatDate(dateStr) {
  const [year, month] = dateStr.split('-');
  const months = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];
  return `${months[parseInt(month) - 1] || ''} ${year}`;
}

function escapeHtml(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

function showNote(msg) {
  const el = document.getElementById('certsNote');
  el.textContent = msg;
  el.classList.add('visible');
  setTimeout(() => { el.textContent = ''; el.classList.remove('visible'); }, 8000);
}

function initModal() {
  document.getElementById('modalClose').addEventListener('click', closeModal);
  document.getElementById('certModal').addEventListener('click', e => {
    if (e.target.id === 'certModal') closeModal();
  });
}

function closeModal() {
  document.getElementById('certModal').classList.remove('open');
}

window.viewCert = function(id) {
  const cert = certificates.find(c => c.id === id);
  if (!cert || !cert.image) return;

  const modal = document.getElementById('certModal');
  const img = document.getElementById('modalImage');
  const info = document.getElementById('modalInfo');

  if (cert.image.startsWith('data:application/pdf')) {
    window.open(cert.image, '_blank');
    return;
  }

  img.src = cert.image;
  img.style.display = 'block';
  info.innerHTML = `
    <h4>${escapeHtml(cert.title)}</h4>
    <p class="cert-institution">${escapeHtml(cert.institution)}</p>
    <p class="cert-meta">${cert.date ? formatDate(cert.date) : ''}</p>
  `;
  modal.classList.add('open');
};

window.deleteCert = function(id) {
  if (!window.isAdmin?.()) return;
  if (!confirm('¿Eliminar esta certificación?')) return;
  certificates = certificates.filter(c => c.id !== id);
  saveToLocalStorage();
  renderCertificates();
  updateStats();
};
