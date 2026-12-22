/* ApexBoards '27 — View Renderers (All Screens) */

window.BOARDPREP_UI = (function () {
  const U = window.BOARDPREP_UTILS;
  const S = window.BOARDPREP_SCHEMA;
  const STORE = window.BOARDPREP_STORE;
  const CHARTS = window.BOARDPREP_CHARTS;

  function icon(name, size = 18) {
    const paths = {
      home: '<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>',
      grid: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/>',
      sparkles: '<path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z"/>',
      trophy: '<path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/>',
      book: '<path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/>',
      sigma: '<path d="M18 7V4H6l6 8-6 8h12v-3"/>',
      atom: '<circle cx="12" cy="12" r="1.5"/><ellipse cx="12" cy="12" rx="9" ry="3.8"/><ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(-60 12 12)"/>',
      flask: '<path d="M10 2v7.31"/><path d="M14 9.3V1.99"/><path d="M8.5 2h7"/><path d="M14 9.3a6.5 6.5 0 1 1-4 0"/><path d="M5.52 16h12.96"/>',
      database: '<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5V19A9 3 0 0 0 21 19V5"/><path d="M3 12A9 3 0 0 0 21 12"/>',
      upload: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/>',
      clock: '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
      printer: '<polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/>',
      flag: '<path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" y1="22" x2="4" y2="15"/>',
      check: '<polyline points="20 6 9 17 4 12"/>',
      back: '<path d="m15 18-6-6 6-6"/>',
      trash: '<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/>',
      rotate: '<path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/>',
      camera: '<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/>'
    };
    return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${paths[name] || paths.book}</svg>`;
  }

  function levelBadge(level) {
    const l = S.levels[level] || S.levels[1];
    return `<span class="pill" style="background:${l.bg}; color:${l.color};">${l.shortLabel} · ×${l.multiplier} XP</span>`;
  }

  function strictBadge(strictness) {
    const m = S.strictnessModes[strictness] || S.strictnessModes.standard;
    return `<span class="pill" style="background:${m.bg}; color:${m.color};">${m.label}</span>`;
  }

  // ===== SIDEBAR =====
  function renderSidebar(route) {
    const nav = document.getElementById("sidebarNav");
    const profile = STORE.getActiveProfile();
    const stats = STORE.getProfileStats(profile.id);
    const totalChapters = S.subjects.reduce((sum, s) => sum + U.getChapters(s.id).length, 0);

    nav.innerHTML = `
      <div class="nav-section-label">Menu</div>
      <button class="nav-item ${route.view === 'dashboard' ? 'active' : ''}" onclick="APP.navigate('dashboard')">
        ${icon('home')} Home
      </button>
      <button class="nav-item ${route.view === 'subjects' || route.view === 'chapter' ? 'active' : ''}" onclick="APP.navigate('subjects')">
        ${icon('grid')} Subjects & Tests <span class="nav-badge">${totalChapters}</span>
      </button>
      <button class="nav-item ${route.view === 'generator' ? 'active' : ''}" onclick="APP.navigate('generator')">
        ${icon('sparkles')} AI Test Maker
      </button>
      <button class="nav-item ${route.view === 'leaderboard' ? 'active' : ''}" onclick="APP.navigate('leaderboard')">
        ${icon('trophy')} Leaderboard
      </button>
      <button class="nav-item ${route.view === 'syllabus' ? 'active' : ''}" onclick="APP.navigate('syllabus')">
        ${icon('book')} 2026-27 Syllabus
      </button>

      <div class="nav-section-label">Subjects</div>
      ${S.subjects.map(s => {
        const chCount = U.getChapters(s.id).length;
        const active = (route.view === 'subjects' && route.subjectId === s.id) || (route.view === 'chapter' && route.subjectId === s.id);
        return `
          <button class="nav-item ${active ? 'active' : ''}" onclick="APP.navigate('subjects', { subjectId: '${s.id}' })">
            <span class="subject-dot" style="background:${s.accent};"></span>
            <span style="overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${s.shortName}</span>
            <span class="nav-badge">${chCount}</span>
          </button>
        `;
      }).join("")}
    `;

    document.getElementById("sidebarAvatar").textContent = profile.avatar;
    document.getElementById("sidebarProfileName").textContent = profile.name;
    document.getElementById("sidebarProfileXP").textContent = `${stats.totalXP.toLocaleString()} XP · ${stats.totalAttempts} test${stats.totalAttempts === 1 ? '' : 's'}`;

    const hasKey = !!STORE.getApiKey();
    const btn = document.getElementById("aiStatusBtn");
    btn.className = `ai-status-btn ${hasKey ? 'ready' : 'missing'}`;
    document.getElementById("aiStatusText").textContent = hasKey ? `Gemini Ready · ${STORE.getModel().replace('gemini-', '')}` : "Add Gemini API Key";
  }

  // ===== 1. DASHBOARD (SIMPLE & CLEAN) =====
  function renderDashboard() {
    const profile = STORE.getActiveProfile();
    const stats = STORE.getProfileStats(profile.id);
    const attempts = STORE.getAttempts({ profileId: profile.id });
    const daysLeft = U.daysUntilBoards();
    const totalChapters = S.subjects.reduce((sum, s) => sum + U.getChapters(s.id).length, 0);
    const totalPreTests = totalChapters * 3;
    const totalCustom = STORE.getAllCustomTestsCount();
    const hasKey = !!STORE.getApiKey();
    const activeDraft = STORE.getActiveDraftSummary();

    return `
      <div class="page-header" style="margin-bottom:18px;">
        <div>
          <h1 class="page-title">Hi, ${U.escapeHtml(profile.name)} 👋</h1>
          <p class="page-subtitle">CBSE Class 12 (2026–27) · ${totalChapters} chapters · ${totalPreTests + totalCustom} ready tests of 40 marks each</p>
        </div>
        <div class="flex items-center gap-2 flex-wrap">
          <span class="pill pill-primary pill-mono" style="padding:7px 12px; font-size:12.5px;">⏳ ${daysLeft} days to Boards</span>
          ${!hasKey
            ? `<button class="btn btn-sm btn-primary" onclick="APP.openSettingsModal()">🔑 Add Gemini Key</button>`
            : `<button class="btn btn-sm btn-ai" onclick="APP.navigate('generator')">✨ Make AI Test</button>`}
        </div>
      </div>

      ${activeDraft ? `
        <div class="callout callout-info mb-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <strong>Resume unfinished test:</strong> ${activeDraft.subject.shortName} · Ch ${activeDraft.chapter.number} — ${U.escapeHtml(activeDraft.test.title)}
            <span class="text-sm text-muted" style="margin-left:6px;">(${activeDraft.mcqCount}/15 MCQs · ${activeDraft.typedCount}/8 typed)</span>
          </div>
          <div class="flex gap-2">
            <button class="btn btn-sm btn-ghost" onclick="APP.discardDraft('${activeDraft.test.id}')">Discard</button>
            <button class="btn btn-sm btn-primary" onclick="APP.startTest('${activeDraft.subject.id}', '${activeDraft.chapter.id}', '${activeDraft.test.id}')">Resume Test →</button>
          </div>
        </div>
      ` : ''}

      <div class="grid-3 mb-4" style="gap:12px;">
        <div class="card" style="padding:14px 16px; display:flex; align-items:center; gap:12px;">
          <span class="pill pill-primary pill-mono" style="font-size:13px; padding:6px 10px;">1</span>
          <div><strong style="font-size:13.5px;">Pick a subject & chapter</strong><div class="text-sm text-muted">3 leveled 40M tests in every chapter</div></div>
        </div>
        <div class="card" style="padding:14px 16px; display:flex; align-items:center; gap:12px;">
          <span class="pill pill-success pill-mono" style="font-size:13px; padding:6px 10px;">2</span>
          <div><strong style="font-size:13.5px;">Write your test</strong><div class="text-sm text-muted">15M MCQs + 2M, 3M & 5M questions</div></div>
        </div>
        <div class="card" style="padding:14px 16px; display:flex; align-items:center; gap:12px;">
          <span class="pill pill-violet pill-mono" style="font-size:13px; padding:6px 10px;">3</span>
          <div><strong style="font-size:13.5px;">Upload sheet for AI marks</strong><div class="text-sm text-muted">Choose Lenient, Standard, or Tough</div></div>
        </div>
      </div>

      <h2 style="margin:0 0 12px; font-size:18px; font-weight:800;">Choose a Subject</h2>
      <div class="grid-3 mb-4">
        ${S.subjects.map(s => {
          const chapters = U.getChapters(s.id);
          const st = stats.bySubject[s.id] || { attempts: 0, avgPct: 0, chaptersDone: 0 };
          return `
            <div class="card card-hover subject-card" onclick="APP.navigate('subjects', { subjectId: '${s.id}' })">
              <div class="subject-card-bar" style="background:${s.accent};"></div>
              <div class="flex items-center gap-3">
                <div class="subject-icon" style="background:${s.accentSoft}; color:${s.accent};">${icon(s.icon, 22)}</div>
                <div style="min-width:0;">
                  <h3 class="subject-title">${s.name}</h3>
                  <div class="text-sm text-muted">${chapters.length} chapters · ${chapters.length * 3} tests</div>
                </div>
              </div>
              <div style="display:flex; justify-content:space-between; align-items:center; font-size:13px; font-weight:700; padding-top:8px; border-top:1px solid var(--border);">
                <span class="text-muted">${st.attempts ? `Avg: ${st.avgPct}% (${st.chaptersDone}/${chapters.length} ch)` : 'Not started yet'}</span>
                <span style="color:${s.accent};">Open →</span>
              </div>
            </div>
          `;
        }).join("")}
      </div>

      <div class="grid-3 mb-4">
        <div class="card stat-card">
          <div class="stat-label">Average Score</div>
          <div class="stat-value" style="color:var(--primary);">${stats.totalAttempts ? stats.avgPct + '%' : '—'}</div>
          <div class="stat-sub">${stats.totalAttempts ? `Best: ${stats.bestPct}%` : 'Take your first test to track'}</div>
        </div>
        <div class="card stat-card">
          <div class="stat-label">Tests Taken</div>
          <div class="stat-value">${stats.totalAttempts}</div>
          <div class="stat-sub">${stats.uniqueChapters} of ${totalChapters} chapters done</div>
        </div>
        <div class="card stat-card">
          <div class="stat-label">XP & Streak</div>
          <div class="stat-value" style="color:#4F46E5;">${stats.totalXP.toLocaleString()}</div>
          <div class="stat-sub">Streak: <strong>${stats.streak} day${stats.streak === 1 ? '' : 's'}</strong> 🔥</div>
        </div>
      </div>

      ${attempts.length > 0 ? `
        <div class="grid-2">
          <div class="card">
            <div class="flex items-center justify-between mb-3">
              <h3 style="margin:0; font-size:16px; font-weight:800;">Recent Score Trend</h3>
              <button class="btn btn-sm btn-ghost" onclick="APP.navigate('leaderboard')">Leaderboard →</button>
            </div>
            ${CHARTS.scoreTrendLine(attempts)}
          </div>
          <div class="card">
            <div class="flex items-center justify-between mb-3">
              <h3 style="margin:0; font-size:16px; font-weight:800;">Subject Progress</h3>
              <span class="pill pill-muted">Goal ${profile.targetPct}%</span>
            </div>
            ${CHARTS.subjectMasteryBars(stats.bySubject)}
          </div>
        </div>
      ` : `
        <div class="card flex flex-wrap items-center justify-between gap-3">
          <div>
            <strong style="font-size:15px;">New here? Start with a quick 40-mark test!</strong>
            <div class="text-sm text-muted">No API key needed to view questions or auto-check MCQs. Add a free Gemini key anytime for AI test making & answer-sheet checking.</div>
          </div>
          <button class="btn btn-primary" onclick="APP.navigate('subjects', { subjectId: 'maths' })">Start Maths Ch 1 →</button>
        </div>
      `}
    `;
  }

  // ===== 2. SUBJECTS & CHAPTERS EXPLORER =====
  function renderSubjects(route) {
    const activeSubId = route.subjectId || "all";
    const filterQuery = (route.query || "").trim().toLowerCase();
    const activeSub = activeSubId !== "all" ? U.getSubject(activeSubId) : null;
    const profile = STORE.getActiveProfile();

    let items = [];
    const targetSubs = activeSub ? [activeSub] : S.subjects;
    for (const s of targetSubs) {
      for (const ch of U.getChapters(s.id)) {
        if (filterQuery) {
          const hay = `${s.name} ${ch.name} ${(ch.keyTopics || []).join(" ")}`.toLowerCase();
          if (!hay.includes(filterQuery)) continue;
        }
        items.push({ subject: s, chapter: ch });
      }
    }

    return `
      <div class="page-header">
        <div>
          <h1 class="page-title">${activeSub ? activeSub.name : 'All Subjects & Chapters'}</h1>
          <p class="page-subtitle">
            ${activeSub
              ? `Code ${activeSub.code} · Theory ${activeSub.theoryMarks}M + Practical/Internal ${activeSub.practicalMarks}M · ${U.getChapters(activeSub.id).length} rationalized chapters (2026-27)`
              : `${items.length} chapters across 6 CBSE Class 12 subjects · Rationalized 2026-27 NCERT syllabus`}
          </p>
        </div>
        <div class="flex gap-2 flex-wrap">
          <input id="chapterFilterInput" class="form-control" style="width:220px;" placeholder="Filter chapters or topics..." value="${U.escapeHtml(route.query || '')}" oninput="APP.filterChapters(this.value)" />
          <button class="btn btn-ai" onclick="APP.navigate('generator', { subjectId: '${activeSub ? activeSub.id : 'maths'}' })">✨ AI Test Generator</button>
        </div>
      </div>

      <div class="tabs-bar">
        <button class="tab-btn ${activeSubId === 'all' ? 'active' : ''}" onclick="APP.navigate('subjects', { subjectId: 'all' })">All Subjects</button>
        ${S.subjects.map(s => `
          <button class="tab-btn ${activeSubId === s.id ? 'active' : ''}" onclick="APP.navigate('subjects', { subjectId: '${s.id}' })">${s.shortName}</button>
        `).join("")}
      </div>

      ${activeSub ? `
        <div class="callout callout-warning mb-4">
          <strong>2026-27 Rationalized Syllabus Note (${activeSub.name}):</strong>
          ${U.escapeHtml((activeSub.deletedChapters || []).join(" · "))}
        </div>
      ` : ''}

        <div class="grid-3">
        ${items.length ? items.map(({ subject: s, chapter: ch }) => {
          const allTests = STORE.getChapterTests(s.id, ch.id);
          const customCount = allTests.filter(t => t.isAI).length;
          const attempts = STORE.getAttempts({ profileId: profile.id, chapterId: ch.id });
          const best = attempts.length ? Math.max(...attempts.map(a => a.percentage)) : null;
          return `
            <div class="card card-hover chapter-card" onclick="APP.navigate('chapter', { subjectId: '${s.id}', chapterId: '${ch.id}' })">
              <div class="flex items-center justify-between gap-2">
                <span class="chapter-num" style="background:${s.accentSoft}; color:${s.accent};">${s.shortName} · Ch ${ch.number}</span>
                ${best !== null
                  ? `<span class="pill pill-success pill-mono">Best ${best}%</span>`
                  : `<span class="pill pill-mono pill-muted">${allTests.length} tests</span>`}
              </div>
              <div>
                <h3 style="margin:0 0 3px; font-size:16px; font-weight:800; line-height:1.3;">${U.escapeHtml(ch.name)}</h3>
                <div class="text-sm text-muted">${U.escapeHtml(ch.unit || ch.book || "")}${ch.weightage ? ` · ~${ch.weightage}M` : ''}</div>
              </div>
              <div style="margin-top:auto; padding-top:10px; border-top:1px solid var(--border); display:flex; justify-content:space-between; align-items:center; font-size:13px; font-weight:700;">
                <span class="text-muted">${allTests.length} × 40M${customCount ? ` <span style="color:var(--violet);">(${customCount} AI)</span>` : ''}</span>
                <span style="color:${s.accent};">Open Tests →</span>
              </div>
            </div>
          `;
        }).join("") : `
          <div class="card" style="grid-column: 1 / -1;">
            <div class="empty-state"><div class="emoji">🔍</div><h4>No chapters match your search</h4><p class="text-sm">Try clearing the filter or switching subjects.</p></div>
          </div>
        `}
      </div>
    `;
  }

  // ===== 3. CHAPTER DETAIL VIEW =====
  function renderChapter(route) {
    const sub = U.getSubject(route.subjectId);
    const ch = U.getChapter(route.subjectId, route.chapterId);
    if (!sub || !ch) {
      return `<div class="empty-state"><h4>Chapter not found</h4><button class="btn mt-3" onclick="APP.navigate('subjects')">Back to Subjects</button></div>`;
    }
    const tests = STORE.getChapterTests(sub.id, ch.id);
    const profile = STORE.getActiveProfile();

    return `
      <div class="mb-3">
        <button class="btn btn-sm btn-ghost" onclick="APP.navigate('subjects', { subjectId: '${sub.id}' })">${icon('back', 15)} Back to ${sub.name}</button>
      </div>

      <div class="card mb-4" style="border-top:4px solid ${sub.accent};">
        <div class="flex flex-wrap items-center justify-between gap-3">
          <div style="max-width:740px;">
            <div class="flex flex-wrap gap-2 mb-2">
              <span class="pill" style="background:${sub.accentSoft}; color:${sub.accent};">${sub.name} (${sub.code})</span>
              <span class="pill pill-muted">${U.escapeHtml(ch.unit || ch.book || "")}</span>
              ${ch.weightage ? `<span class="pill pill-primary pill-mono">~${ch.weightage} Marks Weightage</span>` : ''}
              <span class="pill pill-success">2026-27 Syllabus Verified</span>
            </div>
            <h1 class="page-title">Chapter ${ch.number}: ${U.escapeHtml(ch.name)}</h1>
            <div class="chapter-topics mt-3">
              ${(ch.keyTopics || []).map(t => `<span class="topic-chip">${U.escapeHtml(t)}</span>`).join("")}
            </div>
          </div>
          <button class="btn btn-ai btn-lg" onclick="APP.navigate('generator', { subjectId: '${sub.id}', chapterId: '${ch.id}' })">
            ${icon('sparkles', 17)} Generate New 40M Test
          </button>
        </div>

        ${(() => {
          const delList = Array.isArray(ch.deletedTopics) ? ch.deletedTopics : (ch.deletedTopics ? [String(ch.deletedTopics)] : []);
          if (!delList.length) return "";
          return `
            <details class="hint-drawer mt-3">
              <summary style="color:var(--warning);">Skip these (removed from 2026-27 syllabus)</summary>
              <ul style="margin:6px 0 2px; padding-left:18px; color:var(--text-secondary);">
                ${delList.map(d => `<li>${U.escapeHtml(d)}</li>`).join("")}
              </ul>
            </details>
          `;
        })()}
      </div>

      <div class="page-header" style="margin-bottom:14px;">
        <div>
          <h2 style="margin:0; font-size:19px; font-weight:800;">Available 40-Mark Tests (${tests.length})</h2>
          <p class="page-subtitle">Every test follows: 15M MCQs (Sec A) + 6M (3×2M) + 9M (3×3M) + 10M (2×5M) = 40 Marks.</p>
        </div>
      </div>

      <div class="grid-3">
        ${tests.map(t => {
          const best = STORE.getBestAttemptForTest(t.id, profile.id);
          const count = STORE.getAttempts({ profileId: profile.id, testId: t.id }).length;
          return `
            <div class="card card-hover test-card">
              <div class="test-card-header">
                <div class="flex flex-wrap gap-2">
                  ${levelBadge(t.level)}
                  ${t.isAI ? `<span class="pill pill-violet">✨ AI Generated</span>` : `<span class="pill pill-muted">Pre-defined</span>`}
                </div>
                ${t.isAI ? `<button class="mini-btn danger" title="Delete AI test" onclick="event.stopPropagation(); APP.deleteCustomTest('${ch.id}', '${t.id}')">${icon('trash', 15)}</button>` : ''}
              </div>

              <div>
                <h3 class="test-title">${U.escapeHtml(t.title)}</h3>
                <div class="text-sm text-muted mt-2">${U.escapeHtml(t.sourceTag || "")} · ${t.durationMins || 75} mins</div>
              </div>

              <div class="test-blueprint">
                <div class="bp-cell"><strong>15×1</strong><span>MCQs</span></div>
                <div class="bp-cell"><strong>3×2</strong><span>Short I</span></div>
                <div class="bp-cell"><strong>3×3</strong><span>Short II</span></div>
                <div class="bp-cell"><strong>2×5</strong><span>Long</span></div>
              </div>

              <div style="display:flex; justify-content:space-between; align-items:center; font-size:12.5px;">
                <span class="text-muted">${count ? `${count} attempt${count === 1 ? '' : 's'}` : 'Not attempted yet'}</span>
                ${best
                  ? `<span class="pill pill-success pill-mono">Best: ${best.score}/${best.maxMarks} (${best.percentage}%)</span>`
                  : `<span class="pill pill-muted pill-mono">40 Marks</span>`}
              </div>

              <div style="display:flex; gap:8px; margin-top:auto;">
                <button class="btn btn-primary" style="flex:1;" onclick="APP.startTest('${sub.id}', '${ch.id}', '${t.id}')">Take Test →</button>
                <button class="btn" title="Upload your handwritten answer sheet for AI checking" onclick="APP.openUpload('${sub.id}', '${ch.id}', '${t.id}')">${icon('upload', 15)} Upload Sheet</button>
              </div>
            </div>
          `;
        }).join("")}
      </div>
    `;
  }

  // ===== 4. LIVE TEST RUNNER =====
  function renderTestRunner(ctx) {
    const { subject: sub, chapter: ch, test, draft, activeSection, practiceMode } = ctx;
    const questions = activeSection === "ALL"
      ? test.questions
      : test.questions.filter(q => q.section === activeSection);
    const mcqAnswered = test.questions.filter(q => q.section === "A" && draft.mcqAnswers[q.id] !== undefined).length;
    const typedAnswered = test.questions.filter(q => q.section !== "A" && (draft.typedAnswers[q.id] || "").trim().length > 0).length;

    const sectionTitles = {
      A: "Section A — Objective MCQs & Assertion-Reason (15 × 1 = 15 Marks)",
      B: "Section B — Short Answer Type I (3 × 2 = 6 Marks)",
      C: "Section C — Short Answer Type II (3 × 3 = 9 Marks)",
      D: "Section D — Long Answer / Case-Based (2 × 5 = 10 Marks)"
    };

    let lastSec = null;
    const qHtml = questions.map((q, idx) => {
      const showHeader = activeSection === "ALL" && q.section !== lastSec;
      lastSec = q.section;
      const num = test.questions.findIndex(x => x.id === q.id) + 1;
      const isFlagged = !!draft.flagged[q.id];
      const selected = draft.mcqAnswers[q.id];
      const isAR = q.type === "assertion-reason";

      return `
        ${showHeader ? `<h3 style="margin:22px 0 12px; font-size:15px; font-weight:800; color:var(--primary); letter-spacing:-0.01em; border-bottom:1.5px solid var(--border); padding-bottom:6px;">${sectionTitles[q.section]}</h3>` : ''}
        <div class="question-card ${isFlagged ? 'flagged' : ''}" id="qcard-${q.id}">
          <div class="question-head">
            <div class="q-num">
              <span>Q${num}.</span>
              <span class="pill pill-mono pill-primary">${q.marks} Mark${q.marks > 1 ? 's' : ''}</span>
              ${q.tag ? `<span class="pill pill-muted">${U.escapeHtml(q.tag)}</span>` : ''}
            </div>
            <button class="btn btn-sm btn-ghost no-print" onclick="APP.toggleFlag('${q.id}')" style="color:${isFlagged ? 'var(--warning)' : 'var(--text-muted)'};">
              ${icon('flag', 14)} ${isFlagged ? 'Flagged' : 'Flag'}
            </button>
          </div>

          <div class="q-text ${isAR ? 'ar-box' : ''}">${U.formatText(q.question)}</div>

          ${q.section === "A" ? `
            <div class="mcq-options">
              ${(q.options || []).map((opt, oi) => `
                <button type="button" class="mcq-opt ${selected === oi ? 'selected' : ''}" onclick="APP.selectMcq('${q.id}', ${oi})">
                  <span class="opt-letter">${["A", "B", "C", "D"][oi]}</span>
                  <span>${U.formatText(opt)}</span>
                </button>
              `).join("")}
            </div>
            ${practiceMode ? `
              <details class="hint-drawer mt-3">
                <summary>Check Correct Answer (Practice Mode)</summary>
                <strong>(${["A", "B", "C", "D"][q.answerIndex]})</strong> ${U.formatText(q.options[q.answerIndex])}<br>
                <span class="text-muted">${U.formatText(q.rubric || "")}</span>
              </details>
            ` : ''}
          ` : `
            <div class="no-print">
              <textarea class="answer-textarea" placeholder="Optional: type your answer here — OR write cleanly on ruled paper and upload multi-page photos on the next step for AI checking!" oninput="APP.setTypedAnswer('${q.id}', this.value)">${U.escapeHtml(draft.typedAnswers[q.id] || "")}</textarea>
            </div>
            <div class="print-only" style="height:${q.marks * 28}px; border-bottom:1px dashed #cbd5e1; margin-top:8px;"></div>
            ${practiceMode && q.hint ? `
              <details class="hint-drawer">
                <summary>Show Exam Hint</summary>
                ${U.formatText(q.hint)}
              </details>
            ` : ''}
            ${practiceMode && q.modelAnswer ? `
              <details class="hint-drawer">
                <summary>Show Marking Scheme & Model Answer</summary>
                ${q.rubric ? `<div class="mb-2"><strong>Rubric:</strong> ${U.formatText(q.rubric)}</div>` : ''}
                <div><strong>Model Answer:</strong> ${U.formatText(q.modelAnswer)}</div>
              </details>
            ` : ''}
          `}
        </div>
      `;
    }).join("");

    return `
      <div class="print-only" style="margin-bottom:20px; border-bottom:2px solid #000; padding-bottom:12px;">
        <h2 style="margin:0;">CBSE Class 12 Board Test — ${U.escapeHtml(sub.name)} (${sub.code})</h2>
        <div><strong>Chapter ${ch.number}:</strong> ${U.escapeHtml(ch.name)} | <strong>Test:</strong> ${U.escapeHtml(test.title)} (${test.levelLabel}) | <strong>Max Marks:</strong> 40 | <strong>Time:</strong> ${test.durationMins || 75} mins</div>
      </div>

      <div class="exam-toolbar no-print">
        <div class="flex items-center gap-3 flex-wrap">
          <button class="btn btn-sm" onclick="APP.exitTest()">${icon('back', 14)} Exit</button>
          <div>
            <div style="font-weight:800; font-size:14.5px; line-height:1.2;">${U.escapeHtml(test.title)}</div>
            <div class="text-sm text-muted">${sub.shortName} · Ch ${ch.number} · ${levelBadge(test.level)}</div>
          </div>
        </div>

        <div class="flex items-center gap-2 flex-wrap">
          <span class="pill pill-mono pill-muted">MCQs: ${mcqAnswered}/15 · Typed: ${typedAnswered}/8</span>
          <div id="examTimer" class="timer-box">${icon('clock', 15)} <span id="examTimerVal">00:00</span></div>
          <label class="btn btn-sm" style="cursor:pointer;">
            <input type="checkbox" ${practiceMode ? 'checked' : ''} onchange="APP.togglePracticeMode(this.checked)" />
            Hints
          </label>
          <button class="btn btn-sm" onclick="window.print()">${icon('printer', 14)} Print</button>
          <button class="btn btn-primary btn-sm" onclick="APP.proceedToUpload()">Submit & Grade Sheet →</button>
        </div>
      </div>

      <div class="tabs-bar no-print">
        ${["ALL", "A", "B", "C", "D"].map(sec => `
          <button class="tab-btn ${activeSection === sec ? 'active' : ''}" onclick="APP.setTestSection('${sec}')">
            ${sec === 'ALL' ? 'All Sections (40M)' : `Sec ${sec} (${sec === 'A' ? '15M' : sec === 'B' ? '6M' : sec === 'C' ? '9M' : '10M'})`}
          </button>
        `).join("")}
      </div>

      <div class="q-palette no-print" title="Jump to any question">
        ${test.questions.map((q, idx) => {
          const isFlagged = !!draft.flagged[q.id];
          const isAns = q.section === "A"
            ? draft.mcqAnswers[q.id] !== undefined
            : (draft.typedAnswers[q.id] || "").trim().length > 0;
          const cls = isFlagged ? "flagged" : isAns ? "answered" : "";
          return `<button type="button" id="qpal-${q.id}" class="q-pal-btn ${cls}" onclick="APP.jumpToQuestion('${q.id}', '${q.section}')">${idx + 1}</button>`;
        }).join("")}
      </div>

      ${qHtml}

      <div class="card mt-4 no-print" style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:14px;">
        <div>
          <h3 style="margin:0; font-size:16px; font-weight:800;">Finished writing your answers?</h3>
          <p class="text-sm text-muted" style="margin:3px 0 0;">Upload multiple photos or a PDF of your handwritten answer sheet and choose Lenient, Standard, or Tough AI checking.</p>
        </div>
        <div class="flex gap-2 flex-wrap">
          <button class="btn" onclick="APP.quickMcqOnlyScore()">⚡ Instant MCQ Score Only</button>
          <button class="btn btn-ai btn-lg" onclick="APP.proceedToUpload()">${icon('upload', 17)} Upload Answer Sheet & Analyze →</button>
        </div>
      </div>
    `;
  }

  // ===== 5. MULTI-PAGE ANSWER SHEET UPLOAD & STRICTNESS GRADING STUDIO =====
  function renderUploadStudio(ctx) {
    const { subject: sub, chapter: ch, test, draft, pages, strictness, gradeMcqsFromSheet, grading } = ctx;
    const mcqAnswered = test.questions.filter(q => q.section === "A" && draft.mcqAnswers[q.id] !== undefined).length;
    const typedAnswered = test.questions.filter(q => q.section !== "A" && (draft.typedAnswers[q.id] || "").trim().length > 0).length;
    const hasKey = !!STORE.getApiKey();
    const totalBytes = pages.reduce((sum, p) => sum + Math.round(((p.base64 || "").length * 3) / 4), 0);
    const totalSizeLabel = totalBytes > 0 ? ` · ${(totalBytes / (1024 * 1024)).toFixed(1)} MB` : "";

    if (grading) {
      return `
        <div class="card grading-progress" style="max-width:560px; margin:50px auto;">
          <div class="spinner"></div>
          <h2 style="margin:6px 0 0; font-size:21px; font-weight:800;">Analyzing Answer Sheet with Gemini AI...</h2>
          <p class="text-muted" style="margin:0;">Inspecting <strong>${pages.length} page${pages.length === 1 ? '' : 's'}</strong> using <strong>${S.strictnessModes[strictness].label}</strong> marking mode across all 23 questions (40 marks).</p>
          <div class="callout callout-info text-sm mt-2">
            Checking formulas, SI units, derivations, keywords & MCQ selections. This usually takes 10–30 seconds.
          </div>
        </div>
      `;
    }

    return `
      <div class="mb-3 flex items-center justify-between flex-wrap gap-2">
        <button class="btn btn-sm btn-ghost" onclick="APP.startTest('${sub.id}', '${ch.id}', '${test.id}')">${icon('back', 15)} Back to Question Paper</button>
        <div class="flex gap-2">
          ${levelBadge(test.level)}
          <span class="pill pill-mono pill-muted">40 Marks</span>
        </div>
      </div>

      <div class="page-header">
        <div>
          <h1 class="page-title">Upload Answer Sheet & AI Checking</h1>
          <p class="page-subtitle">${sub.name} · Ch ${ch.number}: ${U.escapeHtml(ch.name)} — <strong>${U.escapeHtml(test.title)}</strong></p>
        </div>
      </div>

      ${!hasKey ? `
        <div class="callout callout-warning mb-4 flex items-center justify-between flex-wrap gap-2">
          <div><strong>Gemini API Key Required for AI Sheet Analysis:</strong> Connect your free Google AI Studio key to check handwritten pages automatically.</div>
          <button class="btn btn-primary btn-sm" onclick="APP.openSettingsModal()">🔑 Add API Key</button>
        </div>
      ` : ''}

      <!-- STEP 1: UPLOAD MULTIPLE PAGES -->
      <div class="card mb-4">
        <div class="flex items-center justify-between flex-wrap gap-2 mb-3">
          <div>
            <h3 style="margin:0; font-size:17px; font-weight:800;">Step 1 · Upload Answer Sheet Pages (Multi-Page Supported)</h3>
            <div class="text-sm text-muted">Upload JPG, PNG, WebP photos or a multi-page PDF. Images are auto-compressed for fast AI analysis.</div>
          </div>
          <span class="pill pill-primary pill-mono">${pages.length} / ${window.BOARDPREP_UPLOADER.MAX_PAGES} pages${totalSizeLabel}</span>
        </div>

        <div id="uploadDropzone" class="dropzone" onclick="document.getElementById('sheetFileInput').click()"
          ondragover="event.preventDefault(); this.classList.add('dragover')"
          ondragleave="this.classList.remove('dragover')"
          ondrop="APP.handleDrop(event)">
          <div class="dropzone-icon">${icon('upload', 26)}</div>
          <strong style="font-size:15.5px; display:block;">Drag & drop answer sheet pages here</strong>
          <span class="text-sm text-muted">or click to pick multiple photos / PDF from your device</span>
          <div class="flex gap-2 justify-center mt-3" style="justify-content:center;" onclick="event.stopPropagation()">
            <button type="button" class="btn btn-primary btn-sm" onclick="document.getElementById('sheetFileInput').click()">Add Pages (Multi-select)</button>
            <button type="button" class="btn btn-sm" onclick="document.getElementById('cameraFileInput').click()">${icon('camera', 14)} Take Photo</button>
          </div>
          <input id="sheetFileInput" type="file" accept="image/*,application/pdf" multiple style="display:none;" onchange="APP.handleFileSelect(this.files)" />
          <input id="cameraFileInput" type="file" accept="image/*" capture="environment" style="display:none;" onchange="APP.handleFileSelect(this.files)" />
        </div>

        ${pages.length > 0 ? `
          <div class="pages-grid">
            ${pages.map((p, i) => `
              <div class="page-thumb">
                <div class="page-thumb-img" onclick="${p.dataUrl ? `APP.zoomImage('${p.dataUrl}')` : ''}">
                  <span class="page-num-badge">Page ${i + 1}</span>
                  ${p.dataUrl
                    ? `<img src="${p.dataUrl}" alt="Page ${i + 1}" />`
                    : `<div style="text-align:center; padding:12px;"><div style="font-size:32px;">📄</div><div class="text-sm font-mono">${U.escapeHtml(p.name)}</div></div>`}
                </div>
                <div class="page-thumb-actions">
                  <div class="flex gap-1">
                    <button class="mini-btn" title="Move left" ${i === 0 ? 'disabled' : ''} onclick="APP.movePage(${i}, -1)">←</button>
                    <button class="mini-btn" title="Move right" ${i === pages.length - 1 ? 'disabled' : ''} onclick="APP.movePage(${i}, 1)">→</button>
                    ${!p.isPdfRaw ? `<button class="mini-btn" title="Rotate 90°" onclick="APP.rotatePage(${i})">${icon('rotate', 13)}</button>` : ''}
                  </div>
                  <button class="mini-btn danger" title="Remove page" onclick="APP.removePage(${i})">${icon('trash', 13)}</button>
                </div>
              </div>
            `).join("")}
          </div>
        ` : ''}

        <div class="mt-4 pt-3 flex flex-wrap items-center justify-between gap-3" style="border-top:1px solid var(--border); padding-top:14px;">
          <div class="text-sm">
            <strong>Digital inputs detected:</strong> ${mcqAnswered}/15 MCQs selected · ${typedAnswered}/8 written answers typed
          </div>
          <label class="flex items-center gap-2 text-sm" style="cursor:pointer; font-weight:600;">
            <input type="checkbox" ${gradeMcqsFromSheet ? 'checked' : ''} onchange="APP.toggleGradeMcqsFromSheet(this.checked)" />
            Read & grade MCQs from uploaded sheet instead of digital selection
          </label>
        </div>
      </div>

      <!-- STEP 2: STRICTNESS / MARKING MODE -->
      <div class="card mb-4">
        <h3 style="margin:0 0 4px; font-size:17px; font-weight:800;">Step 2 · Choose How AI Should Check Your Sheet</h3>
        <p class="text-sm text-muted mb-3">Want encouraging step marks or strict board-examiner scrutiny? You choose! Tough checking earns a <strong>×1.15 XP bonus</strong>.</p>
        <div class="strictness-grid">
          ${["lenient", "standard", "tough"].map(mode => {
            const m = S.strictnessModes[mode];
            const active = strictness === mode;
            return `
              <button type="button" class="strict-card ${active ? 'selected-' + mode : ''}" onclick="APP.setStrictness('${mode}')">
                <div class="flex items-center justify-between">
                  <strong style="font-size:15.5px; color:${m.color};">${mode === 'lenient' ? '🟢' : mode === 'standard' ? '🔵' : '🔴'} ${m.label}</strong>
                  <span class="pill pill-mono" style="background:${m.bg}; color:${m.color};">×${m.multiplier} XP</span>
                </div>
                <span class="text-sm" style="font-weight:700;">${m.badge}</span>
                <span class="text-sm text-muted">${m.description}</span>
              </button>
            `;
          }).join("")}
        </div>
      </div>

      <!-- STEP 3: ANALYZE CTA -->
      <div class="card flex flex-wrap items-center justify-between gap-4">
        <div>
          <strong style="font-size:15px;">Ready to evaluate?</strong>
          <div class="text-sm text-muted">
            ${pages.length > 0 || typedAnswered > 0
              ? `Will analyze ${pages.length} uploaded page(s) + ${typedAnswered} typed answer(s) + ${mcqAnswered} digital MCQ(s) in <strong>${S.strictnessModes[strictness].label}</strong> mode.`
              : `Upload at least 1 answer sheet page (or type answers in the test paper) for full 40-mark AI checking.`}
          </div>
        </div>
        <div class="flex gap-2 flex-wrap">
          <button class="btn" onclick="APP.quickMcqOnlyScore()">⚡ Check MCQs Only (No AI)</button>
          <button class="btn btn-ai btn-lg" onclick="APP.runAiGrading()">✨ Analyze & Give Marks (40M) →</button>
        </div>
      </div>
    `;
  }

  // ===== 6. REPORT CARD / AI MARKSHEET =====
  function renderReport(attempt, filter = "all") {
    if (!attempt) {
      return `<div class="empty-state"><h4>Report not found</h4><button class="btn mt-3" onclick="APP.navigate('leaderboard')">View History</button></div>`;
    }
    const sub = U.getSubject(attempt.subjectId);
    const ch = U.getChapter(attempt.subjectId, attempt.chapterId);
    const test = STORE.getTestById(attempt.subjectId, attempt.chapterId, attempt.testId);
    const grade = U.getGrade(attempt.percentage || 0);

    const secTotals = { A: { awarded: 0, max: 15 }, B: { awarded: 0, max: 6 }, C: { awarded: 0, max: 9 }, D: { awarded: 0, max: 10 } };
    for (const r of (attempt.questionResults || [])) {
      if (!secTotals[r.section]) secTotals[r.section] = { awarded: 0, max: 0 };
      secTotals[r.section].awarded += r.awardedMarks || 0;
    }

    const qResults = (attempt.questionResults || []).filter(r => {
      if (filter === "lost") return r.awardedMarks < r.maxMarks;
      if (filter === "full") return r.awardedMarks === r.maxMarks;
      if (filter === "subjective") return r.section !== "A";
      return true;
    });

    return `
      <div class="mb-3 flex items-center justify-between flex-wrap gap-2 no-print">
        <button class="btn btn-sm btn-ghost" onclick="APP.navigate('chapter', { subjectId: '${attempt.subjectId}', chapterId: '${attempt.chapterId}' })">${icon('back', 15)} Back to Chapter</button>
        <div class="flex gap-2">
          <button class="btn btn-sm" onclick="window.print()">${icon('printer', 14)} Print Marksheet</button>
          <button class="btn btn-sm btn-primary" onclick="APP.navigate('leaderboard')">🏆 View Leaderboard</button>
        </div>
      </div>

      <div class="report-hero">
        <div style="max-width:600px;">
          <div class="flex flex-wrap gap-2 mb-2">
            <span class="pill" style="background:rgba(255,255,255,0.16); color:#fff;">${sub ? sub.name : attempt.subjectId}</span>
            ${levelBadge(attempt.level)}
            ${strictBadge(attempt.strictness)}
            <span class="pill pill-mono" style="background:rgba(255,255,255,0.16); color:#fff;">+${attempt.xpEarned || 0} XP</span>
          </div>
          <h1 style="margin:0 0 6px; font-size:24px; font-weight:800;">${U.escapeHtml(attempt.testTitle || "Test Report")}</h1>
          <div style="opacity:0.8; font-size:13.5px;">
            ${ch ? `Ch ${ch.number}: ${U.escapeHtml(ch.name)} · ` : ''}${U.formatDate(attempt.createdAt)} · ${attempt.gradedBy === 'gemini' ? `AI Graded (${attempt.pagesCount || 0} pages, ${attempt.modelUsed || 'Gemini'})` : 'Digital MCQ Auto-Check'}
          </div>
          <div class="mt-3" style="font-size:14px; line-height:1.55; opacity:0.94;">${U.escapeHtml(attempt.overallSummary || "")}</div>
        </div>
        <div class="flex items-center gap-4">
          <div class="score-circle">
            <strong>${attempt.score}</strong>
            <span>/ ${attempt.maxMarks}</span>
          </div>
          <div>
            <div style="font-size:32px; font-weight:800; font-family:var(--font-mono); color:${grade.color};">${attempt.percentage}%</div>
            <div style="font-weight:700; font-size:14px;">Grade ${grade.grade} · ${grade.label}</div>
          </div>
        </div>
      </div>

      <div class="card mb-4">
        <h3 style="margin:0 0 12px; font-size:15.5px; font-weight:800;">Section-Wise Score Breakdown</h3>
        ${CHARTS.sectionBars(secTotals)}
      </div>

      <div class="grid-3 mb-4">
        <div class="card">
          <h4 style="margin:0 0 8px; color:var(--success); font-size:14px;">✅ Strengths</h4>
          <ul style="margin:0; padding-left:18px; font-size:13px;">
            ${(attempt.strengths && attempt.strengths.length) ? attempt.strengths.map(s => `<li>${U.escapeHtml(s)}</li>`).join("") : '<li class="text-muted">Upload full sheet for strengths analysis</li>'}
          </ul>
        </div>
        <div class="card">
          <h4 style="margin:0 0 8px; color:var(--danger); font-size:14px;">⚠ Needs Attention</h4>
          <ul style="margin:0; padding-left:18px; font-size:13px;">
            ${(attempt.weakAreas && attempt.weakAreas.length) ? attempt.weakAreas.map(s => `<li>${U.escapeHtml(s)}</li>`).join("") : '<li class="text-muted">No major weak areas flagged!</li>'}
          </ul>
        </div>
        <div class="card">
          <h4 style="margin:0 0 8px; color:var(--primary); font-size:14px;">🚀 Action Plan & Presentation</h4>
          <p class="text-sm text-muted" style="margin:0 0 6px;">${U.escapeHtml(attempt.presentationFeedback || "")}</p>
          <ul style="margin:0; padding-left:18px; font-size:13px;">
            ${(attempt.actionPlan || []).map(s => `<li>${U.escapeHtml(s)}</li>`).join("")}
          </ul>
        </div>
      </div>

      <div class="flex items-center justify-between flex-wrap gap-2 mb-3 no-print">
        <h3 style="margin:0; font-size:18px; font-weight:800;">Question-by-Question Audit</h3>
        <div class="tabs-bar" style="margin:0;">
          ${[["all", "All (23)"], ["lost", "Lost Marks"], ["full", "Full Marks"], ["subjective", "Written (Sec B–D)"]].map(([k, lbl]) => `
            <button class="tab-btn ${filter === k ? 'active' : ''}" onclick="APP.setReportFilter('${k}')">${lbl}</button>
          `).join("")}
        </div>
      </div>

      ${qResults.map(r => {
        const q = test ? test.questions.find(x => x.id === r.id) : null;
        const num = r.id.replace(/\D/g, "");
        const cls = r.awardedMarks === r.maxMarks ? "full" : r.awardedMarks > 0 ? "partial" : "zero";
        return `
          <div class="q-audit-card ${cls}">
            <div class="flex items-center justify-between flex-wrap gap-2 mb-2">
              <div class="flex items-center gap-2">
                <strong>Q${num} (Sec ${r.section})</strong>
                ${q && q.tag ? `<span class="pill pill-muted">${U.escapeHtml(q.tag)}</span>` : ''}
                ${!r.attempted ? `<span class="pill pill-danger">Unattempted</span>` : ''}
              </div>
              <div class="flex items-center gap-2">
                <span class="pill pill-mono ${cls === 'full' ? 'pill-success' : cls === 'partial' ? 'pill-warning' : 'pill-danger'}">${r.awardedMarks} / ${r.maxMarks} Marks</span>
                <label class="text-sm text-muted no-print" style="display:flex; align-items:center; gap:4px;">
                  Adjust:
                  <input type="number" min="0" max="${r.maxMarks}" step="0.5" value="${r.awardedMarks}"
                    style="width:58px; padding:3px 6px; border-radius:6px; border:1px solid var(--border); background:var(--surface-2); font-family:var(--font-mono);"
                    onchange="APP.overrideQuestionMark('${attempt.id}', '${r.id}', this.value)" />
                </label>
              </div>
            </div>
            ${q ? `<div class="text-sm mb-2" style="color:var(--text-secondary);"><strong>Q:</strong> ${U.formatText(q.question)}</div>` : ''}
            <div class="callout mb-2" style="padding:9px 12px;">
              <strong>Your Sheet / Selection:</strong> ${U.escapeHtml(r.studentAnswerSummary || "—")}
            </div>
            <div class="text-sm"><strong>Examiner Feedback:</strong> ${U.formatText(r.feedback || "")}</div>
            ${(r.missingKeywords && r.missingKeywords.length) ? `
              <div class="flex flex-wrap gap-1 mt-2">
                <span class="text-sm text-muted" style="font-weight:700;">Missing:</span>
                ${r.missingKeywords.map(k => `<span class="pill pill-danger">${U.escapeHtml(k)}</span>`).join("")}
              </div>
            ` : ''}
            ${q && (q.modelAnswer || q.rubric) ? `
              <details class="hint-drawer mt-2">
                <summary>View Ideal Model Answer & Rubric</summary>
                ${q.rubric ? `<div class="mb-2"><strong>Rubric:</strong> ${U.formatText(q.rubric)}</div>` : ''}
                ${q.modelAnswer ? `<div><strong>Model Answer:</strong> ${U.formatText(q.modelAnswer)}</div>` : ''}
              </details>
            ` : ''}
          </div>
        `;
      }).join("")}
    `;
  }

  // ===== 7. AI TEST GENERATOR STUDIO =====
  function renderGenerator(route) {
    const subId = route.subjectId || "maths";
    const sub = U.getSubject(subId) || S.subjects[0];
    const chapters = U.getChapters(sub.id);
    const chId = (route.chapterId && chapters.some(c => c.id === route.chapterId)) ? route.chapterId : (chapters[0] && chapters[0].id);
    const hasKey = !!STORE.getApiKey();

    return `
      <div class="page-header">
        <div>
          <h1 class="page-title">✨ AI Test Generator (40 Marks)</h1>
          <p class="page-subtitle">Generate brand-new, CBSE 2026-27 rationalized chapter tests using Gemini AI — calibrated to your chosen difficulty level.</p>
        </div>
      </div>

      ${!hasKey ? `
        <div class="callout callout-warning mb-4 flex items-center justify-between flex-wrap gap-2">
          <div><strong>Connect Gemini API Key:</strong> Add your free Google AI Studio API key to generate unlimited custom 40-mark tests.</div>
          <button class="btn btn-primary btn-sm" onclick="APP.openSettingsModal()">🔑 Add API Key</button>
        </div>
      ` : ''}

      <div class="grid-2" style="align-items:start;">
        <div class="card">
          <div class="form-group">
            <label class="form-label">Subject</label>
            <select id="genSubject" class="form-control" onchange="APP.navigate('generator', { subjectId: this.value })">
              ${S.subjects.map(s => `<option value="${s.id}" ${s.id === sub.id ? 'selected' : ''}>${s.name} (Code ${s.code})</option>`).join("")}
            </select>
          </div>

          <div class="form-group">
            <label class="form-label">Chapter (2026-27 Rationalized NCERT)</label>
            <select id="genChapter" class="form-control">
              ${chapters.map(c => `<option value="${c.id}" ${c.id === chId ? 'selected' : ''}>Ch ${c.number}: ${U.escapeHtml(c.name)}</option>`).join("")}
            </select>
          </div>

          <div class="form-group">
            <label class="form-label">Difficulty Level</label>
            <div class="grid-3" style="gap:8px;">
              ${[1, 2, 3].map(lvl => {
                const l = S.levels[lvl];
                return `
                  <label class="card" style="padding:11px; cursor:pointer; display:flex; flex-direction:column; gap:3px; border-color:${lvl === 2 ? l.color : 'var(--border)'};">
                    <div class="flex items-center justify-between">
                      <strong style="font-size:13px; color:${l.color};">${l.label}</strong>
                      <input type="radio" name="genLevel" value="${lvl}" ${lvl === 2 ? 'checked' : ''} />
                    </div>
                    <span class="text-sm text-muted" style="font-size:11px;">×${l.multiplier} XP</span>
                  </label>
                `;
              }).join("")}
            </div>
          </div>

          <div class="form-group">
            <label class="form-label">Paper Style Bias</label>
            <select id="genStyle" class="form-control">
              <option value="2026-27 CBSE Sample Paper Competency & Case-Based">2026-27 CBSE Sample Paper Competency & Case-Based</option>
              <option value="NCERT Textbook & Exemplar High-Yield Questions">NCERT Textbook & Exemplar High-Yield</option>
              <option value="Previous Year Board Trends + Assertion-Reason Heavy">PYQ Trends + Assertion-Reason Heavy</option>
              <option value="Numericals, Derivations & Application Heavy">Numericals, Derivations & Application Heavy</option>
            </select>
          </div>

          <div class="form-group">
            <label class="form-label">Optional Topic Focus / Instructions</label>
            <textarea id="genFocus" class="form-control" rows="3" placeholder="e.g., Focus heavily on Nernst equation numericals and Kohlrausch law; avoid battery theory."></textarea>
          </div>

          <button id="genSubmitBtn" class="btn btn-ai btn-lg" style="width:100%;" onclick="APP.generateAiTest()">
            ${icon('sparkles', 18)} Generate New 40-Mark Test
          </button>
          <div id="genStatus" class="mt-3" style="display:none;"></div>
        </div>

        <div class="card">
          <h3 style="margin:0 0 12px; font-size:16px; font-weight:800;">Guaranteed Test Blueprint (40 Marks)</h3>
          <div class="test-blueprint mb-4">
            <div class="bp-cell"><strong>15×1 = 15</strong><span>Sec A · MCQs</span></div>
            <div class="bp-cell"><strong>3×2 = 6</strong><span>Sec B · Short I</span></div>
            <div class="bp-cell"><strong>3×3 = 9</strong><span>Sec C · Short II</span></div>
            <div class="bp-cell"><strong>2×5 = 10</strong><span>Sec D · Long</span></div>
          </div>
          <div class="callout callout-success text-sm mb-3">
            <strong>Auto-Protected Syllabus:</strong> Every AI prompt explicitly injects the chapter's deleted 2026-27 topics so Gemini avoids out-of-syllabus questions.
          </div>
          <div class="text-sm text-muted">
            <strong>Saved AI Tests so far:</strong> ${STORE.getAllCustomTestsCount()} custom papers saved locally inside their respective chapters (persisted across reloads).
          </div>
        </div>
      </div>
    `;
  }

  // ===== 8. LEADERBOARD & ATTEMPT HISTORY =====
  function renderLeaderboard(route) {
    const subFilter = route.subjectId || "all";
    const lvlFilter = route.level || "all";
    const showBench = STORE.getShowBenchmarks();
    const profile = STORE.getActiveProfile();

    const board = STORE.getLeaderboard({
      subjectId: subFilter === "all" ? null : subFilter,
      level: lvlFilter === "all" ? null : Number(lvlFilter),
      includeBenchmarks: showBench
    });

    const stats = STORE.getProfileStats(profile.id);
    const history = STORE.getAttempts({
      profileId: profile.id,
      subjectId: subFilter === "all" ? undefined : subFilter,
      level: lvlFilter === "all" ? undefined : Number(lvlFilter)
    });

    return `
      <div class="page-header">
        <div>
          <h1 class="page-title">🏆 Leaderboard & Test Records</h1>
          <p class="page-subtitle">XP rewards accuracy, harder test levels (×1.25 / ×1.5), and stricter AI checking (Tough ×1.15).</p>
        </div>
        <div class="flex gap-2 flex-wrap">
          <button class="btn btn-sm" onclick="APP.openProfileModal()">+ Add Student Profile</button>
          <button class="btn btn-sm" onclick="APP.exportData()">⬇ Export JSON</button>
          <label class="btn btn-sm" style="cursor:pointer;">
            ⬆ Import JSON
            <input type="file" accept=".json" style="display:none;" onchange="APP.importData(this.files[0])" />
          </label>
        </div>
      </div>

      <div class="flex flex-wrap items-center justify-between gap-3 mb-3">
        <div class="flex flex-wrap gap-2">
          <select class="form-control" onchange="APP.navigate('leaderboard', { subjectId: this.value, level: '${lvlFilter}' })">
            <option value="all" ${subFilter === 'all' ? 'selected' : ''}>All Subjects</option>
            ${S.subjects.map(s => `<option value="${s.id}" ${subFilter === s.id ? 'selected' : ''}>${s.name}</option>`).join("")}
          </select>
          <select class="form-control" onchange="APP.navigate('leaderboard', { subjectId: '${subFilter}', level: this.value })">
            <option value="all" ${lvlFilter === 'all' ? 'selected' : ''}>All Levels</option>
            <option value="1" ${lvlFilter === '1' ? 'selected' : ''}>Level 1 · Foundation</option>
            <option value="2" ${lvlFilter === '2' ? 'selected' : ''}>Level 2 · Board Standard</option>
            <option value="3" ${lvlFilter === '3' ? 'selected' : ''}>Level 3 · Mastery / Tough</option>
          </select>
        </div>
        <label class="flex items-center gap-2 text-sm" style="font-weight:600; cursor:pointer;">
          <input type="checkbox" ${showBench ? 'checked' : ''} onchange="APP.toggleBenchmarks(this.checked)" />
          Show CBSE Target Benchmarks
        </label>
      </div>

      <div class="card mb-4" style="padding:0; overflow:hidden;">
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>Rank</th>
                <th>Student / Target</th>
                <th>Tests</th>
                <th>Avg %</th>
                <th>Best %</th>
                <th>Streak</th>
                <th>XP Score</th>
              </tr>
            </thead>
            <tbody>
              ${board.map(e => `
                <tr class="${e.isCurrentUser ? 'is-me' : ''}">
                  <td class="font-mono" style="font-weight:800;">
                    ${e.rank === 1 ? '🥇 #1' : e.rank === 2 ? '🥈 #2' : e.rank === 3 ? '🥉 #3' : `#${e.rank}`}
                  </td>
                  <td>
                    <div class="flex items-center gap-2">
                      <span style="font-size:20px;">${e.avatar}</span>
                      <div>
                        <strong>${U.escapeHtml(e.name)}</strong>
                        ${e.isCurrentUser ? `<span class="pill pill-primary" style="margin-left:6px;">YOU</span>` : ''}
                        ${e.isBenchmark ? `<span class="pill pill-muted" style="margin-left:6px;">${e.tag}</span>` : ''}
                        ${e.note ? `<div class="text-sm text-muted">${U.escapeHtml(e.note)}</div>` : ''}
                      </div>
                    </div>
                  </td>
                  <td class="font-mono">${e.attempts}</td>
                  <td class="font-mono" style="font-weight:700;">${e.attempts ? e.avgPct + '%' : '—'}</td>
                  <td class="font-mono">${e.attempts ? e.bestPct + '%' : '—'}</td>
                  <td class="font-mono">${e.isBenchmark ? '—' : `${e.streak}d`}</td>
                  <td class="font-mono" style="font-weight:800; color:var(--primary);">${e.xp.toLocaleString()}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </div>

      <div class="grid-3 mb-4">
        ${["lenient", "standard", "tough"].map(m => {
          const info = S.strictnessModes[m];
          const st = stats.byStrictness[m] || { count: 0, avgPct: 0 };
          return `
            <div class="card">
              <div class="flex items-center justify-between mb-2">
                <strong style="color:${info.color};">${info.label} Checking</strong>
                <span class="pill pill-mono" style="background:${info.bg}; color:${info.color};">${st.count} test${st.count === 1 ? '' : 's'}</span>
              </div>
              <div class="stat-value" style="font-size:24px;">${st.count ? st.avgPct + '%' : '—'}</div>
              <div class="text-sm text-muted mt-1">Average under ${info.badge.toLowerCase()}</div>
            </div>
          `;
        }).join("")}
      </div>

      <div class="card" style="padding:0; overflow:hidden;">
        <div style="padding:16px 20px; border-bottom:1px solid var(--border); display:flex; justify-content:space-between; align-items:center;">
          <h3 style="margin:0; font-size:16px; font-weight:800;">Complete Attempt History — ${U.escapeHtml(profile.name)} (${history.length})</h3>
        </div>
        ${history.length ? `
          <div class="table-wrap">
            <table class="data-table">
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Subject / Chapter</th>
                  <th>Test</th>
                  <th>Level</th>
                  <th>Checking</th>
                  <th>Score</th>
                  <th>XP</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                ${history.map(a => {
                  const sub = U.getSubject(a.subjectId);
                  const ch = U.getChapter(a.subjectId, a.chapterId);
                  return `
                    <tr>
                      <td class="text-sm text-muted" style="white-space:nowrap;">${U.formatDate(a.createdAt)}</td>
                      <td>
                        <strong style="color:${sub ? sub.accent : 'var(--text)'};">${sub ? sub.shortName : a.subjectId}</strong>
                        <div class="text-sm text-muted">${ch ? `Ch ${ch.number}: ${U.escapeHtml(ch.name)}` : ''}</div>
                      </td>
                      <td>${U.escapeHtml(a.testTitle || "Test")}</td>
                      <td>${levelBadge(a.level)}</td>
                      <td>${strictBadge(a.strictness)}</td>
                      <td class="font-mono" style="font-weight:800;">${a.score}/${a.maxMarks} <span class="text-muted">(${a.percentage}%)</span></td>
                      <td class="font-mono">+${a.xpEarned || 0}</td>
                      <td>
                        <div class="flex gap-1">
                          <button class="btn btn-sm btn-primary" onclick="APP.viewReport('${a.id}')">Report</button>
                          <button class="mini-btn danger" title="Delete attempt" onclick="APP.deleteAttempt('${a.id}')">${icon('trash', 14)}</button>
                        </div>
                      </td>
                    </tr>
                  `;
                }).join("")}
              </tbody>
            </table>
          </div>
        ` : `
          <div class="empty-state">
            <div class="emoji">📝</div>
            <h4>No graded attempts yet</h4>
            <p class="text-sm">Take any 40-mark test and upload your answer sheet (or run MCQ check) to appear on the leaderboard.</p>
            <button class="btn btn-primary mt-3" onclick="APP.navigate('subjects')">Start First Test →</button>
          </div>
        `}
      </div>
    `;
  }

  // ===== 9. SYLLABUS 2026-27 GUIDE (ANALYZED OFFICIAL BLUEPRINTS) =====
  function renderSyllabus(route = {}) {
    const analysis = window.BOARDPREP_SYLLABUS_ANALYSIS;
    const activeSubId = route.subjectId || "maths";
    const s = U.getSubject(activeSubId) || S.subjects[0];
    const a = analysis && analysis.subjects[s.id];
    const chs = U.getChapters(s.id);
    const maxUnitMark = a ? Math.max(...a.unitWeights.map(u => u.marks)) : 10;

    return `
      <div class="page-header">
        <div>
          <h1 class="page-title">CBSE Class 12 Syllabus & 2026-27 Sample Paper Analysis</h1>
          <p class="page-subtitle">Official rationalized NCERT unit weightages, SQP section layouts, internal choices, practical splits & deleted topics — all directly integrated into our tests & AI grader.</p>
        </div>
        <span class="pill pill-success">✓ ${analysis ? U.escapeHtml(analysis.lastAnalyzed) : '2026-27 Verified'}</span>
      </div>

      <div class="card mb-4">
        <h3 style="margin:0 0 12px; font-size:17px; font-weight:800;">Official 2026-27 Competency Exam Blueprint</h3>
        <div class="grid-3">
          <div class="callout callout-info">
            <div class="font-mono" style="font-size:26px; font-weight:800; color:var(--primary);">~50%</div>
            <strong>Competency-Focused Questions</strong>
            <div class="text-sm text-muted mt-1">Case-based, source-based, Assertion-Reason, real-life application & data-interpretation MCQs.</div>
          </div>
          <div class="callout callout-success">
            <div class="font-mono" style="font-size:26px; font-weight:800; color:var(--success);">~20%</div>
            <strong>Select-Response (MCQs)</strong>
            <div class="text-sm text-muted mt-1">Direct conceptual MCQs testing core NCERT definitions, formulas, and reactions.</div>
          </div>
          <div class="callout callout-warning">
            <div class="font-mono" style="font-size:26px; font-weight:800; color:var(--warning);">~30%</div>
            <strong>Constructed Response (2/3/5M)</strong>
            <div class="text-sm text-muted mt-1">Short and long descriptive questions testing derivations, numericals, writing skills & SQL/Pandas code.</div>
          </div>
        </div>
        <p class="text-sm text-muted mt-3" style="margin-bottom:0;">
          <strong>How this maps to our chapter tests:</strong> Every 40-mark test on this site mirrors this exact competency trend — 15M objective MCQs & Assertion-Reason (37.5%) + 6M VSA (2M) + 9M SA (3M) + 10M Long/Case-Based (5M).
        </p>
      </div>

      <div class="tabs-bar">
        ${S.subjects.map(sub => `
          <button class="tab-btn ${sub.id === s.id ? 'active' : ''}" onclick="APP.navigate('syllabus', { subjectId: '${sub.id}' })">${sub.shortName} (${sub.code})</button>
        `).join("")}
      </div>

      <div class="card mb-4" style="border-top:4px solid ${s.accent};">
        <div class="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div>
            <div class="flex gap-2 mb-2 flex-wrap">
              <span class="pill pill-mono" style="background:${s.accentSoft}; color:${s.accent};">Code ${s.code}</span>
              <span class="pill pill-muted">Theory: ${s.theoryMarks}M</span>
              <span class="pill pill-muted">Practical / Internal: ${s.practicalMarks}M</span>
              ${a ? `<span class="pill pill-primary pill-mono">${a.totalQuestions} Questions · ${a.duration}</span>` : ''}
            </div>
            <h2 style="margin:0; font-size:22px; font-weight:800;">${s.name} — Official 2026-27 Analysis</h2>
          </div>
          <button class="btn btn-primary" onclick="APP.navigate('subjects', { subjectId: '${s.id}' })">Practice ${chs.length} Chapters →</button>
        </div>

        ${a ? `
          <div class="grid-2 mb-4" style="align-items:start;">
            <div>
              <h4 style="margin:0 0 12px; font-size:14.5px; font-weight:800;">Unit / Chapter Weightage (${s.theoryMarks} Marks Theory)</h4>
              <div style="display:flex; flex-direction:column; gap:10px;">
                ${a.unitWeights.map(u => `
                  <div>
                    <div style="display:flex; justify-content:space-between; font-size:13px; margin-bottom:4px; gap:8px;">
                      <span style="font-weight:600;">${U.escapeHtml(u.unit)}</span>
                      <span class="font-mono" style="font-weight:800; color:${s.accent}; white-space:nowrap;">${u.marks} M</span>
                    </div>
                    <div class="progress-track">
                      <div class="progress-fill" style="width:${Math.round((u.marks / maxUnitMark) * 100)}%; background:${s.accent};"></div>
                    </div>
                  </div>
                `).join("")}
              </div>
            </div>

            <div>
              <h4 style="margin:0 0 10px; font-size:14.5px; font-weight:800;">Official Rules & Topper Insights (2026-27 SQP)</h4>
              <ul style="margin:0 0 14px; padding-left:18px; font-size:13px; display:flex; flex-direction:column; gap:6px;">
                ${a.examRules.map(r => `<li>${U.escapeHtml(r)}</li>`).join("")}
              </ul>
              <h4 style="margin:0 0 8px; font-size:14.5px; font-weight:800;">Practical / Internal Assessment (${s.practicalMarks} Marks)</h4>
              <ul style="margin:0; padding-left:18px; font-size:13px; color:var(--text-secondary);">
                ${a.practicalBreakdown.map(p => `<li>${U.escapeHtml(p)}</li>`).join("")}
              </ul>
            </div>
          </div>

          <h4 style="margin:0 0 10px; font-size:14.5px; font-weight:800;">Official 2026-27 Sample Question Paper Layout</h4>
          <div class="table-wrap mb-4" style="border:1px solid var(--border); border-radius:12px; overflow:hidden;">
            <table class="data-table">
              <thead>
                <tr>
                  <th>Section</th>
                  <th>Questions</th>
                  <th>Question Type</th>
                  <th>Marks / Q</th>
                  <th>Total</th>
                  <th>Choices</th>
                </tr>
              </thead>
              <tbody>
                ${a.samplePaperSections.map(sec => `
                  <tr>
                    <td><span class="pill pill-mono" style="background:${s.accentSoft}; color:${s.accent};">Sec ${sec.section}</span></td>
                    <td class="font-mono">${U.escapeHtml(sec.questions)}</td>
                    <td><strong>${U.escapeHtml(sec.type)}</strong></td>
                    <td class="font-mono">${sec.marksEach ? sec.marksEach + 'M' : 'Varied'}</td>
                    <td class="font-mono" style="font-weight:800;">${sec.total}M</td>
                    <td class="text-sm text-muted">${U.escapeHtml(sec.choices)}</td>
                  </tr>
                `).join("")}
              </tbody>
            </table>
          </div>

          <div class="callout callout-info text-sm mb-3">
            <strong>🤖 How our Gemini AI Grader uses this syllabus:</strong> ${U.escapeHtml(a.aiGradingHint)}
          </div>
        ` : ''}

        <div class="callout callout-warning text-sm mb-3">
          <strong>Deleted / Trimmed Topics (Do Not Study for Boards):</strong> ${U.escapeHtml((s.deletedChapters || []).join(" · "))}
        </div>

        <h4 style="margin:14px 0 8px; font-size:14.5px; font-weight:800;">Active Rationalized Chapters (${chs.length}) — Click to Open Tests</h4>
        <div class="grid-3" style="gap:8px;">
          ${chs.map(c => `
            <div style="border:1px solid var(--border); border-radius:10px; padding:10px 12px; cursor:pointer; background:var(--surface-2);" onclick="APP.navigate('chapter', { subjectId: '${s.id}', chapterId: '${c.id}' })">
              <div class="flex items-center justify-between gap-2">
                <strong style="font-size:13px;">Ch ${c.number}: ${U.escapeHtml(c.name)}</strong>
                ${c.weightage ? `<span class="pill pill-mono pill-muted">~${c.weightage}M</span>` : ''}
              </div>
              <div class="text-sm text-muted mt-1" style="font-size:11.5px;">3 pre-made 40M tests · ${(c.keyTopics || []).length} key topics</div>
            </div>
          `).join("")}
        </div>
      </div>
    `;
  }

  return {
    icon,
    renderSidebar,
    renderDashboard,
    renderSubjects,
    renderChapter,
    renderTestRunner,
    renderUploadStudio,
    renderReport,
    renderGenerator,
    renderLeaderboard,
    renderSyllabus
  };
})();
