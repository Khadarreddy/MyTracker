const STORAGE_KEY = 'skill-tracker-state';

const defaultState = () => ({
  completed: {},
  solvedProblems: {},
  problemCounts: {},
  activityLog: {},
  lastActiveDate: null,
});

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultState();
    const parsed = JSON.parse(raw);
    return { ...defaultState(), ...parsed, solvedProblems: parsed.solvedProblems || {} };
  } catch {
    return defaultState();
  }
}

function saveState(state) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function todayKey() {
  return new Date().toISOString().slice(0, 10);
}

function isLoggedToday(state) {
  return !!state.activityLog[todayKey()];
}

function logActivity(state) {
  const key = todayKey();
  state.activityLog[key] = (state.activityLog[key] || 0) + 1;
  state.lastActiveDate = key;
  return state;
}

function calculateStreak(activityLog) {
  if (Object.keys(activityLog).length === 0) return 0;

  let streak = 0;
  const checkDate = new Date();
  checkDate.setHours(0, 0, 0, 0);

  if (!activityLog[checkDate.toISOString().slice(0, 10)]) {
    checkDate.setDate(checkDate.getDate() - 1);
  }

  while (activityLog[checkDate.toISOString().slice(0, 10)]) {
    streak++;
    checkDate.setDate(checkDate.getDate() - 1);
  }

  return streak;
}

function getBackendIds() {
  const ids = [];
  ROADMAPS.backend.steps.forEach((step) => {
    step.topics.forEach((_, i) => ids.push(`${step.id}-topic-${i}`));
    step.projects.forEach((_, i) => ids.push(`${step.id}-project-${i}`));
  });
  ROADMAPS.backend.portfolio.forEach((_, i) => ids.push(`portfolio-${i}`));
  ROADMAPS.backend.interviewPrep.forEach((_, i) => ids.push(`interview-${i}`));
  return ids;
}

function getDsaIds() {
  const ids = [];
  ROADMAPS.dsa.categories.forEach((cat) => {
    cat.patterns.forEach((p) => ids.push(`dsa-${p.id}`));
  });
  return ids;
}

function getPatternProblemIds(patternId) {
  const problems = LEETCODE_BY_PATTERN[patternId];
  if (!problems) return [];
  const ids = [];
  ['easy', 'medium', 'hard'].forEach((tier) => {
    (problems[tier] || []).forEach((_, i) => ids.push(problemId(patternId, tier, i)));
  });
  return ids;
}

function getAllLeetcodeIds() {
  const ids = [];
  Object.keys(LEETCODE_BY_PATTERN).forEach((patternId) => {
    ids.push(...getPatternProblemIds(patternId));
  });
  return ids;
}

function countSolved(ids, solved) {
  return ids.filter((id) => solved[id]).length;
}

function countCompleted(ids, completed) {
  return ids.filter((id) => completed[id]).length;
}

function getStepIds(step) {
  const ids = [];
  step.topics.forEach((_, i) => ids.push(`${step.id}-topic-${i}`));
  step.projects.forEach((_, i) => ids.push(`${step.id}-project-${i}`));
  return ids;
}

function getPatternSolvedCount(patternId, state) {
  return countSolved(getPatternProblemIds(patternId), state.solvedProblems);
}

function getPatternTotalCount(patternId) {
  return getPatternProblemIds(patternId).length;
}

function syncPatternCompletion(patternId, state) {
  const id = `dsa-${patternId}`;
  const total = getPatternTotalCount(patternId);
  const solved = getPatternSolvedCount(patternId, state);
  state.problemCounts[id] = solved;
  if (total > 0 && solved >= total) {
    state.completed[id] = true;
  }
}

