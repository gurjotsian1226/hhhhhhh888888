/* ApexBoards '27 — Main Application Controller, Router & Event Wiring */

window.APP = (function () {
  const S = window.BOARDPREP_SCHEMA;
  const U = window.BOARDPREP_UTILS;
  const STORE = window.BOARDPREP_STORE;
  const UI = window.BOARDPREP_UI;
  const GEMINI = window.BOARDPREP_GEMINI;
  const UPLOADER = window.BOARDPREP_UPLOADER;

  let route = { view: "dashboard" };
  let activeTestCtx = null; // { subject, chapter, test, draft, activeSection, practiceMode, pages, strictness, gradeMcqsFromSheet, grading }
  let activeReportCtx = { attemptId: null, filter: "all" };
  let timerInterval = null;

  // ===== Initialization =====
  function init() {
    STORE.setTheme(STORE.getTheme());
    updateThemeIcon();
    setupSearch();
    setupModelSelectListener();
    render();
  }

  function updateThemeIcon() {
    const el = document.getElementById("themeIcon");
    if (el) el.textContent = STORE.getTheme() === "dark" ? "☀️" : "🌙";
  }

  function toggleTheme() {
    const next = STORE.getTheme() === "dark" ? "light" : "dark";
    STORE.setTheme(next);
    updateThemeIcon();
  }

  function toggleSidebar(open) {
    document.getElementById("sidebar").classList.toggle("open", open);
    document.getElementById("sidebarOverlay").classList.toggle("open", open);
  }

  function toast(msg, type = "info") {
    const wrap = document.getElementById("toastContainer");
    const t = document.createElement("div");
    t.className = `toast ${type}`;
    t.textContent = msg;
    wrap.appendChild(t);
    setTimeout(() => { t.style.opacity = "0"; setTimeout(() => t.remove(), 220); }, 3600);
  }

  // ===== Breadcrumb =====
  function updateBreadcrumb() {
    const bc = document.getElementById("breadcrumb");
    const parts = [`<span class="crumb-link" onclick="APP.navigate('dashboard')">Home</span>`];

    if (route.view === "subjects") {
      parts.push(`<span class="crumb-link" onclick="APP.navigate('subjects')">Subjects</span>`);
      if (route.subjectId && route.subjectId !== "all") {
        const sub = U.getSubject(route.subjectId);
        if (sub) parts.push(`<span class="crumb-current">${sub.name}</span>`);
      }
    } else if (route.view === "chapter") {
      const sub = U.getSubject(route.subjectId);
      const ch = U.getChapter(route.subjectId, route.chapterId);
      if (sub) parts.push(`<span class="crumb-link" onclick="APP.navigate('subjects', { subjectId: '${sub.id}' })">${sub.shortName}</span>`);
      if (ch) parts.push(`<span class="crumb-current">Ch ${ch.number}: ${U.escapeHtml(ch.name)}</span>`);
    } else if (route.view === "test" && activeTestCtx) {
      parts.push(`<span class="crumb-link" onclick="APP.navigate('chapter', { subjectId: '${activeTestCtx.subject.id}', chapterId: '${activeTestCtx.chapter.id}' })">${activeTestCtx.subject.shortName} · Ch ${activeTestCtx.chapter.number}</span>`);
      parts.push(`<span class="crumb-current">${U.escapeHtml(activeTestCtx.test.title)}</span>`);
    } else if (route.view === "upload" && activeTestCtx) {
      parts.push(`<span class="crumb-link" onclick="APP.navigate('chapter', { subjectId: '${activeTestCtx.subject.id}', chapterId: '${activeTestCtx.chapter.id}' })">${activeTestCtx.subject.shortName} · Ch ${activeTestCtx.chapter.number}</span>`);
      parts.push(`<span class="crumb-current">Upload & AI Check</span>`);
    } else if (route.view === "report") {
      parts.push(`<span class="crumb-link" onclick="APP.navigate('leaderboard')">Reports</span>`);
      parts.push(`<span class="crumb-current">Marksheet</span>`);
    } else if (route.view === "generator") {
      parts.push(`<span class="crumb-current">AI Test Generator</span>`);
    } else if (route.view === "leaderboard") {
      parts.push(`<span class="crumb-current">Leaderboard & History</span>`);
    } else if (route.view === "syllabus") {
      parts.push(`<span class="crumb-current">2026-27 Syllabus</span>`);
    } else {
      parts.push(`<span class="crumb-current">Dashboard</span>`);
    }

    bc.innerHTML = parts.join(` <span style="opacity:0.4;">/</span> `);
  }

  // ===== Router / Render =====
  function stopTimer() {
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
    }
  }

  function startTimer() {
    stopTimer();
    if (!activeTestCtx) return;
    const updateDisplay = () => {
      const el = document.getElementById("examTimerVal");
      if (!el || !activeTestCtx) return;
      const sec = activeTestCtx.draft.elapsedSec || 0;
      const m = Math.floor(sec / 60);
      const s = sec % 60;
      el.textContent = `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
      const limit = (activeTestCtx.test.durationMins || 75) * 60;
      const box = document.getElementById("examTimer");
      if (box) box.classList.toggle("warn", sec > limit);
    };
    updateDisplay();
    timerInterval = setInterval(() => {
      if (!activeTestCtx || route.view !== "test") return;
      activeTestCtx.draft.elapsedSec = (activeTestCtx.draft.elapsedSec || 0) + 1;
      if (activeTestCtx.draft.elapsedSec % 10 === 0) {
        STORE.saveDraft(activeTestCtx.test.id, activeTestCtx.draft);
      }
      updateDisplay();
    }, 1000);
  }

  function render() {
    toggleSidebar(false);
    UI.renderSidebar(route);
    updateBreadcrumb();
    const content = document.getElementById("appContent");

    if (route.view !== "test") stopTimer();

    switch (route.view) {
      case "dashboard":
        content.innerHTML = UI.renderDashboard();
        break;
      case "subjects":
        content.innerHTML = UI.renderSubjects(route);
        break;
      case "chapter":
        content.innerHTML = UI.renderChapter(route);
        break;
      case "test":
        if (!activeTestCtx) { navigate("subjects"); return; }
        content.innerHTML = UI.renderTestRunner(activeTestCtx);
        startTimer();
        break;
      case "upload":
        if (!activeTestCtx) { navigate("subjects"); return; }
        content.innerHTML = UI.renderUploadStudio(activeTestCtx);
        break;
      case "report": {
        const att = STORE.getAttemptById(activeReportCtx.attemptId);
        content.innerHTML = UI.renderReport(att, activeReportCtx.filter);
        break;
      }
      case "generator":
        content.innerHTML = UI.renderGenerator(route);
        break;
      case "leaderboard":
        content.innerHTML = UI.renderLeaderboard(route);
        break;
      case "syllabus":
        content.innerHTML = UI.renderSyllabus(route);
        break;
      default:
        content.innerHTML = UI.renderDashboard();
    }
  }

  function navigate(view, params = {}) {
    route = { view, ...params };
    window.scrollTo({ top: 0, behavior: "instant" });
    render();
  }

  function filterChapters(q) {
    route.query = q;
    const activeEl = document.getElementById("chapterFilterInput");
    const pos = activeEl ? activeEl.selectionStart : q.length;
    document.getElementById("appContent").innerHTML = UI.renderSubjects(route);
    const nextEl = document.getElementById("chapterFilterInput");
    if (nextEl) {
      nextEl.focus();
      try { nextEl.setSelectionRange(pos, pos); } catch (_) {}
    }
  }

  // ===== Test Execution =====
  function ensureTestCtx(subjectId, chapterId, testId) {
    const subject = U.getSubject(subjectId);
    const chapter = U.getChapter(subjectId, chapterId);
    const test = STORE.getTestById(subjectId, chapterId, testId);
    if (!subject || !chapter || !test) {
      toast("Could not find test data.", "error");
      return null;
    }
    if (!activeTestCtx || activeTestCtx.test.id !== testId) {
      activeTestCtx = {
        subject,
        chapter,
        test,
        draft: STORE.getDraft(testId),
        activeSection: "ALL",
        practiceMode: false,
        pages: [],
        strictness: "standard",
        gradeMcqsFromSheet: false,
        grading: false
      };
    }
    return activeTestCtx;
  }

  function startTest(subjectId, chapterId, testId) {
    if (!ensureTestCtx(subjectId, chapterId, testId)) return;
    navigate("test");
  }

  function openUpload(subjectId, chapterId, testId) {
    if (!ensureTestCtx(subjectId, chapterId, testId)) return;
    navigate("upload");
  }

  function exitTest() {
    if (activeTestCtx) {
      STORE.saveDraft(activeTestCtx.test.id, activeTestCtx.draft);
      navigate("chapter", { subjectId: activeTestCtx.subject.id, chapterId: activeTestCtx.chapter.id });
    } else {
      navigate("subjects");
    }
  }

  function setTestSection(sec) {
    if (!activeTestCtx) return;
    activeTestCtx.activeSection = sec;
    render();
  }

  function togglePracticeMode(val) {
    if (!activeTestCtx) return;
    activeTestCtx.practiceMode = !!val;
    render();
  }

  function refreshPalettePill(qId) {
    if (!activeTestCtx) return;
    const pal = document.getElementById(`qpal-${qId}`);
    if (!pal) return;
    const q = activeTestCtx.test.questions.find(x => x.id === qId);
    if (!q) return;
    const isFlagged = !!activeTestCtx.draft.flagged[qId];
    const isAns = q.section === "A"
      ? activeTestCtx.draft.mcqAnswers[qId] !== undefined
      : (activeTestCtx.draft.typedAnswers[qId] || "").trim().length > 0;
    pal.classList.toggle("flagged", isFlagged);
    pal.classList.toggle("answered", !isFlagged && isAns);
  }

  function jumpToQuestion(qId, qSection) {
    if (!activeTestCtx) return;
    if (activeTestCtx.activeSection !== "ALL" && activeTestCtx.activeSection !== qSection) {
      activeTestCtx.activeSection = "ALL";
      render();
    }
    const card = document.getElementById(`qcard-${qId}`);
    if (card) card.scrollIntoView({ behavior: "smooth", block: "center" });
  }

  function discardDraft(testId) {
    STORE.clearDraft(testId);
    toast("Saved draft discarded.");
    render();
  }

  function selectMcq(qId, optIdx) {
    if (!activeTestCtx) return;
    activeTestCtx.draft.mcqAnswers[qId] = optIdx;
    STORE.saveDraft(activeTestCtx.test.id, activeTestCtx.draft);
    // Surgical DOM update so scroll stays rock steady
    const card = document.getElementById(`qcard-${qId}`);
    if (card) {
      card.querySelectorAll(".mcq-opt").forEach((b, i) => b.classList.toggle("selected", i === optIdx));
    }
    refreshPalettePill(qId);
    // Update badge count
    const mcqCount = activeTestCtx.test.questions.filter(q => q.section === "A" && activeTestCtx.draft.mcqAnswers[q.id] !== undefined).length;
    const typedCount = activeTestCtx.test.questions.filter(q => q.section !== "A" && (activeTestCtx.draft.typedAnswers[q.id] || "").trim().length > 0).length;
    const pill = document.querySelector(".exam-toolbar .pill-mono");
    if (pill) pill.textContent = `MCQs: ${mcqCount}/15 · Typed: ${typedCount}/8`;
  }

  function setTypedAnswer(qId, val) {
    if (!activeTestCtx) return;
    activeTestCtx.draft.typedAnswers[qId] = val;
    STORE.saveDraft(activeTestCtx.test.id, activeTestCtx.draft);
    refreshPalettePill(qId);
  }

  function toggleFlag(qId) {
    if (!activeTestCtx) return;
    activeTestCtx.draft.flagged[qId] = !activeTestCtx.draft.flagged[qId];
    STORE.saveDraft(activeTestCtx.test.id, activeTestCtx.draft);
    const card = document.getElementById(`qcard-${qId}`);
    if (card) {
      card.classList.toggle("flagged", !!activeTestCtx.draft.flagged[qId]);
      const btn = card.querySelector(".question-head button");
      if (btn) {
        btn.style.color = activeTestCtx.draft.flagged[qId] ? "var(--warning)" : "var(--text-muted)";
        btn.innerHTML = `${UI.icon("flag", 14)} ${activeTestCtx.draft.flagged[qId] ? "Flagged" : "Flag"}`;
      }
    }
    refreshPalettePill(qId);
  }

  function proceedToUpload() {
    if (!activeTestCtx) return;
    STORE.saveDraft(activeTestCtx.test.id, activeTestCtx.draft);
    navigate("upload");
  }

  // ===== Upload Studio Actions =====
  async function handleFileSelect(files) {
    if (!activeTestCtx || !files || !files.length) return;
    toast(`Processing ${files.length} file(s)...`);
    try {
      const added = await UPLOADER.processFiles(files, activeTestCtx.pages);
      if (!added.length) {
        toast("No supported image/PDF pages added (max " + UPLOADER.MAX_PAGES + " pages).", "warning");
        return;
      }
      activeTestCtx.pages.push(...added);
      toast(`Added ${added.length} answer sheet page${added.length === 1 ? "" : "s"}!`, "success");
      render();
    } catch (e) {
      toast("Upload error: " + e.message, "error");
    }
  }

  function handleDrop(ev) {
    ev.preventDefault();
    const dz = document.getElementById("uploadDropzone");
    if (dz) dz.classList.remove("dragover");
    if (ev.dataTransfer && ev.dataTransfer.files) {
      handleFileSelect(ev.dataTransfer.files);
    }
  }

  function movePage(index, dir) {
    if (!activeTestCtx) return;
    const target = index + dir;
    if (target < 0 || target >= activeTestCtx.pages.length) return;
    const arr = activeTestCtx.pages;
    [arr[index], arr[target]] = [arr[target], arr[index]];
    render();
  }

  async function rotatePage(index) {
    if (!activeTestCtx) return;
    const p = activeTestCtx.pages[index];
    if (!p) return;
    activeTestCtx.pages[index] = await UPLOADER.rotatePage(p, 90);
    render();
  }

  function removePage(index) {
    if (!activeTestCtx) return;
    activeTestCtx.pages.splice(index, 1);
    render();
  }

  function setStrictness(mode) {
    if (!activeTestCtx) return;
    activeTestCtx.strictness = mode;
    render();
  }

  function toggleGradeMcqsFromSheet(val) {
    if (!activeTestCtx) return;
    activeTestCtx.gradeMcqsFromSheet = !!val;
  }

  function zoomImage(src) {
    document.getElementById("zoomImg").src = src;
    openModal("zoomModal");
  }

  // ===== AI Grading =====
  async function runAiGrading() {
    if (!activeTestCtx) return;
    if (!STORE.getApiKey()) {
      toast("Please add your Gemini API key first!", "warning");
      openSettingsModal();
      return;
    }
    const typedCount = activeTestCtx.test.questions.filter(q => q.section !== "A" && (activeTestCtx.draft.typedAnswers[q.id] || "").trim().length > 0).length;
    if (activeTestCtx.pages.length === 0 && typedCount === 0) {
      toast("Upload at least 1 answer sheet page (or type answers) before AI checking!", "warning");
      return;
    }

    activeTestCtx.grading = true;
    render();

    try {
      const result = await GEMINI.gradeAnswerSheet({
        subject: activeTestCtx.subject,
        chapter: activeTestCtx.chapter,
        test: activeTestCtx.test,
        strictness: activeTestCtx.strictness,
        pages: activeTestCtx.pages,
        digitalMcqAnswers: activeTestCtx.draft.mcqAnswers,
        typedAnswers: activeTestCtx.draft.typedAnswers,
        gradeMcqsFromSheet: activeTestCtx.gradeMcqsFromSheet
      });

      const saved = STORE.addAttempt({
        subjectId: activeTestCtx.subject.id,
        chapterId: activeTestCtx.chapter.id,
        testId: activeTestCtx.test.id,
        testTitle: activeTestCtx.test.title,
        level: activeTestCtx.test.level,
        ...result
      });

      STORE.clearDraft(activeTestCtx.test.id);
      activeTestCtx.grading = false;
      activeTestCtx.pages = [];
      activeReportCtx = { attemptId: saved.id, filter: "all" };
      toast(`Graded: ${saved.score}/${saved.maxMarks} (${saved.percentage}%) · +${saved.xpEarned} XP!`, "success");
      navigate("report");
    } catch (e) {
      activeTestCtx.grading = false;
      render();
      if (e.code === "NO_API_KEY") {
        openSettingsModal();
      } else {
        toast("AI grading failed: " + e.message, "error");
      }
    }
  }

  function quickMcqOnlyScore() {
    if (!activeTestCtx) return;
    const result = GEMINI.quickGradeMcqsOnly({
      test: activeTestCtx.test,
      digitalMcqAnswers: activeTestCtx.draft.mcqAnswers,
      strictness: activeTestCtx.strictness
    });
    const saved = STORE.addAttempt({
      subjectId: activeTestCtx.subject.id,
      chapterId: activeTestCtx.chapter.id,
      testId: activeTestCtx.test.id,
      testTitle: activeTestCtx.test.title,
      level: activeTestCtx.test.level,
      ...result
    });
    activeReportCtx = { attemptId: saved.id, filter: "all" };
    toast(`MCQ Score saved: ${saved.score}/15 (Written pending self/AI check)`, "success");
    navigate("report");
  }

  // ===== Report Card Actions =====
  function viewReport(attemptId) {
    activeReportCtx = { attemptId, filter: "all" };
    navigate("report");
  }

  function setReportFilter(f) {
    activeReportCtx.filter = f;
    render();
  }

  function overrideQuestionMark(attemptId, qId, newVal) {
    const updated = STORE.updateAttempt(attemptId, att => {
      const results = (att.questionResults || []).map(r => {
        if (r.id !== qId) return r;
        const clamped = Math.max(0, Math.min(r.maxMarks, Math.round(Number(newVal || 0) * 2) / 2));
        return { ...r, awardedMarks: clamped, attempted: clamped > 0 ? true : r.attempted };
      });
      const score = Math.round(results.reduce((s, r) => s + r.awardedMarks, 0) * 10) / 10;
      const pct = Math.round((score / (att.maxMarks || 40)) * 1000) / 10;
      const xpEarned = U.calculateXP(score, att.maxMarks || 40, att.level, att.strictness);
      return { ...att, questionResults: results, score, percentage: pct, xpEarned };
    });
    if (updated) {
      toast(`Updated total: ${updated.score}/${updated.maxMarks} (${updated.percentage}%)`, "success");
      render();
    }
  }

  function deleteAttempt(attemptId) {
    if (!confirm("Delete this test attempt from your records & leaderboard?")) return;
    STORE.deleteAttempt(attemptId);
    toast("Attempt deleted.");
    render();
  }

  // ===== AI Test Generator =====
  async function generateAiTest() {
    if (!STORE.getApiKey()) {
      toast("Please add your Gemini API key first!", "warning");
      openSettingsModal();
      return;
    }
    const subId = document.getElementById("genSubject").value;
    const chId = document.getElementById("genChapter").value;
    const levelRadio = document.querySelector('input[name="genLevel"]:checked');
    const level = levelRadio ? Number(levelRadio.value) : 2;
    const sampleStyle = document.getElementById("genStyle").value;
    const focus = document.getElementById("genFocus").value.trim();

    const subject = U.getSubject(subId);
    const chapter = U.getChapter(subId, chId);
    const btn = document.getElementById("genSubmitBtn");
    const status = document.getElementById("genStatus");

    btn.disabled = true;
    btn.innerHTML = `<span class="spinner" style="width:18px;height:18px;border-width:2.5px;display:inline-block;margin:0;"></span> Generating 40-Mark CBSE Paper...`;
    status.style.display = "block";
    status.className = "callout callout-info mt-3";
    status.innerHTML = `Creating 15 MCQs + 3×2M + 3×3M + 2×5M for <strong>${U.escapeHtml(chapter.name)}</strong> (Level ${level})... Usually 12–25 seconds.`;

    try {
      const testObj = await GEMINI.generateTest({ subject, chapter, level, focus, sampleStyle });
      STORE.addCustomTest(chapter.id, testObj);
      toast(`Generated "${testObj.title}" (40 marks)!`, "success");
      navigate("chapter", { subjectId: subject.id, chapterId: chapter.id });
    } catch (e) {
      status.className = "callout callout-danger mt-3";
      status.textContent = "Failed: " + e.message;
      toast("Test generation failed: " + e.message, "error");
      btn.disabled = false;
      btn.innerHTML = `${UI.icon("sparkles", 18)} Generate New 40-Mark Test`;
    }
  }

  function deleteCustomTest(chapterId, testId) {
    if (!confirm("Delete this AI-generated test paper?")) return;
    STORE.deleteCustomTest(chapterId, testId);
    toast("AI test removed.");
    render();
  }

  // ===== Leaderboard / Benchmarks =====
  function toggleBenchmarks(val) {
    STORE.setShowBenchmarks(val);
    render();
  }

  // ===== Modals =====
  function openModal(id) {
    document.getElementById(id).classList.add("open");
  }
  function closeModal(id) {
    document.getElementById(id).classList.remove("open");
  }

  // Settings / Gemini API Key
  function setupModelSelectListener() {
    const sel = document.getElementById("geminiModelSelect");
    const customWrap = document.getElementById("customModelWrap");
    sel.addEventListener("change", () => {
      customWrap.style.display = sel.value === "__custom__" ? "flex" : "none";
    });
  }

  function openSettingsModal() {
    document.getElementById("geminiKeyInput").value = STORE.getApiKey();
    const curModel = STORE.getModel();
    const sel = document.getElementById("geminiModelSelect");
    const known = ["gemini-3.5-flash-lite", "gemini-4-hydrogen", "gemini-4-neon"];
    if (known.includes(curModel)) {
      sel.value = curModel;
      document.getElementById("customModelWrap").style.display = "none";
    } else {
      sel.value = "__custom__";
      document.getElementById("customModelWrap").style.display = "flex";
      document.getElementById("geminiCustomModel").value = curModel;
    }
    document.getElementById("apiTestStatus").style.display = "none";
    openModal("settingsModal");
  }

  function toggleKeyVisibility() {
    const inp = document.getElementById("geminiKeyInput");
    inp.type = inp.type === "password" ? "text" : "password";
  }

  function saveSettings() {
    const key = document.getElementById("geminiKeyInput").value.trim();
    const selVal = document.getElementById("geminiModelSelect").value;
    const model = selVal === "__custom__"
      ? (document.getElementById("geminiCustomModel").value.trim() || "gemini-3.5-flash-lite")
      : selVal;
    STORE.setApiKey(key);
    STORE.setModel(model);
    closeModal("settingsModal");
    toast(key ? `Gemini AI configured (${model})!` : "Settings saved.", "success");
    render();
  }

  function clearGeminiKey() {
    STORE.setApiKey("");
    document.getElementById("geminiKeyInput").value = "";
    toast("Gemini API key removed.");
    UI.renderSidebar(route);
  }

  async function testGeminiKey() {
    const key = document.getElementById("geminiKeyInput").value.trim();
    const selVal = document.getElementById("geminiModelSelect").value;
    const model = selVal === "__custom__"
      ? (document.getElementById("geminiCustomModel").value.trim() || "gemini-3.5-flash-lite")
      : selVal;
    const status = document.getElementById("apiTestStatus");
    if (!key) {
      status.style.display = "block";
      status.className = "callout callout-warning mb-3";
      status.textContent = "Please paste your Gemini API key first.";
      return;
    }
    STORE.setApiKey(key);
    STORE.setModel(model);
    status.style.display = "block";
    status.className = "callout callout-info mb-3";
    status.textContent = `Testing connection to ${model}...`;
    try {
      const res = await GEMINI.testConnection();
      status.className = "callout callout-success mb-3";
      status.textContent = `✅ Connected to ${res.model} in ${res.ms}ms! Ready for test generation & sheet checking.`;
      UI.renderSidebar(route);
    } catch (e) {
      status.className = "callout callout-danger mb-3";
      status.textContent = `❌ Connection failed: ${e.message}`;
    }
  }

  // Profiles Modal
  function openProfileModal() {
    const profiles = STORE.getProfiles();
    const activeId = STORE.getActiveProfile().id;
    const body = document.getElementById("profileModalBody");
    body.innerHTML = `
      <div style="display:flex; flex-direction:column; gap:8px; margin-bottom:18px;">
        ${profiles.map(p => {
          const st = STORE.getProfileStats(p.id);
          const isActive = p.id === activeId;
          return `
            <div style="display:flex; align-items:center; justify-content:space-between; gap:10px; padding:10px 12px; border-radius:12px; border:1.5px solid ${isActive ? 'var(--primary)' : 'var(--border)'}; background:${isActive ? 'var(--primary-soft)' : 'var(--surface-2)'};">
              <div class="flex items-center gap-3" style="cursor:pointer; flex:1;" onclick="APP.switchProfile('${p.id}')">
                <span style="font-size:24px;">${p.avatar}</span>
                <div>
                  <strong>${U.escapeHtml(p.name)}</strong> ${isActive ? `<span class="pill pill-primary">Active</span>` : ''}
                  <div class="text-sm text-muted font-mono">${st.totalXP.toLocaleString()} XP · ${st.totalAttempts} tests · Target ${p.targetPct}%</div>
                </div>
              </div>
              ${profiles.length > 1 ? `<button class="mini-btn danger" onclick="APP.removeProfile('${p.id}')">${UI.icon("trash", 14)}</button>` : ''}
            </div>
          `;
        }).join("")}
      </div>

      <div style="border-top:1px solid var(--border); padding-top:14px;">
        <h4 style="margin:0 0 10px; font-size:14.5px; font-weight:800;">Add New Student Profile (Compete on Leaderboard!)</h4>
        <div class="grid-2" style="gap:10px;">
          <div class="form-group">
            <label class="form-label">Student Name</label>
            <input id="newProfName" class="form-control" placeholder="e.g., Gurjot, Rohan, Simran" />
          </div>
          <div class="form-group">
            <label class="form-label">Board Target %</label>
            <input id="newProfTarget" type="number" min="33" max="100" value="95" class="form-control" />
          </div>
        </div>
        <div class="form-group">
          <label class="form-label">Pick Avatar</label>
          <div class="avatar-grid">
            ${S.avatars.map((av, i) => `
              <button type="button" class="avatar-opt ${i === 1 ? 'selected' : ''}" onclick="document.querySelectorAll('.avatar-opt').forEach(x=>x.classList.remove('selected')); this.classList.add('selected'); document.getElementById('newProfAvatar').value='${av}';">${av}</button>
            `).join("")}
          </div>
          <input id="newProfAvatar" type="hidden" value="${S.avatars[1]}" />
        </div>
        <button class="btn btn-primary" style="width:100%;" onclick="APP.createProfile()">Create & Switch Profile</button>
      </div>
    `;
    openModal("profileModal");
  }

  function switchProfile(id) {
    STORE.setActiveProfile(id);
    closeModal("profileModal");
    toast(`Switched to ${STORE.getActiveProfile().name}`, "success");
    render();
  }

  function createProfile() {
    const name = document.getElementById("newProfName").value.trim();
    if (!name) { toast("Please enter a student name.", "warning"); return; }
    const avatar = document.getElementById("newProfAvatar").value || "🚀";
    const target = Number(document.getElementById("newProfTarget").value) || 95;
    STORE.addProfile(name, avatar, target);
    closeModal("profileModal");
    toast(`Created profile "${name}"!`, "success");
    render();
  }

  function removeProfile(id) {
    if (!confirm("Delete this student profile and all their attempts?")) return;
    STORE.deleteProfile(id);
    openProfileModal();
    render();
  }

  // Backup Export / Import
  function exportData() {
    const json = STORE.exportBackup();
    const blob = new Blob([json], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `apexboards-2027-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    toast("Backup JSON downloaded!", "success");
  }

  function importData(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        STORE.importBackup(reader.result);
        toast("Backup restored successfully!", "success");
        render();
      } catch (e) {
        toast("Import failed: " + e.message, "error");
      }
    };
    reader.readAsText(file);
  }

  // Global Quick Search
  function setupSearch() {
    const inp = document.getElementById("globalSearchInput");
    const dd = document.getElementById("globalSearchDropdown");
    if (!inp || !dd) return;

    inp.addEventListener("input", () => {
      const q = inp.value.trim().toLowerCase();
      if (!q) { dd.classList.remove("open"); return; }
      const matches = U.getAllChaptersFlat()
        .filter(({ subject, chapter }) => `${subject.name} ${chapter.name} ${(chapter.keyTopics || []).join(" ")}`.toLowerCase().includes(q))
        .slice(0, 8);
      if (!matches.length) {
        dd.innerHTML = `<div class="text-sm text-muted" style="padding:10px;">No chapters found for "${U.escapeHtml(q)}"</div>`;
      } else {
        dd.innerHTML = matches.map(({ subject, chapter }) => `
          <div class="search-result-item" onclick="APP.pickSearchResult('${subject.id}', '${chapter.id}')">
            <span class="subject-dot" style="background:${subject.accent};"></span>
            <div style="min-width:0;">
              <div style="font-weight:700; font-size:13px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">Ch ${chapter.number}: ${U.escapeHtml(chapter.name)}</div>
              <div class="text-sm text-muted">${subject.name} · 3+ tests</div>
            </div>
          </div>
        `).join("");
      }
      dd.classList.add("open");
    });

    document.addEventListener("click", (e) => {
      if (!inp.contains(e.target) && !dd.contains(e.target)) dd.classList.remove("open");
    });
  }

  function pickSearchResult(subId, chId) {
    document.getElementById("globalSearchInput").value = "";
    document.getElementById("globalSearchDropdown").classList.remove("open");
    navigate("chapter", { subjectId: subId, chapterId: chId });
  }

  // Keyboard shortcuts (Escape closes modal)
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      ["settingsModal", "profileModal", "zoomModal"].forEach(closeModal);
    }
  });

  window.addEventListener("DOMContentLoaded", init);

  return {
    navigate, render, toggleTheme, toggleSidebar, filterChapters,
    startTest, openUpload, exitTest, setTestSection, togglePracticeMode,
    selectMcq, setTypedAnswer, toggleFlag, jumpToQuestion, discardDraft, proceedToUpload,
    handleFileSelect, handleDrop, movePage, rotatePage, removePage,
    setStrictness, toggleGradeMcqsFromSheet, zoomImage,
    runAiGrading, quickMcqOnlyScore,
    viewReport, setReportFilter, overrideQuestionMark, deleteAttempt,
    generateAiTest, deleteCustomTest, toggleBenchmarks,
    openModal, closeModal, openSettingsModal, toggleKeyVisibility,
    saveSettings, clearGeminiKey, testGeminiKey,
    openProfileModal, switchProfile, createProfile, removeProfile,
    exportData, importData, pickSearchResult
  };
})();
