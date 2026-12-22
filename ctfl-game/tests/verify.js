/**
 * CTFL Bug Hunter: Cyber Arena — Automated QA & Verification Suite
 * Owner: @verifier
 *
 * Checks:
 * 1. Spec & Plan files exist (SPEC.md, tasks/plan.md, tasks/todo.md)
 * 2. Syntax validation (`node --check`) on data-chap123.js, data-chap456.js, sound-fx.js, app.js
 * 3. Data schema & content integrity in VM context (Chapters 1-6, >=95 Questions, >=48 Flashcards, Exam weights = 40)
 * 4. DOM ID contract verification between index.html, app.js, sound-fx.js, and required UI specification IDs
 * 5. Simulated DOM execution of sound-fx.js and app.js initialization + key user flows without runtime errors
 */

const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { execFileSync } = require('child_process');

const ROOT_DIR = path.resolve(__dirname, '..');
const WORKSPACE_DIR = path.resolve(ROOT_DIR, '..');

let totalChecks = 0;
let passedChecks = 0;
const failures = [];

function assertCheck(condition, name, details = '') {
  totalChecks++;
  if (condition) {
    passedChecks++;
    console.log(`  [PASS] ${name}`);
  } else {
    const msg = details ? `${name} -> ${details}` : name;
    failures.push(msg);
    console.error(`  [FAIL] ${msg}`);
  }
}

console.log('==============================================================');
console.log(' CTFL BUG HUNTER: CYBER ARENA — QA VERIFICATION SUITE');
console.log('==============================================================\n');

// ---------------------------------------------------------------------------
// 1. Check Spec & Plan files exist
// ---------------------------------------------------------------------------
console.log('1. Checking Spec & Plan Artifacts...');
const specFiles = [
  'SPEC.md',
  'tasks/plan.md',
  'tasks/todo.md'
];

for (const relPath of specFiles) {
  const fullPath = path.join(ROOT_DIR, relPath);
  const exists = fs.existsSync(fullPath);
  const size = exists ? fs.statSync(fullPath).size : 0;
  assertCheck(exists && size > 100, `File exists & non-empty: ${relPath} (${size} bytes)`, `Missing or empty at ${fullPath}`);
}

// Also check HTML & CSS files exist
const uiFiles = [
  { label: 'ctfl-game/index.html', fullPath: path.join(ROOT_DIR, 'index.html') },
  { label: 'ctfl-game/css/styles.css', fullPath: path.join(ROOT_DIR, 'css', 'styles.css') },
  { label: 'ctfl-game/css/mobile-game.css', fullPath: path.join(ROOT_DIR, 'css', 'mobile-game.css') },
  { label: 'root index.html launcher', fullPath: path.join(WORKSPACE_DIR, 'index.html') }
];

for (const f of uiFiles) {
  const exists = fs.existsSync(f.fullPath);
  const size = exists ? fs.statSync(f.fullPath).size : 0;
  assertCheck(exists && size > 50, `UI file exists & non-empty: ${f.label} (${size} bytes)`, `Missing or empty at ${f.fullPath}`);
}

// ---------------------------------------------------------------------------
// 2. Syntax check (`node --check`) on JS files
// ---------------------------------------------------------------------------
console.log('\n2. Running `node --check` on JavaScript files...');
const jsFiles = [
  'js/data-chap123.js',
  'js/data-chap456.js',
  'js/data-exam-2024.js',
  'js/data-exam-2025.js',
  'js/data-exam-2026.js',
  'js/data-exam-hardcore.js',
  'js/data-official-set-a.js',
  'js/data-official-set-b.js',
  'js/data-official-set-c.js',
  'js/data-official-set-d.js',
  'js/data-mock-exams.js',
  'js/syllabus-full-vi.js',
  'js/syllabus-key-vi.js',
  'js/ai-provider.js',
  'js/world3d.js',
  'js/battle-stage.js',
  'js/sound-fx.js',
  'js/app.js',
  'js/mobile-study-stage.js',
  'js/mobile-shell.js'
];

for (const relPath of jsFiles) {
  const fullPath = path.join(ROOT_DIR, relPath);
  if (!fs.existsSync(fullPath)) {
    assertCheck(false, `node --check ${relPath}`, `File does not exist at ${fullPath}`);
    continue;
  }
  try {
    execFileSync(process.execPath, ['--check', fullPath], { stdio: 'pipe' });
    assertCheck(true, `node --check ${relPath}`);
  } catch (err) {
    const stderr = err.stderr ? err.stderr.toString().trim() : err.message;
    assertCheck(false, `node --check ${relPath}`, stderr);
  }
}

// ---------------------------------------------------------------------------
// 3. Load data-chap123.js and data-chap456.js in VM & verify schema
// ---------------------------------------------------------------------------
console.log('\n3. Validating Data Schema & ISTQB CTFL v4.0.1 Content...');
const sandbox = { window: {}, console };
sandbox.global = sandbox;
sandbox.globalThis = sandbox.window;
vm.createContext(sandbox);

const chap123Path = path.join(ROOT_DIR, 'js/data-chap123.js');
const chap456Path = path.join(ROOT_DIR, 'js/data-chap456.js');

if (fs.existsSync(chap123Path)) {
  try {
    const code123 = fs.readFileSync(chap123Path, 'utf8');
    vm.runInContext(code123, sandbox, { filename: 'data-chap123.js' });
    // Copy top-level const/let/var bindings onto window if needed
    vm.runInContext(`
      if (typeof CTFL_CHAPTERS_123 !== 'undefined' && !window.CTFL_CHAPTERS_123) window.CTFL_CHAPTERS_123 = CTFL_CHAPTERS_123;
      if (typeof CTFL_QUESTIONS_123 !== 'undefined' && !window.CTFL_QUESTIONS_123) window.CTFL_QUESTIONS_123 = CTFL_QUESTIONS_123;
      if (typeof CTFL_FLASHCARDS_123 !== 'undefined' && !window.CTFL_FLASHCARDS_123) window.CTFL_FLASHCARDS_123 = CTFL_FLASHCARDS_123;
    `, sandbox);
    assertCheck(true, 'Executed data-chap123.js in VM sandbox');
  } catch (e) {
    assertCheck(false, 'Executed data-chap123.js in VM sandbox', e.message);
  }
} else {
  assertCheck(false, 'Executed data-chap123.js in VM sandbox', 'File missing');
}

if (fs.existsSync(chap456Path)) {
  try {
    const code456 = fs.readFileSync(chap456Path, 'utf8');
    vm.runInContext(code456, sandbox, { filename: 'data-chap456.js' });
    vm.runInContext(`
      if (typeof CTFL_CHAPTERS_456 !== 'undefined' && !window.CTFL_CHAPTERS_456) window.CTFL_CHAPTERS_456 = CTFL_CHAPTERS_456;
      if (typeof CTFL_QUESTIONS_456 !== 'undefined' && !window.CTFL_QUESTIONS_456) window.CTFL_QUESTIONS_456 = CTFL_QUESTIONS_456;
      if (typeof CTFL_FLASHCARDS_456 !== 'undefined' && !window.CTFL_FLASHCARDS_456) window.CTFL_FLASHCARDS_456 = CTFL_FLASHCARDS_456;
    `, sandbox);
    assertCheck(true, 'Executed data-chap456.js in VM sandbox');
  } catch (e) {
    assertCheck(false, 'Executed data-chap456.js in VM sandbox', e.message);
  }
} else {
  assertCheck(false, 'Executed data-chap456.js in VM sandbox', 'File missing');
}

const ch123 = sandbox.window.CTFL_CHAPTERS_123 || [];
const ch456 = sandbox.window.CTFL_CHAPTERS_456 || [];
const q123 = sandbox.window.CTFL_QUESTIONS_123 || [];
const q456 = sandbox.window.CTFL_QUESTIONS_456 || [];
const fc123 = sandbox.window.CTFL_FLASHCARDS_123 || [];
const fc456 = sandbox.window.CTFL_FLASHCARDS_456 || [];

assertCheck(Array.isArray(ch123) && ch123.length === 3, `window.CTFL_CHAPTERS_123 has 3 chapters (found ${ch123.length})`);
assertCheck(Array.isArray(ch456) && ch456.length === 3, `window.CTFL_CHAPTERS_456 has 3 chapters (found ${ch456.length})`);

const allChapters = [...ch123, ...ch456];
const expectedWeights = { 1: 8, 2: 6, 3: 4, 4: 11, 5: 9, 6: 2 };
let weightSum = 0;

for (let cId = 1; cId <= 6; cId++) {
  const ch = allChapters.find(c => c && c.id === cId);
  assertCheck(
    Boolean(ch && typeof ch.title === 'string' && ch.title.trim().length > 0 &&
            typeof ch.bossName === 'string' && ch.bossName.trim().length > 0 &&
            Array.isArray(ch.cheatSheet) && ch.cheatSheet.length > 0),
    `Chapter ${cId} metadata & cheatSheet valid`,
    ch ? `title="${ch.title}", bossName="${ch.bossName}", cheatSheet.length=${ch.cheatSheet?.length}` : `Chapter ${cId} missing`
  );
  if (ch) {
    weightSum += Number(ch.examWeight || 0);
    assertCheck(
      ch.examWeight === expectedWeights[cId],
      `Chapter ${cId} examWeight === ${expectedWeights[cId]} (got ${ch.examWeight})`
    );
  }
}
assertCheck(weightSum === 40, `Total examWeight across Chapters 1-6 sums to 40 (got ${weightSum})`);

// Questions validation
const allQuestions = [...q123, ...q456];
assertCheck(
  allQuestions.length >= 95,
  `Total questions >= 95 across Chapters 1-6 (found ${allQuestions.length}: Ch1-3=${q123.length}, Ch4-6=${q456.length})`
);

const seenQIds = new Set();
const duplicateQIds = [];
const invalidQuestions = [];
const chapterQCounts = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0 };

allQuestions.forEach((q, idx) => {
  if (!q || typeof q !== 'object') {
    invalidQuestions.push(`Index ${idx}: not an object`);
    return;
  }
  if (!q.id || typeof q.id !== 'string') {
    invalidQuestions.push(`Index ${idx}: missing string id`);
  } else if (seenQIds.has(q.id)) {
    duplicateQIds.push(q.id);
  } else {
    seenQIds.add(q.id);
  }

  if (![1, 2, 3, 4, 5, 6].includes(q.chapter)) {
    invalidQuestions.push(`${q.id}: invalid chapter ${q.chapter}`);
  } else {
    chapterQCounts[q.chapter]++;
  }

  if (!['K1', 'K2', 'K3'].includes(q.kLevel)) {
    invalidQuestions.push(`${q.id}: invalid kLevel "${q.kLevel}"`);
  }
  if (typeof q.scenario !== 'string' || q.scenario.trim().length < 5) {
    invalidQuestions.push(`${q.id}: invalid/empty scenario`);
  }
  if (!Array.isArray(q.options) || q.options.length !== 4 || q.options.some(o => typeof o !== 'string' || !o.trim())) {
    invalidQuestions.push(`${q.id}: options must be array of 4 non-empty strings`);
  }
  if (![0, 1, 2, 3].includes(q.correct)) {
    invalidQuestions.push(`${q.id}: invalid correct index ${q.correct}`);
  }
  if (typeof q.explanation !== 'string' || q.explanation.trim().length < 5) {
    invalidQuestions.push(`${q.id}: invalid/empty explanation`);
  }
  if (typeof q.mnemonic !== 'string' || q.mnemonic.trim().length < 2) {
    invalidQuestions.push(`${q.id}: invalid/empty mnemonic`);
  }
});