/* ── Animations ── */
function spawnConfetti() {
  const container = document.getElementById('confetti-container');
  if (!container) return;
  const colors = ['#6366f1', '#10b981', '#fbbf24', '#f87171', '#818cf8', '#34d399'];
  for (let i = 0; i < 50; i++) {
    const piece = document.createElement('div');
    piece.className = 'confetti-piece';
    piece.style.left = `${Math.random() * 100}%`;
    piece.style.background = colors[Math.floor(Math.random() * colors.length)];
    piece.style.animationDuration = `${2 + Math.random() * 2}s`;
    piece.style.animationDelay = `${Math.random() * 0.5}s`;
    piece.style.borderRadius = Math.random() > 0.5 ? '50%' : '2px';
    piece.style.width = `${6 + Math.random() * 8}px`;
    piece.style.height = piece.style.width;
    container.appendChild(piece);
    setTimeout(() => piece.remove(), 4500);
  }
}

let toastTimer;
function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2800);
}

function animateStreak() {
  const badge = document.querySelector('.streak-badge');
  if (badge) {
    badge.style.transform = 'scale(1.08)';
    setTimeout(() => { badge.style.transform = ''; }, 300);
  }
}

/* ── Render helpers ── */
function renderHeatmap(activityLog) {
  const container = document.getElementById('heatmap');
  container.innerHTML = '';

  const today = new Date();
  for (let i = 89; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(d.getDate() - i);
    const key = d.toISOString().slice(0, 10);
    const count = activityLog[key] || 0;

    const cell = document.createElement('div');
    cell.className = 'heatmap-day';
    cell.style.animationDelay = `${(89 - i) * 0.008}s`;
    cell.title = `${key}: ${count} session(s)`;
    if (count >= 3) cell.classList.add('level-3');
    else if (count >= 2) cell.classList.add('level-2');
    else if (count >= 1) cell.classList.add('level-1');

    container.appendChild(cell);
  }
}

function renderDashboard(state) {
  const backendIds = getBackendIds();
  const dsaIds = getDsaIds();
  const lcIds = getAllLeetcodeIds();
  const backendDone = countCompleted(backendIds, state.completed);
  const dsaDone = countCompleted(dsaIds, state.completed);
  const lcDone = countSolved(lcIds, state.solvedProblems);
  const streak = calculateStreak(state.activityLog);

  document.getElementById('streak-count').textContent = streak;
  document.getElementById('stat-backend').textContent = `${backendDone}/${backendIds.length}`;
  document.getElementById('stat-dsa').textContent = `${lcDone}/${lcIds.length}`;
  document.getElementById('stat-total').textContent = backendDone + dsaDone;

  const backendPct = backendIds.length ? (backendDone / backendIds.length) * 100 : 0;
  const lcPct = lcIds.length ? (lcDone / lcIds.length) * 100 : 0;

  document.getElementById('progress-backend-fill').style.width = `${backendPct}%`;
  document.getElementById('progress-backend-label').textContent = `${Math.round(backendPct)}%`;
  document.getElementById('progress-dsa-fill').style.width = `${lcPct}%`;
  document.getElementById('progress-dsa-label').textContent = `${Math.round(lcPct)}% (${lcDone} problems)`;

  const logBtn = document.getElementById('btn-log-today');
  const loggedMsg = document.getElementById('logged-msg');
  if (isLoggedToday(state)) {
    logBtn.disabled = true;
    logBtn.textContent = 'Logged today ✓';
    loggedMsg.textContent = 'Great work — keep the streak alive!';
  } else {
    logBtn.disabled = false;
    logBtn.textContent = "Log today's study session";
    loggedMsg.textContent = '';
  }

  renderHeatmap(state.activityLog);
}

function createCheckItem(id, label, state) {
  const item = document.createElement('div');
  item.className = 'check-item' + (state.completed[id] ? ' done' : '');

  const checkbox = document.createElement('input');
  checkbox.type = 'checkbox';
  checkbox.id = id;
  checkbox.checked = !!state.completed[id];

  const labelEl = document.createElement('label');
  labelEl.htmlFor = id;
  labelEl.textContent = label;

  checkbox.addEventListener('change', () => {
    state.completed[id] = checkbox.checked;
    item.classList.toggle('done', checkbox.checked);
    if (checkbox.checked) checkbox.classList.add('check-pop');
    saveState(state);
    renderDashboard(state);
    updateStepProgress(state);
  });

  item.appendChild(checkbox);
  item.appendChild(labelEl);
  return item;
}

