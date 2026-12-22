/* ApexBoards '27 — Core Schema, Subjects & CBSE 2026-27 Syllabus Metadata */

window.BOARDPREP_DATA = window.BOARDPREP_DATA || {};
window.BOARDPREP_REGISTER_SUBJECT = function (subjectId, chapters) {
  const normalized = (Array.isArray(chapters) ? chapters : []).map((ch, idx) => {
    const deletedArr = Array.isArray(ch.deletedTopics)
      ? ch.deletedTopics
      : (typeof ch.deletedTopics === "string" && ch.deletedTopics.trim() ? [ch.deletedTopics.trim()] : []);
    const topicsArr = Array.isArray(ch.keyTopics)
      ? ch.keyTopics
      : (typeof ch.keyTopics === "string" && ch.keyTopics.trim() ? [ch.keyTopics.trim()] : []);
    return {
      ...ch,
      number: ch.number || (idx + 1),
      name: ch.name || ch.title || `Chapter ${idx + 1}`,
      title: ch.title || ch.name || `Chapter ${idx + 1}`,
      keyTopics: topicsArr,
      deletedTopics: deletedArr,
      tests: Array.isArray(ch.tests) ? ch.tests : []
    };
  });
  window.BOARDPREP_DATA[subjectId] = (window.BOARDPREP_DATA[subjectId] || []).concat(normalized);
};

