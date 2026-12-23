// ============================================================================
// profile_storage.js
// Shared by what-you-stand-for.html (quiz) and editor.html (saved profiles).
// Everything that reads, writes or validates saved profiles belongs here, so
// that both pages always agree on the format.
// ============================================================================

const PROFILE_CATEGORIES = ["Governance", "Economy", "World", "Culture & Social Issues"];

// Escape text before inserting it into an HTML string
function escapeHtml(value) {
  const entities = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
  return String(value).replace(/[&<>"']/g, ch => entities[ch]);
}

// =================== VALIDATION ===================

function isPlainObject(value) {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

// Non-empty string that does not clash with built-in object properties such as "__proto__"
function isSafeKey(value) {
  return typeof value === 'string' && value !== '' && !(value in Object.prototype);
}

function hasValidPlacement(item) {
  return isPlainObject(item) && PROFILE_CATEGORIES.includes(item.category) && isSafeKey(item.subcategory);
}

// Rebuild a profile from untrusted data (an imported file or localStorage), keeping only
// known fields of the expected type. Returns null if it is not a usable profile.
function normalizeProfile(raw) {
  if (!isPlainObject(raw) || !isPlainObject(raw.answers)) return null;
  if (typeof raw.label !== 'string' || raw.label.trim() === '') return null;
  const date = new Date(raw.timestamp);
  if (!raw.timestamp || isNaN(date.getTime())) return null;

  const profile = {
    label: raw.label,
    status: raw.status === 'in_progress' ? 'in_progress' : 'completed',
    timestamp: date.toISOString(),
    answers: {},
    abstained: {}
  };

  Object.entries(raw.answers).forEach(([id, policies]) => {
    if (!isSafeKey(id) || !Array.isArray(policies)) return;
    profile.answers[id] = policies.filter(isSafeKey);
  });

  if (isPlainObject(raw.abstained)) {
    Object.keys(raw.abstained).forEach(id => {
      if (isSafeKey(id) && raw.abstained[id] === true) profile.abstained[id] = true;
    });
  }

  // Position in an unfinished quiz
  if (Number.isInteger(raw.currentQuestion) && raw.currentQuestion >= 0) profile.currentQuestion = raw.currentQuestion;
  if (Number.isInteger(raw.currentQuestionId)) profile.currentQuestionId = raw.currentQuestionId;
  if (Array.isArray(raw.questionOrder)) profile.questionOrder = raw.questionOrder.filter(Number.isInteger);

  // Display data embedded by early versions of the quiz
  if (isPlainObject(raw.resolvedPolicies)) {
    const resolved = {};
    Object.entries(raw.resolvedPolicies).forEach(([key, p]) => {
      if (!isSafeKey(key) || !hasValidPlacement(p)) return;
      resolved[key] = {
        category: p.category,
        subcategory: p.subcategory,
        symbol: typeof p.symbol === 'string' ? p.symbol : '',
        description: typeof p.description === 'string' ? p.description : ''
      };
    });
    if (Object.keys(resolved).length > 0) profile.resolvedPolicies = resolved;
  }
  if (Array.isArray(raw.abstainedSubcategories)) {
    profile.abstainedSubcategories = raw.abstainedSubcategories
      .filter(a => hasValidPlacement(a) && isSafeKey(a.key))
      .map(a => ({
        key: a.key,
        category: a.category,
        subcategory: a.subcategory,
        description: typeof a.description === 'string' ? a.description : ''
      }));
  }
  if (Array.isArray(raw.questionMeta)) {
    profile.questionMeta = raw.questionMeta
      .filter(m => hasValidPlacement(m) && Number.isInteger(m.num) && (Number.isInteger(m.id) || isSafeKey(m.id)))
      .map(m => ({
        id: m.id,
        category: m.category,
        subcategory: m.subcategory,
        num: m.num,
        ...(typeof m.subLetter === 'string' ? { subLetter: m.subLetter } : {})
      }));
  }

  return profile;
}

// =================== ENCODING ===================
// POLICY_DICT, REVERSE_POLICY_DICT and LZString are defined in the pages themselves.

// Question ids are numbers (19), ids of parts within a question are strings ("3a")
function parseQuestionId(id) {
  return /^-?\d+$/.test(id) ? Number(id) : id;
}

function encodeProfile(profile) {
  const encodedAnswers = {};
  for (const [qId, policies] of Object.entries(profile.answers)) {
    encodedAnswers[qId] = policies.map(p => REVERSE_POLICY_DICT[p] || p);
  }

  // Fields that are undefined are left out by JSON.stringify
  const compact = {
    l: profile.label,
    s: profile.status || 'completed',
    t: Math.floor(new Date(profile.timestamp).getTime() / 1000),
    a: encodedAnswers,
    b: Object.keys(profile.abstained || {}).map(parseQuestionId),
    c: profile.currentQuestion,
    q: profile.currentQuestionId,
    o: profile.questionOrder
  };

  return LZString.compressToUTF16(JSON.stringify(compact));
}

// Returns null if the data is not a readable profile
function decodeProfile(compressed) {
  try {
    const compact = JSON.parse(LZString.decompressFromUTF16(compressed));

    const answers = {};
    for (const [qId, codes] of Object.entries(compact.a)) {
      answers[qId] = codes.map(c => POLICY_DICT[c] || c);
    }

    const abstained = {};
    (compact.b || []).forEach(id => { abstained[id] = true; });
    delete abstained['null']; // Older versions saved skipped parts ("3a") as null

    return normalizeProfile({
      label: compact.l,
      status: compact.s,
      timestamp: compact.t * 1000,
      answers: answers,
      abstained: abstained,
      currentQuestion: compact.c,
      currentQuestionId: compact.q,
      questionOrder: compact.o
    });
  } catch (e) {
    return null;
  }
}

// =================== STORAGE ===================

// Stored entries are compressed strings, or plain objects from older versions
function readStoredProfile(entry) {
  return typeof entry === 'string' ? decodeProfile(entry) : normalizeProfile(entry);
}

function loadStoredEntries() {
  try {
    const entries = JSON.parse(localStorage.getItem('politicalSpectrumProfiles') || '[]');
    return Array.isArray(entries) ? entries : [];
  } catch (e) {
    return [];
  }
}

function saveStoredEntries(entries) {
  localStorage.setItem('politicalSpectrumProfiles', JSON.stringify(entries));
}

function isInProgressEntry(entry) {
  const profile = readStoredProfile(entry);
  return profile !== null && profile.status === 'in_progress';
}

// The saved unfinished quiz, or null
function findInProgressProfile() {
  const entry = loadStoredEntries().find(isInProgressEntry);
  return entry === undefined ? null : readStoredProfile(entry);
}

// =================== QUESTION ORDER & POSITION ===================

// Sort questions by a list of ids. Intro screens always come first, and questions
// missing from the list (added since it was saved) go last.
function orderQuestions(questionsList, orderedIds) {
  const rank = new Map(orderedIds.map((id, i) => [id, i]));
  const rankOf = q => rank.has(q.id) ? rank.get(q.id) : Infinity;
  const intros = questionsList.filter(q => q.type === 'intro');
  const rest = questionsList.filter(q => q.type !== 'intro');
  rest.sort((a, b) => rankOf(a) === rankOf(b) ? 0 : rankOf(a) - rankOf(b));
  return [...intros, ...rest];
}

// "Question 14 of 112" for an unfinished quiz, or '' if its position is unknown
function describeQuizPosition(profile, questionsList) {
  const ordered = profile.questionOrder ? orderQuestions(questionsList, profile.questionOrder) : questionsList;
  const index = ordered.findIndex(q => q.id === profile.currentQuestionId);
  if (index === -1 || ordered[index].type === 'intro') return '';
  const count = list => list.reduce((sum, q) => sum + (q.type === 'intro' ? 0 : q.type === 'double' ? q.questions.length : 1), 0);
  return `Question ${count(ordered.slice(0, index)) + 1} of ${count(ordered)}`;
}