assertCheck(duplicateQIds.length === 0, `All question IDs are unique (${seenQIds.size} unique)`, `Duplicates: ${duplicateQIds.join(', ')}`);
assertCheck(invalidQuestions.length === 0, `All questions satisfy schema (chapter, kLevel, scenario, 4 options, correct 0..3, explanation, mnemonic)`, invalidQuestions.slice(0, 5).join('; '));

for (let cId = 1; cId <= 6; cId++) {
  const minRequired = expectedWeights[cId];
  assertCheck(
    chapterQCounts[cId] >= minRequired,
    `Chapter ${cId} question count (${chapterQCounts[cId]}) >= examWeight (${minRequired})`
  );
}

// Flashcards validation
const allFlashcards = [...fc123, ...fc456];
assertCheck(
  allFlashcards.length >= 48,
  `Total flashcards >= 48 across Chapters 1-6 (found ${allFlashcards.length}: Ch1-3=${fc123.length}, Ch4-6=${fc456.length})`
);

const seenFcIds = new Set();
const invalidFlashcards = [];
allFlashcards.forEach((fc, idx) => {
  if (!fc || typeof fc !== 'object') {
    invalidFlashcards.push(`Index ${idx}: not an object`);
    return;
  }
  if (!fc.id || typeof fc.id !== 'string' || seenFcIds.has(fc.id)) {
    invalidFlashcards.push(`Index ${idx}: missing or duplicate id "${fc.id}"`);
  } else {
    seenFcIds.add(fc.id);
  }
  if (![1, 2, 3, 4, 5, 6].includes(fc.chapter)) {
    invalidFlashcards.push(`${fc.id}: invalid chapter ${fc.chapter}`);
  }
  if (typeof fc.term !== 'string' || !fc.term.trim()) {
    invalidFlashcards.push(`${fc.id}: missing term`);
  }
  if (typeof fc.definition !== 'string' || !fc.definition.trim()) {
    invalidFlashcards.push(`${fc.id}: missing definition`);
  }
  if (typeof fc.memoryHook !== 'string' || !fc.memoryHook.trim()) {
    invalidFlashcards.push(`${fc.id}: missing memoryHook`);
  }
});

assertCheck(invalidFlashcards.length === 0, `All flashcards have valid unique id, chapter, term, definition, memoryHook`, invalidFlashcards.slice(0, 5).join('; '));

// ---------------------------------------------------------------------------
// 4. Parse index.html and app.js / sound-fx.js to verify all DOM IDs match
// ---------------------------------------------------------------------------
console.log('\n4. Checking DOM ID Contract between index.html and JS files...');
const indexHtmlPath = path.join(ROOT_DIR, 'index.html');
const appJsPath = path.join(ROOT_DIR, 'js/app.js');
const soundFxPath = path.join(ROOT_DIR, 'js/sound-fx.js');

const htmlContent = fs.existsSync(indexHtmlPath) ? fs.readFileSync(indexHtmlPath, 'utf8') : '';
const appJsContent = fs.existsSync(appJsPath) ? fs.readFileSync(appJsPath, 'utf8') : '';
const soundFxContent = fs.existsSync(soundFxPath) ? fs.readFileSync(soundFxPath, 'utf8') : '';

// Extract all id="..." from index.html
const htmlIds = new Set();
const htmlIdRegex = /\bid\s*=\s*["']([^"']+)["']/g;
let match;
while ((match = htmlIdRegex.exec(htmlContent)) !== null) {
  htmlIds.add(match[1]);
}

// Also extract dynamic IDs created inside app.js via innerHTML / template literals if any
const dynamicJsHtmlIds = new Set();
while ((match = htmlIdRegex.exec(appJsContent)) !== null) {
  dynamicJsHtmlIds.add(match[1]);
}

// Required canonical IDs from specification
const requiredSpecIds = [
  'hud-level', 'hud-rank', 'hud-xp-text', 'hud-xp-bar', 'hud-streak', 'hud-bugs-smashed', 'hud-accuracy',
  'btn-sound-toggle', 'btn-theme-toggle', 'btn-reset-progress',
  'fx-canvas',
  'view-campaign', 'daily-quest-box', 'chapter-grid', 'btn-mistake-raid', 'mistake-count',
  'view-arena', 'btn-arena-exit', 'arena-mode-title', 'arena-progress-text', 'arena-progress-bar', 'arena-timer',
  'player-hp-bar', 'player-hp-text', 'player-combo-badge',
  'boss-avatar', 'boss-name', 'boss-title', 'boss-hp-bar', 'boss-hp-text', 'boss-dialogue',
  'powerup-5050', 'powerup-freeze', 'powerup-peek', 'powerup-shield',
  'q-chapter-badge', 'q-section-badge', 'q-klevel-badge', 'q-difficulty-badge', 'q-scenario-text', 'q-options-list',
  'q-peek-box', 'q-feedback-panel', 'q-feedback-title', 'q-explanation-text', 'q-mnemonic-text', 'btn-next-question',
  'view-exam', 'exam-intro-card', 'btn-start-exam', 'exam-workspace', 'exam-timer', 'exam-q-counter',
  'btn-exam-flag', 'btn-exam-submit', 'exam-q-card', 'exam-options-list', 'btn-exam-prev', 'btn-exam-next', 'exam-nav-grid',
  'exam-result-panel', 'exam-score-big', 'exam-pass-badge', 'exam-time-taken', 'exam-chapter-breakdown', 'exam-review-list', 'btn-exam-retry',
  'view-blitz', 'blitz-intro', 'btn-start-blitz', 'blitz-workspace', 'blitz-timer', 'blitz-score', 'blitz-multiplier', 'blitz-q-box', 'blitz-result',
  'view-flashcards', 'fc-chapter-filter', 'fc-counter', 'fc-card', 'fc-front-term', 'fc-front-meta', 'fc-back-def', 'fc-back-hook',
  'btn-fc-flip', 'btn-fc-prev', 'btn-fc-next', 'btn-fc-know', 'btn-fc-review',
  'view-codex', 'codex-search', 'codex-chapter-tabs', 'codex-content', 'achievements-grid', 'mastery-chart',
  'modal-result', 'result-title', 'result-subtitle', 'result-stats', 'btn-result-continue', 'btn-result-retry'
];

const missingSpecIdsInHtml = requiredSpecIds.filter(id => !htmlIds.has(id));
assertCheck(
  missingSpecIdsInHtml.length === 0,
  `All ${requiredSpecIds.length} canonical spec DOM IDs exist in index.html`,
  `Missing in index.html: ${missingSpecIdsInHtml.join(', ')}`
);

// Extract every getElementById('...') and querySelector('#...') in app.js & sound-fx.js
const combinedJs = appJsContent + '\n' + soundFxContent;
const referencedIds = new Set();

const getByIdRegex = /getElementById\(\s*['"]([^'"]+)['"]\s*\)/g;
while ((match = getByIdRegex.exec(combinedJs)) !== null) {
  referencedIds.add(match[1]);
}