function createChecklistGroup(title, items, state) {
  const group = document.createElement('div');
  group.className = 'checklist-group';

  if (title) {
    const heading = document.createElement('h4');
    heading.textContent = title;
    group.appendChild(heading);
  }

  items.forEach(({ id, label }) => {
    group.appendChild(createCheckItem(id, label, state));
  });

  return group;
}

function updateStepProgress(state) {
  ROADMAPS.backend.steps.forEach((step) => {
    const ids = getStepIds(step);
    const done = countCompleted(ids, state.completed);
    const el = document.querySelector(`[data-step-progress="${step.id}"]`);
    if (el) el.textContent = `${done}/${ids.length}`;
  });

  ROADMAPS.dsa.categories.forEach((cat) => {
    const ids = cat.patterns.map((p) => `dsa-${p.id}`);
    const done = countCompleted(ids, state.completed);
    const el = document.querySelector(`[data-cat-progress="${cat.id}"]`);
    if (el) el.textContent = `${done}/${ids.length}`;
  });

  document.querySelectorAll('[data-pattern-solved]').forEach((el) => {
    const patternId = el.dataset.patternSolved;
    const solved = getPatternSolvedCount(patternId, state);
    const total = getPatternTotalCount(patternId);
    el.textContent = `${solved}/${total} solved`;
    el.classList.toggle('solved', solved > 0);
  });
}

function createBackendTopicItem(itemId, label, state, accentClass) {
  const resources = getBackendResources(itemId);
  const card = document.createElement('div');
  card.className = 'topic-card' + (state.completed[itemId] ? ' done' : '');

  const header = document.createElement('div');
  header.className = 'topic-header';

  const checkbox = document.createElement('input');
  checkbox.type = 'checkbox';
  checkbox.id = itemId;
  checkbox.checked = !!state.completed[itemId];

  const info = document.createElement('div');
  info.className = 'topic-info';

  const name = document.createElement('label');
  name.className = 'topic-name';
  name.htmlFor = itemId;
  name.textContent = label;

  const meta = document.createElement('div');
  meta.className = 'topic-meta';
  const countBadge = document.createElement('span');
  countBadge.className = 'topic-stat';
  countBadge.textContent = `${resources.length} resource${resources.length !== 1 ? 's' : ''}`;
  meta.appendChild(countBadge);

  info.appendChild(name);
  info.appendChild(meta);

  const toggle = document.createElement('button');
  toggle.className = 'topic-toggle';
  toggle.type = 'button';
  toggle.textContent = '▼';
  toggle.title = 'Show learning resources';
  if (resources.length === 0) toggle.style.visibility = 'hidden';

  header.appendChild(checkbox);
  header.appendChild(info);
  if (resources.length) header.appendChild(toggle);

  const body = document.createElement('div');
  body.className = 'topic-resources collapse-panel';

  if (resources.length) {
    const inner = document.createElement('div');
    inner.className = 'collapse-inner';

    const list = document.createElement('div');
    list.className = 'resource-links';
    resources.forEach((res) => {
      const row = document.createElement('div');
      row.className = 'resource-link-item';

      const link = document.createElement('a');
      link.href = res.url;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.textContent = res.title;

      const badge = document.createElement('span');
      badge.className = `resource-badge ${res.type}`;
      badge.textContent = resourceTypeLabel(res.type);

      row.appendChild(link);
      row.appendChild(badge);
      list.appendChild(row);
    });
    inner.appendChild(list);
    body.appendChild(inner);
  }

  toggle.addEventListener('click', (e) => {
    e.stopPropagation();
    card.classList.toggle('open');
  });

  header.addEventListener('click', (e) => {
    if (e.target === checkbox || e.target === name) return;
    if (resources.length) card.classList.toggle('open');
  });

  checkbox.addEventListener('change', () => {
    state.completed[itemId] = checkbox.checked;
    card.classList.toggle('done', checkbox.checked);
    saveState(state);
    renderDashboard(state);
    updateStepProgress(state);
    if (checkbox.checked) showToast(`Topic completed: ${label} ✓`);
  });

  card.appendChild(header);
  card.appendChild(body);
  return card;
}

