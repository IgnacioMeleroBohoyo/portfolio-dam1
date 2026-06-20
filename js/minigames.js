/* ===== Minijuegos Interactivos ===== */

document.addEventListener('DOMContentLoaded', () => {
  initGameTabs();
  initMemoryGame();
  initQuizGame();
  initTypingGame();
  initDebugGame();
  initMatchGame();
});

function initGameTabs() {
  document.querySelectorAll('.game-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.game-tab').forEach(t => t.classList.remove('active'));
      document.querySelectorAll('.game-panel').forEach(p => p.classList.remove('active'));
      tab.classList.add('active');
      document.getElementById('game-' + tab.dataset.game).classList.add('active');
    });
  });
}

// --- Memory Game ---
const MEMORY_ICONS = ['☕', '⚛️', '🐍', '🗄️', '📱', '🔗', '🐧', '🎨'];
let memCards = [], memFlipped = [], memMoves = 0, memTimer = null, memSeconds = 0, memLock = false;

function initMemoryGame() {
  document.getElementById('memReset').addEventListener('click', resetMemory);
  resetMemory();
}

function resetMemory() {
  clearInterval(memTimer);
  memMoves = 0; memSeconds = 0; memFlipped = []; memLock = false;
  document.getElementById('memMoves').textContent = '0';
  document.getElementById('memTime').textContent = '0';

  const pairs = [...MEMORY_ICONS, ...MEMORY_ICONS];
  memCards = pairs.sort(() => Math.random() - 0.5).map((icon, i) => ({ id: i, icon, matched: false }));

  const grid = document.getElementById('memoryGrid');
  grid.innerHTML = memCards.map(c => `
    <div class="memory-card hidden" data-id="${c.id}"></div>
  `).join('');

  grid.querySelectorAll('.memory-card').forEach(card => {
    card.addEventListener('click', () => flipCard(card));
  });
}

function flipCard(card) {
  if (memLock) return;
  const id = parseInt(card.dataset.id);
  const data = memCards[id];
  if (data.matched || card.classList.contains('flipped')) return;

  if (!memTimer) {
    memTimer = setInterval(() => {
      memSeconds++;
      document.getElementById('memTime').textContent = memSeconds;
    }, 1000);
  }

  card.classList.remove('hidden');
  card.classList.add('flipped');
  card.textContent = data.icon;
  memFlipped.push({ card, data });

  if (memFlipped.length === 2) {
    memMoves++;
    document.getElementById('memMoves').textContent = memMoves;
    memLock = true;
    const [a, b] = memFlipped;
    if (a.data.icon === b.data.icon) {
      a.data.matched = b.data.matched = true;
      a.card.classList.add('matched');
      b.card.classList.add('matched');
      memFlipped = [];
      memLock = false;
      if (memCards.every(c => c.matched)) {
        clearInterval(memTimer);
        setTimeout(() => alert(`¡Completado! ${memMoves} movimientos en ${memSeconds}s`), 300);
      }
    } else {
      setTimeout(() => {
        a.card.classList.add('hidden');
        b.card.classList.remove('flipped');
        b.card.classList.add('hidden');
        a.card.classList.remove('flipped');
        a.card.textContent = '';
        b.card.textContent = '';
        memFlipped = [];
        memLock = false;
      }, 800);
    }
  }
}