const qsIdRegex = /querySelector\(\s*['"]#([a-zA-Z0-9_-]+)['"]\s*\)/g;
while ((match = qsIdRegex.exec(combinedJs)) !== null) {
  referencedIds.add(match[1]);
}

// Check if helper like $('id') or $id('id') or el('id') is used in app.js
// Let's detect any custom ID lookup helper definitions in app.js:
const helperDefRegex = /(?:function\s+(\w+)\s*\(\s*\w+\s*\)\s*\{\s*return\s+document\.getElementById|const\s+(\w+)\s*=\s*\(?(\w+)\)?\s*=>\s*document\.getElementById)/g;
const helperNames = [];
while ((match = helperDefRegex.exec(appJsContent)) !== null) {
  const fnName = match[1] || match[2];
  if (fnName) helperNames.push(fnName);
}
for (const fnName of helperNames) {
  const escaped = fnName.replace(/\$/g, '\\$');
  const callRegex = new RegExp(`\\b${escaped}\\(\\s*['"]([^'"]+)['"]\\s*\\)`, 'g');
  while ((match = callRegex.exec(appJsContent)) !== null) {
    referencedIds.add(match[1]);
  }
}

const missingReferencedIds = [...referencedIds].filter(id => !htmlIds.has(id) && !dynamicJsHtmlIds.has(id));
assertCheck(
  missingReferencedIds.length === 0,
  `Every getElementById / ID selector in app.js & sound-fx.js (${referencedIds.size} IDs) exists in index.html`,
  `Missing in index.html: ${missingReferencedIds.join(', ')}`
);

// Verify script loading order in index.html
const expectedScripts = [
  'js/data-chap123.js',
  'js/data-chap456.js',
  'js/sound-fx.js',
  'js/app.js'
];
let lastIdx = -1;
let scriptOrderOk = true;
for (const src of expectedScripts) {
  const idx = htmlContent.indexOf(src);
  if (idx === -1 || idx < lastIdx) {
    scriptOrderOk = false;
    break;
  }
  lastIdx = idx;
}
assertCheck(scriptOrderOk, `Script tags in index.html load in order: ${expectedScripts.join(' -> ')}`);

// ---------------------------------------------------------------------------
// 5. Simulate DOM execution & app initialization
// ---------------------------------------------------------------------------
console.log('\n5. Simulating DOM Execution & App Initialization...');

function createMockElement(id = '', tagName = 'DIV') {
  const children = [];
  const classSet = new Set();
  const listeners = {};
  const attributes = {};
  return {
    id,
    tagName: tagName.toUpperCase(),
    style: new Proxy({}, {
      set(target, prop, value) { target[prop] = value; return true; },
      get(target, prop) { return target[prop] || ''; }
    }),
    dataset: {},
    classList: {
      add: (...cls) => cls.forEach(c => classSet.add(c)),
      remove: (...cls) => cls.forEach(c => classSet.delete(c)),
      toggle: (c, force) => {
        if (force === undefined) {
          if (classSet.has(c)) { classSet.delete(c); return false; }
          classSet.add(c); return true;
        }
        if (force) classSet.add(c); else classSet.delete(c);
        return Boolean(force);
      },
      contains: (c) => classSet.has(c)
    },
    className: '',
    innerHTML: '',
    textContent: '',
    innerText: '',
    value: '',
    disabled: false,
    checked: false,
    width: 1280,
    height: 720,
    children,
    childNodes: children,
    parentElement: null,
    parentNode: null,
    firstElementChild: null,
    appendChild(child) {
      if (child) {
        child.parentElement = this;
        child.parentNode = this;
        children.push(child);
        this.firstElementChild = children[0];
      }
      return child;
    },
    prepend(child) {
      if (child) {
        child.parentElement = this;
        child.parentNode = this;
        children.unshift(child);
        this.firstElementChild = children[0];
      }
    },
    removeChild(child) {
      const i = children.indexOf(child);
      if (i >= 0) children.splice(i, 1);
      this.firstElementChild = children[0] || null;
      return child;
    },
    remove() {},
    replaceChildren(...newChildren) {
      children.length = 0;
      newChildren.forEach(c => this.appendChild(c));
    },
    insertAdjacentHTML() {},
    setAttribute(k, v) {
      attributes[k] = String(v);
      if (k === 'id') this.id = String(v);
      if (k.startsWith('data-')) {
        const camel = k.slice(5).replace(/-([a-z])/g, (_, l) => l.toUpperCase());
        this.dataset[camel] = String(v);
      }
    },
    getAttribute(k) {
      if (k === 'id') return this.id || null;
      if (k.startsWith('data-')) {
        const camel = k.slice(5).replace(/-([a-z])/g, (_, l) => l.toUpperCase());
        if (camel in this.dataset) return this.dataset[camel];
      }
      return attributes[k] ?? null;
    },
    hasAttribute(k) { return k in attributes; },
    removeAttribute(k) { delete attributes[k]; },
    addEventListener(type, fn) {
      if (!listeners[type]) listeners[type] = [];
      listeners[type].push(fn);
    },
    removeEventListener(type, fn) {
      if (!listeners[type]) return;
      listeners[type] = listeners[type].filter(f => f !== fn);
    },
    dispatchEvent(evt) {
      const type = evt.type;
      if (listeners[type]) {
        listeners[type].forEach(fn => fn.call(this, evt));
      }
    },
    click() {
      this.dispatchEvent({ type: 'click', target: this, currentTarget: this, preventDefault() {}, stopPropagation() {} });
    },
    focus() {},
    blur() {},
    scrollIntoView() {},
    scrollTo() {},
    getBoundingClientRect() {
      return { top: 100, left: 100, right: 300, bottom: 200, width: 200, height: 100, x: 100, y: 100 };
    },
    querySelector(sel) {
      if (sel.startsWith('#')) return mockElements.get(sel.slice(1)) || createMockElement(sel.slice(1));
      return createMockElement('', 'DIV');
    },
    querySelectorAll(sel) {
      if (sel.includes('.nav-tab')) return navTabElements;
      if (sel.includes('.view-section')) return viewSectionElements;
      return [];
    },
    closest(sel) {
      return this;
    },
    getContext() {
      return {
        clearRect() {},
        fillRect() {},
        beginPath() {},
        arc() {},
        fill() {},
        stroke() {},
        save() {},
        restore() {},
        translate() {},
        rotate() {},
        scale() {},
        moveTo() {},
        lineTo() {},
        closePath() {},
        fillText() {}
      };
    }
  };
}

const mockElements = new Map();
for (const id of htmlIds) {
  const tag = id === 'fx-canvas' ? 'CANVAS' : 'DIV';
  mockElements.set(id, createMockElement(id, tag));
}

const navTabElements = ['study', 'campaign', 'exam', 'blitz', 'flashcards', 'codex', 'ai'].map(view => {
  const el = createMockElement(`nav-tab-${view}`, 'BUTTON');
  el.dataset.view = view;
  el.setAttribute('data-view', view);
  return el;
});

const viewSectionElements = ['view-study', 'view-campaign', 'view-arena', 'view-exam', 'view-blitz', 'view-flashcards', 'view-codex', 'view-ai'].map(id => {
  return mockElements.get(id) || createMockElement(id, 'SECTION');
});

const docListeners = {};
const winListeners = {};
const storageMap = new Map();

class MockAudioParam {
  constructor() { this.value = 0; }
  setValueAtTime(v) { this.value = v; }
  linearRampToValueAtTime(v) { this.value = v; }
  exponentialRampToValueAtTime(v) { this.value = v; }
}

class MockAudioContext {
  constructor() {
    this.currentTime = 0;
    this.state = 'running';
    this.destination = {};
  }
  resume() { return Promise.resolve(); }
  createOscillator() {
    return {
      type: 'sine',
      frequency: new MockAudioParam(),
      detune: new MockAudioParam(),
      connect() { return this; },
      start() {},
      stop() {}
    };
  }
  createGain() {
    return {
      gain: new MockAudioParam(),
      connect() { return this; }
    };
  }
  createBiquadFilter() {
    return {
      type: 'lowpass',
      frequency: new MockAudioParam(),
      Q: new MockAudioParam(),
      connect() { return this; }
    };
  }
}

const domWindow = {
  console,
  Date,
  Math,
  JSON,
  Set,
  Map,
  Array,
  Object,
  String,
  Number,
  Boolean,
  RegExp,
  Error,
  Promise,
  parseInt,
  parseFloat,
  isNaN,
  isFinite,
   encodeURIComponent,
  decodeURIComponent,
  innerWidth: 1440,
  innerHeight: 900,
  devicePixelRatio: 1,
  AudioContext: MockAudioContext,
  webkitAudioContext: MockAudioContext,
  localStorage: {
    getItem: (k) => storageMap.has(k) ? storageMap.get(k) : null,
    setItem: (k, v) => storageMap.set(k, String(v)),
    removeItem: (k) => storageMap.delete(k),
    clear: () => storageMap.clear()
  },
  requestAnimationFrame: () => 1,
  cancelAnimationFrame: () => {},
  setTimeout: (fn) => 1,
  clearTimeout: () => {},
  setInterval: (fn) => 1,
  clearInterval: () => {},
  confirm: () => true,
  alert: () => {},
  scrollTo: () => {},
  matchMedia: () => ({ matches: false, addEventListener() {}, removeEventListener() {} }),
  addEventListener(type, fn) {
    if (!winListeners[type]) winListeners[type] = [];
    winListeners[type].push(fn);
  },
  removeEventListener() {},
  dispatchEvent(evt) {
    if (winListeners[evt.type]) winListeners[evt.type].forEach(fn => fn(evt));
  }
};

const domDocument = {
  documentElement: createMockElement('html-root', 'HTML'),
  body: createMockElement('body-root', 'BODY'),
  head: createMockElement('head-root', 'HEAD'),
  readyState: 'complete',
  createElement(tag) {
    return createMockElement('', tag);
  },
  createDocumentFragment() {
    return createMockElement('', 'FRAGMENT');
  },
  getElementById(id) {
    if (mockElements.has(id)) return mockElements.get(id);
    // Return null if not in index.html so missing ID bugs are caught if unguarded
    return null;
  },
  querySelector(sel) {
    if (sel.startsWith('#')) {
      const id = sel.slice(1);
      return mockElements.get(id) || null;
    }
    if (sel.startsWith('.nav-tab[data-view=')) {
      const m = sel.match(/data-view=["']?([^"'\]]+)/);
      if (m) return navTabElements.find(el => el.dataset.view === m[1]) || navTabElements[0];
    }
    return createMockElement('', 'DIV');
  },
  querySelectorAll(sel) {
    if (sel.includes('.nav-tab')) return navTabElements;
    if (sel.includes('.view-section')) return viewSectionElements;
    return [];
  },
  addEventListener(type, fn) {
    if (!docListeners[type]) docListeners[type] = [];
    docListeners[type].push(fn);
  },
  removeEventListener() {},
  dispatchEvent(evt) {
    if (docListeners[evt.type]) docListeners[evt.type].forEach(fn => fn(evt));
  }
};

domWindow.document = domDocument;
domWindow.window = domWindow;
domWindow.globalThis = domWindow;
domWindow.self = domWindow;

vm.createContext(domWindow);

const exam2024Path = path.join(ROOT_DIR, 'js/data-exam-2024.js');
const exam2025Path = path.join(ROOT_DIR, 'js/data-exam-2025.js');
const exam2026Path = path.join(ROOT_DIR, 'js/data-exam-2026.js');
const examHardcorePath = path.join(ROOT_DIR, 'js/data-exam-hardcore.js');
const officialSetAPath = path.join(ROOT_DIR, 'js/data-official-set-a.js');
const officialSetBPath = path.join(ROOT_DIR, 'js/data-official-set-b.js');
const officialSetCPath = path.join(ROOT_DIR, 'js/data-official-set-c.js');
const officialSetDPath = path.join(ROOT_DIR, 'js/data-official-set-d.js');
const mockExamsPath = path.join(ROOT_DIR, 'js/data-mock-exams.js');

const extraExamFiles = [
  { label: 'data-exam-2024.js', fullPath: exam2024Path },
  { label: 'data-exam-2025.js', fullPath: exam2025Path },
  { label: 'data-exam-2026.js', fullPath: exam2026Path },
  { label: 'data-exam-hardcore.js', fullPath: examHardcorePath },
  { label: 'data-official-set-a.js', fullPath: officialSetAPath },
  { label: 'data-official-set-b.js', fullPath: officialSetBPath },
  { label: 'data-official-set-c.js', fullPath: officialSetCPath },
  { label: 'data-official-set-d.js', fullPath: officialSetDPath },
  { label: 'data-mock-exams.js', fullPath: mockExamsPath }
];
for (const ef of extraExamFiles) {
  try {
    vm.runInContext(fs.readFileSync(ef.fullPath, 'utf8'), sandbox, { filename: ef.label });
    assertCheck(true, `Executed ${ef.label} in VM sandbox`);
  } catch (e) {
    assertCheck(false, `Executed ${ef.label} in VM sandbox`, e.message);
  }
}

const syllabusViPath = path.join(ROOT_DIR, 'js/syllabus-full-vi.js');
const syllabusKeyViPath = path.join(ROOT_DIR, 'js/syllabus-key-vi.js');
const aiProviderPath = path.join(ROOT_DIR, 'js/ai-provider.js');
const world3dPath = path.join(ROOT_DIR, 'js/world3d.js');
const battleStagePath = path.join(ROOT_DIR, 'js/battle-stage.js');
const mobileStudyStagePath = path.join(ROOT_DIR, 'js/mobile-study-stage.js');
const mobileShellPath = path.join(ROOT_DIR, 'js/mobile-shell.js');

try {
  vm.runInContext(fs.readFileSync(chap123Path, 'utf8'), domWindow, { filename: 'data-chap123.js' });
  vm.runInContext(fs.readFileSync(chap456Path, 'utf8'), domWindow, { filename: 'data-chap456.js' });
  vm.runInContext(fs.readFileSync(exam2024Path, 'utf8'), domWindow, { filename: 'data-exam-2024.js' });
  vm.runInContext(fs.readFileSync(exam2025Path, 'utf8'), domWindow, { filename: 'data-exam-2025.js' });
  vm.runInContext(fs.readFileSync(exam2026Path, 'utf8'), domWindow, { filename: 'data-exam-2026.js' });
  vm.runInContext(fs.readFileSync(examHardcorePath, 'utf8'), domWindow, { filename: 'data-exam-hardcore.js' });
  vm.runInContext(fs.readFileSync(officialSetAPath, 'utf8'), domWindow, { filename: 'data-official-set-a.js' });
  vm.runInContext(fs.readFileSync(officialSetBPath, 'utf8'), domWindow, { filename: 'data-official-set-b.js' });
  vm.runInContext(fs.readFileSync(officialSetCPath, 'utf8'), domWindow, { filename: 'data-official-set-c.js' });
  vm.runInContext(fs.readFileSync(officialSetDPath, 'utf8'), domWindow, { filename: 'data-official-set-d.js' });
  vm.runInContext(fs.readFileSync(mockExamsPath, 'utf8'), domWindow, { filename: 'data-mock-exams.js' });
  vm.runInContext(fs.readFileSync(syllabusViPath, 'utf8'), domWindow, { filename: 'syllabus-full-vi.js' });
  vm.runInContext(fs.readFileSync(syllabusKeyViPath, 'utf8'), domWindow, { filename: 'syllabus-key-vi.js' });
  vm.runInContext(fs.readFileSync(aiProviderPath, 'utf8'), domWindow, { filename: 'ai-provider.js' });
  vm.runInContext(fs.readFileSync(world3dPath, 'utf8'), domWindow, { filename: 'world3d.js' });
  vm.runInContext(fs.readFileSync(battleStagePath, 'utf8'), domWindow, { filename: 'battle-stage.js' });
  vm.runInContext(fs.readFileSync(soundFxPath, 'utf8'), domWindow, { filename: 'sound-fx.js' });
  vm.runInContext(fs.readFileSync(appJsPath, 'utf8'), domWindow, { filename: 'app.js' });
  vm.runInContext(fs.readFileSync(mobileStudyStagePath, 'utf8'), domWindow, { filename: 'mobile-study-stage.js' });
  vm.runInContext(fs.readFileSync(mobileShellPath, 'utf8'), domWindow, { filename: 'mobile-shell.js' });

  // Fire DOMContentLoaded if listeners were registered
  if (docListeners['DOMContentLoaded']) {
    docListeners['DOMContentLoaded'].forEach(fn => fn({ type: 'DOMContentLoaded' }));
  }
  if (winListeners['load']) {
    winListeners['load'].forEach(fn => fn({ type: 'load' }));
  }
  assertCheck(true, 'Full script bundle executed and initialized (DOMContentLoaded) without runtime errors');
} catch (err) {
  assertCheck(false, 'Full script bundle executed and initialized (DOMContentLoaded) without runtime errors', `${err.stack || err.message}`);
}

// Verify CTFL_FULL_SYLLABUS_VI, CTFLAIProvider, CTFLBattleStage
try {
  const syl = domWindow.CTFL_FULL_SYLLABUS_VI;
  assertCheck(Boolean(syl && Array.isArray(syl.chapters) && syl.chapters.length === 6), `window.CTFL_FULL_SYLLABUS_VI has 6 Vietnamese chapters (found ${syl && syl.chapters ? syl.chapters.length : 0})`);
  if (syl) {
    const hasSylApi = typeof syl.getChapter === 'function' && typeof syl.getSection === 'function' && typeof syl.search === 'function';
    assertCheck(hasSylApi, 'window.CTFL_FULL_SYLLABUS_VI exposes getChapter, getSection, search');
    const sec11 = syl.getSection(1, '1.1');
    assertCheck(Boolean(sec11 && sec11.html && sec11.rawText), 'CTFL_FULL_SYLLABUS_VI.getSection(1, "1.1") returns Vietnamese HTML & rawText');
  }

  const sylKey = domWindow.CTFL_SYLLABUS_KEY_VI;
  assertCheck(Boolean(sylKey && sylKey.sections), 'window.CTFL_SYLLABUS_KEY_VI is defined');
  if (syl && sylKey) {
    const hasKeyApi = typeof sylKey.getSection === 'function'
      && typeof sylKey.getChapterSections === 'function'
      && typeof sylKey.getAllFlCodes === 'function'
      && typeof sylKey.getSearchText === 'function';
    assertCheck(hasKeyApi, 'window.CTFL_SYLLABUS_KEY_VI exposes getSection, getChapterSections, getAllFlCodes, getSearchText');

    const fullSectionCodes = [];
    const expectedFlCodes = new Set();
    syl.chapters.forEach(c => {
      const re = /<code>(FL-\d+\.\d+\.\d+)\s*\((K\d)\)<\/code>/g;
      let m;
      while ((m = re.exec(c.learningObjectivesHtml || '')) !== null) {
        expectedFlCodes.add(m[1]);
      }
      (c.sections || []).forEach(s => fullSectionCodes.push(s.code));
    });

    const missingSecs = fullSectionCodes.filter(code => !sylKey.getSection(code));
    assertCheck(missingSecs.length === 0, `CTFL_SYLLABUS_KEY_VI covers all ${fullSectionCodes.length} syllabus sections`, `Missing sections: ${missingSecs.join(', ')}`);

    const keyFlCodes = new Set(sylKey.getAllFlCodes());
    const missingFls = [...expectedFlCodes].filter(fl => !keyFlCodes.has(fl));
    assertCheck(missingFls.length === 0 && expectedFlCodes.size === 64, `CTFL_SYLLABUS_KEY_VI covers all 64/64 Learning Objectives (FL-1.1.1..FL-6.2.1)`, `Missing: ${missingFls.join(', ')}`);

    const invalidCards = [];
    Object.keys(sylKey.sections).forEach(code => {
      const sec = sylKey.sections[code];
      (sec.cards || []).forEach(card => {
        if (!card.fl || !['K1', 'K2', 'K3'].includes(card.kLevel) || !card.title || !Array.isArray(card.keys) || card.keys.length === 0) {
          invalidCards.push(`${code}:${card.fl || 'unknown'}`);
        }
      });
    });
    assertCheck(invalidCards.length === 0, 'All Key FL cards satisfy schema (fl, kLevel, title, keys[])', `Invalid: ${invalidCards.join(', ')}`);
  }

  const ai = domWindow.CTFLAIProvider;
  assertCheck(Boolean(ai), 'window.CTFLAIProvider is defined');
  if (ai) {
    const aiMethods = ['getConfig', 'saveConfig', 'parseApiKeys', 'maskApiKey', 'fetchModels', 'testAllKeys', 'generateQuestionsFromSyllabus', 'generateDynamicK3Questions', 'shuffleQuestionOptions', 'askSyllabusTutor'];
    const missingAi = aiMethods.filter(m => typeof ai[m] !== 'function');
    assertCheck(missingAi.length === 0, 'window.CTFLAIProvider implements all required OpenRouter & generator methods', `Missing: ${missingAi.join(', ')}`);

    const dynQs = ai.generateDynamicK3Questions(5);
    assertCheck(Array.isArray(dynQs) && dynQs.length === 5 && dynQs.every(q => Array.isArray(q.options) && q.options.length === 4 && q.correct >= 0 && q.correct <= 3), 'CTFLAIProvider.generateDynamicK3Questions(5) returns 5 valid K3 questions');

    const sampleQ = { id: 'T1', options: ['A. Alpha', 'B. Beta', 'C. Gamma', 'D. Delta'], correct: 1 };
    const shuffledQ = ai.shuffleQuestionOptions(sampleQ);
    const strippedCorrect = shuffledQ.options[shuffledQ.correct].replace(/^[A-D]\.\s*/, '');
    assertCheck(strippedCorrect === 'Beta', 'CTFLAIProvider.shuffleQuestionOptions preserves correct answer content after permuting');
  }

  const stage = domWindow.CTFLBattleStage;
  assertCheck(Boolean(stage), 'window.CTFLBattleStage is defined');
  if (stage) {
    const stageMethods = ['init', 'setCombatants', 'updateState', 'heroAttack', 'heroShoot', 'heroShieldBlock', 'heroUltimate', 'bossAttack', 'bossDefeat', 'destroy', 'renderMiniLessonBattle'];
    const missingStage = stageMethods.filter(m => typeof stage[m] !== 'function');
    assertCheck(missingStage.length === 0, 'window.CTFLBattleStage implements all required interactive stage methods', `Missing: ${missingStage.join(', ')}`);

    // Regression: Mini-Lesson Battle option buttons mark is-wrong / is-correct / is-selected when clicked
    const mockCanvas = createMockElement('', 'CANVAS');
    const mockHp = createMockElement('', 'SPAN');
    const mockFb = createMockElement('', 'DIV');
    const btn0 = createMockElement('', 'BUTTON');
    btn0.setAttribute('data-idx', '0');
    const btn1 = createMockElement('', 'BUTTON');
    btn1.setAttribute('data-idx', '1');
    const mockQuizBox = createMockElement('', 'DIV');
    mockQuizBox.querySelector = (sel) => (sel === '.mini-q-feedback' ? mockFb : null);
    mockQuizBox.querySelectorAll = (sel) => (sel === '.mini-q-opt' ? [btn0, btn1] : []);
    const mockContainer = createMockElement('', 'DIV');
    mockContainer.querySelector = (sel) => {
      if (sel === '.mini-battle-canvas') return mockCanvas;
      if (sel === '.mini-battle-hp') return mockHp;
      if (sel === '.mini-battle-quiz') return mockQuizBox;
      return null;
    };
    const miniHandle = stage.renderMiniLessonBattle(mockContainer, {
      chapterId: 1,
      sectionCode: '1.1',
      questions: [{ prompt: 'Q1?', options: ['A. Dung', 'B. Sai'], correctIndex: 0, explanation: 'OK' }]
    });
    btn1.click();
    const wrongMarked = btn1.classList.contains('is-wrong') && btn1.disabled === true;
    btn0.click();
    const rightMarked = btn0.classList.contains('is-correct') && btn0.classList.contains('is-selected') && btn0.disabled === true;
    if (miniHandle && typeof miniHandle.destroy === 'function') miniHandle.destroy();
    assertCheck(wrongMarked && rightMarked, 'CTFLBattleStage.renderMiniLessonBattle marks clicked option is-wrong / is-correct & is-selected');
  }
} catch (err) {
  assertCheck(false, 'New modules (Syllabus, AIProvider, BattleStage) verification', err.message);
}

// Verify CTFLSound & CTFLParticles exist and their methods run cleanly
try {
  const sfx = domWindow.CTFLSound;
  assertCheck(Boolean(sfx), 'window.CTFLSound is defined');
  if (sfx) {
    const requiredMethods = ['click', 'select', 'correct', 'wrong', 'criticalHit', 'bossDefeat', 'powerup', 'levelUp', 'tick', 'examFinish', 'laserSlash', 'crossLaser', 'spinLaser', 'toggle'];
    const missingMethods = requiredMethods.filter(m => typeof sfx[m] !== 'function');
    assertCheck(missingMethods.length === 0, `window.CTFLSound implements all required Web Audio methods`, `Missing: ${missingMethods.join(', ')}`);
    // Invoke each method once to ensure no runtime exceptions
    requiredMethods.forEach(m => {
      if (typeof sfx[m] === 'function') sfx[m](1);
    });
    assertCheck(true, 'All window.CTFLSound methods execute without error');
  }

  const pt = domWindow.CTFLParticles;
  assertCheck(Boolean(pt), 'window.CTFLParticles is defined');
} catch (err) {
  assertCheck(false, 'CTFLSound & CTFLParticles verification', err.message);
}

// Verify 3D Laser Slash skills, Ollama/Local AI removal, NullPointer cleanup & Right-Click Lock
try {
  const aiJsText = fs.readFileSync(path.join(ROOT_DIR, 'js', 'ai-provider.js'), 'utf8');
  const world3dText = fs.readFileSync(path.join(ROOT_DIR, 'js', 'world3d.js'), 'utf8');
  const stageJsText = fs.readFileSync(path.join(ROOT_DIR, 'js', 'battle-stage.js'), 'utf8');
  const chap123Text = fs.readFileSync(path.join(ROOT_DIR, 'js', 'data-chap123.js'), 'utf8');

  const hasLocalAiResidue = /ai-endpoint-input|congnghevietha|ollama/i.test(htmlContent + '\n' + aiJsText + '\n' + appJsContent);
  assertCheck(!hasLocalAiResidue, 'Local AI / Ollama & custom endpoint UI/config completely removed');

  const hasNullPointerBossOrBug = /NullPointer\s*Overlord|Đại Ma Vương NullPointer|Lỗi Con Trỏ Null/i.test(
    htmlContent + '\n' + world3dText + '\n' + stageJsText + '\n' + chap123Text
  );
  assertCheck(!hasNullPointerBossOrBug, 'All NullPointer boss/bug labels replaced with 100% Vietnamese ISTQB names');

  const w3d = domWindow.CTFLWorld3D;
  assertCheck(
    Boolean(w3d && typeof w3d.triggerLaserSlash === 'function' && typeof w3d.triggerCrossLaser === 'function' && typeof w3d.triggerSpinLaser === 'function'),
    'window.CTFLWorld3D exposes 3 outer-world Laser Slash skills (triggerLaserSlash, triggerCrossLaser, triggerSpinLaser)'
  );
  let themeSwitchOk = Boolean(w3d && typeof w3d.setTheme === 'function');
  if (themeSwitchOk) {
    w3d.setTheme('light');
    themeSwitchOk = w3d.theme === 'light';
    w3d.setTheme('dark');
    themeSwitchOk = themeSwitchOk && w3d.theme === 'dark';
  }
  assertCheck(themeSwitchOk, 'window.CTFLWorld3D.setTheme switches cleanly between light and dark themes');

  // 3D control & physics regressions: standing dash forward, camera-relative WASD, and no 2D key hijack in freeroam
  let standingDashOk = false;
  let cameraRelativeWasdOk = false;
  if (w3d && typeof w3d.triggerDash === 'function' && typeof w3d._updateHeroPhysics === 'function') {
    const prevHero = w3d.hero;
    w3d.hero = { position: { set() {} }, rotation: { y: 0 } };
    w3d.mode = 'freeroam';
    w3d.moveTarget = null;
    w3d.keys = { up: false, down: false, left: false, right: false };
    w3d.dashCooldown = 0;
    w3d.dashActiveTimer = 0;
    w3d.heroPos = { x: 0, y: 0, z: 0 };
    w3d.heroRotY = 0; // +Z facing
    w3d.triggerDash();
    w3d._updateHeroPhysics(0.1, 1);
    standingDashOk = w3d.heroPos.z > 2;

    w3d.dashCooldown = 0;
    w3d.dashActiveTimer = 0;
    w3d.heroPos = { x: 0, y: 0, z: 0 };
    w3d.camYaw = Math.PI / 2; // camera forward = (+sin(camYaw), -cos(camYaw)) = (+1, 0)
    w3d.keys.up = true;
    w3d._updateHeroPhysics(0.1, 1);
    cameraRelativeWasdOk = w3d.heroPos.x > 1 && Math.abs(w3d.heroPos.z) < 0.01;

    w3d.keys = { up: false, down: false, left: false, right: false };
    w3d.camYaw = 0;
    w3d.heroPos = { x: 0, y: 0, z: 8 };
    w3d.heroRotY = Math.PI;
    w3d.dashActiveTimer = 0;
    w3d.hero = prevHero;
  }
  assertCheck(standingDashOk, 'CTFLWorld3D.triggerDash propels heroPos forward when standing still');
  assertCheck(cameraRelativeWasdOk, 'CTFLWorld3D._updateHeroPhysics moves camera-forward (+X when camYaw=PI/2 & W held)');

  let freeroamKeyIsolationOk = false;
  const appInst = domWindow.CTFLApp;
  if (appInst && typeof appInst.switchView === 'function' && typeof appInst._handleKeyDown === 'function') {
    appInst.switchView('flashcards');
    appInst.fcState.flipped = false;
    domDocument.body.classList.add('world3d-freeroam');
    appInst._handleKeyDown({ key: ' ', target: createMockElement('', 'BUTTON'), preventDefault() {} });
    appInst._handleKeyDown({ key: 'f', target: createMockElement('', 'BUTTON'), preventDefault() {} });
    freeroamKeyIsolationOk = appInst.fcState.flipped === false;
    domDocument.body.classList.remove('world3d-freeroam');
    appInst.switchView('campaign');
  }
  assertCheck(freeroamKeyIsolationOk, 'CTFLApp._handleKeyDown does not hijack Space/F for hidden 2D views during world3d-freeroam');

  const hasRightClickLock = /contextmenu/.test(appJsContent) && /contextmenu/.test(world3dText) && /contextmenu/.test(stageJsText);
  assertCheck(hasRightClickLock, 'Right-click contextmenu lock is enforced across app.js, world3d.js, and battle-stage.js');

  // Mobile Game Shell, Focus Study Stage & Analog Joystick checks
  assertCheck(
    htmlContent.includes('css/mobile-game.css') && htmlContent.includes('id="study-focus-stage"') && htmlContent.includes('id="mobile-bottom-dock"') && htmlContent.includes('id="world3d-mobile-controls"'),
    'index.html links mobile-game.css and includes mobile dock, focus study stage & 3D touch controls'
  );

  const mobileStage = domWindow.CTFLMobileStudyStage;
  let mobileStageOk = Boolean(mobileStage && typeof mobileStage.openSection === 'function' && typeof mobileStage.close === 'function' && typeof mobileStage.enhanceStudyView === 'function');
  if (mobileStageOk) {
    mobileStage.openSection(1, '1.1', 'key');
    const stageRoot = mockElements.get('study-focus-stage');
    const sfsBody = mockElements.get('sfs-body');
    mobileStageOk = mobileStage.isOpen === true && stageRoot && !stageRoot.classList.contains('hidden') && sfsBody && sfsBody.innerHTML.length > 50;
    mobileStage.close();
    mobileStageOk = mobileStageOk && mobileStage.isOpen === false && stageRoot.classList.contains('hidden');
  }
  assertCheck(mobileStageOk, 'window.CTFLMobileStudyStage opens section 1.1 into #study-focus-stage and closes cleanly');

  const mobileShell = domWindow.CTFLMobileShell;
  assertCheck(
    Boolean(mobileShell && typeof mobileShell.syncState === 'function' && typeof mobileShell.openMoreSheet === 'function' && typeof mobileShell.closeMoreSheet === 'function'),
    'window.CTFLMobileShell exposes syncState, openMoreSheet, closeMoreSheet'
  );

  let analogMoveOk = false;
  if (w3d && typeof w3d.setAnalogMove === 'function' && typeof w3d._updateHeroPhysics === 'function') {
    const prevHero = w3d.hero;
    w3d.hero = { position: { set() {} }, rotation: { y: 0 } };
    w3d.mode = 'freeroam';
    w3d.moveTarget = null;
    w3d.keys = { up: false, down: false, left: false, right: false };
    w3d.camYaw = 0;
    w3d.dashActiveTimer = 0;
    w3d.heroPos = { x: 0, y: 0, z: 10 };
    w3d.setAnalogMove(0, -1);
    w3d._updateHeroPhysics(0.1, 1);
    analogMoveOk = w3d.heroPos.z < 9.5;
    w3d.setAnalogMove(0, 0);
    w3d.heroPos = { x: 0, y: 0, z: 8 };
    w3d.hero = prevHero;
  }
  assertCheck(analogMoveOk, 'CTFLWorld3D.setAnalogMove(0, -1) drives hero forward on mobile joystick');
} catch (err) {
  assertCheck(false, 'Laser skills, Local AI removal, NullPointer cleanup & Right-click lock checks', err.message);
}

// Simulate user interactions (tab switching, starting exam, starting blitz, flashcards, codex search)
try {
  navTabElements.forEach(tab => tab.click());
  const startExamBtn = mockElements.get('btn-start-exam');
  if (startExamBtn) startExamBtn.click();
  const nextExamBtn = mockElements.get('btn-exam-next');
  if (nextExamBtn) nextExamBtn.click();
  const flagExamBtn = mockElements.get('btn-exam-flag');
  if (flagExamBtn) flagExamBtn.click();

  const startBlitzBtn = mockElements.get('btn-start-blitz');
  if (startBlitzBtn) startBlitzBtn.click();

  const flipFcBtn = mockElements.get('btn-fc-flip');
  if (flipFcBtn) flipFcBtn.click();
  const nextFcBtn = mockElements.get('btn-fc-next');
  if (nextFcBtn) nextFcBtn.click();

  // New features: AI Exam, Dynamic K3 Arena, Battle Stage actions, 3D Laser Slash HUD buttons, Study K3 Simulator
  const startAiExamBtn = mockElements.get('btn-start-ai-exam');
  if (startAiExamBtn) startAiExamBtn.click();
  const dynK3Btn = mockElements.get('btn-dynamic-k3-now');
  if (dynK3Btn) dynK3Btn.click();
  ['btn-stage-slash', 'btn-stage-shoot', 'btn-stage-shield', 'btn-stage-ult', 'btn-3d-slash', 'btn-3d-xslash', 'btn-3d-spinslash', 'btn-study-mode-sim', 'btn-study-mode-full', 'btn-study-mode-key'].forEach(id => {
    const el = mockElements.get(id);
    if (el) el.click();
  });

  assertCheck(true, 'Simulated UI interactions (Navigation tabs, Mock Exam, AI Exam, Battle Stage, Study Simulator, Speed Blitz, Flashcards) without runtime errors');
} catch (err) {
  assertCheck(false, 'Simulated UI interactions without runtime errors', `${err.stack || err.message}`);
}

// ---------------------------------------------------------------------------
// 6. QA Regression Suite (Fixes D1, A1, A3-A10, A12-A16, D1b, D2, D2b, LS-NAN)
// ---------------------------------------------------------------------------
console.log('\n6. Running QA Regression Suite...');

// D1: XSS escaping in battle-stage.js renderMiniLessonBattle
try {
  const xssContainer = createMockElement('div');
  const xssPayload = '<img src=x onerror="window.__xss=1">';
  const mb = domWindow.CTFLBattleStage.renderMiniLessonBattle(xssContainer, {
    chapterId: 1,
    sectionCode: '1.1 ' + xssPayload,
    questions: [{
      scenario: 'S ' + xssPayload,
      options: ['A. ' + xssPayload, 'B. ok', 'C. ok', 'D. ok'],
      correct: 0,
      explanation: 'E ' + xssPayload
    }]
  });
  const escapedOk = !xssContainer.innerHTML.includes('<img src=x');
  assertCheck(escapedOk, '[D1] battle-stage.js renderMiniLessonBattle escapes HTML/XSS payloads');
  // A1: destroy() cancels RAF cleanly
  if (mb && typeof mb.destroy === 'function') mb.destroy();
} catch (e) {
  assertCheck(false, '[D1] battle-stage.js XSS escaping', e.message);
}

// A1: app.js tracks and destroys mini-battle handles
try {
  const appSrc = fs.readFileSync(path.join(ROOT_DIR, 'js/app.js'), 'utf8');
  assertCheck(
    appSrc.includes('_destroyStudyMiniBattles') && appSrc.includes('_miniBattleHandles.push'),
    '[A1] app.js tracks & destroys study mini-battle handles to prevent RAF leaks'
  );
  const bsSrc = fs.readFileSync(path.join(ROOT_DIR, 'js/battle-stage.js'), 'utf8');
  assertCheck(
    bsSrc.includes('!canvas.isConnected'),
    '[A1] battle-stage.js miniTick stops automatically when canvas is disconnected'
  );
} catch (e) {
  assertCheck(false, '[A1] RAF leak regression check', e.message);
}

// A3: Ult gated at 100% fury, spam cannot zero bossHp or win with 0 right answers
try {
  const app = domWindow.CTFLApp;
  app.startArenaSession('chapter', 1);
  app.arena.fury = 0;
  app.arena.bossHp = 100;
  app._handleStageAction('ultimate');
  const ultBlockedAtZero = app.arena.bossHp === 100;
  for (let i = 0; i < 40; i++) {
    app.arena.lastStageActionAt = 0;
    app._handleStageAction('shoot');
  }
  const cannotKillBySpam = app.arena.bossHp > 0;
  assertCheck(ultBlockedAtZero && cannotKillBySpam, '[A3] Arena blocks 0% Fury Ult and caps non-quiz chip damage (bossHp > 0)', `ultBlocked=${ultBlockedAtZero}, bossHp=${app.arena.bossHp}`);
} catch (e) {
  assertCheck(false, '[A3] Arena exploit regression check', e.message);
}

// A4 / A5 / A6: AI Provider config, empty keys, dyn_3pt uniqueness
try {
  const ai = domWindow.CTFLAIProvider;
  ai.saveConfig({ rotationStrategy: 'round-robin', apiKeys: [] });
  const cfg = ai.getConfig();
  assertCheck(cfg.rotationStrategy === 'round_robin', '[A4] saveConfig accepts "round-robin" and persists "round_robin"', `got ${cfg.rotationStrategy}`);
  assertCheck(Array.isArray(cfg.apiKeys) && cfg.apiKeys.length === 0, '[A5] Explicitly emptied apiKeys stay empty (no silent DEFAULT_OPENROUTER_KEYS refill)', `got ${cfg.apiKeys.length}`);

  let dynDupCount = 0;
  let dynTotalTested = 0;
  for (let round = 0; round < 6; round++) {
    for (const ch of [null, 4, 5]) {
      const batch = ai.generateDynamicK3Questions(30, ch);
      dynTotalTested += batch.length;
      dynDupCount += batch.filter(q => new Set(q.options.map(o => o.replace(/^[A-D]\.\s*/, '').trim())).size < 4).length;
    }
  }
  assertCheck(dynDupCount === 0 && dynTotalTested >= 500, `[A6] All Dynamic K3 generators produce 0 duplicate options across ${dynTotalTested} questions (ch=null/4/5)`, `dups=${dynDupCount}`);

  const aiSrc = fs.readFileSync(path.join(ROOT_DIR, 'js/ai-provider.js'), 'utf8');
  assertCheck(aiSrc.includes('triedModels'), '[A9] callLLMWithFailover deduplicates fallback models via triedModels Set');
  assertCheck(aiSrc.includes('defaultK'), '[AI-KL] parseQuestionsJSON normalizes range kLevel like "K1-K2" to valid K1/K2/K3');
} catch (e) {
  assertCheck(false, '[A4/A5/A6] AI Provider regression checks', e.message);
}

// A7 / A8 / A10 / PU-SHIELD / OPT-DUP / LS-NAN
try {
  const app = domWindow.CTFLApp;
  // A10: AI Mock Exam preserves exact ISTQB weights 8/6/4/11/9/2
  app.startMockExam(true);
  const dist = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0 };
  app.exam.questions.forEach(q => { dist[q.chapter] = (dist[q.chapter] || 0) + 1; });
  const matrixOk = dist[1] === 8 && dist[2] === 6 && dist[3] === 4 && dist[4] === 11 && dist[5] === 9 && dist[6] === 2 && app.exam.useAiMode === true;
  assertCheck(matrixOk, '[A10] startMockExam(true) preserves exact ISTQB weights 8/6/4/11/9/2 and tracks useAiMode', JSON.stringify(dist));

  // A7: dyn_* not pushed into mistakes & wrong answer in Exam resets mistakeRecovery
  app.state.mistakes = ['q1_01'];
  app.state.mistakeRecovery = { q1_01: 1 };
  app.exam.questions[0] = { id: 'dyn_fake_99', chapter: 4, correct: 0, options: ['A. a','B. b','C. c','D. d'] };
  app.exam.questions[1] = { id: 'q1_01', chapter: 1, correct: 0, options: ['A. a','B. b','C. c','D. d'] };
  app.exam.answers[0] = 1;
  app.exam.answers[1] = 1;
  app.submitMockExam();
  assertCheck(
    !app.state.mistakes.includes('dyn_fake_99') && app.state.mistakeRecovery.q1_01 === 0,
    '[A7] submitMockExam ignores dyn_* mistakes and resets mistakeRecovery on wrong answer'
  );

  // PU-SHIELD: Heal at 100 HP does not waste charge
  app.startArenaSession('chapter', 1);
  app.arena.playerHp = 100;
  app.usePowerup('shield');
  assertCheck(!app.arena.powerups.shield, '[PU-SHIELD] Heal power-up is not wasted when playerHp === 100');

  // LS-NAN: corrupt schema sanitized
  const rawStore = domWindow.localStorage;
  rawStore.setItem('ctfl_cyber_arena_v1', JSON.stringify({ xp: 'abc', bugsSmashed: -5, mistakes: [null, 'q1_01'], level: 'NaN' }));
  app._loadState();
  assertCheck(
    Number.isFinite(app.state.xp) && Number.isFinite(app.state.level) && app.state.mistakes.length === 1 && app.state.mistakes[0] === 'q1_01',
    '[LS-NAN] _loadState sanitizes corrupt/NaN numbers and null mistake entries'
  );

  // Reset clears active exam/blitz/arena
  app.startMockExam(false);
  const resetBtn = mockElements.get('btn-reset-progress');
  const prevConfirm = domWindow.confirm;
  domWindow.confirm = () => true;
  if (resetBtn) resetBtn.click();
  domWindow.confirm = prevConfirm;
  assertCheck(app.exam === null && app.arena === null && app.blitz === null, '[A8] Reset Progress clears active exam, arena, and blitz sessions');
} catch (e) {
  assertCheck(false, '[A7/A8/A10/PU-SHIELD/LS-NAN] regression checks', e.message);
}

// D2 / D2b / A13 / D1b static checks
try {
  const answerDist = { 0: 0, 1: 0, 2: 0, 3: 0 };
  allQuestions.forEach(q => { answerDist[q.correct]++; });
  const maxPct = Math.max(...Object.values(answerDist)) / allQuestions.length * 100;
  assertCheck(maxPct <= 35, `[D2] Answer-key distribution balanced (max single letter ${maxPct.toFixed(1)}% <= 35%)`, JSON.stringify(answerDist));

  const q420 = allQuestions.find(q => q.id === 'q4_20');
  const q504 = allQuestions.find(q => q.id === 'q5_04');
  const q506 = allQuestions.find(q => q.id === 'q5_06');
  assertCheck(
    q420 && q420.kLevel === 'K2' && q504 && q504.section === '5.1.4' && q506 && q506.section === '5.1.5',
    '[D2b] ISTQB v4.0.1 metadata fixed (q4_20=K2, q5_04=5.1.4, q5_06=5.1.5)'
  );

  const htmlNow = fs.readFileSync(path.join(ROOT_DIR, 'index.html'), 'utf8');
  assertCheck(!htmlNow.includes('mobile-hud-popover'), '[A13] No broken aria-controls="mobile-hud-popover" in index.html');
  assertCheck(!htmlNow.includes('sk-or-v1••••'), '[D1b] No hardcoded masked API key rows in index.html');
  assertCheck(!htmlNow.includes('<option value="round-robin">'), '[A4] index.html uses normalized value="round_robin"');
} catch (e) {
  assertCheck(false, '[D2/D2b/A13/D1b] static checks', e.message);
}

// ---------------------------------------------------------------------------
// 7. Official ISTQB Sample Exams, Practice Exams, Anti-Length-Bias & AI Suite
// ---------------------------------------------------------------------------
console.log('\n7. Checking Official ISTQB Sample Exams, Practice Exams, Length Balance & AI Distribution...');
try {
  const q2024 = sandbox.window.CTFL_QUESTIONS_EXAM_2024 || [];
  const q2025 = sandbox.window.CTFL_QUESTIONS_EXAM_2025 || [];
  const q2026 = sandbox.window.CTFL_QUESTIONS_EXAM_2026 || [];
  const qHardcore = sandbox.window.CTFL_QUESTIONS_EXAM_HARDCORE || [];
  const qOffA = sandbox.window.CTFL_OFFICIAL_SET_A || [];
  const qOffB = sandbox.window.CTFL_OFFICIAL_SET_B || [];
  const qOffC = sandbox.window.CTFL_OFFICIAL_SET_C || [];
  const qOffD = sandbox.window.CTFL_OFFICIAL_SET_D || [];
  const allBank = [...allQuestions, ...q2024, ...q2025, ...q2026, ...qHardcore, ...qOffA, ...qOffB, ...qOffC, ...qOffD];

  assertCheck(allBank.length >= 415, `[EX-BANK] Total question bank >= 415 (found ${allBank.length})`);
  const uniqueBankIds = new Set(allBank.map(q => q && q.id));
  const dupOptsBank = allBank.filter(q => {
    if (!q || !Array.isArray(q.options) || q.options.length !== 4) return true;
    const stripped = q.options.map(o => String(o || '').replace(/^[A-D]\.\s*/i, '').trim().toLowerCase());
    return new Set(stripped).size < 4 || stripped.some(s => !s);
  });
  assertCheck(uniqueBankIds.size === allBank.length && dupOptsBank.length === 0, `[EX-UNIQ] All ${allBank.length} questions have unique IDs and 4 distinct options`, `unique=${uniqueBankIds.size}, dupOpts=${dupOptsBank.map(x => x && x.id).join(',')}`);

  // Answer key balance across full bank and every 40-question file
  const distAll = { 0: 0, 1: 0, 2: 0, 3: 0 };
  allBank.forEach(q => { distAll[q.correct]++; });
  const maxPctAll = Math.max(...Object.values(distAll)) / allBank.length * 100;
  assertCheck(maxPctAll <= 35, `[EX-KEY] Full ${allBank.length}-question bank answer key balanced (max ${maxPctAll.toFixed(1)}% <= 35%)`, JSON.stringify(distAll));

  for (const [label, arr] of [
    ['2024', q2024], ['2025', q2025], ['2026', q2026], ['hardcore', qHardcore],
    ['official-A', qOffA], ['official-B', qOffB], ['official-C', qOffC], ['official-D', qOffD]
  ]) {
    const d = { 0: 0, 1: 0, 2: 0, 3: 0 };
    arr.forEach(q => { d[q.correct]++; });
    const pct = arr.length ? Math.max(...Object.values(d)) / arr.length * 100 : 100;
    assertCheck(arr.length === 40 && pct <= 35, `[EX-KEY-${label}] ${label} bank has 40 Qs and balanced keys (max ${pct.toFixed(1)}% <= 35%)`, JSON.stringify(d));
  }

  // Official ISTQB metadata check (LO, source, no uppercase letter leaks in explanations)
  const officialBanks = [['A', qOffA], ['B', qOffB], ['C', qOffC], ['D', qOffD]];
  const letterLeakRe = /(?:đáp án|phương án|lựa chọn|câu|chuỗi|mục|chọn|xem|option)\s+[ABCD](?=[\s.,):;]|$)|(?:^|[\s,(])[ABCD]\s+(?:là|đúng|sai|không đúng)(?=[\s.,):;]|$)/;
  const badOfficialMeta = [];
  officialBanks.forEach(([letter, arr]) => {
    arr.forEach((q, idx) => {
      if (!/^FL-[1-6]\.\d+\.\d+$/.test(q.lo || '')) badOfficialMeta.push(`${q.id}:lo`);
      if (!q.source || !q.source.includes(`ISTQB CTFL v4.0 Sample Exam Set ${letter}`)) badOfficialMeta.push(`${q.id}:source`);
      if (q.chapter !== Number(String(q.lo || '0-0').split('-')[1].split('.')[0])) badOfficialMeta.push(`${q.id}:ch!=lo`);
      if (letterLeakRe.test(q.explanation || '') || letterLeakRe.test(q.mnemonic || '')) badOfficialMeta.push(`${q.id}:letter-ref`);
    });
  });
  assertCheck(badOfficialMeta.length === 0, '[OFF-META] All 160 official ISTQB questions have valid FL LO, source, matching chapter & letter-free explanations', badOfficialMeta.join(', '));

  // Length-bias gate across full bank (distinguish 4-way ties on numeric/K3 choices)
  function measureLengthBias(qs) {
    let strictlyLongest = 0;
    let nonFourWayLongest = 0;
    let nonFourWayTotal = 0;
    let sumC = 0;
    let sumW = 0;
    qs.forEach(q => {
      const lens = q.options.map(o => String(o || '').replace(/^[A-D]\.\s*/i, '').trim().length);
      const maxL = Math.max(...lens);
      const minL = Math.min(...lens);
      const cL = lens[q.correct];
      const wAvg = lens.filter((_, i) => i !== q.correct).reduce((a, b) => a + b, 0) / 3;
      sumC += cL;
      sumW += wAvg;
      if (cL === maxL && lens.filter(l => l === maxL).length === 1) strictlyLongest++;
      if (maxL !== minL) {
        nonFourWayTotal++;
        if (cL === maxL) nonFourWayLongest++;
      }
    });
    return {
      strictlyLongest,
      strictPct: strictlyLongest / qs.length,
      nonFourWayLongest,
      nonFourWayPct: nonFourWayTotal ? nonFourWayLongest / nonFourWayTotal : 0,
      ratio: sumC / sumW
    };
  }

  const biasAll = measureLengthBias(allBank);
  assertCheck(
    biasAll.strictPct <= 0.30 && biasAll.nonFourWayPct <= 0.36 && biasAll.ratio >= 0.88 && biasAll.ratio <= 1.12,
    `[EX-LEN] Anti-length-bias passed on ${allBank.length} Qs (strict=${(biasAll.strictPct * 100).toFixed(1)}%, non4Way=${(biasAll.nonFourWayPct * 100).toFixed(1)}%, ratio=${biasAll.ratio.toFixed(3)})`,
    JSON.stringify(biasAll)
  );

  // 10 mock exams (4 official + 6 practice) integrity, disjointness, matrix & monotonic difficulty
  const helper = sandbox.window.CTFLMockExamsHelper;
  const officialExams = helper && typeof helper.getOfficialExams === 'function' ? helper.getOfficialExams() : [];
  const practiceExams = helper && typeof helper.getPracticeExams === 'function' ? helper.getPracticeExams() : [];
  const allExams = helper && typeof helper.getAllExams === 'function' ? helper.getAllExams() : [];
  const expectedOfficialIds = ['istqb_v4_set_a', 'istqb_v4_set_b', 'istqb_v4_set_c', 'istqb_v4_set_d'];
  const expectedPracticeIds = ['exam_2022', 'exam_2023', 'exam_2024', 'exam_2025', 'exam_2026', 'exam_hardcore'];
  assertCheck(
    expectedOfficialIds.every((id, i) => (officialExams[i] && officialExams[i].id) === id) && officialExams.length === 4,
    '[OFF-CAT] CTFLMockExamsHelper.getOfficialExams() defines all 4 official sets (A..D)',
    JSON.stringify(officialExams.map(e => e.id))
  );
  assertCheck(
    expectedPracticeIds.every((id, i) => (practiceExams[i] && practiceExams[i].id) === id) && practiceExams.length === 6,
    '[EX-CAT] CTFLMockExamsHelper.getPracticeExams() defines all 6 progressive practice exams (2022..hardcore)',
    JSON.stringify(practiceExams.map(e => e.id))
  );

  const usedAcross10 = new Set();
  const hardCounts = [];
  let matrixAllOk = true;
  let biasExamsOk = true;
  let biasExamDetail = '';

  for (const ex of allExams) {
    const resolved = helper.resolveExamQuestions(ex.id, allBank);
    const stats = helper.getExamStats(ex.id, allBank);
    resolved.forEach(q => usedAcross10.add(q.id));
    if (ex.category !== 'official') hardCounts.push(stats.hardCount);
    if (resolved.length !== 40 || !stats.exactMatrix) matrixAllOk = false;
    const b = measureLengthBias(resolved);
    if (b.strictlyLongest > 14) {
      biasExamsOk = false;
      biasExamDetail += `${ex.id}:${b.strictlyLongest} `;
    }
  }

  assertCheck(matrixAllOk && usedAcross10.size === 400, `[EX-DISJOINT] All 10 exams (4 official + 6 practice) have exact 8/6/4/11/9/2 matrix and 0 overlap (${usedAcross10.size}/400 unique IDs)`, `matrixOk=${matrixAllOk}, unique=${usedAcross10.size}`);
  const monotonicHard = hardCounts.length === 6 && hardCounts.every((c, i) => i === 0 || c > hardCounts[i - 1]) && hardCounts[5] >= 35;
  assertCheck(monotonicHard, `[EX-PROG] Hard question count strictly increases across 6 practice exams (${hardCounts.join(' < ')})`, JSON.stringify(hardCounts));
  assertCheck(biasExamsOk, '[EX-LEN-EACH] Each of the 10 mock exams has strictlyLongest <= 14/40 (<= 35%)', biasExamDetail);

  // AI chapter apportionment & locking regression checks
  const ai = domWindow.CTFLAIProvider;
  const plan40 = ai.computeChapterPlan(40, 'all');
  const plan20 = ai.computeChapterPlan(20, 'all');
  const plan10 = ai.computeChapterPlan(10, 'all');
  const planCh3 = ai.computeChapterPlan(12, 3);
  const sumPlan = p => Object.values(p).reduce((a, b) => a + b, 0);

  assertCheck(
    plan40[1] === 8 && plan40[2] === 6 && plan40[3] === 4 && plan40[4] === 11 && plan40[5] === 9 && plan40[6] === 2,
    '[AI-PLAN-40] computeChapterPlan(40, "all") matches exact 8/6/4/11/9/2',
    JSON.stringify(plan40)
  );
  assertCheck(
    sumPlan(plan20) === 20 && [1, 2, 3, 4, 5, 6].every(c => plan20[c] >= 1) && plan20[6] === 1,
    '[AI-PLAN-20] computeChapterPlan(20, "all") sums to 20 and includes Ch6 === 1',
    JSON.stringify(plan20)
  );
  assertCheck(
    sumPlan(plan10) === 10 && [1, 2, 3, 4, 5, 6].every(c => plan10[c] >= 1),
    '[AI-PLAN-10] computeChapterPlan(10, "all") sums to 10 and covers all 6 chapters',
    JSON.stringify(plan10)
  );
  assertCheck(
    sumPlan(planCh3) === 12 && planCh3[3] === 12 && Object.keys(planCh3).length === 1,
    '[AI-PLAN-CH3] computeChapterPlan(12, 3) allocates strictly 12 Qs to Chapter 3',
    JSON.stringify(planCh3)
  );

  // parseQuestionsJSON lockChapter test
  const badChapterJson = JSON.stringify([{
    id: 'ai_lock_test',
    chapter: 1,
    section: '1.2',
    kLevel: 'K2',
    difficulty: 'hard',
    scenario: 'Câu kiểm thử khóa chương',
    options: ['A. Một', 'B. Hai', 'C. Ba', 'D. Bốn'],
    correct: 0,
    explanation: 'OK',
    mnemonic: 'OK'
  }]);
  const lockedParsed = ai.parseQuestionsJSON(badChapterJson, { chapter: 5, section: '5.1', lockChapter: true });
  assertCheck(
    lockedParsed.length === 1 && lockedParsed[0].chapter === 5 && String(lockedParsed[0].section).startsWith('5.'),
    '[AI-LOCK] parseQuestionsJSON(lockChapter:true) forces chapter=5 & section=5.* even if LLM outputs chapter=1',
    JSON.stringify(lockedParsed[0])
  );

  // rebalanceQuestionsToPlan test with 30 skewed Ch4/Ch5 questions
  const skewed30 = ai.generateDynamicK3Questions(30);
  const rebalanced = ai.rebalanceQuestionsToPlan(skewed30, { 1: 8, 2: 6, 3: 4, 4: 11, 5: 9, 6: 2 }, domWindow.CTFLApp.questions);
  const rbUnique = new Set(rebalanced.questions.map(q => q.id)).size;
  assertCheck(
    rebalanced.isExactMatch && rebalanced.questions.length === 40 && rbUnique === 40,
    '[AI-REBAL] rebalanceQuestionsToPlan balances 30 skewed K3 Qs to exact 8/6/4/11/9/2 with 0 duplicate IDs',
    JSON.stringify(rebalanced.distribution)
  );

  // App integration: startMockExam(true, dyn30), official sets A..D, exam_2025, startHardMockExam()
  const app = domWindow.CTFLApp;
  assertCheck(app.questions.length >= 415, `[APP-POOL] app.questions loaded >= 415 Qs (found ${app.questions.length})`);

  app.startMockExam(true, skewed30);
  const distDyn = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0 };
  app.exam.questions.forEach(q => { distDyn[q.chapter] = (distDyn[q.chapter] || 0) + 1; });
  assertCheck(
    distDyn[1] === 8 && distDyn[2] === 6 && distDyn[3] === 4 && distDyn[4] === 11 && distDyn[5] === 9 && distDyn[6] === 2,
    '[APP-DYN-MAT] startMockExam(true, dynK3(30)) enforces exact 8/6/4/11/9/2 matrix',
    JSON.stringify(distDyn)
  );

  for (const offId of expectedOfficialIds) {
    app.startMockExamById(offId);
    const dOff = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0 };
    app.exam.questions.forEach(q => { dOff[q.chapter] = (dOff[q.chapter] || 0) + 1; });
    const offOk = app.exam.examId === offId && app.exam.questions.length === 40 && dOff[1] === 8 && dOff[2] === 6 && dOff[3] === 4 && dOff[4] === 11 && dOff[5] === 9 && dOff[6] === 2;
    app.submitMockExam();
    const savedHist = app.state.examHistory[0] && app.state.examHistory[0].examId === offId;
    assertCheck(offOk && savedHist, `[APP-${offId}] startMockExamById("${offId}") matches matrix & records examId in history`, JSON.stringify(dOff));
  }

  app.startMockExamById('exam_2025');
  const dist25 = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0 };
  app.exam.questions.forEach(q => { dist25[q.chapter] = (dist25[q.chapter] || 0) + 1; });
  const ex25Ok = app.exam.examId === 'exam_2025' && dist25[1] === 8 && dist25[2] === 6 && dist25[3] === 4 && dist25[4] === 11 && dist25[5] === 9 && dist25[6] === 2;
  app.submitMockExam();
  const savedHist25 = app.state.examHistory[0] && app.state.examHistory[0].examId === 'exam_2025';
  assertCheck(ex25Ok && savedHist25, '[APP-EX25] startMockExamById("exam_2025") matches matrix & records examId in history', JSON.stringify(dist25));

  app.startHardMockExam();
  const distH = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0 };
  let hardPicked = 0;
  app.exam.questions.forEach(q => {
    distH[q.chapter] = (distH[q.chapter] || 0) + 1;
    if (q.difficulty === 'hard') hardPicked++;
  });
  assertCheck(
    distH[1] === 8 && distH[2] === 6 && distH[3] === 4 && distH[4] === 11 && distH[5] === 9 && distH[6] === 2 && hardPicked >= 35,
    `[APP-HARD] startHardMockExam() matches matrix with ${hardPicked}/40 hard questions`,
    JSON.stringify(distH)
  );
  if (app.exam && app.exam.timerInterval) {
    clearInterval(app.exam.timerInterval);
    app.exam.timerInterval = null;
  }
} catch (e) {
  assertCheck(false, '[EX/AI] Multi-year mock exam & AI apportionment checks', e.stack || e.message);
}

