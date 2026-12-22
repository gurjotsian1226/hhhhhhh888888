/* ApexBoards '27 — Persistent Storage, Multi-Profile, Attempts & Leaderboard Store */

window.BOARDPREP_STORE = (function () {
  const KEYS = {
    state: "apexboards_2027_state_v1",
    apiKey: "apexboards_gemini_api_key",
    model: "apexboards_gemini_model",
    theme: "apexboards_theme"
  };

  function defaultState() {
    const defaultProfileId = "student-1";
    return {
      version: 1,
      activeProfileId: defaultProfileId,
      showBenchmarks: true,
      profiles: [
        {
          id: defaultProfileId,
          name: "Student",
          avatar: "🎓",
          targetPct: 95,
          createdAt: new Date().toISOString()
        }
      ],
      // AI-generated tests keyed by chapterId -> array of test objects
      customTests: {},
      // Graded attempts array (newest first)
      attempts: [],
      // Saved in-progress drafts keyed by testId
      drafts: {}
    };
  }

  let state = load();

  function load() {
    try {
      const raw = localStorage.getItem(KEYS.state);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      return Object.assign(defaultState(), parsed);
    } catch (e) {
      console.warn("Failed to load state, resetting:", e);
      return defaultState();
    }
  }

  function save() {
    try {
      localStorage.setItem(KEYS.state, JSON.stringify(state));
    } catch (e) {
      console.error("localStorage save failed (possibly quota exceeded):", e);
      alert("Browser storage is almost full! Try exporting your backup JSON and removing old attempts if needed.");
    }
  }

  // API Settings
  function getApiKey() {
    return (localStorage.getItem(KEYS.apiKey) || "").trim();
  }
  function setApiKey(key) {
    if (!key || !key.trim()) localStorage.removeItem(KEYS.apiKey);
    else localStorage.setItem(KEYS.apiKey, key.trim());
  }
  const DEFAULT_MODEL = "gemini-3.5-flash-lite";
  const DEPRECATED_MODEL_MAP = {
    "gemini-2.5-flash": "gemini-3.5-flash-lite",
    "gemini-2.0-flash": "gemini-3.5-flash-lite",
    "gemini-2.0-flash-lite": "gemini-3.5-flash-lite",
    "gemini-2.5-pro": "gemini-4-hydrogen",
    "gemini-1.5-flash": "gemini-3.5-flash-lite",
    "gemini-1.5-pro": "gemini-4-hydrogen"
  };

  function getModel() {
    const saved = (localStorage.getItem(KEYS.model) || "").trim();
    if (!saved) return DEFAULT_MODEL;
    if (DEPRECATED_MODEL_MAP[saved]) {
      const migrated = DEPRECATED_MODEL_MAP[saved];
      localStorage.setItem(KEYS.model, migrated);
      return migrated;
    }
    return saved;
  }
  function setModel(model) {
    const raw = (model || DEFAULT_MODEL).trim();
    localStorage.setItem(KEYS.model, DEPRECATED_MODEL_MAP[raw] || raw);
  }

  // Theme
  function getTheme() {
    return localStorage.getItem(KEYS.theme) || "light";
  }
  function setTheme(theme) {
    localStorage.setItem(KEYS.theme, theme === "dark" ? "dark" : "light");
    document.documentElement.setAttribute("data-theme", theme === "dark" ? "dark" : "light");
  }

  // Profiles
  function getProfiles() {
    return state.profiles;
  }
  function getActiveProfile() {
    return state.profiles.find(p => p.id === state.activeProfileId) || state.profiles[0];
  }
  function setActiveProfile(profileId) {
    if (state.profiles.some(p => p.id === profileId)) {
      state.activeProfileId = profileId;
      save();
    }
  }
  function addProfile(name, avatar = "🚀", targetPct = 90) {
    const id = "student-" + Date.now() + "-" + Math.random().toString(36).slice(2, 6);
    const profile = {
      id,
      name: name.trim().slice(0, 32) || "Student",
      avatar,
      targetPct: Math.min(100, Math.max(33, Number(targetPct) || 90)),
      createdAt: new Date().toISOString()
    };
    state.profiles.push(profile);
    state.activeProfileId = id;
    save();
    return profile;
  }
  function updateProfile(id, updates) {
    const p = state.profiles.find(x => x.id === id);
    if (!p) return null;
    if (updates.name !== undefined) p.name = String(updates.name).trim().slice(0, 32) || p.name;
    if (updates.avatar !== undefined) p.avatar = updates.avatar;
    if (updates.targetPct !== undefined) p.targetPct = Math.min(100, Math.max(33, Number(updates.targetPct) || 90));
    save();
    return p;
  }
  function deleteProfile(id) {
    if (state.profiles.length <= 1) return false;
    state.profiles = state.profiles.filter(p => p.id !== id);
    state.attempts = state.attempts.filter(a => a.profileId !== id);
    if (state.activeProfileId === id) {
      state.activeProfileId = state.profiles[0].id;
    }
    save();
    return true;
  }

  // Benchmarks toggle
  function getShowBenchmarks() {
    return !!state.showBenchmarks;
  }
  function setShowBenchmarks(val) {
    state.showBenchmarks = !!val;
    save();
  }

  // Tests (predefined + AI custom)
  function getChapterTests(subjectId, chapterId) {
    const ch = window.BOARDPREP_UTILS.getChapter(subjectId, chapterId);
    const base = ch ? (ch.tests || []) : [];
    const custom = state.customTests[chapterId] || [];
    return [...base, ...custom];
  }
  function getTestById(subjectId, chapterId, testId) {
    return getChapterTests(subjectId, chapterId).find(t => t.id === testId) || null;
  }
  function getAllCustomTestsCount() {
    return Object.values(state.customTests).reduce((sum, arr) => sum + arr.length, 0);
  }
  function addCustomTest(chapterId, testObj) {
    if (!state.customTests[chapterId]) state.customTests[chapterId] = [];
    state.customTests[chapterId].unshift(testObj);
    save();
    return testObj;
  }
  function deleteCustomTest(chapterId, testId) {
    if (!state.customTests[chapterId]) return;
    state.customTests[chapterId] = state.customTests[chapterId].filter(t => t.id !== testId);
    save();
  }

  // Drafts (save progress during a test)
  function getDraft(testId) {
    return state.drafts[testId] || { mcqAnswers: {}, typedAnswers: {}, flagged: {}, elapsedSec: 0 };
  }
  function saveDraft(testId, draft) {
    state.drafts[testId] = draft;
    save();
  }
  function clearDraft(testId) {
    delete state.drafts[testId];
    save();
  }
  function getActiveDraftSummary() {
    for (const [testId, d] of Object.entries(state.drafts || {})) {
      if (!d) continue;
      const mcqCount = Object.keys(d.mcqAnswers || {}).length;
      const typedCount = Object.values(d.typedAnswers || {}).filter(v => String(v || "").trim().length > 0).length;
      if (mcqCount === 0 && typedCount === 0 && (d.elapsedSec || 0) < 15) continue;
      for (const s of window.BOARDPREP_SCHEMA.subjects) {
        for (const ch of window.BOARDPREP_UTILS.getChapters(s.id)) {
          const t = getChapterTests(s.id, ch.id).find(x => x.id === testId);
          if (t) {
            return { subject: s, chapter: ch, test: t, draft: d, mcqCount, typedCount };
          }
        }
      }
    }
    return null;
  }

  // Attempts
  function addAttempt(attempt) {
    const enriched = {
      id: attempt.id || ("att-" + Date.now() + "-" + Math.random().toString(36).slice(2, 6)),
      profileId: attempt.profileId || state.activeProfileId,
      createdAt: attempt.createdAt || new Date().toISOString(),
      ...attempt
    };
    state.attempts.unshift(enriched);
    save();
    return enriched;
  }
  function updateAttempt(attemptId, updater) {
    const idx = state.attempts.findIndex(a => a.id === attemptId);
    if (idx === -1) return null;
    state.attempts[idx] = typeof updater === "function" ? updater(state.attempts[idx]) : { ...state.attempts[idx], ...updater };
    save();
    return state.attempts[idx];
  }
  function deleteAttempt(attemptId) {
    state.attempts = state.attempts.filter(a => a.id !== attemptId);
    save();
  }
  function getAttempts(filter = {}) {
    return state.attempts.filter(a => {
      if (filter.profileId && a.profileId !== filter.profileId) return false;
      if (filter.subjectId && a.subjectId !== filter.subjectId) return false;
      if (filter.chapterId && a.chapterId !== filter.chapterId) return false;
      if (filter.testId && a.testId !== filter.testId) return false;
      if (filter.level && Number(a.level) !== Number(filter.level)) return false;
      if (filter.strictness && a.strictness !== filter.strictness) return false;
      return true;
    });
  }
  function getAttemptById(id) {
    return state.attempts.find(a => a.id === id) || null;
  }
  function getBestAttemptForTest(testId, profileId = state.activeProfileId) {
    const matching = state.attempts.filter(a => a.testId === testId && a.profileId === profileId);
    if (!matching.length) return null;
    return matching.reduce((best, cur) => (cur.percentage > best.percentage ? cur : best), matching[0]);
  }

  // Analytics helpers
  function getStreak(profileId = state.activeProfileId) {
    const dates = new Set(
      state.attempts
        .filter(a => a.profileId === profileId)
        .map(a => new Date(a.createdAt).toISOString().slice(0, 10))
    );
    if (!dates.size) return 0;
    let streak = 0;
    const d = new Date();
    // Allow today or yesterday as start
    const todayStr = d.toISOString().slice(0, 10);
    if (!dates.has(todayStr)) {
      d.setDate(d.getDate() - 1);
      if (!dates.has(d.toISOString().slice(0, 10))) return 0;
    }
    while (dates.has(d.toISOString().slice(0, 10))) {
      streak++;
      d.setDate(d.getDate() - 1);
    }
    return streak;
  }

  function getProfileStats(profileId = state.activeProfileId, subjectId = null, levelFilter = null) {
    const list = getAttempts({
      profileId,
      subjectId: subjectId || undefined,
      level: levelFilter || undefined
    });
    const totalAttempts = list.length;
    const totalXP = list.reduce((s, a) => s + (a.xpEarned || 0), 0);
    const avgPct = totalAttempts ? Math.round((list.reduce((s, a) => s + (a.percentage || 0), 0) / totalAttempts) * 10) / 10 : 0;
    const bestPct = totalAttempts ? Math.max(...list.map(a => a.percentage || 0)) : 0;
    const uniqueTests = new Set(list.map(a => a.testId)).size;
    const uniqueChapters = new Set(list.map(a => a.chapterId)).size;

    const bySubject = {};
    for (const s of window.BOARDPREP_SCHEMA.subjects) {
      const subAtt = state.attempts.filter(a => a.profileId === profileId && a.subjectId === s.id);
      bySubject[s.id] = {
        attempts: subAtt.length,
        avgPct: subAtt.length ? Math.round((subAtt.reduce((sum, a) => sum + (a.percentage || 0), 0) / subAtt.length) * 10) / 10 : 0,
        bestPct: subAtt.length ? Math.max(...subAtt.map(a => a.percentage || 0)) : 0,
        xp: subAtt.reduce((sum, a) => sum + (a.xpEarned || 0), 0),
        chaptersDone: new Set(subAtt.map(a => a.chapterId)).size
      };
    }

    const byStrictness = {};
    for (const mode of ["lenient", "standard", "tough"]) {
      const mList = list.filter(a => a.strictness === mode);
      byStrictness[mode] = {
        count: mList.length,
        avgPct: mList.length ? Math.round((mList.reduce((sum, a) => sum + (a.percentage || 0), 0) / mList.length) * 10) / 10 : 0
      };
    }

    const weakChapters = [];
    const chMap = {};
    for (const a of list) {
      if (!chMap[a.chapterId]) {
        chMap[a.chapterId] = { chapterId: a.chapterId, subjectId: a.subjectId, scores: [] };
      }
      chMap[a.chapterId].scores.push(a.percentage || 0);
    }
    for (const item of Object.values(chMap)) {
      const avg = item.scores.reduce((s, v) => s + v, 0) / item.scores.length;
      weakChapters.push({ ...item, avgPct: Math.round(avg * 10) / 10, count: item.scores.length });
    }
    weakChapters.sort((a, b) => a.avgPct - b.avgPct);

    return {
      totalAttempts,
      totalXP,
      avgPct,
      bestPct,
      uniqueTests,
      uniqueChapters,
      streak: getStreak(profileId),
      bySubject,
      byStrictness,
      weakChapters
    };
  }

  function getLeaderboard({ subjectId = null, level = null, includeBenchmarks = state.showBenchmarks } = {}) {
    const entries = state.profiles.map(p => {
      const stats = getProfileStats(p.id, subjectId, level);
      return {
        id: p.id,
        name: p.name,
        avatar: p.avatar,
        targetPct: p.targetPct,
        isCurrentUser: p.id === state.activeProfileId,
        isBenchmark: false,
        attempts: stats.totalAttempts,
        avgPct: stats.avgPct,
        bestPct: stats.bestPct,
        xp: stats.totalXP,
        streak: stats.streak
      };
    });

    if (includeBenchmarks) {
      const refAttempts = Math.max(3, Math.max(0, ...entries.map(e => e.attempts)));
      for (const b of window.BOARDPREP_SCHEMA.benchmarks) {
        entries.push({
          id: b.id,
          name: b.name,
          avatar: b.avatar,
          isCurrentUser: false,
          isBenchmark: true,
          tag: b.tag || "TARGET",
          note: b.note,
          attempts: refAttempts,
          avgPct: b.avgPct,
          bestPct: Math.min(100, b.avgPct + 3),
          xp: Math.round(b.avgPct * b.xpFactor * 4 * refAttempts),
          streak: 0
        });
      }
    }

    entries.sort((a, b) => {
      if (b.xp !== a.xp) return b.xp - a.xp;
      return b.avgPct - a.avgPct;
    });

    return entries.map((e, i) => ({ ...e, rank: i + 1 }));
  }

  // Backup Export / Import
  function exportBackup() {
    return JSON.stringify({
      exportedAt: new Date().toISOString(),
      app: "ApexBoards '27",
      data: state
    }, null, 2);
  }
  function importBackup(jsonStr) {
    const parsed = JSON.parse(jsonStr);
    const incoming = parsed.data || parsed;
    if (!incoming || !Array.isArray(incoming.profiles)) {
      throw new Error("Invalid backup file format.");
    }
    state = Object.assign(defaultState(), incoming);
    save();
    return state;
  }
  function resetAllData() {
    state = defaultState();
    save();
  }

  return {
    getApiKey, setApiKey, getModel, setModel,
    getTheme, setTheme,
    getProfiles, getActiveProfile, setActiveProfile, addProfile, updateProfile, deleteProfile,
    getShowBenchmarks, setShowBenchmarks,
    getChapterTests, getTestById, getAllCustomTestsCount, addCustomTest, deleteCustomTest,
    getDraft, saveDraft, clearDraft, getActiveDraftSummary,
    addAttempt, updateAttempt, deleteAttempt, getAttempts, getAttemptById, getBestAttemptForTest,
    getProfileStats, getLeaderboard, getStreak,
    exportBackup, importBackup, resetAllData
  };
})();
