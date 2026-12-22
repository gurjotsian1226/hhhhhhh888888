/* ApexBoards '27 — Gemini AI Service (Test Generator + Multi-Page Vision Answer Sheet Grader) */

window.BOARDPREP_GEMINI = (function () {
  const INTERACTIONS_URL = "https://generativelanguage.googleapis.com/v1/interactions";

  function extractJson(text) {
    if (!text) throw new Error("Empty response from Gemini.");
    let cleaned = text.trim();
    // Strip markdown code fences if present
    cleaned = cleaned.replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/i, "").trim();
    try {
      return JSON.parse(cleaned);
    } catch (_) {
      const start = cleaned.indexOf("{");
      const end = cleaned.lastIndexOf("}");
      if (start !== -1 && end !== -1 && end > start) {
        return JSON.parse(cleaned.slice(start, end + 1));
      }
      throw new Error("Could not parse JSON from Gemini response. Please try again.");
    }
  }

  function toInteractionInput(parts) {
    return (parts || []).map(p => {
      if (p && p.inlineData) {
        return {
          type: "image",
          data: p.inlineData.data,
          mime_type: p.inlineData.mimeType
        };
      }
      return {
        type: "text",
        text: (p && p.text) || ""
      };
    });
  }

  function extractInteractionText(data) {
    if (data && Array.isArray(data.steps)) {
      const modelSteps = data.steps.filter(s => s && s.type === "model_output" && Array.isArray(s.content));
      const lastStep = modelSteps[modelSteps.length - 1];
      if (lastStep) {
        return lastStep.content
          .filter(c => c && (c.type === "text" || typeof c.text === "string"))
          .map(c => c.text || "")
          .join("");
      }
    }
    if (data && Array.isArray(data.outputs)) {
      return data.outputs
        .filter(o => o && typeof o.text === "string")
        .map(o => o.text)
        .join("");
    }
    return "";
  }

  async function callGemini(parts, { jsonMode = true, timeoutMs = 120000 } = {}) {
    const apiKey = window.BOARDPREP_STORE.getApiKey();
    if (!apiKey) {
      const err = new Error("NO_API_KEY");
      err.code = "NO_API_KEY";
      throw err;
    }
    const model = window.BOARDPREP_STORE.getModel() || "gemini-3.5-flash-lite";
    const url = `${INTERACTIONS_URL}?key=${encodeURIComponent(apiKey)}`;

    const body = {
      model,
      input: toInteractionInput(parts),
      store: false,
      generation_config: {
        max_output_tokens: 16384
      }
    };
    if (jsonMode) {
      body.response_format = {
        type: "text",
        mime_type: "application/json"
      };
    }

    const executeOnce = async () => {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), timeoutMs);
      try {
        const res = await fetch(url, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(body),
          signal: controller.signal
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok) {
          const msg = (data && data.error && data.error.message) || `Gemini API error (${res.status})`;
          const err = new Error(msg);
          err.status = res.status;
          throw err;
        }
        const text = extractInteractionText(data);
        if (!text) {
          const status = data && data.status;
          throw new Error(`No text returned by Gemini${status ? ` (status: ${status})` : ""}.`);
        }
        return text;
      } catch (e) {
        if (e.name === "AbortError") {
          throw new Error("Request timed out. Try uploading fewer/smaller pages or using Gemini 3.5 Flash-Lite.");
        }
        throw e;
      } finally {
        clearTimeout(timer);
      }
    };

    try {
      return await executeOnce();
    } catch (e) {
      // Automatic 1x retry on transient 429/503 overload errors
      if (e && (e.status === 429 || e.status === 503)) {
        await new Promise(r => setTimeout(r, 2500));
        try {
          return await executeOnce();
        } catch (retryErr) {
          if (retryErr.status === 429) {
            throw new Error("Gemini rate limit reached (429). Wait 30 seconds or switch to Gemini 3.5 Flash-Lite in Settings.");
          }
          throw retryErr;
        }
      }
      if (e && e.message && /API_KEY_INVALID|API key not valid/i.test(e.message)) {
        throw new Error("Your Gemini API key appears invalid. Check it in Settings (⚙) and try Test Connection.");
      }
      throw e;
    }
  }

  async function testConnection() {
    const start = performance.now();
    const text = await callGemini([{ text: 'Reply with exactly: {"ok":true,"status":"connected"}' }], {
      temperature: 0,
      jsonMode: true,
      timeoutMs: 25000
    });
    const ms = Math.round(performance.now() - start);
    const parsed = extractJson(text);
    return { ok: !!parsed.ok, ms, model: window.BOARDPREP_STORE.getModel() };
  }

  async function generateTest({ subject, chapter, level = 2, focus = "", sampleStyle = "2026-27 CBSE Sample Paper Competency" }) {
    const lvlInfo = window.BOARDPREP_SCHEMA.levels[level] || window.BOARDPREP_SCHEMA.levels[2];
    const deletedArr = Array.isArray(chapter.deletedTopics)
      ? chapter.deletedTopics
      : (chapter.deletedTopics ? [String(chapter.deletedTopics)] : []);
    const topicsArr = Array.isArray(chapter.keyTopics)
      ? chapter.keyTopics
      : (chapter.keyTopics ? [String(chapter.keyTopics)] : []);
    const deletedList = deletedArr.join("; ") || "None noted";
    const topicsList = topicsArr.join(", ");
    const subAnalysis = (window.BOARDPREP_SYLLABUS_ANALYSIS && window.BOARDPREP_SYLLABUS_ANALYSIS.subjects[subject.id]) || null;
    const examRulesNote = subAnalysis ? subAnalysis.examRules.join(" | ") : "";

    const prompt = `You are a senior CBSE Class 12 Board Examination paper setter for the 2026-27 academic session.
Generate a BRAND-NEW, ORIGINAL, 100% syllabus-accurate **40-mark chapter test** strictly following the rationalized NCERT 2026-27 syllabus and latest CBSE Sample Question Paper pattern.

SUBJECT: ${subject.name} (Code ${subject.code})
CHAPTER ${chapter.number}: ${chapter.name}
KEY TOPICS: ${topicsList}
DELETED TOPICS (STRICTLY DO NOT TEST THESE!): ${deletedList}
OFFICIAL 2026-27 PAPER RULES: ${examRulesNote}
STRICT LATEST NCERT ONLY RULE: Use ONLY concepts, formulas, reactions, characters, functions, and examples that are explicitly printed in the LATEST rationalized NCERT Class 12 textbooks (2023–2026 reprints). Do NOT include JEE/NEET extras, deleted chapters/subtopics, or advanced topics outside the NCERT Class 12 syllabus.
DIFFICULTY LEVEL: Level ${level} — ${lvlInfo.label} (${lvlInfo.description})
STYLE FOCUS: ${sampleStyle}
${focus ? `STUDENT'S CUSTOM FOCUS: ${focus}` : ""}

EXACT QUESTION PAPER STRUCTURE (MANDATORY — TOTAL MUST EQUAL EXACTLY 40 MARKS):
- Section A: EXACTLY 15 objective questions (q1 to q15), **1 mark each** = 15 marks.
  - Include 2-3 Assertion-Reason MCQs (with type: "assertion-reason" and standard CBSE options: ["Both A and R are true, and R is the correct explanation of A.", "Both A and R are true, but R is not the correct explanation of A.", "A is true, but R is false.", "A is false, but R is true."]).
  - Rest are direct/application/competency MCQs (type: "mcq").
- Section B: EXACTLY 3 Short Answer (I) questions (q16 to q18), **2 marks each** = 6 marks.
- Section C: EXACTLY 3 Short Answer (II) questions (q19 to q21), **3 marks each** = 9 marks.
- Section D: EXACTLY 2 Long Answer / Case-Based questions (q22 to q23), **5 marks each** = 10 marks.

FORMATTING RULES:
- Use clean Unicode math/chemistry/physics symbols (∫, √, π, ≤, ≥, ×, ², ³, θ, λ, ε₀, μ₀, Ω, Δ, °, →, ⇌, ₀₁₂₃₄₅₆₇₈₉, ⁺, ⁻) and standard caret/underscore notation for complex powers/subscripts like e^(−E_a/RT), (R²+x²)^(3/2), E°_cell, ∫_0^π so the app renders crisp textbook superscripts and subscripts automatically.
- For Informatics Practices (IP), wrap SQL/Python snippets in markdown fenced code blocks (\`\`\`sql ... \`\`\` or \`\`\`python ... \`\`\`).
- Every answer, numerical calculation, chemical equation, and SQL/Python output MUST be mathematically and factually 100% accurate.
- Double check that each MCQ's answerIndex (0, 1, 2, or 3) matches the exact correct option!

Return ONLY valid JSON matching this EXACT schema:
{
  "title": "Short descriptive test title (e.g., Competency Sprint — Set A)",
  "sourceTag": "AI Generated · CBSE 2026-27 Pattern",
  "questions": [
    {
      "id": "q1",
      "section": "A",
      "type": "mcq",
      "marks": 1,
      "tag": "Competency",
      "question": "...",
      "options": ["opt A", "opt B", "opt C", "opt D"],
      "answerIndex": 0,
      "rubric": "Why this option is correct"
    },
    ... (q1..q15)
    {
      "id": "q16",
      "section": "B",
      "type": "short",
      "marks": 2,
      "tag": "Application",
      "question": "...",
      "hint": "Helpful exam hint",
      "rubric": "Step-marking breakdown totaling 2 marks",
      "modelAnswer": "Complete model answer"
    }
    ... (q16..q18 marks:2, q19..q21 marks:3, q22..q23 marks:5)
  ]
}`;

    const raw = await callGemini([{ text: prompt }], { temperature: 0.55, jsonMode: true, timeoutMs: 120000 });
    const parsed = extractJson(raw);

    if (!parsed || !Array.isArray(parsed.questions) || parsed.questions.length < 20) {
      throw new Error("AI generated an incomplete question paper. Please try again.");
    }

    // Normalize & validate totals cleanly
    const normalized = parsed.questions.slice(0, 23).map((q, idx) => {
      const n = idx + 1;
      let section = "A", marks = 1, type = q.type || "mcq";
      if (n >= 16 && n <= 18) { section = "B"; marks = 2; type = "short"; }
      else if (n >= 19 && n <= 21) { section = "C"; marks = 3; type = "short"; }
      else if (n >= 22) { section = "D"; marks = 5; type = "long"; }

      const base = {
        id: `q${n}`,
        section,
        type,
        marks,
        tag: q.tag || (section === "A" ? "MCQ" : section === "D" ? "Long Answer" : "Short Answer"),
        question: String(q.question || "").trim(),
        rubric: String(q.rubric || "").trim()
      };
      if (section === "A") {
        base.options = Array.isArray(q.options) && q.options.length === 4 ? q.options.map(String) : ["Option A", "Option B", "Option C", "Option D"];
        base.answerIndex = Number.isInteger(q.answerIndex) && q.answerIndex >= 0 && q.answerIndex <= 3 ? q.answerIndex : 0;
      } else {
        base.hint = String(q.hint || "").trim();
        base.modelAnswer = String(q.modelAnswer || q.rubric || "").trim();
      }
      return base;
    });

    const totalMarks = normalized.reduce((s, q) => s + q.marks, 0);
    if (totalMarks !== 40) {
      throw new Error(`Generated paper totaled ${totalMarks} marks instead of 40. Please retry.`);
    }

    return {
      id: `${chapter.id}-ai-${Date.now()}`,
      title: String(parsed.title || `AI ${lvlInfo.label} Paper`).trim(),
      level: Number(level),
      levelLabel: lvlInfo.label,
      durationMins: lvlInfo.durationMins,
      totalMarks: 40,
      isAI: true,
      focus: focus || "",
      sourceTag: String(parsed.sourceTag || "AI Generated · CBSE 2026-27 Pattern"),
      createdAt: new Date().toISOString(),
      questions: normalized
    };
  }

  async function gradeAnswerSheet({
    subject,
    chapter,
    test,
    strictness = "standard",
    pages = [], // [{ dataUrl, mimeType, base64, name }]
    digitalMcqAnswers = {}, // { q1: 0..3 }
    typedAnswers = {}, // { q16: "..." }
    gradeMcqsFromSheet = false
  }) {
    const strictInfo = window.BOARDPREP_SCHEMA.strictnessModes[strictness] || window.BOARDPREP_SCHEMA.strictnessModes.standard;
    const lvlInfo = window.BOARDPREP_SCHEMA.levels[test.level] || window.BOARDPREP_SCHEMA.levels[1];
    const subAnalysis = (window.BOARDPREP_SYLLABUS_ANALYSIS && window.BOARDPREP_SYLLABUS_ANALYSIS.subjects[subject.id]) || null;
    const subjectRubricNote = subAnalysis ? subAnalysis.aiGradingHint : "";

    // Pre-grade digital MCQs deterministically when not relying on sheet for MCQs
    const preGradedMcqs = {};
    let hasDigitalMcqs = false;
    for (const q of test.questions) {
      if (q.section === "A" && digitalMcqAnswers[q.id] !== undefined && digitalMcqAnswers[q.id] !== null) {
        hasDigitalMcqs = true;
        const chosen = Number(digitalMcqAnswers[q.id]);
        preGradedMcqs[q.id] = {
          chosenIndex: chosen,
          chosenLetter: ["A", "B", "C", "D"][chosen],
          correctIndex: q.answerIndex,
          correctLetter: ["A", "B", "C", "D"][q.answerIndex],
          isCorrect: chosen === q.answerIndex
        };
      }
    }

    const questionsBrief = test.questions.map(q => {
      if (q.section === "A") {
        const opts = (q.options || []).map((o, i) => `${["A", "B", "C", "D"][i]}) ${o}`).join(" | ");
        const dig = preGradedMcqs[q.id];
        return `[${q.id.toUpperCase()} | Sec A | 1 mark | ${q.type}] ${q.question}\n  Options: ${opts}\n  Correct Answer: (${["A", "B", "C", "D"][q.answerIndex]}) ${q.options[q.answerIndex]}\n  Explanation: ${q.rubric || ""}${dig && !gradeMcqsFromSheet ? `\n  Student Digital Selection: (${dig.chosenLetter}) — ${dig.isCorrect ? "CORRECT (1/1)" : "INCORRECT (0/1)"}` : "\n  (Check student's answer sheet for this MCQ if attempted)"}`;
      } else {
        const typed = (typedAnswers[q.id] || "").trim();
        return `[${q.id.toUpperCase()} | Sec ${q.section} | ${q.marks} marks | ${q.tag}] ${q.question}\n  Marking Rubric: ${q.rubric || ""}\n  Model Answer: ${q.modelAnswer || ""}${typed ? `\n  Student Typed Answer: ${typed}` : ""}`;
      }
    }).join("\n\n");

    const promptText = `You are a highly experienced CBSE Class 12 Board Examiner evaluating a student's 40-mark chapter test answer sheet for the 2026-27 session.

SUBJECT: ${subject.name} (Code ${subject.code})
CHAPTER: ${chapter.name}
TEST: ${test.title} (Level ${test.level}: ${lvlInfo.label}, Total: 40 marks)
ANSWER SHEET PAGES ATTACHED: ${pages.length} page(s) in sequential order.

${strictInfo.promptGuidance}

SUBJECT-SPECIFIC 2026-27 CBSE MARKING FOCUS: ${subjectRubricNote}
STRICT NCERT BOUNDARY: Evaluate strictly against the latest rationalized NCERT Class 12 textbooks and CBSE 2026-27 marking scheme — do NOT penalize a student for omitting extra JEE/NEET/non-NCERT material.

IMPORTANT GRADING RULES:
1. Carefully inspect ALL attached answer sheet pages in order (AND any typed answers listed below).
2. Read the student's handwritten solutions accurately — even if messy or slightly tilted.
3. For MCQs where "Student Digital Selection" is already given AND gradeMcqsFromSheet is ${gradeMcqsFromSheet ? "TRUE" : "FALSE"}, ${gradeMcqsFromSheet ? "prefer the answer written on the uploaded sheet if visible, otherwise fall back to digital selection." : "use the exact digital selection score provided (1 if correct, 0 if incorrect)."}
4. For ANY question left blank / unattempted on both sheet and typed input, award 0 marks and clearly mark attempted: false.
5. Award marks in clean 0.5-mark increments (e.g., 0, 0.5, 1, 1.5, 2, 2.5, 3, ... up to maxMarks for each question). Never exceed maxMarks!
6. Be realistic and strictly reflect **${strictInfo.label.toUpperCase()}** checking mode.
7. For every question where marks were deducted, explain EXACTLY why (missing step, wrong formula/sign/unit, missing NCERT keyword, missing diagram, wrong SQL syntax, etc.).

QUESTION PAPER & OFFICIAL RUBRICS:
${questionsBrief}

Return ONLY valid JSON matching this EXACT structure:
{
  "overallSummary": "2-4 sentences concise examiner verdict reflecting ${strictInfo.label} checking.",
  "presentationFeedback": "Feedback on handwriting legibility, steps, units, underlines, diagrams, or code formatting.",
  "strengths": ["strength 1", "strength 2", "strength 3"],
  "weakAreas": ["weak topic/skill 1", "weak topic/skill 2"],
  "actionPlan": ["specific next step 1", "specific next step 2", "specific next step 3"],
  "questionResults": [
    {
      "id": "q1",
      "section": "A",
      "maxMarks": 1,
      "awardedMarks": 1,
      "attempted": true,
      "studentAnswerSummary": "Short transcription of what student wrote/selected",
      "feedback": "Concise examiner feedback & exact deduction reason if any",
      "missingKeywords": ["optional keyword or step missed"]
    }
    ... INCLUDE ALL 23 QUESTIONS (q1 through q23) IN ORDER!
  ]
}`;

    const parts = [{ text: promptText }];
    for (let i = 0; i < pages.length; i++) {
      const p = pages[i];
      parts.push({ text: `--- Answer Sheet Page ${i + 1} (${p.name || "page"}) ---` });
      parts.push({
        inlineData: {
          mimeType: p.mimeType,
          data: p.base64
        }
      });
    }

    const raw = await callGemini(parts, { temperature: 0.2, jsonMode: true, timeoutMs: 180000 });
    const parsed = extractJson(raw);

    const aiMap = {};
    if (Array.isArray(parsed.questionResults)) {
      for (const r of parsed.questionResults) {
        if (r && r.id) aiMap[String(r.id).toLowerCase()] = r;
      }
    }

    // Reconcile deterministically against test questions so totals are NEVER wrong
    const questionResults = test.questions.map(q => {
      const ai = aiMap[q.id.toLowerCase()] || {};
      let awarded = Number(ai.awardedMarks);
      if (Number.isNaN(awarded)) awarded = 0;
      awarded = Math.max(0, Math.min(q.marks, Math.round(awarded * 2) / 2));

      // Lock digital MCQs if student answered them digitally and did not override to read from sheet
      if (q.section === "A" && !gradeMcqsFromSheet && preGradedMcqs[q.id]) {
        const d = preGradedMcqs[q.id];
        awarded = d.isCorrect ? 1 : 0;
        return {
          id: q.id,
          section: "A",
          maxMarks: 1,
          awardedMarks: awarded,
          attempted: true,
          studentAnswerSummary: `Selected (${d.chosenLetter}) ${q.options[d.chosenIndex]}`,
          feedback: d.isCorrect
            ? `Correct! ${q.rubric || ""}`
            : `Incorrect. Correct option is (${d.correctLetter}) ${q.options[d.correctIndex]}. ${q.rubric || ""}`,
          missingKeywords: []
        };
      }

      return {
        id: q.id,
        section: q.section,
        maxMarks: q.marks,
        awardedMarks: awarded,
        attempted: ai.attempted !== undefined ? !!ai.attempted : awarded > 0 || !!(ai.studentAnswerSummary),
        studentAnswerSummary: String(ai.studentAnswerSummary || (typedAnswers[q.id] ? typedAnswers[q.id].slice(0, 140) : "Unattempted / Not detected")),
        feedback: String(ai.feedback || (awarded === q.marks ? "Well done." : "Review model answer and marking scheme.")),
        missingKeywords: Array.isArray(ai.missingKeywords) ? ai.missingKeywords.map(String) : []
      };
    });

    const totalScore = Math.round(questionResults.reduce((s, r) => s + r.awardedMarks, 0) * 10) / 10;
    const maxMarks = test.totalMarks || 40;
    const percentage = Math.round((totalScore / maxMarks) * 1000) / 10;

    return {
      score: totalScore,
      maxMarks,
      percentage,
      strictness,
      gradedBy: "gemini",
      modelUsed: window.BOARDPREP_STORE.getModel(),
      pagesCount: pages.length,
      overallSummary: String(parsed.overallSummary || "Evaluation complete."),
      presentationFeedback: String(parsed.presentationFeedback || "Keep steps numbered clearly with final answers underlined."),
      strengths: Array.isArray(parsed.strengths) ? parsed.strengths.map(String) : [],
      weakAreas: Array.isArray(parsed.weakAreas) ? parsed.weakAreas.map(String) : [],
      actionPlan: Array.isArray(parsed.actionPlan) ? parsed.actionPlan.map(String) : [],
      questionResults,
      xpEarned: window.BOARDPREP_UTILS.calculateXP(totalScore, maxMarks, test.level, strictness)
    };
  }

  // Fallback instant digital MCQ check (when user wants to score MCQs without API key)
  function quickGradeMcqsOnly({ test, digitalMcqAnswers = {}, strictness = "standard" }) {
    const questionResults = test.questions.map(q => {
      if (q.section === "A") {
        const hasAns = digitalMcqAnswers[q.id] !== undefined && digitalMcqAnswers[q.id] !== null;
        const chosen = hasAns ? Number(digitalMcqAnswers[q.id]) : null;
        const isCorrect = chosen === q.answerIndex;
        const correctLetter = ["A", "B", "C", "D"][q.answerIndex];
        return {
          id: q.id,
          section: "A",
          maxMarks: 1,
          awardedMarks: isCorrect ? 1 : 0,
          attempted: hasAns,
          studentAnswerSummary: hasAns ? `Selected (${["A", "B", "C", "D"][chosen]}) ${q.options[chosen]}` : "Not selected",
          feedback: isCorrect
            ? `Correct! ${q.rubric || ""}`
            : `Correct answer: (${correctLetter}) ${q.options[q.answerIndex]}. ${q.rubric || ""}`,
          missingKeywords: []
        };
      }
      return {
        id: q.id,
        section: q.section,
        maxMarks: q.marks,
        awardedMarks: 0,
        attempted: false,
        studentAnswerSummary: "Written section not yet AI-graded",
        feedback: "Add your Gemini API key & upload answer sheet pages to evaluate this question, or adjust marks manually after self-checking against the model answer.",
        missingKeywords: []
      };
    });
    const totalScore = questionResults.reduce((s, r) => s + r.awardedMarks, 0);
    const maxMarks = test.totalMarks || 40;
    const percentage = Math.round((totalScore / maxMarks) * 1000) / 10;
    return {
      score: totalScore,
      maxMarks,
      percentage,
      strictness,
      gradedBy: "mcq-only",
      pagesCount: 0,
      overallSummary: `Instant MCQ auto-check complete: ${totalScore}/15 in Section A. Written questions (25 marks) can be graded by connecting your Gemini API key and uploading your answer sheet pages — or you can self-evaluate and manually enter marks below!`,
      presentationFeedback: "Upload handwritten answer sheet photos for full AI presentation, derivation, and step-marking feedback.",
      strengths: totalScore >= 12 ? ["Strong conceptual grip on objective MCQs"] : [],
      weakAreas: ["Complete written Section B–D evaluation for full 40-mark score"],
      actionPlan: ["Compare your written answers with the Model Answer below", "Add a Gemini API key to unlock automatic multi-page sheet checking"],
      questionResults,
      xpEarned: window.BOARDPREP_UTILS.calculateXP(totalScore, maxMarks, test.level, strictness)
    };
  }

  return { testConnection, generateTest, gradeAnswerSheet, quickGradeMcqsOnly };
})();