window.BOARDPREP_SCHEMA = {
  appName: "ApexBoards '27",
  session: "2026-27",
  boardExamDate: "2027-02-15T09:00:00+05:30",
  maxTestMarks: 40,
  testPattern: [
    { section: "A", label: "MCQs & Assertion-Reason", count: 15, marksEach: 1, total: 15 },
    { section: "B", label: "Short Answer (I)", count: 3, marksEach: 2, total: 6 },
    { section: "C", label: "Short Answer (II)", count: 3, marksEach: 3, total: 9 },
    { section: "D", label: "Long Answer / Case-Based", count: 2, marksEach: 5, total: 10 }
  ],
  levels: {
    1: {
      id: 1,
      label: "Foundation",
      shortLabel: "L1 · Easy",
      description: "NCERT core concepts, direct formulas & definitions",
      multiplier: 1.0,
      color: "#059669",
      bg: "rgba(5, 150, 105, 0.12)",
      durationMins: 60
    },
    2: {
      id: 2,
      label: "Board Standard",
      shortLabel: "L2 · Medium",
      description: "NCERT Exemplar & CBSE 2026-27 Sample Paper style",
      multiplier: 1.25,
      color: "#D97706",
      bg: "rgba(217, 119, 6, 0.12)",
      durationMins: 75
    },
    3: {
      id: 3,
      label: "Mastery / Tough",
      shortLabel: "L3 · Tough",
      description: "HOTS, tricky numericals, Assertion-Reason & competency",
      multiplier: 1.5,
      color: "#E11D48",
      bg: "rgba(225, 29, 72, 0.12)",
      durationMins: 90
    }
  },
  strictnessModes: {
    lenient: {
      id: "lenient",
      label: "Lenient",
      badge: "Supportive Mentor",
      description: "Generous step marking, ignores minor spelling/unit slips, awards partial credit for right approach.",
      multiplier: 0.9,
      color: "#059669",
      bg: "rgba(5, 150, 105, 0.12)",
      promptGuidance: "LENIENT MARKING MODE: Be an encouraging, generous teacher. Award full or near-full marks if the student shows the right concept/method. Ignore minor arithmetic slips, small spelling/grammar errors, or slightly informal phrasing. Give generous partial credit (step marks) for incomplete but sensible attempts. Do NOT penalize minor missing units if the numerical value and method are clearly right."
    },
    standard: {
      id: "standard",
      label: "Standard (CBSE)",
      badge: "Official Rubric",
      description: "Balanced official CBSE 2026-27 marking scheme with exact step-marking and keyword checks.",
      multiplier: 1.0,
      color: "#2563EB",
      bg: "rgba(37, 99, 235, 0.12)",
      promptGuidance: "STANDARD CBSE BOARD MARKING MODE: Grade strictly according to the official CBSE Class 12 marking scheme and step-marking rules. Award partial marks for correct formulas, intermediate steps, diagrams, or key points. Deduct standard half-mark (0.5) penalties for missing final SI units, wrong sign, or omitted minor required keywords."
    },
    tough: {
      id: "tough",
      label: "Tough / Strict",
      badge: "Strict Examiner",
      description: "Harsh board-paper scrutiny: exact NCERT keywords, SI units, derivations, diagrams & clean formatting.",
      multiplier: 1.15,
      color: "#E11D48",
      bg: "rgba(225, 29, 72, 0.12)",
      promptGuidance: "TOUGH / STRICT EXAMINER MODE: Grade like the strictest CBSE head examiner. Require exact NCERT terminology, precise chemical equations/balanced reactions, mandatory SI units, clearly labeled diagrams/steps where expected, proper SQL/Python syntax (indentation, quotes, semicolons/columns), and crisp formal English expression. Deduct 0.5 to 1 full mark for missing units, skipped intermediate steps, vague statements, illegible handwriting causing ambiguity, or missing justification. Award zero marks for guesswork without supporting steps on numericals."
    }
  },
  subjects: [
    {
      id: "maths",
      name: "Mathematics",
      shortName: "Maths",
      code: "041",
      theoryMarks: 80,
      practicalMarks: 20,
      expectedChapters: 13,
      accent: "#4F46E5",
      accentSoft: "rgba(79, 70, 229, 0.12)",
      icon: "sigma",
      tagline: "Calculus, Algebra, Vectors, 3D & Probability",
      books: ["NCERT Part I", "NCERT Part II"],
      patternSummary: "50% Competency/Case-Based & MCQs, 50% Constructed Response (2M, 3M, 5M)",
      deletedChapters: ["No entire chapter deleted; specific subtopics trimmed (e.g., Binary Operations, Rolle's/LMVT, Riemann Sum, Angle between planes, Bernoulli trials)."]
    },
    {
      id: "physics",
      name: "Physics",
      shortName: "Physics",
      code: "042",
      theoryMarks: 70,
      practicalMarks: 30,
      expectedChapters: 14,
      accent: "#0284C7",
      accentSoft: "rgba(2, 132, 199, 0.12)",
      icon: "atom",
      tagline: "Electrostatics, Magnetism, Optics & Modern Physics",
      books: ["NCERT Part I", "NCERT Part II"],
      patternSummary: "Sec A (16×1M MCQ/A-R), Sec B (5×2M), Sec C (7×3M), Sec D (2×4M Case), Sec E (3×5M)",
      deletedChapters: ["Communication Systems (entire chapter removed)", "Potentiometer, Cyclotron, Van de Graaff, Zener diode voltage regulator, Davisson-Germer, Radioactivity law trimmed."]
    },
    {
      id: "chemistry",
      name: "Chemistry",
      shortName: "Chemistry",
      code: "043",
      theoryMarks: 70,
      practicalMarks: 30,
      expectedChapters: 10,
      accent: "#059669",
      accentSoft: "rgba(5, 150, 105, 0.12)",
      icon: "flask",
      tagline: "Physical, Inorganic & Organic Chemistry",
      books: ["NCERT Part I", "NCERT Part II"],
      patternSummary: "Sec A (16×1M MCQ/A-R), Sec B (5×2M), Sec C (7×3M), Sec D (2×4M Case), Sec E (3×5M)",
      deletedChapters: ["The Solid State", "Surface Chemistry", "General Principles of Isolation of Elements (Metallurgy)", "The p-Block Elements", "Polymers", "Chemistry in Everyday Life"]
    },
    {
      id: "english",
      name: "English Core",
      shortName: "English",
      code: "301",
      theoryMarks: 80,
      practicalMarks: 20,
      expectedChapters: 19,
      accent: "#E11D48",
      accentSoft: "rgba(225, 29, 72, 0.12)",
      icon: "book",
      tagline: "Flamingo (Prose & Poetry) & Vistas",
      books: ["Flamingo (Prose)", "Flamingo (Poetry)", "Vistas"],
      patternSummary: "Extract-based MCQs, Short Answer (40-50 words, 2M), Long Analytical/Value-based (120-150 words, 5M)",
      deletedChapters: ["Old Flamingo prose/poetry editions checked against rationalized 2026-27 (8 Prose + 5 Poems + 6 Vistas chapters retained)."]
    },
    {
      id: "physical_edu",
      name: "Physical Education",
      shortName: "Physical Ed",
      code: "048",
      theoryMarks: 70,
      practicalMarks: 30,
      expectedChapters: 10,
      accent: "#D97706",
      accentSoft: "rgba(217, 119, 6, 0.12)",
      icon: "trophy",
      tagline: "Sports Management, Yoga, Nutrition & Biomechanics",
      books: ["CBSE PE Textbook (10 Units)"],
      patternSummary: "Sec A (18×1M MCQ/A-R), Sec B (2M), Sec C (3M), Sec D (4M Case), Sec E (5M Long)",
      deletedChapters: ["All 10 rationalized units active for 2026-27 (Unit 1 to Unit 10)."]
    },
    {
      id: "ip",
      name: "Informatics Practices",
      shortName: "IP",
      code: "065",
      theoryMarks: 70,
      practicalMarks: 30,
      expectedChapters: 6,
      accent: "#7C3AED",
      accentSoft: "rgba(124, 58, 237, 0.12)",
      icon: "database",
      tagline: "SQL, Pandas, Matplotlib, Networks & Societal Impacts",
      books: ["NCERT Informatics Practices"],
      patternSummary: "Heavy coding output & query-based MCQs, DataFrame/SQL practical 2M/3M/5M questions",
      deletedChapters: ["Chapter 7 (Project Based Learning) is assessed under the 30-mark Practical component rather than theory exams."]
    }
  ],
  // Transparent, clearly-labeled CBSE target benchmarks for optional Leaderboard comparison
  benchmarks: [
    { id: "bench-topper", name: "CBSE Topper Target", avatar: "🏅", avgPct: 96, xpFactor: 1.5, tag: "BENCHMARK", note: "A1 Board Merit Target (95%+)" },
    { id: "bench-distinction", name: "Distinction Target", avatar: "🎯", avgPct: 86, xpFactor: 1.25, tag: "BENCHMARK", note: "85%+ Distinction Standard" },
    { id: "bench-first", name: "First Division Target", avatar: "📘", avgPct: 75, xpFactor: 1.0, tag: "BENCHMARK", note: "75%+ Solid Pass Standard" }
  ],
  geminiModels: [
    { id: "gemini-3.5-flash-lite", label: "Gemini 3.5 Flash-Lite (Recommended — Fast & Free-Tier Friendly)" },
    { id: "gemini-4-hydrogen", label: "Gemini 4 Hydrogen (Balanced — Best for Vision Grading)" },
    { id: "gemini-4-neon", label: "Gemini 4 Neon (High Accuracy — Tough Grading)" }
  ],
  avatars: ["🎓", "🚀", "⚡", "🧠", "🔥", "🌟", "📚", "🏆", "🎯", "🦁", "🦉", "✨"]
};