// --- Quiz Game ---
const QUIZ_QUESTIONS = [
  { q: '¿Qué patrón de diseño garantiza una única instancia de una clase?', options: ['Factory', 'Singleton', 'Observer', 'Strategy'], answer: 1 },
  { q: '¿Cuál es el método HTTP para crear un recurso en REST?', options: ['GET', 'PUT', 'POST', 'DELETE'], answer: 2 },
  { q: '¿Qué significa JDBC?', options: ['Java Database Connectivity', 'Java Data Base Class', 'Joint Database Connection', 'Java Direct Byte Code'], answer: 0 },
  { q: '¿Qué lenguaje usa Android Studio de forma nativa?', options: ['Java y Kotlin', 'Solo Java', 'Solo Swift', 'Dart'], answer: 0 },
  { q: '¿Qué comando Git crea una nueva rama?', options: ['git merge', 'git branch', 'git checkout -b', 'git push'], answer: 2 },
  { q: '¿Cuál NO es una base de datos NoSQL?', options: ['MongoDB', 'Redis', 'MySQL', 'Cassandra'], answer: 2 },
  { q: '¿Qué etiqueta HTML5 es semántica para navegación?', options: ['<div>', '<nav>', '<span>', '<section>'], answer: 1 },
  { q: '¿Qué complejidad tiene la búsqueda binaria?', options: ['O(n)', 'O(log n)', 'O(n²)', 'O(1)'], answer: 1 },
  { q: '¿Qué framework usa Dart?', options: ['React Native', 'Flutter', 'Xamarin', 'Ionic'], answer: 1 },
  { q: '¿Qué vulnerabilidad OWASP inyecta código SQL malicioso?', options: ['XSS', 'CSRF', 'SQL Injection', 'Broken Auth'], answer: 2 }
];

let quizIndex = 0, quizScore = 0, quizAnswered = false;

function initQuizGame() {
  renderQuiz();
}

function renderQuiz() {
  if (quizIndex >= QUIZ_QUESTIONS.length) {
    document.getElementById('quizQuestion').textContent = `¡Fin del quiz! Puntuación: ${quizScore}/${QUIZ_QUESTIONS.length}`;
    document.getElementById('quizOptions').innerHTML = '<button class="btn btn-primary" id="quizRestart">Reiniciar quiz</button>';
    document.getElementById('quizFeedback').textContent = '';
    document.getElementById('quizRestart').addEventListener('click', () => {
      quizIndex = 0; quizScore = 0; quizAnswered = false;
      renderQuiz();
    });
    return;
  }

  const q = QUIZ_QUESTIONS[quizIndex];
  quizAnswered = false;
  document.getElementById('quizCurrent').textContent = quizIndex + 1;
  document.getElementById('quizTotal').textContent = QUIZ_QUESTIONS.length;
  document.getElementById('quizScore').textContent = quizScore;
  document.getElementById('quizQuestion').textContent = q.q;
  document.getElementById('quizFeedback').textContent = '';

  document.getElementById('quizOptions').innerHTML = q.options.map((opt, i) =>
    `<button class="quiz-option" data-index="${i}">${opt}</button>`
  ).join('');

  document.querySelectorAll('.quiz-option').forEach(btn => {
    btn.addEventListener('click', () => {
      if (quizAnswered) return;
      quizAnswered = true;
      const selected = parseInt(btn.dataset.index);
      const correct = q.answer;
      document.querySelectorAll('.quiz-option').forEach((b, i) => {
        if (i === correct) b.classList.add('correct');
        else if (i === selected) b.classList.add('wrong');
      });
      if (selected === correct) {
        quizScore++;
        document.getElementById('quizScore').textContent = quizScore;
        document.getElementById('quizFeedback').textContent = '✓ ¡Correcto!';
        document.getElementById('quizFeedback').style.color = 'var(--success)';
      } else {
        document.getElementById('quizFeedback').textContent = `✗ Incorrecto. Respuesta: ${q.options[correct]}`;
        document.getElementById('quizFeedback').style.color = 'var(--danger)';
      }
      setTimeout(() => { quizIndex++; renderQuiz(); }, 1500);
    });
  });
}

// --- Typing Game ---
const CODE_SNIPPETS = [
  'public static void main(String[] args) {',
  'const fetchData = async () => {',
  'SELECT * FROM usuarios WHERE activo = 1;',
  'function calcularMedia(notas) {',
  'docker compose up -d --build',
  'git commit -m "feat: add login module"',
  '@Override\nprotected void onCreate(Bundle saved) {',
  'app.get("/api/users", (req, res) => {'
];