function createBackendTopicGroup(title, items, state) {
  const group = document.createElement('div');
  group.className = 'checklist-group';

  if (title) {
    const heading = document.createElement('h4');
    heading.textContent = title;
    group.appendChild(heading);
  }

  items.forEach(({ id, label }) => {
    group.appendChild(createBackendTopicItem(id, label, state));
  });

  return group;
}

function renderBackend(state) {
  const container = document.getElementById('backend-content');
  container.innerHTML = '';

  const roadmap = ROADMAPS.backend;

  const header = document.createElement('div');
  header.className = 'roadmap-header';
  header.innerHTML = `
    <h2>${roadmap.title}</h2>
    <p class="subtitle">${roadmap.subtitle} · curated docs, courses & videos for every topic</p>
  `;
  container.appendChild(header);

  const howTo = document.createElement('div');
  howTo.className = 'advice-box';
  howTo.innerHTML = `<strong>How to use:</strong> Expand each topic to find curated docs, courses, videos, and articles. Study the resources, then check off the topic when you understand it.`;
  container.appendChild(howTo);

  roadmap.steps.forEach((step, index) => {
    const ids = getStepIds(step);
    const done = countCompleted(ids, state.completed);

    const card = document.createElement('div');
    card.className = 'step-card glass-card' + (index === 0 ? ' open' : '');

    const stepHeader = document.createElement('div');
    stepHeader.className = 'step-header';
    stepHeader.innerHTML = `
      <div class="step-title-wrap">
        <div class="step-title">${step.title}</div>
        <div class="step-desc">${step.description}</div>
      </div>
      <span class="step-progress-mini" data-step-progress="${step.id}">${done}/${ids.length}</span>
      <span class="step-chevron">▼</span>
    `;
    stepHeader.addEventListener('click', () => card.classList.toggle('open'));

    const body = document.createElement('div');
    body.className = 'step-body collapse-panel';

    const inner = document.createElement('div');
    inner.className = 'collapse-inner';

    inner.appendChild(createBackendTopicGroup('Learn', step.topics.map((t, i) => ({
      id: `${step.id}-topic-${i}`,
      label: t,
    })), state));

    if (step.projects.length) {
      inner.appendChild(createBackendTopicGroup('Project Ideas', step.projects.map((p, i) => ({
        id: `${step.id}-project-${i}`,
        label: p,
      })), state));
    }

    body.appendChild(inner);

    card.appendChild(stepHeader);
    card.appendChild(body);
    container.appendChild(card);
  });

  const portfolioTitle = document.createElement('h3');
  portfolioTitle.className = 'section-title';
  portfolioTitle.textContent = 'Portfolio Projects';
  container.appendChild(portfolioTitle);

  const portfolioGroup = createBackendTopicGroup('', roadmap.portfolio.map((p, i) => ({
    id: `portfolio-${i}`,
    label: p,
  })), state);
  container.appendChild(portfolioGroup);

  const interviewTitle = document.createElement('h3');
  interviewTitle.className = 'section-title';
  interviewTitle.textContent = 'Interview Preparation';
  container.appendChild(interviewTitle);

  container.appendChild(createBackendTopicGroup('Focus areas', roadmap.interviewPrep.map((p, i) => ({
    id: `interview-${i}`,
    label: p,
  })), state));

  const advice = document.createElement('div');
  advice.className = 'advice-box';
  advice.style.marginTop = '1.5rem';
  advice.innerHTML = `<strong>Final advice:</strong> ${roadmap.advice}`;
  container.appendChild(advice);
}