window.BOARDPREP_UTILS = {
  getSubject(subjectId) {
    return window.BOARDPREP_SCHEMA.subjects.find(s => s.id === subjectId) || null;
  },
  getChapters(subjectId) {
    const list = window.BOARDPREP_DATA[subjectId] || [];
    return [...list].sort((a, b) => (a.number || 0) - (b.number || 0));
  },
  getChapter(subjectId, chapterId) {
    return this.getChapters(subjectId).find(c => c.id === chapterId) || null;
  },
  getAllChaptersFlat() {
    const out = [];
    for (const s of window.BOARDPREP_SCHEMA.subjects) {
      for (const ch of this.getChapters(s.id)) {
        out.push({ subject: s, chapter: ch });
      }
    }
    return out;
  },
  getGrade(pct) {
    if (pct >= 91) return { grade: "A1", label: "Outstanding", color: "#059669" };
    if (pct >= 81) return { grade: "A2", label: "Excellent", color: "#10B981" };
    if (pct >= 71) return { grade: "B1", label: "Very Good", color: "#2563EB" };
    if (pct >= 61) return { grade: "B2", label: "Good", color: "#3B82F6" };
    if (pct >= 51) return { grade: "C1", label: "Above Average", color: "#D97706" };
    if (pct >= 41) return { grade: "C2", label: "Average", color: "#F59E0B" };
    if (pct >= 33) return { grade: "D", label: "Pass", color: "#EA580C" };
    return { grade: "E", label: "Needs Improvement", color: "#E11D48" };
  },
  calculateXP(score, maxMarks, level, strictness) {
    const pct = maxMarks > 0 ? (score / maxMarks) * 100 : 0;
    const lvlMult = (window.BOARDPREP_SCHEMA.levels[level] || window.BOARDPREP_SCHEMA.levels[1]).multiplier;
    const strMult = (window.BOARDPREP_SCHEMA.strictnessModes[strictness] || window.BOARDPREP_SCHEMA.strictnessModes.standard).multiplier;
    return Math.round(pct * lvlMult * strMult * 4);
  },
  escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  },
  formatText(str) {
    if (!str) return "";
    // 1. Extract code blocks & inline code BEFORE math/chem formatting so SQL/Python stay untouched
    const placeholders = [];
    let working = String(str).replace(/```([a-zA-Z0-9]*)\n?([\s\S]*?)```/g, (_, lang, code) => {
      const idx = placeholders.length;
      placeholders.push(`<pre class="code-block"><code class="lang-${this.escapeHtml(lang || 'text')}">${this.escapeHtml(code.trim())}</code></pre>`);
      return `\uE000CODE${idx}\uE001`;
    });
    working = working.replace(/`([^`\n]+)`/g, (_, code) => {
      const idx = placeholders.length;
      placeholders.push(`<code class="inline-code">${this.escapeHtml(code)}</code>`);
      return `\uE000CODE${idx}\uE001`;
    });

    // 2. Escape HTML on prose/math
    let safe = this.escapeHtml(working);

    // 3. Bold **text**
    safe = safe.replace(/\*\*([^*\n]+)\*\*/g, "<strong>$1</strong>");

    // 4. Nested-paren superscript helper: handles e^(−E_a/RT), |A|^((n−1)²), 2^(n(n−1)/2), (R²+x²)^(3/2)
    const parseBalancedParen = (text, openIdx) => {
      let depth = 0;
      for (let i = openIdx; i < text.length; i++) {
        if (text[i] === "(") depth++;
        else if (text[i] === ")") {
          depth--;
          if (depth === 0) return i;
        }
      }
      return -1;
    };

    const formatSubInline = (s) => {
      // Convert subscripts INSIDE superscripts (e.g. E_a inside e^(−E_a/RT))
      return s.replace(/([A-Za-zα-ωΑ-ΩεμλρσφθΔΦΛ°]{1,2})_([A-Za-z0-9+\-]+)/g, "$1<sub>$2</sub>");
    };

    const formatSupRecursive = (s) => {
      let res = "";
      for (let i = 0; i < s.length; i++) {
        if (s[i] === "^" && s[i + 1] === "(" && i > 0 && !/[\s'"]/.test(s[i - 1])) {
          const closeIdx = parseBalancedParen(s, i + 1);
          if (closeIdx !== -1) {
            const inner = formatSubInline(formatSupRecursive(s.slice(i + 2, closeIdx)));
            res += `<sup>${inner}</sup>`;
            i = closeIdx;
            continue;
          }
        }
        res += s[i];
      }
      return res;
    };

    // 5. Render ^( ... ) superscripts with full nested-paren & recursive tower support
    safe = formatSupRecursive(safe);

    // 6. Definite integral & bracket limits: ∫_a^b, ∫_(90°)^θ, [1/x]_∞^r
    safe = safe.replace(/([∫\]])_\(([^)\n]+)\)\^([^\s,.;:)\]]+)/g, "$1<sub class=\"math-lim\">$2</sub><sup class=\"math-lim\">$3</sup>");
    safe = safe.replace(/([∫\]])_([^\s^,.;:()]+)\^([^\s,.;:)\]]+)/g, "$1<sub class=\"math-lim\">$2</sub><sup class=\"math-lim\">$3</sup>");

    // 7. Simple superscripts after non-whitespace (avoid quoted '^'): e^x, k[A]^x, 4^x, 2^4, n^2, ]^θ, </sup> already handled
    safe = safe.replace(/([^\s'"<>])\^([A-Za-z0-9α-ωΑ-Ωθπ∞+\-−]+)(?!\s*&#39;)/g, (m, prev, exp) => {
      return `${prev}<sup>${exp}</sup>`;
    });

    // 8. Known multi-letter physics/chem subscripts
    safe = safe.replace(/\b(neAv|eAv|Blv|nFE°?)_([A-Za-z0-9]+)\b/g, "$1<sub>$2</sub>");

    // 9. Math & chemistry subscripts (1–2 char base + optional °), never touching snake_case code tokens (len >= 3) or function calls like x_y()
    safe = safe.replace(/(^|[^A-Za-z0-9_])([A-Za-zα-ωΑ-ΩεμλρσφθΔΦΛΨΩ]{1,2}°?)_([A-Za-z0-9+\-−]+)(?!\s*\()(?![A-Za-z0-9_])/g, (m, pre, base, sub) => {
      return `${pre}${base}<sub>${sub}</sub>`;
    });

    // 10. Newlines & restore code blocks
    safe = safe.replace(/\n/g, "<br>");
    safe = safe.replace(/\uE000CODE(\d+)\uE001/g, (_, idx) => placeholders[Number(idx)] || "");
    return safe;
  },
  formatDate(iso) {
    if (!iso) return "—";
    try {
      const d = new Date(iso);
      return d.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
    } catch {
      return iso;
    }
  },
  formatTimeAgo(iso) {
    if (!iso) return "";
    const diff = Date.now() - new Date(iso).getTime();
    const mins = Math.floor(diff / 60000);
    if (mins < 1) return "Just now";
    if (mins < 60) return `${mins}m ago`;
    const hrs = Math.floor(mins / 60);
    if (hrs < 24) return `${hrs}h ago`;
    const days = Math.floor(hrs / 24);
    if (days < 7) return `${days}d ago`;
    return this.formatDate(iso);
  },
  daysUntilBoards() {
    const target = new Date(window.BOARDPREP_SCHEMA.boardExamDate).getTime();
    const now = Date.now();
    return Math.max(0, Math.ceil((target - now) / (1000 * 60 * 60 * 24)));
  }
};