let typingStart = null, typingInterval = null, currentSnippet = '';

function initTypingGame() {
  newSnippet();
  document.getElementById('typingNew').addEventListener('click', newSnippet);
  document.getElementById('typingInput').addEventListener('input', checkTyping);
}

function newSnippet() {
  currentSnippet = CODE_SNIPPETS[Math.floor(Math.random() * CODE_SNIPPETS.length)];
  document.getElementById('typingSnippet').textContent = currentSnippet;
  document.getElementById('typingInput').value = '';
  document.getElementById('typingWpm').textContent = '0';
  document.getElementById('typingAcc').textContent = '100';
  document.getElementById('typingTime').textContent = '0';
  typingStart = null;
  clearInterval(typingInterval);
}

function checkTyping(e) {
  const input = e.target.value;
  if (!typingStart && input.length > 0) {
    typingStart = Date.now();
    typingInterval = setInterval(() => {
      const secs = Math.floor((Date.now() - typingStart) / 1000);
      document.getElementById('typingTime').textContent = secs;
      const words = input.trim().split(/\s+/).length;
      const wpm = secs > 0 ? Math.round((words / secs) * 60) : 0;
      document.getElementById('typingWpm').textContent = wpm;
    }, 500);
  }

  let correct = 0;
  for (let i = 0; i < input.length; i++) {
    if (input[i] === currentSnippet[i]) correct++;
  }
  const acc = input.length > 0 ? Math.round((correct / input.length) * 100) : 100;
  document.getElementById('typingAcc').textContent = acc;

  if (input === currentSnippet) {
    clearInterval(typingInterval);
    const secs = Math.floor((Date.now() - typingStart) / 1000);
    setTimeout(() => alert(`¡Completado en ${secs}s con ${acc}% de precisión!`), 200);
  }
}

// --- Debug Game ---
const DEBUG_CHALLENGES = [
  {
    lines: [
      'public int dividir(int a, int b) {',
      '    return a / b;  // ← Bug: división por cero',
      '}',
      'public void main() {',
      '    System.out.println(dividir(10, 0));',
      '}'
    ],
    bugLine: 1,
    explanation: 'Falta validar división por cero (ArithmeticException).'
  },
  {
    lines: [
      'function getUser(id) {',
      '    return users[id];  // ← Bug: no valida si existe',
      '}',
      'const user = getUser(999);',
      'console.log(user.name);  // TypeError'
    ],
    bugLine: 1,
    explanation: 'Debería comprobar si el usuario existe antes de acceder.'
  },
  {
    lines: [
      'SELECT * FROM productos',
      'WHERE nombre = \'" + input + "\';  // ← Bug: SQL Injection',
      '// Usar PreparedStatement en su lugar'
    ],
    bugLine: 1,
    explanation: 'Concatenación directa de input — vulnerable a SQL Injection.'
  },
  {
    lines: [
      'const express = require("express");',
      'app.get("/admin", (req, res) => {  // ← Bug: sin autenticación',
      '    res.json(secretData);',
      '});'
    ],
    bugLine: 1,
    explanation: 'Ruta admin sin middleware de autenticación/autorización.'
  }
];

let debugIndex = 0;

function initDebugGame() {
  renderDebug();
  document.getElementById('debugNext').addEventListener('click', () => {
    debugIndex = (debugIndex + 1) % DEBUG_CHALLENGES.length;
    renderDebug();
  });
}