function createProblemTier(tier, problems, patternId, state, onUpdate) {
  if (!problems || problems.length === 0) return null;

  const tierEl = document.createElement('div');
  tierEl.className = `problem-tier ${tier}`;

  const heading = document.createElement('h5');
  heading.innerHTML = `<span class="tier-dot"></span> ${tier}`;
  tierEl.appendChild(heading);

  const links = document.createElement('div');
  links.className = 'problem-links';

  problems.forEach((problem, index) => {
    const pid = problemId(patternId, tier, index);
    const isSolved = !!state.solvedProblems[pid];

    const row = document.createElement('div');
    row.className = 'problem-link-item' + (isSolved ? ' solved' : '');

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = isSolved;

    const link = document.createElement('a');
    link.href = leetcodeUrl(problem.slug);
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.textContent = problem.title;

    const badge = document.createElement('span');
    badge.className = 'lc-badge';
    badge.textContent = 'LC';

    checkbox.addEventListener('change', () => {
      state.solvedProblems[pid] = checkbox.checked;
      row.classList.toggle('solved', checkbox.checked);
      syncPatternCompletion(patternId, state);
      if (checkbox.checked) {
        logActivity(state);
        checkbox.classList.add('check-pop');
        showToast(`Nice! "${problem.title}" marked solved 🎯`);
      }
      saveState(state);
      onUpdate();
    });

    link.addEventListener('click', (e) => e.stopPropagation());

    row.appendChild(checkbox);
    row.appendChild(link);
    row.appendChild(badge);
    links.appendChild(row);
  });

  tierEl.appendChild(links);
  return tierEl;
}

function createDsaPatternItem(pattern, state, onUpdate) {
  const patternId = pattern.id;
  const id = `dsa-${patternId}`;
  const problems = LEETCODE_BY_PATTERN[patternId] || { easy: [], medium: [], hard: [] };
  const solved = getPatternSolvedCount(patternId, state);
  const total = getPatternTotalCount(patternId);

  const card = document.createElement('div');
  card.className = 'pattern-card' + (state.completed[id] ? ' mastered' : '');

  const header = document.createElement('div');
  header.className = 'pattern-header';

  const checkbox = document.createElement('input');
  checkbox.type = 'checkbox';
  checkbox.id = id;
  checkbox.checked = !!state.completed[id];

  const info = document.createElement('div');
  info.className = 'pattern-info';

  const name = document.createElement('label');
  name.className = 'pattern-name';
  name.htmlFor = id;
  name.textContent = pattern.name;

  const stats = document.createElement('div');
  stats.className = 'pattern-stats';

  const solvedStat = document.createElement('span');
  solvedStat.className = 'pattern-stat' + (solved > 0 ? ' solved' : '');
  solvedStat.dataset.patternSolved = patternId;
  solvedStat.textContent = `${solved}/${total} solved`;

  stats.appendChild(solvedStat);
  info.appendChild(name);
  info.appendChild(stats);

  const toggle = document.createElement('button');
  toggle.className = 'pattern-toggle';
  toggle.type = 'button';
  toggle.textContent = '▼';
  toggle.title = 'Show LeetCode problems';

  header.appendChild(checkbox);
  header.appendChild(info);
  header.appendChild(toggle);

  const problemsWrap = document.createElement('div');
  problemsWrap.className = 'pattern-problems collapse-panel';

  const inner = document.createElement('div');
  inner.className = 'collapse-inner';

  const grid = document.createElement('div');
  grid.className = 'problems-grid';

  ['easy', 'medium', 'hard'].forEach((tier) => {
    const tierEl = createProblemTier(tier, problems[tier], patternId, state, () => {
      syncPatternCompletion(patternId, state);
      checkbox.checked = !!state.completed[id];
      card.classList.toggle('mastered', !!state.completed[id]);
      onUpdate();
    });
    if (tierEl) grid.appendChild(tierEl);
  });

  if (total === 0) {
    const empty = document.createElement('p');
    empty.className = 'no-problems';
    empty.textContent = 'No curated problems yet for this pattern.';
    grid.appendChild(empty);
  }

  inner.appendChild(grid);
  problemsWrap.appendChild(inner);

  toggle.addEventListener('click', (e) => {
    e.stopPropagation();
    card.classList.toggle('open');
  });

  header.addEventListener('click', (e) => {
    if (e.target === checkbox || e.target === name) return;
    card.classList.toggle('open');
  });

  checkbox.addEventListener('change', () => {
    state.completed[id] = checkbox.checked;
    card.classList.toggle('mastered', checkbox.checked);
    saveState(state);
    onUpdate();
  });

  card.appendChild(header);
  card.appendChild(problemsWrap);
  return card;
}