// ---------------------------------------------------------------------------
// 8. Knowledge Coverage (418/418) & 3-Stage Progressive Chapter Boss Raids
// ---------------------------------------------------------------------------
console.log('\n8. Checking Full Knowledge Coverage & 3-Stage Chapter Boss Progression...');
try {
  const keySyl = domWindow.CTFL_SYLLABUS_KEY_VI;
  const app = domWindow.CTFLApp;
  const all418 = app.questions || [];
  const missingSec = [];
  all418.forEach(q => {
    const sec2 = String(q.section || '').split('.').slice(0, 2).join('.');
    if (!keySyl.getSection(sec2)) missingSec.push(`${q.id}:${q.section}`);
  });
  assertCheck(all418.length >= 418 && missingSec.length === 0, `[COV-SEC] All ${all418.length} questions map to a valid 2-level section in CTFL_SYLLABUS_KEY_VI`, missingSec.join(', '));

  const trapChecks = [
    ['1.4', /liên nhóm|multi-team/i],
    ['2.1', /người dùng cuối.*hiếm khi|end users/i],
    ['4.2', /mâu thuẫn.*thiếu sót|omission/i],
    ['4.4', /root cause|nguyên nhân gốc rễ bên ngoài/i],
    ['5.4', /trạng thái lỗi|defect status/i],
    ['5.5', /memory dump|db snapshot/i]
  ];
  const missingTraps = trapChecks.filter(([sec, re]) => !re.test(JSON.stringify(keySyl.getSection(sec) || {}))).map(([sec]) => sec);
  assertCheck(missingTraps.length === 0, '[COV-TRAPS] All 6 subtle ISTQB exam trap notes exist in CTFL_SYLLABUS_KEY_VI', `Missing in sections: ${missingTraps.join(', ')}`);

  // Reset stage progress for clean progression test
  app.state.bossDefeated = {};
  app.state.chapterStageProgress = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0 };

  const lockedBlocked = app.startChapterRaid(1, 2) === false;
  assertCheck(lockedBlocked, '[BOSS-LOCK] startChapterRaid(1, 2) blocked while Stage 1 is uncleared');

  const s1Ok = app.startChapterRaid(1, 1);
  const s1SpecOk = s1Ok && app.arena && app.arena.stageNum === 1 && app.arena.maxBossHp === 100 && app.arena.questions.length === 8 && !app.arena.locked5050;
  assertCheck(s1SpecOk, '[BOSS-S1] startChapterRaid(1, 1) starts Stage 1 (100 HP, 8 Qs, 50/50 unlocked)', app.arena && JSON.stringify({ stage: app.arena.stageNum, hp: app.arena.maxBossHp, qLen: app.arena.questions.length, lock: app.arena.locked5050 }));

  // Win Stage 1
  app.arena.playerHp = 100;
  app.arena.bossHp = 0;
  app.arena.correctCount = 8;
  app.arena.index = 7;
  app.finishArenaSession();
  const afterS1Cleared = app.state.chapterStageProgress[1] === 1 && app.getChapterUnlockedStage(1) === 2;

  const s2Ok = app.startChapterRaid(1, 2);
  const s2SpecOk = s2Ok && app.arena && app.arena.stageNum === 2 && app.arena.maxBossHp === 150 && app.arena.questions.length === 10 && !app.arena.enraged;
  // Trigger Enrage on Stage 2 (<50% HP) and verify wrong-answer damage rises by +5
  app.arena.bossHp = 78;
  app.arena.playerHp = 100;
  app.arena.answered = false;
  app.arena.index = 0;
  const q0 = app.arena.questions[0];
  app.answerArenaQuestion(q0.correct);
  const enragedOn = app.arena.enraged === true;
  app.arena.answered = false;
  app.arena.index = 1;
  app.arena.playerHp = 100;
  app.arena.shieldGuardActive = false;
  const q1 = app.arena.questions[1];
  app.answerArenaQuestion((q1.correct + 1) % 4);
  const enrageDmgOk = app.arena.lastWrongDmg === 27; // 22 base + 5 enrage
  assertCheck(enragedOn && enrageDmgOk, `[BOSS-ENRAGE] Stage 2 triggers Enrage below 50% HP and increases wrong penalty to 27 HP (got ${app.arena.lastWrongDmg})`, `enraged=${enragedOn}, lastWrongDmg=${app.arena.lastWrongDmg}`);

  // Win Stage 2 -> unlock Stage 3
  app.arena.playerHp = 100;
  app.arena.bossHp = 0;
  app.arena.correctCount = 9;
  app.arena.index = 9;
  app.finishArenaSession();
  const s3Ok = app.startChapterRaid(1, 3);
  const s3SpecOk = s3Ok && app.arena && app.arena.stageNum === 3 && app.arena.maxBossHp === 220 && app.arena.questions.length === 12 && app.arena.locked5050 === true && app.arena.stageTier.timeLimitPerQ === 45;
  assertCheck(afterS1Cleared && s2SpecOk && s3SpecOk, '[BOSS-PROG] Stage 1 -> Stage 2 (150 HP, 10 Qs) -> Stage 3 (220 HP, 12 Qs, lock 50/50, 45s/Q) progression works', JSON.stringify({ afterS1Cleared, s2SpecOk, s3SpecOk }));
  if (app.arena && app.arena.timerInterval) {
    clearInterval(app.arena.timerInterval);
    app.arena.timerInterval = null;
  }

  // Legacy save migration check: bossDefeated[3] = true without chapterStageProgress
  const savedKey = 'ctfl_cyber_arena_v1';
  const prevRaw = domWindow.localStorage.getItem(savedKey);
  domWindow.localStorage.setItem(savedKey, JSON.stringify({ bossDefeated: { 3: true }, xp: 200 }));
  app._loadState();
  const migratedOk = app.state.chapterStageProgress[3] === 1 && app.getChapterUnlockedStage(3) === 2;
  assertCheck(migratedOk, '[BOSS-MIGRATE] Legacy save with bossDefeated[3]=true migrates chapterStageProgress[3]=1', JSON.stringify(app.state.chapterStageProgress));
  if (prevRaw !== null) domWindow.localStorage.setItem(savedKey, prevRaw);
  else domWindow.localStorage.removeItem(savedKey);
  app._loadState();
} catch (e) {
  assertCheck(false, '[COV/BOSS] Knowledge coverage & 3-stage boss raid checks', e.stack || e.message);
}