function renderDebug() {
  const challenge = DEBUG_CHALLENGES[debugIndex];
  const codeEl = document.getElementById('debugCode');
  codeEl.innerHTML = challenge.lines.map((line, i) =>
    `<div class="debug-line" data-line="${i}">${i + 1}. ${escapeHtml(line)}</div>`
  ).join('');
  document.getElementById('debugFeedback').textContent = 'Haz clic en la línea con el bug.';

  codeEl.querySelectorAll('.debug-line').forEach(lineEl => {
    lineEl.addEventListener('click', () => {
      const line = parseInt(lineEl.dataset.line);
      codeEl.querySelectorAll('.debug-line').forEach(l => l.classList.remove('highlight-right', 'highlight-wrong'));
      if (line === challenge.bugLine) {
        lineEl.classList.add('highlight-right');
        document.getElementById('debugFeedback').textContent = '✓ ¡Correcto! ' + challenge.explanation;
        document.getElementById('debugFeedback').style.color = 'var(--success)';
      } else {
        lineEl.classList.add('highlight-wrong');
        document.getElementById('debugFeedback').textContent = '✗ Esa no es la línea. Inténtalo de nuevo.';
        document.getElementById('debugFeedback').style.color = 'var(--danger)';
      }
    });
  });
}

function escapeHtml(str) {
  return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

// --- Match Game ---
const MATCH_PAIRS = [
  { tech: 'Java', category: 'Backend / OOP' },
  { tech: 'React', category: 'Frontend SPA' },
  { tech: 'MongoDB', category: 'Base NoSQL' },
  { tech: 'Kotlin', category: 'Android nativo' },
  { tech: 'Docker', category: 'Contenedores' },
  { tech: 'MySQL', category: 'Base relacional' },
  { tech: 'Git', category: 'Control versiones' },
  { tech: 'Flutter', category: 'Multiplataforma móvil' }
];

let matchSelected = null, matchScore = 0, matchMatched = new Set();

function initMatchGame() {
  document.getElementById('matchReset').addEventListener('click', resetMatch);
  resetMatch();
}

function resetMatch() {
  matchSelected = null;
  matchScore = 0;
  matchMatched = new Set();
  document.getElementById('matchScore').textContent = '0';
  document.getElementById('matchTotal').textContent = MATCH_PAIRS.length;

  const techs = shuffle([...MATCH_PAIRS]);
  const cats = shuffle(MATCH_PAIRS.map(p => p.category));

  document.getElementById('matchTech').innerHTML = techs.map(p =>
    `<div class="match-item" data-tech="${p.tech}" data-cat="${p.category}">${p.tech}</div>`
  ).join('');

  document.getElementById('matchCategory').innerHTML = cats.map(c =>
    `<div class="match-item" data-category="${c}">${c}</div>`
  ).join('');

  document.querySelectorAll('#matchTech .match-item').forEach(el => {
    el.addEventListener('click', () => selectMatch(el, 'tech'));
  });
  document.querySelectorAll('#matchCategory .match-item').forEach(el => {
    el.addEventListener('click', () => selectMatch(el, 'category'));
  });
}

function selectMatch(el, type) {
  if (el.classList.contains('matched')) return;

  if (!matchSelected) {
    matchSelected = { el, type };
    el.classList.add('selected');
    return;
  }

  if (matchSelected.type === type) {
    matchSelected.el.classList.remove('selected');
    matchSelected = { el, type };
    el.classList.add('selected');
    return;
  }

  const techEl = matchSelected.type === 'tech' ? matchSelected.el : el;
  const catEl = matchSelected.type === 'category' ? matchSelected.el : el;
  const expectedCat = techEl.dataset.cat;
  const selectedCat = catEl.dataset.category;

  matchSelected.el.classList.remove('selected');

  if (expectedCat === selectedCat) {
    techEl.classList.add('matched');
    catEl.classList.add('matched');
    matchScore++;
    document.getElementById('matchScore').textContent = matchScore;
    if (matchScore === MATCH_PAIRS.length) {
      setTimeout(() => alert('¡Todos emparejados correctamente!'), 300);
    }
  } else {
    techEl.classList.add('wrong');
    catEl.classList.add('wrong');
    setTimeout(() => {
      techEl.classList.remove('wrong');
      catEl.classList.remove('wrong');
    }, 600);
  }
  matchSelected = null;
}

function shuffle(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}