function renderDsa(state) {
  const container = document.getElementById('dsa-content');
  container.innerHTML = '';

  const roadmap = ROADMAPS.dsa;
  const totalPatterns = getDsaIds().length;
  const lcTotal = getAllLeetcodeIds().length;

  const header = document.createElement('div');
  header.className = 'roadmap-header';
  header.innerHTML = `
    <h2>${roadmap.title}</h2>
    <p class="subtitle">${roadmap.subtitle} · ${totalPatterns} patterns · ${lcTotal} LeetCode problems</p>
  `;
  container.appendChild(header);

  const howTo = document.createElement('div');
  howTo.className = 'advice-box dsa';
  howTo.innerHTML = `<strong>How to use:</strong> Expand each pattern, open LeetCode links, and check off problems as you solve them. Master Easy → Medium → Hard within each pattern.`;
  container.appendChild(howTo);

  const onUpdate = () => {
    renderDashboard(state);
    updateStepProgress(state);
  };

  roadmap.categories.forEach((cat, catIndex) => {
    const ids = cat.patterns.map((p) => `dsa-${p.id}`);
    const done = countCompleted(ids, state.completed);

    const card = document.createElement('div');
    card.className = 'category-card glass-card';
    card.style.animationDelay = `${catIndex * 0.06}s`;

    const catHeader = document.createElement('div');
    catHeader.className = 'category-header';
    catHeader.innerHTML = `
      <span>${cat.name}</span>
      <span data-cat-progress="${cat.id}">${done}/${ids.length}</span>
    `;

    const body = document.createElement('div');
    body.className = 'category-body';

    cat.patterns.forEach((pattern) => {
      body.appendChild(createDsaPatternItem(pattern, state, onUpdate));
    });

    card.appendChild(catHeader);
    card.appendChild(body);
    container.appendChild(card);
  });

  const advice = document.createElement('div');
  advice.className = 'advice-box dsa';
  advice.style.marginTop = '1rem';
  advice.innerHTML = `<strong>Tip:</strong> ${roadmap.advice}`;
  container.appendChild(advice);
}

function switchTab(tabId) {
  document.querySelectorAll('.nav-tab').forEach((t) => {
    t.classList.toggle('active', t.dataset.track === tabId);
  });
  document.querySelectorAll('.panel').forEach((p) => {
    p.classList.toggle('active', p.id === `panel-${tabId}`);
  });
}

function applyTheme(theme) {
  const root = document.documentElement;
  root.setAttribute('data-theme', theme);
  localStorage.setItem('skill-tracker-theme', theme);

  const toggle = document.getElementById('theme-toggle');
  const icon = toggle?.querySelector('.theme-icon');
  if (icon) {
    icon.textContent = theme === 'light' ? '☀️' : '🌙';
  }
}

function initScrollPerformance() {
  let scrollTimer;
  const root = document.documentElement;

  window.addEventListener('scroll', () => {
    root.classList.add('is-scrolling');
    clearTimeout(scrollTimer);
    scrollTimer = setTimeout(() => root.classList.remove('is-scrolling'), 140);
  }, { passive: true });
}

function init() {
  const savedTheme = localStorage.getItem('skill-tracker-theme') || 'dark';
  applyTheme(savedTheme);
  initScrollPerformance();

  let state = loadState();

  Object.keys(LEETCODE_BY_PATTERN).forEach((patternId) => {
    syncPatternCompletion(patternId, state);
  });
  saveState(state);

  renderDashboard(state);
  renderBackend(state);
  renderDsa(state);

  document.querySelectorAll('.nav-tab').forEach((tab) => {
    tab.addEventListener('click', () => switchTab(tab.dataset.track));
  });

  document.getElementById('theme-toggle').addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme') || 'dark';
    applyTheme(currentTheme === 'dark' ? 'light' : 'dark');
  });

  document.getElementById('btn-log-today').addEventListener('click', () => {
    if (!isLoggedToday(state)) {
      state = logActivity(state);
      saveState(state);
      renderDashboard(state);
      spawnConfetti();
      animateStreak();
      showToast('Study session logged! Streak updated 🔥');
    }
  });

  switchTab('dashboard');
}

document.addEventListener('DOMContentLoaded', init);
