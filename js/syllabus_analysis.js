/* ApexBoards '27 — Analyzed Official CBSE Class 12 Syllabus & 2026-27 Sample Paper Blueprints */

window.BOARDPREP_SYLLABUS_ANALYSIS = {
  lastAnalyzed: "2026-27 Official CBSE Session (Rationalized NCERT + SQP Blueprint)",
  overallPattern: {
    competency: 50,
    selectResponse: 20,
    constructedResponse: 30,
    keyShift: "At least 50% of theory papers now assess competency (case-based, source-based, Assertion-Reason, real-world application, SQL/Pandas output tracing, and data interpretation)."
  },
  subjects: {
    maths: {
      code: "041",
      theory: 80,
      internal: 20,
      duration: "3 Hours",
      totalQuestions: 38,
      unitWeights: [
        { unit: "Unit I: Relations & Functions (Ch 1–2)", marks: 8 },
        { unit: "Unit II: Algebra — Matrices & Determinants (Ch 3–4)", marks: 10 },
        { unit: "Unit III: Calculus (Ch 5–9)", marks: 35 },
        { unit: "Unit IV: Vectors & 3D Geometry (Ch 10–11)", marks: 14 },
        { unit: "Unit V: Linear Programming (Ch 12)", marks: 5 },
        { unit: "Unit VI: Probability (Ch 13)", marks: 8 }
      ],
      samplePaperSections: [
        { section: "A", questions: "Q1–Q20", type: "18 MCQs + 2 Assertion-Reason", marksEach: 1, total: 20, choices: "All compulsory" },
        { section: "B", questions: "Q21–Q25", type: "Very Short Answer (VSA)", marksEach: 2, total: 10, choices: "Internal choice in 2 Qs" },
        { section: "C", questions: "Q26–Q31", type: "Short Answer (SA)", marksEach: 3, total: 18, choices: "Internal choice in 3 Qs" },
        { section: "D", questions: "Q32–Q35", type: "Long Answer (LA)", marksEach: 5, total: 20, choices: "Internal choice in 2 Qs" },
        { section: "E", questions: "Q36–Q38", type: "Case-Study Based (sub-parts)", marksEach: 4, total: 12, choices: "Sub-part choice in 2 Qs" }
      ],
      practicalBreakdown: [
        "Periodic Tests: 10 Marks",
        "Mathematics Activities / Practical File & Viva: 10 Marks"
      ],
      examRules: [
        "Calculus alone carries 35/80 marks (43.75% of the entire paper) — prioritize Ch 5 to Ch 9.",
        "No official chapter-wise split; CBSE allocates marks strictly at the unit level.",
        "Calculators are not allowed. Show complete algebraic, integration, and boundary verification steps.",
        "In LPP, graph feasible region neatly, label corner points, and test objective function Z at every vertex."
      ],
      aiGradingHint: "Enforce step-marking for calculus (substitution/limits/constant +C), vector arrows/dot-cross notation, matrix equality checks, and labeled corner-point tables in LPP."
    },
    physics: {
      code: "042",
      theory: 70,
      internal: 30,
      duration: "3 Hours",
      totalQuestions: 33,
      unitWeights: [
        { unit: "Units I–II: Electrostatics & Current Electricity (Ch 1–3)", marks: 16 },
        { unit: "Units III–IV: Magnetism, EMI & Alternating Current (Ch 4–7)", marks: 17 },
        { unit: "Units V–VI: EM Waves & Optics (Ch 8–10)", marks: 18 },
        { unit: "Units VII–VIII: Dual Nature, Atoms & Nuclei (Ch 11–13)", marks: 12 },
        { unit: "Unit IX: Semiconductor Electronics (Ch 14)", marks: 7 }
      ],
      samplePaperSections: [
        { section: "A", questions: "Q1–Q16", type: "12 MCQs + 4 Assertion-Reason", marksEach: 1, total: 16, choices: "All compulsory" },
        { section: "B", questions: "Q17–Q21", type: "Very Short Answer (VSA)", marksEach: 2, total: 10, choices: "Internal choice in 2 Qs" },
        { section: "C", questions: "Q22–Q28", type: "Short Answer (SA)", marksEach: 3, total: 21, choices: "Internal choice in 1 Q" },
        { section: "D", questions: "Q29–Q30", type: "Case-Study Based", marksEach: 4, total: 8, choices: "Choice in sub-part" },
        { section: "E", questions: "Q31–Q33", type: "Long Answer / Derivation", marksEach: 5, total: 15, choices: "Internal choice in all 3 Qs" }
      ],
      practicalBreakdown: [
        "Two Experiments (one from each section): 7 Marks",
        "Practical Record (experiments & activities): 4 Marks",
        "Investigatory Project: 3 Marks",
        "Viva Voce: 5 Marks",
        "Internal Practical Assessment: 11 Marks"
      ],
      examRules: [
        "Calculators strictly prohibited. Use standard constant values provided on the paper.",
        "Always write formula → substitution → final answer with correct SI unit (0.5M typically deducted for missing units).",
        "Ray diagrams, circuit diagrams, phasor diagrams, and energy-band diagrams must show arrowheads and labels.",
        "Communication Systems, Potentiometer, Cyclotron, Van de Graaff, Brewster's Law, Davisson-Germer, Radioactivity decay law, and Zener regulator are excluded."
      ],
      aiGradingHint: "Check formula, substitution, final SI unit, directional arrows on ray/circuit/field diagrams, vector signs, and clear derivation steps per official CBSE physics marking scheme."
    },
    chemistry: {
      code: "043",
      theory: 70,
      internal: 30,
      duration: "3 Hours",
      totalQuestions: 33,
      unitWeights: [
        { unit: "Solutions (Physical)", marks: 7 },
        { unit: "Electrochemistry (Physical)", marks: 9 },
        { unit: "Chemical Kinetics (Physical)", marks: 7 },
        { unit: "The d- and f-Block Elements (Inorganic)", marks: 7 },
        { unit: "Coordination Compounds (Inorganic)", marks: 7 },
        { unit: "Haloalkanes & Haloarenes (Organic)", marks: 6 },
        { unit: "Alcohols, Phenols & Ethers (Organic)", marks: 6 },
        { unit: "Aldehydes, Ketones & Carboxylic Acids (Organic)", marks: 8 },
        { unit: "Amines (Organic)", marks: 6 },
        { unit: "Biomolecules (Organic)", marks: 7 }
      ],
      samplePaperSections: [
        { section: "A", questions: "Q1–Q16", type: "MCQs & Assertion-Reason", marksEach: 1, total: 16, choices: "All compulsory" },
        { section: "B", questions: "Q17–Q21", type: "Very Short Answer (VSA)", marksEach: 2, total: 10, choices: "Internal choice (~33%)" },
        { section: "C", questions: "Q22–Q28", type: "Short Answer (SA)", marksEach: 3, total: 21, choices: "Internal choice (~33%)" },
        { section: "D", questions: "Q29–Q30", type: "Case / Source-Based", marksEach: 4, total: 8, choices: "Sub-part choices" },
        { section: "E", questions: "Q31–Q33", type: "Long Answer (LA)", marksEach: 5, total: 15, choices: "Internal choice in all 3 Qs" }
      ],
      practicalBreakdown: [
        "Volumetric Analysis (Titration): 8 Marks",
        "Salt Analysis (Qualitative): 8 Marks",
        "Content-Based Experiment: 4 Marks",
        "Class Record & Viva Voce: 4 Marks",
        "Investigatory Project: 6 Marks"
      ],
      examRules: [
        "Branch split: Physical 23M · Inorganic 14M · Organic 33M (nearly half the paper is Organic!).",
        "Six chapters permanently deleted: Solid State, Surface Chemistry, Metallurgy, p-Block, Polymers, Chemistry in Everyday Life.",
        "Calculators not allowed; log tables provided for Nernst & Arrhenius/first-order numericals.",
        "Balance equations, specify reagents/conditions on reaction arrows, and write IUPAC names accurately."
      ],
      aiGradingHint: "Check balanced equations, catalysts/reagents/temperatures on organic arrows, exact IUPAC naming, units (S cm² mol⁻¹, s⁻¹, mol L⁻¹), and clear distinguishing test observations."
    },
    english: {
      code: "301",
      theory: 80,
      internal: 20,
      duration: "3 Hours",
      totalQuestions: 13,
      unitWeights: [
        { unit: "Section A: Unseen Passage 1 (Factual/Descriptive/Literary)", marks: 12 },
        { unit: "Section A: Unseen Case-Based Passage (Data/Charts)", marks: 10 },
        { unit: "Section B: Notice (4M) + Invitation/Reply (4M)", marks: 8 },
        { unit: "Section B: Letter (5M) + Article/Report (5M)", marks: 10 },
        { unit: "Section C: RTC Extracts (Flamingo Poetry 6M + Prose 6M + Vistas 4M)", marks: 16 },
        { unit: "Section C: Short Answers (5×2M Flamingo + 2×2M Vistas)", marks: 14 },
        { unit: "Section C: Long Answers (1×5M Flamingo + 1×5M Vistas)", marks: 10 }
      ],
      samplePaperSections: [
        { section: "A", questions: "Q1–Q2", type: "Reading Comprehension (700–750 words)", marksEach: null, total: 22, choices: "MCQs, objective & short answers" },
        { section: "B", questions: "Q3–Q6", type: "Creative Writing (Notice, Invite, Letter, Article/Report)", marksEach: null, total: 18, choices: "Internal choice in every task" },
        { section: "C", questions: "Q7–Q9", type: "Reference to Context (RTC) Extracts", marksEach: null, total: 16, choices: "1 out of 2 extracts each" },
        { section: "C", questions: "Q10–Q11", type: "Short Answers (40–50 words)", marksEach: 2, total: 14, choices: "5/6 Flamingo, 2/3 Vistas" },
        { section: "C", questions: "Q12–Q13", type: "Long Extrapolation Answers (120–150 words)", marksEach: 5, total: 10, choices: "1/2 Flamingo, 1/2 Vistas" }
      ],
      practicalBreakdown: [
        "Assessment of Listening Skills (ALS): 5 Marks",
        "Assessment of Speaking Skills (ALS): 5 Marks",
        "Project Work (File + Research + Viva): 10 Marks"
      ],
      examRules: [
        "Literature carries 40/80 marks — exact 100% alignment with this site's 40-mark chapter tests!",
        "Stick strictly to word limits: 40–50 words for 2-mark answers; 120–150 words for 5-mark answers.",
        "CBSE rewards analytical inference, textual references, character names, and poetic devices over plot summaries.",
        "This website covers all 19 rationalized chapters: 8 Flamingo Prose + 5 Poems + 6 Vistas."
      ],
      aiGradingHint: "Grade English Literature on Content + Expression + Coherence + Textual Accuracy. Check word-limit adherence, named character/event accuracy, poetic devices, and formal tone (especially in diary/speech/letter prompts)."
    },
    physical_edu: {
      code: "048",
      theory: 70,
      internal: 30,
      duration: "3 Hours",
      totalQuestions: 37,
      unitWeights: [
        { unit: "Unit 1: Management of Sporting Events", marks: 5 },
        { unit: "Unit 2: Children and Women in Sports", marks: 7 },
        { unit: "Unit 3: Yoga as Preventive Measure for Lifestyle Disease", marks: 6 },
        { unit: "Unit 4: Physical Education & Sports for CWSN", marks: 4 },
        { unit: "Unit 5: Sports & Nutrition", marks: 7 },
        { unit: "Unit 6: Test and Measurement in Sports", marks: 8 },
        { unit: "Unit 7: Physiology & Injuries in Sport", marks: 4 },
        { unit: "Unit 8: Biomechanics and Sports", marks: 10 },
        { unit: "Unit 9: Psychology and Sports", marks: 7 },
        { unit: "Unit 10: Training in Sports", marks: 9 }
      ],
      samplePaperSections: [
        { section: "A", questions: "Q1–Q18", type: "MCQs, Assertion-Reason & Match-the-Following", marksEach: 1, total: 18, choices: "All compulsory" },
        { section: "B", questions: "Q19–Q24", type: "Very Short Answer (60–90 words)", marksEach: 2, total: 10, choices: "Attempt any 5 of 6" },
        { section: "C", questions: "Q25–Q30", type: "Short Answer (100–150 words)", marksEach: 3, total: 15, choices: "Attempt any 5 of 6" },
        { section: "D", questions: "Q31–Q33", type: "Case-Study Based (sub-parts)", marksEach: 4, total: 12, choices: "All compulsory (sub-part choice)" },
        { section: "E", questions: "Q34–Q37", type: "Long Answer (200–300 words)", marksEach: 5, total: 15, choices: "Attempt any 3 of 4" }
      ],
      practicalBreakdown: [
        "Physical Fitness Test (SAI Khelo India): 6 Marks",
        "Proficiency in Games & Sports (chosen sport): 7 Marks",
        "Yogic Practices: 7 Marks",
        "Record File / Practical Notebook: 5 Marks",
        "Viva Voce: 5 Marks"
      ],
      examRules: [
        "Biomechanics (Unit 8), Training (Unit 10), and Test & Measurement (Unit 6) carry the highest marks.",
        "Use structured bullet points, bold headings, and flowcharts/fixtures for 3M and 5M answers.",
        "Always check knockout bye formulas (Next power of 2 − N), upper/lower half splits, and contraindications for Yoga asanas.",
        "Note: Official unit marks above sum to 67M + 3M flexible/VI-adjusted allocation in the 70M board paper."
      ],
      aiGradingHint: "Check exact fixture calculations (matches, byes, rounds, upper/lower halves), exact Yoga asana names + benefits + contraindications, correct test battery items (Rikli-Jones, SAI Khelo India, Harvard Step), and word-limit / point-wise presentation."
    },
    ip: {
      code: "065",
      theory: 70,
      internal: 30,
      duration: "3 Hours",
      totalQuestions: 37,
      unitWeights: [
        { unit: "Unit 1: Data Handling (Pandas I & II + Matplotlib)", marks: 25 },
        { unit: "Unit 2: Database Query using SQL", marks: 25 },
        { unit: "Unit 3: Introduction to Computer Networks", marks: 10 },
        { unit: "Unit 4: Societal Impacts", marks: 10 }
      ],
      samplePaperSections: [
        { section: "A", questions: "Q1–Q21", type: "MCQs, Fill-ups, True/False & Assertion-Reason", marksEach: 1, total: 21, choices: "All compulsory" },
        { section: "B", questions: "Q22–Q28", type: "Short Answer Type I (Python/SQL/Concepts)", marksEach: 2, total: 14, choices: "Internal choices provided" },
        { section: "C", questions: "Q29–Q32", type: "Short Answer Type II (Output/Queries)", marksEach: 3, total: 12, choices: "Internal choices provided" },
        { section: "D", questions: "Q33–Q34", type: "Case-Based / DataFrame / SQL Study", marksEach: 4, total: 8, choices: "Sub-part choices" },
        { section: "E", questions: "Q35–Q37", type: "Long Answer (Network Layout, SQL, Matplotlib)", marksEach: 5, total: 15, choices: "Internal choices provided" }
      ],
      practicalBreakdown: [
        "Python Programming (Pandas & Matplotlib): 15 Marks",
        "SQL Queries Execution: 5 Marks",
        "Practical File & Project Report (incl. Ch 7): 5 Marks",
        "Viva Voce: 5 Marks"
      ],
      examRules: [
        "Pandas + Matplotlib (25M) and SQL (25M) make up 71% of the entire IP board exam!",
        "CBSE MCQ Rule: Always write BOTH the option letter AND the matching answer text.",
        "Pay close attention to case sensitivity in Python/Pandas (`loc` vs `iloc`, `plt.xlabel`, quotes, indentation) and SQL (`GROUP BY`, `HAVING`, `COUNT(*)` vs `COUNT(col)` with NULLs).",
        "Chapter 7 (Project Based Learning) is assessed in the 30-mark Practical component."
      ],
      aiGradingHint: "Check exact Python/Pandas/Matplotlib syntax (case sensitivity, brackets, indentation, imports, plt.show/legend/labels) and exact MySQL syntax (quotes around strings/dates, HAVING vs WHERE, NULL handling, semicolons)."
    }
  }
};