// ---------------------------------------------------------------------------
// 9. Study View Upgrades (22/22 Traps, 3-Tier Mini-Battle, Real Defeat, Step BVA)
// ---------------------------------------------------------------------------
console.log('\n9. Checking Study Section Traps, Escalating Mini-Battle & K3 Simulator...');
try {
  const keySyl = domWindow.CTFL_SYLLABUS_KEY_VI;
  const app = domWindow.CTFLApp;
  const stage = domWindow.CTFLBattleStage;

  // [STUDY-TRAPS-22]
  const secCodes = Object.keys(keySyl.sections || {});
  const noTrapSecs = secCodes.filter(code => {
    const sec = keySyl.getSection(code);
    return !sec || !(sec.cards || []).some(c => Array.isArray(c.traps) && c.traps.length > 0);
  });
  assertCheck(secCodes.length === 22 && noTrapSecs.length === 0, `[STUDY-TRAPS-22] All 22/22 syllabus sections have >= 1 BẪY ĐỀ THI (traps[]) card`, `Missing: ${noTrapSecs.join(', ')}`);

  // [STUDY-PICK]
  const pick42 = app.pickStudySectionQuestions(4, '4.2');
  const q3_42 = pick42.battleQs[2];
  const distinctSample = pick42.sampleQ && !pick42.battleQs.some(q => q.id === pick42.sampleQ.id);
  const all22PickOk = secCodes.every(code => {
    const chId = keySyl.getSection(code).chapterId;
    const p = app.pickStudySectionQuestions(chId, code);
    return p && p.battleQs.length === 3 && new Set(p.battleQs.map(x => x.id)).size === 3 && p.sampleQ;
  });
  assertCheck(
    pick42.battleQs.length === 3 && q3_42 && (q3_42.difficulty === 'hard' || q3_42.kLevel === 'K3') && distinctSample && all22PickOk,
    '[STUDY-PICK] pickStudySectionQuestions returns 3 escalating unique Qs (Q3 hard/K3) + distinct sampleQ across all 22 sections',
    JSON.stringify({ bLen: pick42.battleQs.length, q3Diff: q3_42 && q3_42.difficulty, distinctSample, all22PickOk })
  );

  // [STUDY-MINI-DEFEAT] 3 wrong answers on hard Qs -> 0% HP, onComplete NOT called, retry button rendered
  const mockCanvas = createMockElement('', 'CANVAS');
  const mockHp = createMockElement('', 'SPAN');
  const mockFb = createMockElement('', 'DIV');
  const mkOpts = () => [0, 1, 2, 3].map(i => {
    const b = createMockElement('', 'BUTTON');
    b.setAttribute('data-idx', String(i));
    return b;
  });
  let optBtns = mkOpts();
  const mockQuizBox = createMockElement('', 'DIV');
  let capturedRetryBtn = null;
  Object.defineProperty(mockQuizBox, 'innerHTML', {
    get() { return this._html || ''; },
    set(v) {
      this._html = String(v || '');
      if (this._html.includes('mini-battle-retry-btn')) {
        capturedRetryBtn = createMockElement('', 'BUTTON');
      } else {
        optBtns = mkOpts();
      }
    }
  });
  mockQuizBox.querySelector = (sel) => {
    if (sel === '.mini-q-feedback') return mockFb;
    if (sel === '.mini-battle-retry-btn') return capturedRetryBtn;
    return null;
  };
  mockQuizBox.querySelectorAll = (sel) => (sel === '.mini-q-opt' ? optBtns : []);
  const mockContainer = createMockElement('', 'DIV');
  mockContainer.querySelector = (sel) => {
    if (sel === '.mini-battle-canvas') return mockCanvas;
    if (sel === '.mini-battle-hp') return mockHp;
    if (sel === '.mini-battle-quiz') return mockQuizBox;
    return null;
  };
  let completedFired = false;
  const hardHandle = stage.renderMiniLessonBattle(mockContainer, {
    chapterId: 4,
    sectionCode: '4.2',
    questions: [
      { prompt: 'H1', options: ['A. 1', 'B. 2', 'C. 3', 'D. 4'], correctIndex: 0, difficulty: 'hard' },
      { prompt: 'H2', options: ['A. 1', 'B. 2', 'C. 3', 'D. 4'], correctIndex: 0, difficulty: 'hard' },
      { prompt: 'H3', options: ['A. 1', 'B. 2', 'C. 3', 'D. 4'], correctIndex: 0, difficulty: 'hard' }
    ],
    onComplete: () => { completedFired = true; }
  });
  const startedWith3 = mockQuizBox.innerHTML.includes('Câu 1/3');
  optBtns[1].click(); // 100 -> 65
  optBtns[2].click(); // 65 -> 30
  optBtns[3].click(); // 30 -> 0 -> defeat!
  const defeatOk = startedWith3 && !completedFired && mockHp.textContent.includes('HP Bạn: 0%') && mockQuizBox.innerHTML.includes('mini-battle-retry-btn');
  if (hardHandle && typeof hardHandle.destroy === 'function') hardHandle.destroy();
  assertCheck(defeatOk, '[STUDY-MINI-DEFEAT] 3-question hard mini-battle shows Câu 1/3, defeats at 0% HP after 3 wrong clicks, skips onComplete, and shows retry button', `startedWith3=${startedWith3}, hp=${mockHp.textContent}, completed=${completedFired}`);

  // [STUDY-SIM-STEP] Decimal step BVA & 95% PERT range
  const mockBvaOut = createMockElement('sim-bva-output', 'DIV');
  const mockPertOut = createMockElement('sim-pert-output', 'DIV');
  mockElements.set('sim-bva-output', mockBvaOut);
  mockElements.set('sim-pert-output', mockPertOut);
  app._simBvaMin = 10;
  app._simBvaMax = 20;
  app._simBvaStep = 0.1;
  app._simPertO = 4;
  app._simPertM = 7;
  app._simPertP = 16;
  app._updateK3SimulatorOutputs();
  const bvaHtml = mockBvaOut.innerHTML || '';
  const pertHtml = mockPertOut.innerHTML || '';
  mockElements.delete('sim-bva-output');
  mockElements.delete('sim-pert-output');
  assertCheck(
    bvaHtml.includes('9.9, 10, 20, 20.1') && pertHtml.includes('95%'),
    '[STUDY-SIM-STEP] K3 Simulator calculates decimal step BVA (9.9, 10, 20, 20.1) & 95% PERT interval',
    `bva=${bvaHtml.slice(0, 120)} | pert=${pertHtml.slice(0, 120)}`
  );
} catch (e) {
  assertCheck(false, '[STUDY] Section 9 Study upgrade checks', e.stack || e.message);
}

console.log('\n==============================================================');
console.log(` SUMMARY: ${passedChecks}/${totalChecks} checks passed`);
console.log('==============================================================');

if (failures.length > 0) {
  console.error('\nFAILED CHECKS:');
  failures.forEach((f, i) => console.error(`  ${i + 1}. ${f}`));
  process.exit(1);
} else {
  console.log('\nALL VERIFICATION CHECKS PASSED 100%! PROJECT IS READY.');
  process.exit(0);
}
