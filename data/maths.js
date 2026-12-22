window.BOARDPREP_REGISTER_SUBJECT("maths", [
  {
    "id": "maths-ch01",
    "number": 1,
    "name": "Relations and Functions",
    "unit": "Unit I: Relations and Functions",
    "book": "NCERT Part I",
    "weightage": 5,
    "keyTopics": [
      "Reflexive, Symmetric & Transitive Relations",
      "Equivalence Relations & Equivalence Classes",
      "One-One (Injective) & Onto (Surjective) Functions",
      "Bijective Functions & Counting"
    ],
    "deletedTopics": [
      "Composite functions (f∘g)",
      "Inverse of a function (f⁻¹)",
      "Binary operations"
    ],
    "tests": [
      {
        "id": "maths-ch01-t1",
        "title": "Foundation — Core Concepts & Definitions",
        "level": 1,
        "levelLabel": "Foundation",
        "durationMins": 60,
        "sourceTag": "NCERT Direct & Core (2026-27)",
        "totalMarks": 40,
        "questions": [
          {
            "id": "q1",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Types of Relations",
            "question": "Let A = {1, 2, 3}. The relation R = {(1, 1), (2, 2), (3, 3), (1, 2)} on A is:",
            "options": [
              "Reflexive and transitive, not symmetric",
              "Symmetric only",
              "Equivalence relation",
              "Transitive only"
            ],
            "answerIndex": 0,
            "rubric": "All (a,a) ∈ R so reflexive. Only non-diagonal pair is (1,2) so vacuously transitive. (2,1) ∉ R so not symmetric."
          },
          {
            "id": "q2",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Equivalence Relation",
            "question": "A relation R on a non-empty set A is called an equivalence relation if it is:",
            "options": [
              "Reflexive and symmetric",
              "Symmetric and transitive",
              "Reflexive, symmetric and transitive",
              "Reflexive and transitive only"
            ],
            "answerIndex": 2,
            "rubric": "By definition, an equivalence relation is reflexive, symmetric, and transitive."
          },
          {
            "id": "q3",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Number of Relations",
            "question": "If set A has 3 elements, the total number of relations from A to A is:",
            "options": [
              "9",
              "6",
              "2⁹",
              "2³"
            ],
            "answerIndex": 2,
            "rubric": "Number of relations on A = 2^(n²) = 2^(3²) = 2⁹ = 512."
          },
          {
            "id": "q4",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "One-One Function",
            "question": "The function f : ℝ → ℝ defined by f(x) = 3x + 5 is:",
            "options": [
              "Neither one-one nor onto",
              "One-one but not onto",
              "Onto but not one-one",
              "Both one-one and onto"
            ],
            "answerIndex": 3,
            "rubric": "Linear function with non-zero slope 3 is strictly increasing (one-one) and covers all of ℝ (onto)."
          },
          {
            "id": "q5",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Empty Relation",
            "question": "Let R = {(a, b) : a − b = 10} on the set A = {1, 2, 3, 4}. Then R is:",
            "options": [
              "Universal relation",
              "Empty relation",
              "Identity relation",
              "Reflexive relation"
            ],
            "answerIndex": 1,
            "rubric": "No pair (a, b) in A×A satisfies a − b = 10, so R = ∅ (empty relation)."
          },
          {
            "id": "q6",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Reflexive Relation Count",
            "question": "The number of reflexive relations on a set with 2 elements is:",
            "options": [
              "2",
              "4",
              "8",
              "16"
            ],
            "answerIndex": 1,
            "rubric": "Number of reflexive relations on n elements is 2^(n² − n) = 2^(4 − 2) = 2² = 4."
          },
          {
            "id": "q7",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Identity Relation",
            "question": "On A = {1, 2, 3}, the smallest equivalence relation is:",
            "options": [
              "{(1,1), (2,2), (3,3)}",
              "A × A",
              "∅",
              "{(1,2), (2,1)}"
            ],
            "answerIndex": 0,
            "rubric": "The identity relation I_A = {(1,1), (2,2), (3,3)} is reflexive, symmetric, transitive and minimal."
          },
          {
            "id": "q8",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Injective Function",
            "question": "Let f : ℕ → ℕ be defined by f(x) = x². Then f is:",
            "options": [
              "Bijective",
              "Onto but not one-one",
              "One-one but not onto",
              "Neither one-one nor onto"
            ],
            "answerIndex": 2,
            "rubric": "On ℕ, x₁² = x₂² ⇒ x₁ = x₂ (one-one), but 2 has no pre-image in ℕ (not onto)."
          },
          {
            "id": "q9",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Modulus Function",
            "question": "The function f : ℝ → ℝ given by f(x) = |x| is:",
            "options": [
              "One-one and onto",
              "One-one only",
              "Onto only",
              "Neither one-one nor onto"
            ],
            "answerIndex": 3,
            "rubric": "f(−1) = f(1) = 1 (not one-one), and negative reals have no pre-image (not onto)."
          },
          {
            "id": "q10",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Number of Bijections",
            "question": "If n(A) = 4, the number of bijective functions from A to A is:",
            "options": [
              "4",
              "16",
              "24",
              "256"
            ],
            "answerIndex": 2,
            "rubric": "Number of bijections from a finite set of size n to itself is n! = 4! = 24."
          },
          {
            "id": "q11",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Equivalence Class",
            "question": "Let R = {(a, b) ∈ ℤ×ℤ : 2 divides (a − b)}. The equivalence class [1] is:",
            "options": [
              "Set of all even integers",
              "Set of all odd integers",
              "{1}",
              "ℤ"
            ],
            "answerIndex": 1,
            "rubric": "[1] = {a ∈ ℤ : 2 | (a − 1)} = {..., −3, −1, 1, 3, 5, ...}, the set of all odd integers."
          },
          {
            "id": "q12",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Symmetric Relation",
            "question": "Let A = {a, b, c}. Which relation is symmetric but NOT reflexive?",
            "options": [
              "{(a,a), (b,b), (c,c)}",
              "{(a,b), (b,a)}",
              "{(a,b), (b,c), (a,c)}",
              "{(a,a), (b,b), (c,c), (a,b), (b,a)}"
            ],
            "answerIndex": 1,
            "rubric": "{(a,b), (b,a)} satisfies (x,y)∈R ⇒ (y,x)∈R, but lacks (a,a), (b,b), (c,c)."
          },
          {
            "id": "q13",
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Assertion-Reason",
            "question": "Assertion (A): The function f : ℝ → ℝ given by f(x) = x³ is bijective.\nReason (R): Every odd-degree polynomial function with domain ℝ and codomain ℝ is both one-one and onto.",
            "options": [
              "Both Assertion (A) and Reason (R) are true and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true but Reason (R) is false.",
              "Assertion (A) is false but Reason (R) is true."
            ],
            "answerIndex": 2,
            "rubric": "f(x) = x³ is strictly increasing and range = ℝ, so (A) is true. However, (R) is false: e.g., g(x) = x³ − x is odd-degree polynomial with g(0)=g(1)=g(−1)=0, not one-one."
          },
          {
            "id": "q14",
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Assertion-Reason",
            "question": "Assertion (A): The relation R = {(a, b) : a ≤ b} on ℝ is reflexive and transitive.\nReason (R): For all real numbers a, b, c: a ≤ a, and if a ≤ b and b ≤ c then a ≤ c.",
            "options": [
              "Both Assertion (A) and Reason (R) are true and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true but Reason (R) is false.",
              "Assertion (A) is false but Reason (R) is true."
            ],
            "answerIndex": 0,
            "rubric": "Both (A) and (R) are true, and (R) correctly explains why R is reflexive and transitive (though not symmetric)."
          },
          {
            "id": "q15",
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Assertion-Reason",
            "question": "Assertion (A): There are 9 injective functions from a set of 3 elements to a set of 2 elements.\nReason (R): For an injective function f : A → B to exist, we must have n(A) ≤ n(B).",
            "options": [
              "Both Assertion (A) and Reason (R) are true and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true but Reason (R) is false.",
              "Assertion (A) is false but Reason (R) is true."
            ],
            "answerIndex": 3,
            "rubric": "Since 3 > 2, by Pigeonhole Principle there are 0 injective functions, so (A) is false and (R) is true."
          },
          {
            "id": "q16",
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Equivalence Check",
            "question": "Show that the relation R on ℝ defined by R = {(a, b) : a ≤ b²} is neither reflexive nor symmetric.",
            "hint": "Find simple numerical counterexamples for each property.",
            "rubric": "1M valid counterexample for not reflexive + 1M valid counterexample for not symmetric.",
            "modelAnswer": "Not reflexive: Take a = 1/2. Then a² = 1/4, and 1/2 ≤ 1/4 is false. Hence (1/2, 1/2) ∉ R.\nNot symmetric: Take (1, 2). Since 1 ≤ 2² = 4, (1, 2) ∈ R. But 2 ≤ 1² = 1 is false, so (2, 1) ∉ R.\nTherefore, R is neither reflexive nor symmetric."
          },
          {
            "id": "q17",
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "One-One & Onto",
            "question": "Check the injectivity and surjectivity of f : ℤ → ℤ given by f(x) = x³.",
            "hint": "Check f(x₁) = f(x₂) and test whether y = 2 has an integer pre-image.",
            "rubric": "1M proving one-one + 1M disproving onto with counterexample.",
            "modelAnswer": "Injectivity: Let f(x₁) = f(x₂) ⇒ x₁³ = x₂³ ⇒ x₁ = x₂ (since cube root is unique on ℝ). So f is one-one.\nSurjectivity: Take y = 2 ∈ ℤ. If x³ = 2, then x = 2^(1/3) ∉ ℤ. So 2 has no pre-image in ℤ. Thus f is not onto."
          },
          {
            "id": "q18",
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Adding Pairs for Equivalence",
            "question": "Let A = {1, 2, 3} and R = {(1, 1), (2, 2), (3, 3), (1, 2), (2, 3)}. Write the smallest set of ordered pairs to be added to R to make it an equivalence relation.",
            "hint": "Enforce symmetry and transitivity step by step.",
            "rubric": "1M identifying missing symmetric pairs + 1M identifying transitive closure pairs.",
            "modelAnswer": "R is already reflexive.\nFor symmetry, add (2, 1) and (3, 2).\nFor transitivity: (1, 2) and (2, 3) require (1, 3), and then symmetry requires (3, 1).\nHence the smallest set of pairs to add is {(2, 1), (3, 2), (1, 3), (3, 1)}, giving the universal relation A × A."
          },
          {
            "id": "q19",
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Equivalence Relation",
            "question": "Let T be the set of all triangles in a plane, and R = {(T₁, T₂) : T₁ is congruent to T₂}. Prove that R is an equivalence relation.",
            "hint": "Verify reflexivity, symmetry, and transitivity of triangle congruence.",
            "rubric": "1M each for reflexive, symmetric, transitive proof.",
            "modelAnswer": "1. Reflexive: Every triangle T₁ is congruent to itself (T₁ ≅ T₁), so (T₁, T₁) ∈ R.\n2. Symmetric: If (T₁, T₂) ∈ R, then T₁ ≅ T₂ ⇒ T₂ ≅ T₁, so (T₂, T₁) ∈ R.\n3. Transitive: If (T₁, T₂) ∈ R and (T₂, T₃) ∈ R, then T₁ ≅ T₂ and T₂ ≅ T₃ ⇒ T₁ ≅ T₃, so (T₁, T₃) ∈ R.\nSince R is reflexive, symmetric, and transitive, R is an equivalence relation."
          },
          {
            "id": "q20",
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Bijectivity Proof",
            "question": "Show that the function f : ℝ − {3} → ℝ − {1} defined by f(x) = (x − 2)/(x − 3) is both one-one and onto.",
            "hint": "Cross-multiply f(x₁) = f(x₂) for injectivity; solve y = (x−2)/(x−3) for x.",
            "rubric": "1.5M injectivity + 1.5M surjectivity with domain check.",
            "modelAnswer": "One-one: Let f(x₁) = f(x₂).\n(x₁ − 2)/(x₁ − 3) = (x₂ − 2)/(x₂ − 3)\n⇒ x₁x₂ − 3x₁ − 2x₂ + 6 = x₁x₂ − 3x₂ − 2x₁ + 6\n⇒ −x₁ = −x₂ ⇒ x₁ = x₂. Thus f is one-one.\nOnto: Let y ∈ ℝ − {1} and y = (x − 2)/(x − 3).\n⇒ xy − 3y = x − 2 ⇒ x(y − 1) = 3y − 2 ⇒ x = (3y − 2)/(y − 1).\nSince y ≠ 1, x is real. Also x ≠ 3 (since 3y − 2 = 3y − 3 gives −2 = −3, impossible).\nCheck: f(x) = [(3y−2)/(y−1) − 2] / [(3y−2)/(y−1) − 3] = y/1 = y. Hence f is onto."
          },
          {
            "id": "q21",
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Equivalence Classes",
            "question": "Show that R = {(a, b) ∈ ℤ × ℤ : a − b is a multiple of 3} is an equivalence relation. Also find the equivalence class [0].",
            "hint": "Use a − a = 0 = 3·0, −(a − b), and (a − b) + (b − c).",
            "rubric": "0.5M reflexive + 0.5M symmetric + 1M transitive + 1M equivalence class [0].",
            "modelAnswer": "1. Reflexive: a − a = 0 = 3(0), a multiple of 3 ⇒ (a, a) ∈ R.\n2. Symmetric: If (a, b) ∈ R, a − b = 3k (k ∈ ℤ) ⇒ b − a = 3(−k) ⇒ (b, a) ∈ R.\n3. Transitive: If a − b = 3k₁ and b − c = 3k₂, adding gives a − c = 3(k₁ + k₂) ⇒ (a, c) ∈ R.\nHence R is an equivalence relation.\nEquivalence class [0] = {a ∈ ℤ : 3 divides a} = {..., −6, −3, 0, 3, 6, ...}."
          },
          {
            "id": "q22",
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "Equivalence on A×A",
            "question": "Let N be the set of natural numbers and R be a relation on N × N defined by (a, b) R (c, d) ⇔ a + d = b + c. Prove that R is an equivalence relation and find the equivalence class [(2, 5)].",
            "hint": "Check (a,b)R(a,b), swap sides for symmetry, add two equations for transitivity.",
            "rubric": "1M reflexive + 1M symmetric + 1.5M transitive + 1.5M class [(2, 5)].",
            "modelAnswer": "1. Reflexive: For any (a, b) ∈ N × N, a + b = b + a (commutativity of addition) ⇒ (a, b) R (a, b).\n2. Symmetric: Let (a, b) R (c, d) ⇒ a + d = b + c ⇒ c + b = d + a ⇒ (c, d) R (a, b).\n3. Transitive: Let (a, b) R (c, d) and (c, d) R (e, f).\nThen a + d = b + c and c + f = d + e.\nAdding both: a + d + c + f = b + c + d + e.\nCancelling c + d: a + f = b + e ⇒ (a, b) R (e, f).\nThus R is an equivalence relation.\nEquivalence class [(2, 5)] = {(a, b) ∈ N × N : a + 5 = b + 2} = {(a, b) ∈ N × N : b − a = 3} = {(1, 4), (2, 5), (3, 6), (4, 7), ...}."
          },
          {
            "id": "q23",
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "Piecewise Function Bijectivity",
            "question": "Let f : ℕ → ℕ be defined by f(n) = (n + 1)/2 if n is odd, and f(n) = n/2 if n is even. Check whether f is one-one and onto. Justify your answer completely. Also determine the number of elements in {n ∈ ℕ : f(n) = 10}.",
            "hint": "Evaluate f(1) and f(2) for injectivity; show every k ∈ ℕ has pre-images 2k and 2k−1.",
            "rubric": "1.5M disproving one-one + 2.5M proving onto (all cases) + 1M finding pre-images of 10.",
            "modelAnswer": "One-one check:\nf(1) = (1 + 1)/2 = 1 and f(2) = 2/2 = 1.\nSince f(1) = f(2) = 1 but 1 ≠ 2, f is NOT one-one.\n\nOnto check:\nLet y be any arbitrary element in codomain ℕ.\nCase 1: Take x = 2y ∈ ℕ (which is even). Then f(2y) = (2y)/2 = y.\nCase 2: Also for x = 2y − 1 ∈ ℕ (which is odd), f(2y − 1) = (2y − 1 + 1)/2 = y.\nSince every y ∈ ℕ has at least one pre-image in ℕ, f is ONTO.\n\nPre-images of 10: f(n) = 10 ⇒ n = 19 (odd) or n = 20 (even). So there are 2 elements: {19, 20}."
          }
        ]
      },
      {
        "id": "maths-ch01-t2",
        "title": "Board Standard — Exemplar & Board Standard",
        "level": 2,
        "levelLabel": "Board Standard",
        "durationMins": 75,
        "sourceTag": "Exemplar & Sample Paper 2026-27",
        "totalMarks": 40,
        "questions": [
          {
            "id": "q1",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Relation Count",
            "question": "Let A = {1, 2, 3}. The number of equivalence relations containing (1, 2) is:",
            "options": [
              "1",
              "2",
              "3",
              "4"
            ],
            "answerIndex": 1,
            "rubric": "With (1,2), symmetry requires (2,1) and reflexivity requires (1,1),(2,2),(3,3). Either we stop there (1) or include all remaining pairs giving A×A (2). Total = 2."
          },
          {
            "id": "q2",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Symmetric Relations Count",
            "question": "The total number of symmetric relations on a set with 3 elements is:",
            "options": [
              "2³",
              "2⁶",
              "2⁹",
              "6"
            ],
            "answerIndex": 1,
            "rubric": "Formula: 2^(n(n+1)/2) = 2^(3×4/2) = 2⁶ = 64."
          },
          {
            "id": "q3",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Range of Signum/Mod",
            "question": "Let f : ℝ → ℝ be f(x) = x/(1 + |x|). The range of f is:",
            "options": [
              "[−1, 1]",
              "(−1, 1)",
              "ℝ",
              "[0, 1)"
            ],
            "answerIndex": 1,
            "rubric": "|x/(1+|x|)| < 1 always, and approaches ±1 as x → ±∞; hence range = (−1, 1)."
          },
          {
            "id": "q4",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Equivalence Relation Check",
            "question": "Let R = {(a, b) : |a − b| is even} on A = {1, 2, 3, 4, 5}. The equivalence class [2] is:",
            "options": [
              "{2}",
              "{1, 3, 5}",
              "{2, 4}",
              "{1, 2, 3, 4, 5}"
            ],
            "answerIndex": 2,
            "rubric": "a ∈ [2] means |a − 2| is even, so a must be even: {2, 4}."
          },
          {
            "id": "q5",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Function Counting",
            "question": "If n(A) = 2 and n(B) = 4, the number of one-one functions from A to B is:",
            "options": [
              "6",
              "8",
              "12",
              "16"
            ],
            "answerIndex": 2,
            "rubric": "P(4, 2) = 4 × 3 = 12."
          },
          {
            "id": "q6",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Onto Function Count",
            "question": "If A = {1, 2, 3} and B = {a, b}, the number of onto functions from A to B is:",
            "options": [
              "6",
              "8",
              "4",
              "2"
            ],
            "answerIndex": 0,
            "rubric": "Total functions = 2³ = 8. Subtract 2 constant functions ⇒ 8 − 2 = 6."
          },
          {
            "id": "q7",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Greatest Integer Function",
            "question": "The function f : ℝ → ℝ defined by f(x) = [x] (greatest integer ≤ x) is:",
            "options": [
              "One-one only",
              "Onto only",
              "Bijective",
              "Neither one-one nor onto"
            ],
            "answerIndex": 3,
            "rubric": "f(1.2) = f(1.9) = 1 (not one-one); range is ℤ ≠ ℝ (not onto)."
          },
          {
            "id": "q8",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Domain/Codomain Impact",
            "question": "Let f : ℝ → [0, ∞) be defined by f(x) = x². Then f is:",
            "options": [
              "One-one and onto",
              "Onto but not one-one",
              "One-one but not onto",
              "Neither one-one nor onto"
            ],
            "answerIndex": 1,
            "rubric": "f(−2) = f(2) = 4 (not one-one), and every y ≥ 0 has pre-image √y (onto)."
          },
          {
            "id": "q9",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Transitivity Trap",
            "question": "On A = {1, 2, 3}, the relation R = {(1, 2), (2, 1)} is:",
            "options": [
              "Reflexive and symmetric",
              "Symmetric and transitive",
              "Symmetric only",
              "Equivalence"
            ],
            "answerIndex": 2,
            "rubric": "(1,2),(2,1)∈R requires (1,1) for transitivity, which is missing. So symmetric only."
          },
          {
            "id": "q10",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Partition to Equivalence",
            "question": "A partition of set A = {1, 2, 3, 4} into disjoint subsets {1, 2} and {3, 4} generates an equivalence relation with how many ordered pairs?",
            "options": [
              "4",
              "6",
              "8",
              "16"
            ],
            "answerIndex": 2,
            "rubric": "Pairs = 2² + 2² = 4 + 4 = 8 ordered pairs."
          },
          {
            "id": "q11",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Bijection Identification",
            "question": "Which of the following functions f : ℝ → ℝ is a bijection?",
            "options": [
              "f(x) = x² + 1",
              "f(x) = cos x",
              "f(x) = 2x³ − 1",
              "f(x) = e^x"
            ],
            "answerIndex": 2,
            "rubric": "2x³ − 1 is strictly increasing with range ℝ. Others fail injectivity or surjectivity."
          },
          {
            "id": "q12",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Strict Order Relation",
            "question": "The relation R = {(a, b) ∈ ℝ × ℝ : a < b} is:",
            "options": [
              "Reflexive only",
              "Symmetric only",
              "Transitive only",
              "Equivalence"
            ],
            "answerIndex": 2,
            "rubric": "a < a is false (not reflexive); a < b ⇏ b < a (not symmetric); a < b and b < c ⇒ a < c (transitive)."
          },
          {
            "id": "q13",
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Assertion-Reason",
            "question": "Assertion (A): The maximum number of equivalence relations on the set A = {1, 2, 3} is 5.\nReason (R): The number of equivalence relations on a set of n elements equals the number of partitions of that set (Bell number B_n).",
            "options": [
              "Both Assertion (A) and Reason (R) are true and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true but Reason (R) is false.",
              "Assertion (A) is false but Reason (R) is true."
            ],
            "answerIndex": 0,
            "rubric": "Partitions of 3 elements: 1+1+1 (1), 2+1 (3), 3 (1) ⇒ total 5. Both true and R explains A."
          },
          {
            "id": "q14",
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Assertion-Reason",
            "question": "Assertion (A): The relation R = {(a, b) : 1 + ab > 0} on ℝ is reflexive and symmetric.\nReason (R): For all a ∈ ℝ, 1 + a² > 0, and ab = ba.",
            "options": [
              "Both Assertion (A) and Reason (R) are true and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true but Reason (R) is false.",
              "Assertion (A) is false but Reason (R) is true."
            ],
            "answerIndex": 0,
            "rubric": "Both (A) and (R) are true and (R) correctly explains why R is reflexive and symmetric (though not transitive)."
          },
          {
            "id": "q15",
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Assertion-Reason",
            "question": "Assertion (A): If R₁ and R₂ are two equivalence relations on a set A, then R₁ ∪ R₂ is always an equivalence relation.\nReason (R): The intersection R₁ ∩ R₂ of two equivalence relations on A is always an equivalence relation.",
            "options": [
              "Both Assertion (A) and Reason (R) are true and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true but Reason (R) is false.",
              "Assertion (A) is false but Reason (R) is true."
            ],
            "answerIndex": 3,
            "rubric": "R₁ ∪ R₂ need not be transitive (e.g. R₁={(1,2),(2,1)}∪I and R₂={(2,3),(3,2)}∪I lack (1,3)), so (A) is false. The intersection of two equivalence relations is always reflexive, symmetric, and transitive, so (R) is true."
          },
          {
            "id": "q16",
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Transitivity Counterexample",
            "question": "Show that the relation R on ℝ defined by R = {(a, b) : 1 + ab > 0} is NOT transitive.",
            "hint": "Pick a, b, c such that 1 + ab > 0 and 1 + bc > 0, but ac ≤ −1.",
            "rubric": "1M valid triple (a,b,c) + 1M verification of all three inequalities.",
            "modelAnswer": "Take a = 1, b = −1/2, c = −2.\n1 + ab = 1 + (1)(−1/2) = 1/2 > 0 ⇒ (1, −1/2) ∈ R.\n1 + bc = 1 + (−1/2)(−2) = 2 > 0 ⇒ (−1/2, −2) ∈ R.\nHowever, 1 + ac = 1 + (1)(−2) = −1 ≤ 0 ⇒ (1, −2) ∉ R.\nHence R is not transitive."
          },
          {
            "id": "q17",
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Equivalence Class Analysis",
            "question": "If A = {1, 2, 3, ..., 12} and R = {(a, b) : |a − b| is a multiple of 4}, find the equivalence class [1] and the set of all elements related to 3.",
            "hint": "Check values of a ∈ A with a ≡ 1 (mod 4) and a ≡ 3 (mod 4).",
            "rubric": "1M for [1] + 1M for [3].",
            "modelAnswer": "[1] = {a ∈ A : |a − 1| is divisible by 4} = {1, 5, 9}.\nElements related to 3 form [3] = {a ∈ A : |a − 3| is divisible by 4} = {3, 7, 11}."
          },
          {
            "id": "q18",
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Injectivity with Derivative",
            "question": "Let f : ℝ → ℝ be defined by f(x) = x³ + 3x + 7. Prove that f is one-one.",
            "hint": "Use the derivative f'(x) or algebraic factorization of f(x₁) − f(x₂).",
            "rubric": "1M correct method + 1M valid positivity argument.",
            "modelAnswer": "f'(x) = 3x² + 3 = 3(x² + 1) > 0 for all x ∈ ℝ.\nSince f'(x) > 0 everywhere on ℝ, f is strictly increasing on ℝ.\nTherefore, for x₁ ≠ x₂, f(x₁) ≠ f(x₂). Hence f is one-one."
          },
          {
            "id": "q19",
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Rational Function Injectivity & Surjectivity",
            "question": "Let f : ℝ → (−1, 1) be defined by f(x) = x/(1 + |x|). Show that f is one-one and onto.",
            "hint": "Consider cases x₁, x₂ ≥ 0; x₁, x₂ < 0; and opposite signs.",
            "rubric": "1.5M proving one-one across all sign cases + 1.5M proving onto.",
            "modelAnswer": "One-one: Notice f(x) ≥ 0 if x ≥ 0 and f(x) < 0 if x < 0, so f(x₁)=f(x₂) forces same sign.\n• If x₁, x₂ ≥ 0: x₁/(1+x₁) = x₂/(1+x₂) ⇒ x₁ + x₁x₂ = x₂ + x₁x₂ ⇒ x₁ = x₂.\n• If x₁, x₂ < 0: x₁/(1−x₁) = x₂/(1−x₂) ⇒ x₁ − x₁x₂ = x₂ − x₁x₂ ⇒ x₁ = x₂.\nHence f is one-one.\n\nOnto: Let y ∈ (−1, 1).\n• If 0 ≤ y < 1, choose x = y/(1 − y) ≥ 0. Then f(x) = [y/(1−y)] / [1 + y/(1−y)] = y.\n• If −1 < y < 0, choose x = y/(1 + y) < 0. Then |x| = −y/(1+y), so f(x) = [y/(1+y)] / [1 − y/(1+y)] = y.\nHence f is onto."
          },
          {
            "id": "q20",
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Equivalence Relation (Lines)",
            "question": "Let L be the set of all lines in the XY-plane and R = {(L₁, L₂) : L₁ is parallel to L₂}. Show that R is an equivalence relation. Find the set of all lines related to the line y = 2x + 4.",
            "hint": "Use slope equality or definition of parallel lines (including coinciding lines).",
            "rubric": "0.5M reflexive + 0.5M symmetric + 1M transitive + 1M family of lines.",
            "modelAnswer": "1. Reflexive: Every line L₁ is parallel to itself ⇒ (L₁, L₁) ∈ R.\n2. Symmetric: If L₁ ∥ L₂, then L₂ ∥ L₁ ⇒ (L₂, L₁) ∈ R.\n3. Transitive: If L₁ ∥ L₂ and L₂ ∥ L₃, then L₁ ∥ L₃ ⇒ (L₁, L₃) ∈ R.\nHence R is an equivalence relation.\nAll lines parallel to y = 2x + 4 have the same slope 2, so the equivalence class is {y = 2x + c : c ∈ ℝ}."
          },
          {
            "id": "q21",
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Quadratic Bijection on Restricted Domain",
            "question": "Consider f : [0, ∞) → [−5, ∞) defined by f(x) = 9x² + 6x − 5. Prove that f is one-one and onto.",
            "hint": "Complete the square: 9x² + 6x − 5 = (3x + 1)² − 6, and use x ≥ 0.",
            "rubric": "1M completing the square + 1M one-one + 1M onto.",
            "modelAnswer": "Rewrite f(x) = (3x + 1)² − 6, where x ≥ 0.\nOne-one: Let f(x₁) = f(x₂) ⇒ (3x₁ + 1)² = (3x₂ + 1)².\nSince x₁, x₂ ≥ 0, both 3x₁ + 1 ≥ 1 and 3x₂ + 1 ≥ 1 are positive.\nTaking positive square root: 3x₁ + 1 = 3x₂ + 1 ⇒ x₁ = x₂.\nOnto: Let y ∈ [−5, ∞). Solve (3x + 1)² − 6 = y ⇒ 3x + 1 = √(y + 6) ⇒ x = (√(y + 6) − 1)/3.\nSince y ≥ −5, y + 6 ≥ 1 ⇒ √(y + 6) ≥ 1 ⇒ x ≥ 0, so x ∈ [0, ∞) and f(x) = y.\nHence f is bijective."
          },
          {
            "id": "q22",
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "Case Study: Seating & Relations",
            "question": "A school organizes a coding camp with 5 students S = {1, 2, 3, 4, 5}. A relation R on S is defined by R = {(a, b) : a and b belong to the same team}. Suppose there are two teams: T₁ = {1, 2, 3} and T₂ = {4, 5}.\n(i) Prove that R is an equivalence relation. (2M)\n(ii) List the equivalence classes [1] and [4]. (1M)\n(iii) How many ordered pairs are there in R? (1M)\n(iv) If a new student 6 joins T₂, how many new ordered pairs are added to R? (1M)",
            "hint": "Pairs in R come from T₁×T₁ and T₂×T₂.",
            "rubric": "2M equivalence proof + 1M classes + 1M count (13) + 1M new pairs (5).",
            "modelAnswer": "(i) Reflexive: Every student a is in the same team as themselves ⇒ (a, a) ∈ R.\nSymmetric: If a and b are in the same team, then b and a are in the same team ⇒ (b, a) ∈ R.\nTransitive: If a, b are in the same team and b, c are in the same team, since teams are disjoint, a, c are in the same team ⇒ (a, c) ∈ R.\nThus R is an equivalence relation.\n(ii) [1] = {1, 2, 3} and [4] = {4, 5}.\n(iii) |R| = |T₁|² + |T₂|² = 3² + 2² = 9 + 4 = 13 ordered pairs.\n(iv) When 6 joins T₂, T₂ becomes {4, 5, 6} with size 3. New |R| = 3² + 3² = 18. Number of new pairs added = 18 − 13 = 5, namely {(4,6),(6,4),(5,6),(6,5),(6,6)}."
          },
          {
            "id": "q23",
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "HOTS Equivalence on ℝ×ℝ",
            "question": "Let A = ℝ × ℝ and R be a relation on A defined by (a, b) R (c, d) ⇔ ad = bc (where b, d ≠ 0, so restrict A = ℝ × (ℝ − {0})).\n(i) Prove that R is an equivalence relation. (3M)\n(ii) Find the equivalence class of (2, 3). (1M)\n(iii) Interpret geometrically what each equivalence class represents in the Cartesian plane. (1M)",
            "hint": "Notice ad = bc ⇔ a/b = c/d since b, d ≠ 0.",
            "rubric": "3M proof (carefully using b, d, f ≠ 0) + 1M class [(2,3)] + 1M geometric interpretation.",
            "modelAnswer": "(i) Given A = ℝ × (ℝ − {0}).\n• Reflexive: ab = ba for all (a, b) ∈ A ⇒ (a, b) R (a, b).\n• Symmetric: If (a, b) R (c, d), then ad = bc ⇒ cb = da ⇒ (c, d) R (a, b).\n• Transitive: Let (a, b) R (c, d) and (c, d) R (e, f). Then ad = bc and cf = de.\nMultiply: (ad)(cf) = (bc)(de) ⇒ (af)(cd) = (be)(cd).\nIf c ≠ 0 (since d ≠ 0), cancel cd to get af = be.\nIf c = 0: from ad = 0 and d ≠ 0, a = 0; from de = 0 and d ≠ 0, e = 0; hence af = 0 = be holds too!\nThus (a, b) R (e, f) in all cases. So R is an equivalence relation.\n(ii) [(2, 3)] = {(a, b) ∈ A : 3a = 2b} = {(2k, 3k) : k ∈ ℝ − {0}}.\n(iii) Geometrically, each equivalence class is the set of points on a straight line passing through the origin (excluding points on the x-axis), characterized by constant ratio a/b."
          }
        ]
      },
      {
        "id": "maths-ch01-t3",
        "title": "Mastery / Tough — HOTS & Competency Mastery",
        "level": 3,
        "levelLabel": "Mastery / Tough",
        "durationMins": 90,
        "sourceTag": "HOTS & Competency 2026-27",
        "totalMarks": 40,
        "questions": [
          {
            "id": "q1",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Equivalence Relation Count",
            "question": "The number of equivalence relations on {1, 2, 3, 4} in which 1 and 2 belong to the same equivalence class is:",
            "options": [
              "2",
              "4",
              "5",
              "6"
            ],
            "answerIndex": 2,
            "rubric": "Merge {1,2} into a single super-element X. Partitions of {X, 3, 4} = Bell number B₃ = 5."
          },
          {
            "id": "q2",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Onto Functions Formula",
            "question": "The number of surjective functions from a set of 4 elements to a set of 2 elements is:",
            "options": [
              "16",
              "14",
              "12",
              "8"
            ],
            "answerIndex": 1,
            "rubric": "2⁴ − 2 = 16 − 2 = 14."
          },
          {
            "id": "q3",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Cubic Injectivity",
            "question": "The function f : ℝ → ℝ defined by f(x) = x³ + kx is one-one if and only if:",
            "options": [
              "k > 0",
              "k ≥ 0",
              "k < 0",
              "k ∈ ℝ"
            ],
            "answerIndex": 1,
            "rubric": "f'(x) = 3x² + k ≥ 0 for all x ∈ ℝ ⇔ k ≥ 0 (isolated zero at x=0 still allows strict monotonicity)."
          },
          {
            "id": "q4",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Anti-symmetric / Relation Property",
            "question": "Let R = {(a, b) ∈ ℕ × ℕ : a divides b}. Which statement is TRUE?",
            "options": [
              "R is an equivalence relation",
              "R is reflexive, symmetric, not transitive",
              "R is reflexive and transitive, not symmetric",
              "R is symmetric and transitive, not reflexive"
            ],
            "answerIndex": 2,
            "rubric": "a|a (reflexive); a|b and b|c ⇒ a|c (transitive); 2|4 but 4∤2 (not symmetric)."
          },
          {
            "id": "q5",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Number of Reflexive & Symmetric",
            "question": "The number of relations on a set of n elements that are both reflexive and symmetric is:",
            "options": [
              "2^(n²)",
              "2^(n(n−1)/2)",
              "2^(n(n+1)/2)",
              "2^(n²−n)"
            ],
            "answerIndex": 1,
            "rubric": "Diagonal pairs are forced (1 choice each); off-diagonal pairs come in n(n−1)/2 symmetric pairs (2 choices each) ⇒ 2^(n(n−1)/2)."
          },
          {
            "id": "q6",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Strict Range Check",
            "question": "Let f : ℝ → ℝ be f(x) = (x² − x + 1)/(x² + x + 1). The range of f is:",
            "options": [
              "[1/3, 3]",
              "(0, 3]",
              "[1/3, ∞)",
              "ℝ"
            ],
            "answerIndex": 0,
            "rubric": "Set y = (x²−x+1)/(x²+x+1) ⇒ (y−1)x² + (y+1)x + (y−1) = 0. Discriminant ≥ 0 ⇒ (y+1)² − 4(y−1)² ≥ 0 ⇒ (3y−1)(3−y) ≥ 0 ⇒ 1/3 ≤ y ≤ 3."
          },
          {
            "id": "q7",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Trigonometric One-One",
            "question": "On which interval is f(x) = sin x + cos x one-one?",
            "options": [
              "[0, π]",
              "[−π/4, π/4]",
              "[−3π/4, π/4]",
              "[0, π/2]"
            ],
            "answerIndex": 2,
            "rubric": "f(x) = √2 sin(x + π/4). As x ∈ [−3π/4, π/4], x + π/4 ∈ [−π/2, π/2], where sin is strictly increasing (one-one)."
          },
          {
            "id": "q8",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Bijection Count on Subsets",
            "question": "If A = {1, 2, 3, 4}, how many bijections f : A → A satisfy f(1) ≠ 1?",
            "options": [
              "24",
              "18",
              "12",
              "9"
            ],
            "answerIndex": 1,
            "rubric": "Total bijections = 4! = 24. Those with f(1) = 1 equal 3! = 6. Remaining = 24 − 6 = 18."
          },
          {
            "id": "q9",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Modulus Relation",
            "question": "On ℤ, R = {(a, b) : a² − b² is divisible by 5}. Is 2 related to 3?",
            "options": [
              "Yes, since 2² − 3² = −5",
              "No, since 2 − 3 = −1",
              "Yes, since 2 + 3 = 5 only",
              "Cannot be determined"
            ],
            "answerIndex": 0,
            "rubric": "2² − 3² = 4 − 9 = −5, which is divisible by 5, so (2, 3) ∈ R."
          },
          {
            "id": "q10",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Onto Function Count (3 to 3)",
            "question": "If n(A) = 3 and n(B) = 3, the number of functions from A to B that are NOT onto is:",
            "options": [
              "6",
              "21",
              "27",
              "18"
            ],
            "answerIndex": 1,
            "rubric": "Total functions = 3³ = 27. Onto functions = 3! = 6. Not onto = 27 − 6 = 21."
          },
          {
            "id": "q11",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Equivalence Relation Minimal Pairs",
            "question": "Let A = {a, b, c, d}. If R is a reflexive and transitive relation containing (a,b), (b,c), (c,d), what is the minimum number of ordered pairs in R?",
            "options": [
              "7",
              "10",
              "12",
              "16"
            ],
            "answerIndex": 1,
            "rubric": "4 reflexive + 3 given + transitive pairs (a,c), (b,d), (a,d) = 4 + 3 + 3 = 10."
          },
          {
            "id": "q12",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Odd/Even Function Bijection",
            "question": "Let f : ℝ − {0} → ℝ − {0} be f(x) = 1/x. Then f is:",
            "options": [
              "One-one only",
              "Onto only",
              "Bijective",
              "Neither"
            ],
            "answerIndex": 2,
            "rubric": "1/x₁ = 1/x₂ ⇒ x₁ = x₂ (one-one), and for any y ≠ 0, x = 1/y ∈ ℝ − {0} gives f(x) = y (onto)."
          },
          {
            "id": "q13",
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Assertion-Reason",
            "question": "Assertion (A): If a function f : A → A is one-one and A is a finite set, then f is automatically onto.\nReason (R): For any set A (finite or infinite), every one-one function from A to A is onto.",
            "options": [
              "Both Assertion (A) and Reason (R) are true and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true but Reason (R) is false.",
              "Assertion (A) is false but Reason (R) is true."
            ],
            "answerIndex": 2,
            "rubric": "For finite A, |f(A)| = |A| so f is onto: (A) is true. For infinite A, f : ℕ → ℕ, f(n) = n + 1 is one-one but not onto: (R) is false."
          },
          {
            "id": "q14",
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Assertion-Reason",
            "question": "Assertion (A): The number of symmetric relations on A = {1, 2, 3, 4} that are also irreflexive (contain no (a,a)) is 2⁶.\nReason (R): There are C(4, 2) = 6 unordered pairs of distinct elements in A, each either fully included as {(x,y),(y,x)} or excluded.",
            "options": [
              "Both Assertion (A) and Reason (R) are true and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true but Reason (R) is false.",
              "Assertion (A) is false but Reason (R) is true."
            ],
            "answerIndex": 0,
            "rubric": "Both (A) and (R) are true, and (R) directly explains why there are 2⁶ = 64 such relations."
          },
          {
            "id": "q15",
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Assertion-Reason",
            "question": "Assertion (A): The relation R = {(a, b) : |a − b| ≤ 2} on ℤ is transitive.\nReason (R): If |a − b| ≤ 2 and |b − c| ≤ 2, then by triangle inequality |a − c| ≤ 4.",
            "options": [
              "Both Assertion (A) and Reason (R) are true and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true but Reason (R) is false.",
              "Assertion (A) is false but Reason (R) is true."
            ],
            "answerIndex": 3,
            "rubric": "Take (1, 3) and (3, 5): both in R, but |1 − 5| = 4 > 2 so (1, 5) ∉ R. Thus (A) is false, while (R) is true."
          },
          {
            "id": "q16",
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Parameter for Injectivity",
            "question": "Find the set of all real values of 'a' for which f : ℝ → ℝ given by f(x) = x³ + ax² + 3x + 10 is one-one.",
            "hint": "A cubic polynomial on ℝ is one-one iff f'(x) ≥ 0 for all x ∈ ℝ (discriminant ≤ 0).",
            "rubric": "1M derivative condition f'(x) ≥ 0 + 1M discriminant ≤ 0 solving for a.",
            "modelAnswer": "f'(x) = 3x² + 2ax + 3.\nFor f to be strictly increasing (hence one-one) on ℝ, we need f'(x) ≥ 0 for all x ∈ ℝ.\nSince leading coefficient 3 > 0, discriminant D ≤ 0:\n(2a)² − 4(3)(3) ≤ 0 ⇒ 4a² ≤ 36 ⇒ a² ≤ 9 ⇒ a ∈ [−3, 3]."
          },
          {
            "id": "q17",
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Relation Union/Intersection",
            "question": "Give an explicit example on A = {1, 2, 3} of two equivalence relations R₁ and R₂ such that R₁ ∪ R₂ is NOT an equivalence relation.",
            "hint": "Choose R₁ merging {1,2} and R₂ merging {2,3}.",
            "rubric": "1M valid R₁, R₂ + 1M showing transitivity fails in R₁ ∪ R₂.",
            "modelAnswer": "Let I = {(1,1), (2,2), (3,3)}.\nR₁ = I ∪ {(1,2), (2,1)} (partition {1,2}, {3}).\nR₂ = I ∪ {(2,3), (3,2)} (partition {1}, {2,3}).\nBoth are equivalence relations. In R₁ ∪ R₂, (1,2) and (2,3) belong to R₁ ∪ R₂, but (1,3) ∉ R₁ ∪ R₂. Hence R₁ ∪ R₂ is not transitive, so not an equivalence relation."
          },
          {
            "id": "q18",
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Counting Surjections",
            "question": "If A = {1, 2, 3, 4} and B = {a, b, c}, find the total number of onto functions from A to B.",
            "hint": "Exactly one element of B must have 2 pre-images in A; the other two get 1 each.",
            "rubric": "1M choosing the element with 2 pre-images + 1M counting arrangements (36).",
            "modelAnswer": "To be onto from 4 elements to 3 elements, the pre-image sizes must be (2, 1, 1).\n• Choose which element of B gets 2 pre-images: C(3,1) = 3 ways.\n• Choose 2 elements from A for it: C(4,2) = 6 ways.\n• Assign the remaining 2 elements of A to remaining 2 elements of B: 2! = 2 ways.\nTotal onto functions = 3 × 6 × 2 = 36."
          },
          {
            "id": "q19",
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Power Set Equivalence",
            "question": "Let R be a relation on ℕ × ℕ defined by (a, b) R (c, d) ⇔ ad(b + c) = bc(a + d). Prove that R is an equivalence relation.",
            "hint": "Divide both sides by abcd to rewrite as 1/b + 1/c = 1/a + 1/d, i.e., 1/a − 1/b = 1/c − 1/d.",
            "rubric": "1M rewrite via division by abcd + 2M reflexive, symmetric, transitive proof.",
            "modelAnswer": "Since a, b, c, d ∈ ℕ (all non-zero), divide ad(b + c) = bc(a + d) by abcd:\n1/c + 1/b = 1/d + 1/a ⇒ 1/a − 1/b = 1/c − 1/d.\n1. Reflexive: 1/a − 1/b = 1/a − 1/b ⇒ (a, b) R (a, b).\n2. Symmetric: If 1/a − 1/b = 1/c − 1/d, then 1/c − 1/d = 1/a − 1/b ⇒ (c, d) R (a, b).\n3. Transitive: If 1/a − 1/b = 1/c − 1/d and 1/c − 1/d = 1/e − 1/f, then 1/a − 1/b = 1/e − 1/f ⇒ (a, b) R (e, f).\nHence R is an equivalence relation."
          },
          {
            "id": "q20",
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Rational Range & Surjectivity",
            "question": "Determine whether f : ℝ → ℝ defined by f(x) = x/(x² + 1) is one-one or onto. If not onto, find the codomain B so that f : ℝ → B becomes onto.",
            "hint": "Check f(2) and f(1/2); use discriminant of yx² − x + y = 0.",
            "rubric": "1M not one-one + 1M not onto + 1M exact range [−1/2, 1/2].",
            "modelAnswer": "One-one: f(2) = 2/5 and f(1/2) = (1/2)/(5/4) = 2/5. Since 2 ≠ 1/2, f is NOT one-one.\nOnto / Range: Let y = x/(x² + 1) ⇒ yx² − x + y = 0.\nFor y ≠ 0, real x exists iff D ≥ 0 ⇒ (−1)² − 4y² ≥ 0 ⇒ y² ≤ 1/4 ⇒ −1/2 ≤ y ≤ 1/2.\nFor y = 0, x = 0 gives f(0) = 0.\nThus Range(f) = [−1/2, 1/2] ≠ ℝ, so f is NOT onto.\nChoosing codomain B = [−1/2, 1/2] makes f onto."
          },
          {
            "id": "q21",
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Divisibility of Subset Relation",
            "question": "Let S be a non-empty set and A be a fixed subset of S. Define R on P(S) by X R Y ⇔ X ∪ A = Y ∪ A. Prove that R is an equivalence relation. If S = {1, 2, 3} and A = {1}, list the equivalence class [∅].",
            "hint": "Use properties of equality directly; X ∈ [∅] means X ∪ {1} = {1}.",
            "rubric": "1.5M equivalence proof + 1.5M class [∅].",
            "modelAnswer": "1. Reflexive: X ∪ A = X ∪ A ⇒ X R X.\n2. Symmetric: If X ∪ A = Y ∪ A, then Y ∪ A = X ∪ A ⇒ Y R X.\n3. Transitive: If X ∪ A = Y ∪ A and Y ∪ A = Z ∪ A, then X ∪ A = Z ∪ A ⇒ X R Z.\nHence R is an equivalence relation.\nFor S = {1, 2, 3}, A = {1}:\nX ∈ [∅] ⇔ X ∪ {1} = ∅ ∪ {1} = {1} ⇔ X ⊆ {1}.\nTherefore [∅] = {∅, {1}}."
          },
          {
            "id": "q22",
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "Bijection & Codomain Design",
            "question": "Consider the function f : ℝ → ℝ given by f(x) = (x² − 1)/(x² + 1).\n(i) Check whether f is one-one and onto. (2M)\n(ii) Restrict both the domain A ⊆ ℝ and codomain B ⊆ ℝ (choosing A containing positive numbers) so that f : A → B is a bijection. Justify both injectivity and surjectivity rigorously. (3M)",
            "hint": "Rewrite f(x) = 1 − 2/(x² + 1); note f is even and lies in [−1, 1).",
            "rubric": "2M showing neither one-one nor onto + 1.5M choosing A=[0,∞), B=[−1,1) + 1.5M bijection proof.",
            "modelAnswer": "(i) f(−1) = 0 = f(1) with −1 ≠ 1 ⇒ NOT one-one.\nRewrite f(x) = 1 − 2/(x² + 1). Since x² + 1 ≥ 1, 0 < 2/(x² + 1) ≤ 2 ⇒ −1 ≤ f(x) < 1.\nSo y = 1 (or any y ≥ 1 or y < −1) has no pre-image ⇒ NOT onto.\n\n(ii) Restrict to A = [0, ∞) and B = [−1, 1).\n• Injectivity: Let f(x₁) = f(x₂) for x₁, x₂ ∈ [0, ∞).\n1 − 2/(x₁² + 1) = 1 − 2/(x₂² + 1) ⇒ x₁² = x₂² ⇒ x₁ = x₂ (since x₁, x₂ ≥ 0).\n• Surjectivity: Let y ∈ [−1, 1). Solve y = (x² − 1)/(x² + 1):\nx²(1 − y) = 1 + y ⇒ x² = (1 + y)/(1 − y).\nSince −1 ≤ y < 1, 1 + y ≥ 0 and 1 − y > 0, so x = √((1 + y)/(1 − y)) ∈ [0, ∞) exists and satisfies f(x) = y.\nHence f : [0, ∞) → [−1, 1) is a bijection."
          },
          {
            "id": "q23",
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "Equivalence Relation & Partition",
            "question": "Let R be a relation on ℤ × ℤ defined by (a, b) R (c, d) ⇔ a − c and b − d are both even integers.\n(i) Prove that R is an equivalence relation on ℤ × ℤ. (2.5M)\n(ii) How many distinct equivalence classes does R partition ℤ × ℤ into? List one representative from each class and describe every class explicitly. (2.5M)",
            "hint": "Parity of a determines 2 choices (even/odd); parity of b independently determines 2 choices.",
            "rubric": "2.5M proof + 1M count (4 classes) + 1.5M explicit description of all 4 classes.",
            "modelAnswer": "(i) Reflexive: a − a = 0 and b − b = 0, both even ⇒ (a, b) R (a, b).\nSymmetric: If a − c = 2k and b − d = 2m, then c − a = −2k and d − b = −2m, both even ⇒ (c, d) R (a, b).\nTransitive: If a − c = 2k₁, b − d = 2m₁ and c − e = 2k₂, d − f = 2m₂, adding gives a − e = 2(k₁+k₂) and b − f = 2(m₁+m₂), both even ⇒ (a, b) R (e, f).\nHence R is an equivalence relation.\n\n(ii) R partitions ℤ × ℤ into 4 distinct equivalence classes based on parity (even/odd) of (a, b):\n1. [(0, 0)] = {(a, b) : a even, b even}\n2. [(0, 1)] = {(a, b) : a even, b odd}\n3. [(1, 0)] = {(a, b) : a odd, b even}\n4. [(1, 1)] = {(a, b) : a odd, b odd}"
          }
        ]
      }
    ]
  },
  {
    "id": "maths-ch02",
    "number": 2,
    "name": "Inverse Trigonometric Functions",
    "unit": "Unit I: Relations and Functions",
    "book": "NCERT Part I",
    "weightage": 3,
    "keyTopics": [
      "Domain, Range & Principal Value Branches",
      "Graphs of Inverse Trigonometric Functions",
      "Evaluating Principal Values Outside Branches",
      "Basic Trigonometric Simplification"
    ],
    "deletedTopics": [
      "Formal properties of inverse trigonometric functions (addition/subtraction/double-angle conversion identities)"
    ],
    "tests": [
      {
        "id": "maths-ch02-t1",
        "title": "Foundation — Principal Values & Domains",
        "level": 1,
        "levelLabel": "Foundation",
        "durationMins": 60,
        "sourceTag": "NCERT Direct & Core (2026-27)",
        "totalMarks": 40,
        "questions": [
          {
            "id": "q1",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Principal Value",
            "question": "The principal value of sin⁻¹(1/2) is:",
            "options": [
              "π/3",
              "π/6",
              "π/4",
              "−π/6"
            ],
            "answerIndex": 1,
            "rubric": "sin(π/6) = 1/2 and π/6 ∈ [−π/2, π/2]."
          },
          {
            "id": "q2",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Principal Value",
            "question": "The principal value of cos⁻¹(−1/2) is:",
            "options": [
              "−π/3",
              "π/3",
              "2π/3",
              "5π/6"
            ],
            "answerIndex": 2,
            "rubric": "cos(2π/3) = −1/2 and 2π/3 ∈ [0, π]."
          },
          {
            "id": "q3",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Principal Value",
            "question": "The principal value of tan⁻¹(−√3) is:",
            "options": [
              "−π/3",
              "2π/3",
              "−π/6",
              "π/3"
            ],
            "answerIndex": 0,
            "rubric": "tan(−π/3) = −√3 and −π/3 ∈ (−π/2, π/2)."
          },
          {
            "id": "q4",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Domain",
            "question": "The domain of the function f(x) = sin⁻¹(x) is:",
            "options": [
              "(−1, 1)",
              "[−1, 1]",
              "[−π/2, π/2]",
              "ℝ"
            ],
            "answerIndex": 1,
            "rubric": "sin⁻¹(x) is defined for x ∈ [−1, 1]."
          },
          {
            "id": "q5",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Range",
            "question": "The principal value branch (range) of cos⁻¹(x) is:",
            "options": [
              "[−π/2, π/2]",
              "(0, π)",
              "[0, π]",
              "[0, π] − {π/2}"
            ],
            "answerIndex": 2,
            "rubric": "The principal value branch of cos⁻¹(x) is [0, π]."
          },
          {
            "id": "q6",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Principal Value",
            "question": "The principal value of cot⁻¹(−1) is:",
            "options": [
              "−π/4",
              "π/4",
              "3π/4",
              "5π/4"
            ],
            "answerIndex": 2,
            "rubric": "cot(3π/4) = −1 and 3π/4 ∈ (0, π)."
          },
          {
            "id": "q7",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Principal Value",
            "question": "The principal value of sec⁻¹(2/√3) is:",
            "options": [
              "π/6",
              "π/3",
              "5π/6",
              "π/4"
            ],
            "answerIndex": 0,
            "rubric": "sec(π/6) = 2/√3 and π/6 ∈ [0, π] − {π/2}."
          },
          {
            "id": "q8",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Principal Value",
            "question": "The principal value of cosec⁻¹(−√2) is:",
            "options": [
              "3π/4",
              "π/4",
              "−π/4",
              "−3π/4"
            ],
            "answerIndex": 2,
            "rubric": "cosec(−π/4) = −√2 and −π/4 ∈ [−π/2, π/2] − {0}."
          },
          {
            "id": "q9",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Range",
            "question": "The range of tan⁻¹(x) is:",
            "options": [
              "[−π/2, π/2]",
              "(−π/2, π/2)",
              "(0, π)",
              "ℝ"
            ],
            "answerIndex": 1,
            "rubric": "Principal value branch of tan⁻¹(x) is the open interval (−π/2, π/2)."
          },
          {
            "id": "q10",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Evaluation",
            "question": "The value of sin(sin⁻¹(3/5)) is:",
            "options": [
              "4/5",
              "3/5",
              "5/3",
              "π/2"
            ],
            "answerIndex": 1,
            "rubric": "Since 3/5 ∈ [−1, 1], sin(sin⁻¹(3/5)) = 3/5."
          },
          {
            "id": "q11",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Evaluation",
            "question": "The value of tan⁻¹(1) + cos⁻¹(−1/2) + sin⁻¹(−1/2) is:",
            "options": [
              "3π/4",
              "π/2",
              "π",
              "π/4"
            ],
            "answerIndex": 0,
            "rubric": "π/4 + 2π/3 + (−π/6) = π/4 + π/2 = 3π/4."
          },
          {
            "id": "q12",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Domain of Transformed Function",
            "question": "The domain of sin⁻¹(2x) is:",
            "options": [
              "[−1, 1]",
              "[−2, 2]",
              "[−1/2, 1/2]",
              "[0, 1/2]"
            ],
            "answerIndex": 2,
            "rubric": "−1 ≤ 2x ≤ 1 ⇒ −1/2 ≤ x ≤ 1/2."
          },
          {
            "id": "q13",
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Assertion-Reason",
            "question": "Assertion (A): The principal value of cos⁻¹(cos(7π/6)) is 5π/6.\nReason (R): The range of cos⁻¹(x) is [0, π], and cos(7π/6) = cos(5π/6) = −√3/2.",
            "options": [
              "Both Assertion (A) and Reason (R) are true and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true but Reason (R) is false.",
              "Assertion (A) is false but Reason (R) is true."
            ],
            "answerIndex": 0,
            "rubric": "Both (A) and (R) are true, and (R) correctly explains (A)."
          },
          {
            "id": "q14",
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Assertion-Reason",
            "question": "Assertion (A): sin⁻¹(sin(2π/3)) = 2π/3.\nReason (R): sin⁻¹(sin θ) = θ holds only when θ ∈ [−π/2, π/2].",
            "options": [
              "Both Assertion (A) and Reason (R) are true and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true but Reason (R) is false.",
              "Assertion (A) is false but Reason (R) is true."
            ],
            "answerIndex": 3,
            "rubric": "Since 2π/3 ∉ [−π/2, π/2], sin⁻¹(sin(2π/3)) = sin⁻¹(sin(π/3)) = π/3 ≠ 2π/3. Thus (A) is false and (R) is true."
          },
          {
            "id": "q15",
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Assertion-Reason",
            "question": "Assertion (A): The function y = tan⁻¹(x) is strictly increasing on ℝ.\nReason (R): The graph of tan⁻¹(x) lies between the horizontal asymptotes y = −π/2 and y = π/2.",
            "options": [
              "Both Assertion (A) and Reason (R) are true and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true but Reason (R) is false.",
              "Assertion (A) is false but Reason (R) is true."
            ],
            "answerIndex": 1,
            "rubric": "Both statements are true, but lying between asymptotes alone does not prove strict monotonicity."
          },
          {
            "id": "q16",
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Principal Value Sum",
            "question": "Find the value of tan⁻¹(√3) − sec⁻¹(−2).",
            "hint": "Compute each principal value separately using its standard branch.",
            "rubric": "0.5M tan⁻¹(√3) + 0.5M sec⁻¹(−2) + 1M subtraction.",
            "modelAnswer": "tan⁻¹(√3) = π/3 (since π/3 ∈ (−π/2, π/2)).\nsec⁻¹(−2) = π − sec⁻¹(2) = π − π/3 = 2π/3 (since 2π/3 ∈ [0, π] − {π/2}).\nTherefore, tan⁻¹(√3) − sec⁻¹(−2) = π/3 − 2π/3 = −π/3."
          },
          {
            "id": "q17",
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Composition Outside Branch",
            "question": "Evaluate sin⁻¹(sin(3π/5)).",
            "hint": "3π/5 is outside [−π/2, π/2]. Rewrite using sin(π − θ) = sin θ.",
            "rubric": "1M angle reduction + 1M final answer.",
            "modelAnswer": "Since 3π/5 ∉ [−π/2, π/2], use sin(3π/5) = sin(π − 3π/5) = sin(2π/5).\nNow 2π/5 ∈ [−π/2, π/2].\nTherefore, sin⁻¹(sin(3π/5)) = sin⁻¹(sin(2π/5)) = 2π/5."
          },
          {
            "id": "q18",
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Domain Finding",
            "question": "Find the domain of the function f(x) = cos⁻¹(2x − 1).",
            "hint": "Set −1 ≤ 2x − 1 ≤ 1 and solve for x.",
            "rubric": "1M inequality setup + 1M final interval.",
            "modelAnswer": "cos⁻¹(2x − 1) is defined when:\n−1 ≤ 2x − 1 ≤ 1\nAdd 1: 0 ≤ 2x ≤ 2\nDivide by 2: 0 ≤ x ≤ 1.\nHence domain of f is [0, 1]."
          },
          {
            "id": "q19",
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Trigonometric Simplification",
            "question": "Write tan⁻¹(√((1 − cos x)/(1 + cos x))), 0 < x < π, in the simplest form.",
            "hint": "Use half-angle formulas 1 − cos x = 2sin²(x/2) and 1 + cos x = 2cos²(x/2).",
            "rubric": "1M half-angle identity + 1M sign check on x/2 + 1M final answer x/2.",
            "modelAnswer": "Using 1 − cos x = 2sin²(x/2) and 1 + cos x = 2cos²(x/2):\n√((1 − cos x)/(1 + cos x)) = √(tan²(x/2)) = |tan(x/2)|.\nSince 0 < x < π ⇒ 0 < x/2 < π/2, tan(x/2) > 0.\nThus expression = tan⁻¹(tan(x/2)) = x/2 (since x/2 ∈ (−π/2, π/2))."
          },
          {
            "id": "q20",
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Evaluating Expression",
            "question": "Find the value of tan⁻¹[2 cos(2 sin⁻¹(1/2))].",
            "hint": "Evaluate strictly from the innermost bracket outward.",
            "rubric": "1M sin⁻¹(1/2) + 1M cos(π/3) + 1M tan⁻¹(1).",
            "modelAnswer": "sin⁻¹(1/2) = π/6.\n2 sin⁻¹(1/2) = π/3.\ncos(π/3) = 1/2.\n2 cos(π/3) = 2(1/2) = 1.\nFinally, tan⁻¹(1) = π/4."
          },
          {
            "id": "q21",
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Algebraic Substitution",
            "question": "Write tan⁻¹(x / √(a² − x²)), |x| < a (a > 0), in the simplest form.",
            "hint": "Substitute x = a sin θ, where θ ∈ (−π/2, π/2).",
            "rubric": "1M substitution + 1M simplification with cos θ > 0 + 1M back-substitution.",
            "modelAnswer": "Put x = a sin θ ⇒ sin θ = x/a ⇒ θ = sin⁻¹(x/a), with θ ∈ (−π/2, π/2) since |x| < a.\nThen √(a² − x²) = √(a²(1 − sin²θ)) = a cos θ (positive since cos θ > 0 on (−π/2, π/2)).\nSo x / √(a² − x²) = (a sin θ)/(a cos θ) = tan θ.\nHence tan⁻¹(tan θ) = θ = sin⁻¹(x/a)."
          },
          {
            "id": "q22",
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "Principal Value & Graph Properties",
            "question": "(i) Evaluate: sin⁻¹(−√3/2) + cos⁻¹(−1/√2) + tan⁻¹(−1) + sec⁻¹(−2/√3). (3M)\n(ii) Draw/describe the domain, range, monotonicity, intercepts, and symmetry of y = cos⁻¹(x). (2M)",
            "hint": "Watch the principal value branch for negative arguments of cos⁻¹ and sec⁻¹.",
            "rubric": "3M accurate principal values + 2M complete properties of cos⁻¹(x).",
            "modelAnswer": "(i) • sin⁻¹(−√3/2) = −π/3\n• cos⁻¹(−1/√2) = π − π/4 = 3π/4\n• tan⁻¹(−1) = −π/4\n• sec⁻¹(−2/√3) = π − π/6 = 5π/6\nSum = −π/3 + 3π/4 − π/4 + 5π/6 = (−2π + 5π)/6 + 2π/4 = π/2 + π/2 = π.\n\n(ii) Properties of y = cos⁻¹(x):\n• Domain: [−1, 1]\n• Range (principal branch): [0, π]\n• Strictly decreasing on [−1, 1]\n• Intercepts: x-intercept at (1, 0); y-intercept at (0, π/2); endpoint (−1, π)\n• Neither even nor odd (satisfies symmetry about the point (0, π/2))."
          },
          {
            "id": "q23",
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "Trig-Inverse Simplification",
            "question": "(i) Express tan⁻¹((cos x − sin x)/(cos x + sin x)), −π/4 < x < 3π/4, in the simplest form. (3M)\n(ii) Evaluate cos(sin⁻¹(3/5)) using a right triangle (do NOT use deleted inverse-trig conversion identities). (2M)",
            "hint": "Divide numerator and denominator by cos x to form tan(π/4 − x).",
            "rubric": "3M simplification with branch check + 2M right-triangle evaluation.",
            "modelAnswer": "(i) Divide numerator and denominator by cos x (for cos x ≠ 0):\n(cos x − sin x)/(cos x + sin x) = (1 − tan x)/(1 + tan x) = tan(π/4 − x).\nGiven −π/4 < x < 3π/4 ⇒ −3π/4 < −x < π/4 ⇒ −π/2 < π/4 − x < π/2.\nAt x = π/2, cos x = 0, and the original fraction evaluates to (−1)/1 = −1 = tan(π/4 − π/2), matching continuously.\nHence expression = π/4 − x.\n\n(ii) Let θ = sin⁻¹(3/5), so sin θ = 3/5 and θ ∈ (0, π/2).\nIn a right triangle with opposite = 3 and hypotenuse = 5, adjacent = √(5² − 3²) = 4.\nSince θ ∈ (0, π/2), cos θ > 0, so cos θ = 4/5.\nThus cos(sin⁻¹(3/5)) = 4/5."
          }
        ]
      },
      {
        "id": "maths-ch02-t2",
        "title": "Board Standard — Exemplar & Simplification",
        "level": 2,
        "levelLabel": "Board Standard",
        "durationMins": 75,
        "sourceTag": "Exemplar & Sample Paper 2026-27",
        "totalMarks": 40,
        "questions": [
          {
            "id": "q1",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Principal Value Reduction",
            "question": "The value of cos⁻¹(cos(13π/6)) is:",
            "options": [
              "13π/6",
              "5π/6",
              "π/6",
              "π/3"
            ],
            "answerIndex": 2,
            "rubric": "cos(13π/6) = cos(2π + π/6) = cos(π/6), and π/6 ∈ [0, π]."
          },
          {
            "id": "q2",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Principal Value Reduction",
            "question": "The value of tan⁻¹(tan(7π/6)) is:",
            "options": [
              "7π/6",
              "−π/6",
              "π/6",
              "5π/6"
            ],
            "answerIndex": 2,
            "rubric": "tan(7π/6) = tan(π + π/6) = tan(π/6), and π/6 ∈ (−π/2, π/2)."
          },
          {
            "id": "q3",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Range",
            "question": "The domain of f(x) = sin⁻¹(x) + cos x is:",
            "options": [
              "[−1, 1]",
              "ℝ",
              "[−π/2, π/2]",
              "[0, π]"
            ],
            "answerIndex": 0,
            "rubric": "Domain is intersection of [−1, 1] and ℝ, which is [−1, 1]."
          },
          {
            "id": "q4",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Value Calculation",
            "question": "The value of sin(π/3 − sin⁻¹(−1/2)) is:",
            "options": [
              "1/2",
              "1/3",
              "1/4",
              "1"
            ],
            "answerIndex": 3,
            "rubric": "sin⁻¹(−1/2) = −π/6. sin(π/3 − (−π/6)) = sin(π/2) = 1."
          },
          {
            "id": "q5",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Principal Value Check",
            "question": "If cos⁻¹(x) = y, then:",
            "options": [
              "0 ≤ y ≤ π",
              "0 < y < π",
              "−π/2 ≤ y ≤ π/2",
              "−π/2 < y < π/2"
            ],
            "answerIndex": 0,
            "rubric": "Range of cos⁻¹(x) is the closed interval [0, π]."
          },
          {
            "id": "q6",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Evaluation",
            "question": "The value of sin(cos⁻¹(−3/5)) is:",
            "options": [
              "−4/5",
              "4/5",
              "3/5",
              "−3/5"
            ],
            "answerIndex": 1,
            "rubric": "cos⁻¹(−3/5) lies in Quadrant II where sin is positive. √(1 − 9/25) = 4/5."
          },
          {
            "id": "q7",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Simplification",
            "question": "If −1 ≤ x ≤ 1, what is the value of tan(cos⁻¹(1))?",
            "options": [
              "0",
              "1",
              "π/2",
              "Not defined"
            ],
            "answerIndex": 0,
            "rubric": "cos⁻¹(1) = 0, and tan(0) = 0."
          },
          {
            "id": "q8",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Domain",
            "question": "The domain of f(x) = sec⁻¹(x) is:",
            "options": [
              "[−1, 1]",
              "(−1, 1)",
              "ℝ − (−1, 1)",
              "ℝ − [−1, 1]"
            ],
            "answerIndex": 2,
            "rubric": "sec θ takes values in (−∞, −1] ∪ [1, ∞) = ℝ − (−1, 1)."
          },
          {
            "id": "q9",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Angle Comparison",
            "question": "Which is greater: tan⁻¹(1) or cos⁻¹(1/2)?",
            "options": [
              "tan⁻¹(1)",
              "cos⁻¹(1/2)",
              "Both are equal",
              "Cannot compare"
            ],
            "answerIndex": 1,
            "rubric": "tan⁻¹(1) = π/4 < π/3 = cos⁻¹(1/2)."
          },
          {
            "id": "q10",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Evaluation",
            "question": "The value of cot(tan⁻¹(1/√3)) is:",
            "options": [
              "1/√3",
              "√3",
              "1",
              "−√3"
            ],
            "answerIndex": 1,
            "rubric": "tan⁻¹(1/√3) = π/6, cot(π/6) = √3."
          },
          {
            "id": "q11",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Principal Value",
            "question": "The value of sin⁻¹(cos(π/9)) is:",
            "options": [
              "π/9",
              "7π/18",
              "4π/9",
              "5π/9"
            ],
            "answerIndex": 1,
            "rubric": "cos(π/9) = sin(π/2 − π/9) = sin(7π/18), and 7π/18 ∈ [−π/2, π/2]."
          },
          {
            "id": "q12",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Equation Solving",
            "question": "If sin⁻¹(x) = π/6, then cos(sin⁻¹(x)) equals:",
            "options": [
              "1/2",
              "√3/2",
              "−√3/2",
              "1"
            ],
            "answerIndex": 1,
            "rubric": "cos(π/6) = √3/2."
          },
          {
            "id": "q13",
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Assertion-Reason",
            "question": "Assertion (A): The range of the function f(x) = sec⁻¹(x) is [0, π] − {π/2}.\nReason (R): sec(π/2) is undefined because cos(π/2) = 0.",
            "options": [
              "Both Assertion (A) and Reason (R) are true and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true but Reason (R) is false.",
              "Assertion (A) is false but Reason (R) is true."
            ],
            "answerIndex": 0,
            "rubric": "Both (A) and (R) are true, and (R) explains why π/2 is excluded from [0, π]."
          },
          {
            "id": "q14",
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Assertion-Reason",
            "question": "Assertion (A): cos⁻¹(−1/2) = −cos⁻¹(1/2).\nReason (R): cos⁻¹(x) is neither an even nor an odd function.",
            "options": [
              "Both Assertion (A) and Reason (R) are true and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true but Reason (R) is false.",
              "Assertion (A) is false but Reason (R) is true."
            ],
            "answerIndex": 3,
            "rubric": "cos⁻¹(−1/2) = 2π/3 ≠ −π/3, so (A) is false; (R) is true."
          },
          {
            "id": "q15",
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Assertion-Reason",
            "question": "Assertion (A): The principal value of tan⁻¹(cot(43π/5)) is −π/10.\nReason (R): cot(43π/5) = cot(8π + 3π/5) = cot(3π/5) = tan(π/2 − 3π/5) = tan(−π/10).",
            "options": [
              "Both Assertion (A) and Reason (R) are true and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true but Reason (R) is false.",
              "Assertion (A) is false but Reason (R) is true."
            ],
            "answerIndex": 0,
            "rubric": "Check: 43/5 = 8 + 3/5. π/2 − 3π/5 = (5π − 6π)/10 = −π/10 ∈ (−π/2, π/2). Both true and R explains A."
          },
          {
            "id": "q16",
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Principal Value Combination",
            "question": "Evaluate: cos⁻¹(cos(2π/3)) + sin⁻¹(sin(2π/3)).",
            "hint": "2π/3 is inside [0, π] but outside [−π/2, π/2].",
            "rubric": "1M each term accurately evaluated.",
            "modelAnswer": "cos⁻¹(cos(2π/3)) = 2π/3 (since 2π/3 ∈ [0, π]).\nsin⁻¹(sin(2π/3)) = sin⁻¹(sin(π − 2π/3)) = sin⁻¹(sin(π/3)) = π/3 (since π/3 ∈ [−π/2, π/2]).\nSum = 2π/3 + π/3 = π."
          },
          {
            "id": "q17",
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Domain of Square Root ITF",
            "question": "Find the domain of f(x) = sin⁻¹(x² − 3).",
            "hint": "Solve −1 ≤ x² − 3 ≤ 1 carefully for both positive and negative x.",
            "rubric": "1M inequality 2 ≤ x² ≤ 4 + 1M union of intervals.",
            "modelAnswer": "−1 ≤ x² − 3 ≤ 1 ⇒ 2 ≤ x² ≤ 4.\nTaking square roots: √2 ≤ |x| ≤ 2.\nTherefore, x ∈ [−2, −√2] ∪ [√2, 2]."
          },
          {
            "id": "q18",
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Right-Triangle Evaluation",
            "question": "Find the value of tan(cos⁻¹(−4/5)).",
            "hint": "Locate the quadrant of θ = cos⁻¹(−4/5) ∈ (π/2, π).",
            "rubric": "1M quadrant & sin θ = 3/5 + 1M tan θ = −3/4.",
            "modelAnswer": "Let θ = cos⁻¹(−4/5). Then cos θ = −4/5 and θ ∈ (π/2, π) (Quadrant II).\nIn Quadrant II, sin θ = +√(1 − cos²θ) = √(1 − 16/25) = 3/5.\nHence tan θ = sin θ / cos θ = (3/5)/(−4/5) = −3/4."
          },
          {
            "id": "q19",
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Trigonometric Simplification",
            "question": "Express cot⁻¹(1/√(x² − 1)), x > 1, in simplest form.",
            "hint": "Put x = sec θ with θ ∈ (0, π/2).",
            "rubric": "1M substitution + 1M branch check + 1M final answer sec⁻¹(x).",
            "modelAnswer": "Since x > 1, let x = sec θ where θ ∈ (0, π/2).\nThen √(x² − 1) = √(sec²θ − 1) = √(tan²θ) = tan θ (since tan θ > 0 on (0, π/2)).\nSo 1/√(x² − 1) = 1/tan θ = cot θ.\nThus cot⁻¹(cot θ) = θ (since θ ∈ (0, π/2) ⊂ (0, π)) = sec⁻¹(x)."
          },
          {
            "id": "q20",
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Inverse Reduction",
            "question": "Find the principal value of sin⁻¹(sin(−17π/8)) and tan⁻¹(tan(5π/6)).",
            "hint": "Reduce each angle to an equivalent angle in the principal branch.",
            "rubric": "1.5M each evaluation with clear quadrant/period justification.",
            "modelAnswer": "1. sin(−17π/8) = sin(−2π − π/8) = sin(−π/8).\nSince −π/8 ∈ [−π/2, π/2], sin⁻¹(sin(−17π/8)) = −π/8.\n\n2. tan(5π/6) = tan(π − π/6) = tan(−π/6).\nSince −π/6 ∈ (−π/2, π/2), tan⁻¹(tan(5π/6)) = −π/6."
          },
          {
            "id": "q21",
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Domain & Range",
            "question": "Find the domain and range of f(x) = sin⁻¹(√(x − 1)).",
            "hint": "Ensure both x − 1 ≥ 0 and 0 ≤ √(x − 1) ≤ 1.",
            "rubric": "1.5M domain [1, 2] + 1.5M range [0, π/2].",
            "modelAnswer": "Domain: We need x − 1 ≥ 0 and √(x − 1) ≤ 1.\n⇒ 0 ≤ x − 1 ≤ 1 ⇒ 1 ≤ x ≤ 2.\nSo domain is [1, 2].\nRange: As x varies from 1 to 2, u = √(x − 1) increases continuously from 0 to 1.\nSince sin⁻¹ is strictly increasing on [0, 1], y varies from sin⁻¹(0) = 0 to sin⁻¹(1) = π/2.\nHence range is [0, π/2]."
          },
          {
            "id": "q22",
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "Simplification with Half-Angle",
            "question": "(i) Simplify tan⁻¹(cos x / (1 − sin x)), −3π/2 < x < π/2. (3M)\n(ii) Evaluate cos(2 sin⁻¹(−3/5)). (2M)",
            "hint": "Write cos x = cos²(x/2) − sin²(x/2) and 1 − sin x = (cos(x/2) − sin(x/2))².",
            "rubric": "3M simplification with exact branch check + 2M double-angle formula cos 2θ = 1 − 2sin²θ.",
            "modelAnswer": "(i) Write cos x = cos²(x/2) − sin²(x/2) and 1 − sin x = (cos(x/2) − sin(x/2))².\nFraction = (cos(x/2) + sin(x/2)) / (cos(x/2) − sin(x/2))\n= (1 + tan(x/2)) / (1 − tan(x/2)) = tan(π/4 + x/2).\nCheck branch: −3π/2 < x < π/2 ⇒ −3π/4 < x/2 < π/4 ⇒ −π/2 < π/4 + x/2 < π/2.\nHence expression = π/4 + x/2.\n\n(ii) Let θ = sin⁻¹(−3/5), so sin θ = −3/5.\nUsing cos 2θ = 1 − 2sin²θ:\ncos(2θ) = 1 − 2(−3/5)² = 1 − 18/25 = 7/25."
          },
          {
            "id": "q23",
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "Competency: Radar Angle & ITF",
            "question": "A coastal radar tracks a ship such that the elevation/bearing relationship gives a function f(x) = cos⁻¹(2x² − 1).\n(i) Find the domain of f(x). (1.5M)\n(ii) Using the substitution x = cos θ, simplify f(x) for x ∈ [0, 1] and also for x ∈ [−1, 0). (2.5M)\n(iii) Hence find f(1/2) and f(−1/2). (1M)",
            "hint": "Carefully check whether 2θ lies in [0, π] or [π, 2π]!",
            "rubric": "1.5M domain [−1,1] + 2.5M piecewise simplification + 1M values.",
            "modelAnswer": "(i) −1 ≤ 2x² − 1 ≤ 1 ⇒ 0 ≤ 2x² ≤ 2 ⇒ 0 ≤ x² ≤ 1 ⇒ x ∈ [−1, 1].\n(ii) Put x = cos θ where θ = cos⁻¹(x) ∈ [0, π]. Then 2x² − 1 = 2cos²θ − 1 = cos(2θ).\n• For x ∈ [0, 1]: θ ∈ [0, π/2] ⇒ 2θ ∈ [0, π]. Thus cos⁻¹(cos 2θ) = 2θ = 2 cos⁻¹(x).\n• For x ∈ [−1, 0): θ ∈ (π/2, π] ⇒ 2θ ∈ (π, 2π]. Here 2π − 2θ ∈ [0, π) and cos(2π − 2θ) = cos(2θ).\nThus cos⁻¹(cos 2θ) = 2π − 2θ = 2π − 2 cos⁻¹(x).\n(iii) f(1/2) = 2 cos⁻¹(1/2) = 2(π/3) = 2π/3.\nf(−1/2) = 2π − 2 cos⁻¹(−1/2) = 2π − 2(2π/3) = 2π/3."
          }
        ]
      },
      {
        "id": "maths-ch02-t3",
        "title": "Mastery / Tough — HOTS & Domain/Branch Traps",
        "level": 3,
        "levelLabel": "Mastery / Tough",
        "durationMins": 90,
        "sourceTag": "HOTS & Competency 2026-27",
        "totalMarks": 40,
        "questions": [
          {
            "id": "q1",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Range Trap",
            "question": "The range of f(x) = sin⁻¹(x) + cos⁻¹(x) is:",
            "options": [
              "[0, π]",
              "[−π/2, π/2]",
              "{π/2}",
              "[−π, π]"
            ],
            "answerIndex": 2,
            "rubric": "For every x ∈ [−1, 1], sin⁻¹(x) and cos⁻¹(x) are complementary angles of a right triangle (or symmetric reflection), summing constantly to π/2."
          },
          {
            "id": "q2",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Principal Value (Radians)",
            "question": "The value of sin⁻¹(sin(5)) is:",
            "options": [
              "5",
              "5 − 2π",
              "2π − 5",
              "π − 5"
            ],
            "answerIndex": 1,
            "rubric": "2π ≈ 6.283. 5 − 2π ≈ −1.283 ∈ [−π/2, π/2] ≈ [−1.57, 1.57], and sin(5 − 2π) = sin(5)."
          },
          {
            "id": "q3",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Principal Value (Radians)",
            "question": "The value of cos⁻¹(cos(10)) is:",
            "options": [
              "10",
              "10 − 2π",
              "4π − 10",
              "10 − 3π"
            ],
            "answerIndex": 2,
            "rubric": "4π ≈ 12.566, so 4π − 10 ≈ 2.566 ∈ [0, π] ≈ [0, 3.1416], and cos(4π − 10) = cos(10)."
          },
          {
            "id": "q4",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Domain HOTS",
            "question": "The domain of f(x) = sin⁻¹(log₂(x)) is:",
            "options": [
              "[0, 2]",
              "[1/2, 2]",
              "[1, 2]",
              "(0, 2]"
            ],
            "answerIndex": 1,
            "rubric": "−1 ≤ log₂(x) ≤ 1 ⇒ 2⁻¹ ≤ x ≤ 2¹ ⇒ [1/2, 2]."
          },
          {
            "id": "q5",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Maximum Value",
            "question": "The maximum value of (sin⁻¹x)² + (cos⁻¹x)² is:",
            "options": [
              "π²/4",
              "π²/2",
              "5π²/4",
              "π²"
            ],
            "answerIndex": 2,
            "rubric": "Let u = sin⁻¹x ∈ [−π/2, π/2], then cos⁻¹x = π/2 − u. Max occurs at endpoint u = −π/2: (−π/2)² + (π)² = 5π²/4."
          },
          {
            "id": "q6",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Tricky Evaluation",
            "question": "The value of tan⁻¹(tan(−6)) is:",
            "options": [
              "−6",
              "2π − 6",
              "6 − 2π",
              "π − 6"
            ],
            "answerIndex": 1,
            "rubric": "2π − 6 ≈ 0.283 ∈ (−π/2, π/2), and tan(2π − 6) = tan(−6)."
          },
          {
            "id": "q7",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Inequality",
            "question": "If sin⁻¹(x) > cos⁻¹(x) for x ∈ [−1, 1], then:",
            "options": [
              "x ∈ (0, 1]",
              "x ∈ (1/√2, 1]",
              "x ∈ [−1, 1/√2)",
              "x = 1/√2"
            ],
            "answerIndex": 1,
            "rubric": "Equality holds at x = 1/√2 (both equal π/4). Since sin⁻¹ is increasing and cos⁻¹ decreasing, sin⁻¹x > cos⁻¹x on (1/√2, 1]."
          },
          {
            "id": "q8",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Domain of Composite",
            "question": "The domain of f(x) = cos⁻¹(2x/(1 + x²)) is:",
            "options": [
              "[−1, 1]",
              "(−1, 1)",
              "ℝ",
              "[0, ∞)"
            ],
            "answerIndex": 2,
            "rubric": "By AM-GM, 1 + x² ≥ 2|x| ⇒ |2x/(1 + x²)| ≤ 1 for ALL real x. So domain is ℝ."
          },
          {
            "id": "q9",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Exact Value",
            "question": "The value of sec²(tan⁻¹(2)) + cosec²(cot⁻¹(3)) is:",
            "options": [
              "5",
              "10",
              "13",
              "15"
            ],
            "answerIndex": 3,
            "rubric": "sec²θ = 1 + tan²θ = 1 + 4 = 5. cosec²φ = 1 + cot²φ = 1 + 9 = 10. Total = 15."
          },
          {
            "id": "q10",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Range HOTS",
            "question": "The range of f(x) = sin⁻¹(2x/(1 + x²)) is:",
            "options": [
              "(−π/2, π/2)",
              "[−π/2, π/2]",
              "[0, π]",
              "[−π/4, π/4]"
            ],
            "answerIndex": 1,
            "rubric": "As x ranges over ℝ, 2x/(1 + x²) takes all values in [−1, 1] (max 1 at x=1, min −1 at x=−1). So range is [−π/2, π/2]."
          },
          {
            "id": "q11",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Minimum Value",
            "question": "The minimum value of (sin⁻¹x)² + (cos⁻¹x)² is:",
            "options": [
              "π²/4",
              "π²/8",
              "0",
              "π²/2"
            ],
            "answerIndex": 1,
            "rubric": "u² + (π/2 − u)² = 2(u − π/4)² + π²/8, minimized at u = π/4 (x = 1/√2) giving π²/8."
          },
          {
            "id": "q12",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Sign Check",
            "question": "If sin⁻¹(x) + 1 = 0, then the value of x is:",
            "options": [
              "sin(1)",
              "−sin(1)",
              "cos(1)",
              "No solution"
            ],
            "answerIndex": 1,
            "rubric": "−1 ∈ [−π/2, π/2], so x = sin(−1) = −sin(1)."
          },
          {
            "id": "q13",
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Assertion-Reason",
            "question": "Assertion (A): For x ∈ [−1, 1], sin⁻¹(x) is an odd function.\nReason (R): sin(−θ) = −sin θ and the principal branch [−π/2, π/2] is symmetric about the origin.",
            "options": [
              "Both Assertion (A) and Reason (R) are true and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true but Reason (R) is false.",
              "Assertion (A) is false but Reason (R) is true."
            ],
            "answerIndex": 0,
            "rubric": "Both (A) and (R) are true, and (R) explains why sin⁻¹(−x) = −sin⁻¹(x)."
          },
          {
            "id": "q14",
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Assertion-Reason",
            "question": "Assertion (A): If a < −1, then cos⁻¹(a) does not exist in ℝ.\nReason (R): The maximum value of cos θ for real θ is 1 and the minimum is −1.",
            "options": [
              "Both Assertion (A) and Reason (R) are true and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true but Reason (R) is false.",
              "Assertion (A) is false but Reason (R) is true."
            ],
            "answerIndex": 0,
            "rubric": "Both true and (R) directly explains (A)."
          },
          {
            "id": "q15",
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Assertion-Reason",
            "question": "Assertion (A): The graph of y = cot⁻¹(x) crosses the y-axis at (0, π/2) and has no x-intercept.\nReason (R): The range of cot⁻¹(x) is (0, π), which does not contain 0.",
            "options": [
              "Both Assertion (A) and Reason (R) are true and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true but Reason (R) is false.",
              "Assertion (A) is false but Reason (R) is true."
            ],
            "answerIndex": 0,
            "rubric": "cot⁻¹(0) = π/2, and 0 ∉ (0, π) so y never equals 0. Both true and R explains A."
          },
          {
            "id": "q16",
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Equation with ITF",
            "question": "Find the value(s) of x satisfying sin⁻¹(x) = 2 cos⁻¹(x).",
            "hint": "Put θ = cos⁻¹(x) ∈ [0, π], so x = cos θ and sin⁻¹(x) = 2θ ∈ [−π/2, π/2].",
            "rubric": "1M bounding θ ∈ [0, π/4] + 1M solving sin(2θ) = cos θ to get x = √3/2.",
            "modelAnswer": "Let θ = cos⁻¹(x). Then x = cos θ and sin⁻¹(x) = 2θ.\nSince sin⁻¹(x) ∈ [−π/2, π/2] and θ ≥ 0, we need 0 ≤ θ ≤ π/4.\nTaking sine: cos θ = sin(2θ) = 2 sin θ cos θ.\nSince θ ∈ [0, π/4], cos θ ≠ 0. Dividing by cos θ:\n1 = 2 sin θ ⇒ sin θ = 1/2 ⇒ θ = π/6.\nHence x = cos(π/6) = √3/2."
          },
          {
            "id": "q17",
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Domain of Logarithmic ITF",
            "question": "Find the domain of f(x) = cos⁻¹((x − 1)/(x + 1)).",
            "hint": "Solve −1 ≤ (x − 1)/(x + 1) ≤ 1 with x ≠ −1.",
            "rubric": "1M setting up both inequalities + 1M concluding [0, ∞).",
            "modelAnswer": "Condition: x ≠ −1 and −1 ≤ (x − 1)/(x + 1) ≤ 1.\n• Left: (x − 1)/(x + 1) + 1 ≥ 0 ⇒ 2x/(x + 1) ≥ 0 ⇒ x < −1 or x ≥ 0.\n• Right: (x − 1)/(x + 1) − 1 ≤ 0 ⇒ −2/(x + 1) ≤ 0 ⇒ x + 1 > 0 ⇒ x > −1.\nIntersection of both gives x ≥ 0, i.e., Domain = [0, ∞)."
          },
          {
            "id": "q18",
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Algebraic Identity via Trig",
            "question": "Evaluate: cos(2 tan⁻¹(1/7)) and sin(2 tan⁻¹(3/4)).",
            "hint": "Use cos 2θ = (1 − tan²θ)/(1 + tan²θ) and sin 2θ = 2 tan θ/(1 + tan²θ).",
            "rubric": "1M each exact simplified fraction.",
            "modelAnswer": "1. Let θ = tan⁻¹(1/7), tan θ = 1/7.\ncos 2θ = (1 − 1/49)/(1 + 1/49) = 48/50 = 24/25.\n\n2. Let φ = tan⁻¹(3/4), tan φ = 3/4.\nsin 2φ = 2(3/4)/(1 + 9/16) = (3/2)/(25/16) = 24/25."
          },
          {
            "id": "q19",
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Piecewise Simplification",
            "question": "Let f(x) = sin⁻¹(2x/(1 + x²)). Using x = tan θ, express f(x) in terms of θ = tan⁻¹(x) for (i) |x| ≤ 1, (ii) x > 1, and (iii) x < −1.",
            "hint": "2θ lies in [−π/2, π/2], (π/2, π), or (−π, −π/2) respectively.",
            "rubric": "1M for each of the three intervals with exact branch check.",
            "modelAnswer": "Put x = tan θ, θ ∈ (−π/2, π/2). Then 2x/(1 + x²) = sin(2θ).\n(i) |x| ≤ 1 ⇒ −π/4 ≤ θ ≤ π/4 ⇒ −π/2 ≤ 2θ ≤ π/2.\nHence f(x) = 2θ = 2 tan⁻¹(x).\n(ii) x > 1 ⇒ π/4 < θ < π/2 ⇒ π/2 < 2θ < π.\nHere π − 2θ ∈ (0, π/2) and sin(π − 2θ) = sin 2θ.\nHence f(x) = π − 2θ = π − 2 tan⁻¹(x).\n(iii) x < −1 ⇒ −π/2 < θ < −π/4 ⇒ −π < 2θ < −π/2.\nHere −π − 2θ ∈ (−π/2, 0) and sin(−π − 2θ) = sin 2θ.\nHence f(x) = −π − 2θ = −π − 2 tan⁻¹(x)."
          },
          {
            "id": "q20",
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Non-standard Radian Evaluation",
            "question": "Find the exact value of: sin⁻¹(sin 3) + cos⁻¹(cos 4) + tan⁻¹(tan 5).",
            "hint": "Compare each number in radians against π ≈ 3.1416 and 2π ≈ 6.2832.",
            "rubric": "1M each term cleanly reduced to its principal value branch.",
            "modelAnswer": "Note π ≈ 3.14, 2π ≈ 6.28.\n1. π − 3 ≈ 0.14 ∈ [−π/2, π/2] and sin(π − 3) = sin 3 ⇒ sin⁻¹(sin 3) = π − 3.\n2. 2π − 4 ≈ 2.28 ∈ [0, π] and cos(2π − 4) = cos 4 ⇒ cos⁻¹(cos 4) = 2π − 4.\n3. 5 − 2π ≈ −1.28 ∈ (−π/2, π/2) and tan(5 − 2π) = tan 5 ⇒ tan⁻¹(tan 5) = 5 − 2π.\nSum = (π − 3) + (2π − 4) + (5 − 2π) = π − 2."
          },
          {
            "id": "q21",
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Range Optimization",
            "question": "Find the exact range of the function f(x) = tan⁻¹((x² − 1)/(x² + 1)).",
            "hint": "Rewrite (x² − 1)/(x² + 1) = 1 − 2/(x² + 1) to find its range first.",
            "rubric": "1.5M inner range [−1, 1) + 1.5M final range [−π/4, π/4).",
            "modelAnswer": "Let u = (x² − 1)/(x² + 1) = 1 − 2/(x² + 1).\nSince x² ≥ 0 ⇒ x² + 1 ≥ 1 ⇒ 0 < 2/(x² + 1) ≤ 2.\nThus −2 ≤ −2/(x² + 1) < 0 ⇒ −1 ≤ 1 − 2/(x² + 1) < 1.\nSo u ∈ [−1, 1), attaining −1 at x = 0 and approaching 1 as x → ±∞.\nSince tan⁻¹ is strictly increasing on ℝ:\nRange(f) = [tan⁻¹(−1), tan⁻¹(1)) = [−π/4, π/4)."
          },
          {
            "id": "q22",
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "Simplification & Branch Analysis",
            "question": "Simplify tan⁻¹((√(1 + x²) − 1)/x), x ≠ 0, using x = tan θ.\n(i) Carry out the simplification for x ∈ ℝ − {0}. (3M)\n(ii) Evaluate the expression at x = 1/√3 and x = −√3, verifying numerically against the simplified formula. (2M)",
            "hint": "Note that for θ ∈ (−π/2, π/2), sec θ > 0 so √(1 + tan²θ) = sec θ unconditionally.",
            "rubric": "3M complete simplification + 2M numeric verification at both points.",
            "modelAnswer": "(i) Put x = tan θ, θ = tan⁻¹(x) ∈ (−π/2, π/2) − {0}.\nSince cos θ > 0 on (−π/2, π/2), √(1 + tan²θ) = sec θ.\n(sec θ − 1)/tan θ = (1 − cos θ)/sin θ = [2sin²(θ/2)] / [2sin(θ/2)cos(θ/2)] = tan(θ/2).\nSince θ ∈ (−π/2, π/2), θ/2 ∈ (−π/4, π/4) ⊂ (−π/2, π/2).\nTherefore, tan⁻¹(tan(θ/2)) = θ/2 = (1/2) tan⁻¹(x) for ALL x ≠ 0.\n\n(ii) At x = 1/√3: tan⁻¹(x) = π/6 ⇒ (1/2)(π/6) = π/12.\nDirect: (√(4/3) − 1)/(1/√3) = 2 − √3 = tan(π/12) ⇒ tan⁻¹(2 − √3) = π/12. Matches!\nAt x = −√3: tan⁻¹(x) = −π/3 ⇒ (1/2)(−π/3) = −π/6.\nDirect: (√4 − 1)/(−√3) = −1/√3 ⇒ tan⁻¹(−1/√3) = −π/6. Matches!"
          },
          {
            "id": "q23",
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "Nested Trigonometric Equation",
            "question": "Consider the function f(x) = 3 sin⁻¹(x) + 2 cos⁻¹(x).\n(i) Find the domain of f(x). (1M)\n(ii) Express f(x) solely in terms of sin⁻¹(x) using the principal-branch relation sin⁻¹(x) + cos⁻¹(x) = π/2. (1.5M)\n(iii) Find the range of f(x). (1.5M)\n(iv) Solve f(x) = 7π/6. (1M)",
            "hint": "From u = sin⁻¹x, cos(π/2 − u) = sin u = x and π/2 − u ∈ [0, π].",
            "rubric": "1M domain + 1.5M expression π + sin⁻¹x + 1.5M range [π/2, 3π/2] + 1M solution x = 1/2.",
            "modelAnswer": "(i) Domain is [−1, 1].\n(ii) Let u = sin⁻¹(x) ∈ [−π/2, π/2]. Then π/2 − u ∈ [0, π] and cos(π/2 − u) = sin u = x.\nHence cos⁻¹(x) = π/2 − u = π/2 − sin⁻¹(x).\nSubstituting: f(x) = 3 sin⁻¹(x) + 2(π/2 − sin⁻¹(x)) = π + sin⁻¹(x).\n(iii) Since sin⁻¹(x) ∈ [−π/2, π/2] and is strictly increasing:\nRange(f) = [π − π/2, π + π/2] = [π/2, 3π/2].\n(iv) π + sin⁻¹(x) = 7π/6 ⇒ sin⁻¹(x) = π/6 ⇒ x = sin(π/6) = 1/2."
          }
        ]
      }
    ]
  },
  {
    "id": "maths-ch03",
    "number": 3,
    "name": "Matrices",
    "unit": "Unit II: Algebra",
    "book": "NCERT Part I",
    "weightage": 5,
    "keyTopics": [
      "Types, Order & Equality of Matrices",
      "Matrix Addition, Scalar Multiplication & Product",
      "Transpose, Symmetric & Skew-Symmetric Matrices",
      "Invertible Matrices & Uniqueness of Inverse"
    ],
    "deletedTopics": [
      "Elementary row and column operations (transformations) for finding the inverse of a matrix"
    ],
    "tests": [
      {
        "id": "maths-ch03-t1",
        "title": "Foundation — Matrix Types, Algebra & Transpose",
        "level": 1,
        "levelLabel": "Foundation",
        "durationMins": 60,
        "sourceTag": "NCERT Direct & Core (2026-27)",
        "totalMarks": 40,
        "questions": [
          {
            "id": "q1",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Order & Elements",
            "question": "If a matrix has 12 elements, how many possible orders can it have?",
            "options": [
              "4",
              "5",
              "6",
              "8"
            ],
            "answerIndex": 2,
            "rubric": "Orders: 1×12, 2×6, 3×4, 4×3, 6×2, 12×1 ⇒ 6 possible orders."
          },
          {
            "id": "q2",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Matrix Construction",
            "question": "A 2×2 matrix A = [a_ij] where a_ij = (i + j)²/2 has element a₁₂ equal to:",
            "options": [
              "2",
              "9/2",
              "4",
              "8"
            ],
            "answerIndex": 1,
            "rubric": "a₁₂ = (1 + 2)²/2 = 9/2."
          },
          {
            "id": "q3",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Diagonal Matrix",
            "question": "The number of all possible matrices of order 2×2 with each entry 0 or 1 is:",
            "options": [
              "4",
              "8",
              "16",
              "32"
            ],
            "answerIndex": 2,
            "rubric": "4 entries, each has 2 choices ⇒ 2⁴ = 16."
          },
          {
            "id": "q4",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Matrix Multiplication Order",
            "question": "If A is of order 2×3 and B is of order 3×4, then the order of AB is:",
            "options": [
              "3×3",
              "2×4",
              "4×2",
              "Not defined"
            ],
            "answerIndex": 1,
            "rubric": "(2×3)(3×4) gives order 2×4."
          },
          {
            "id": "q5",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Skew-Symmetric Diagonal",
            "question": "Every diagonal element of a skew-symmetric matrix is:",
            "options": [
              "1",
              "−1",
              "0",
              "Any real number"
            ],
            "answerIndex": 2,
            "rubric": "a_ii = −a_ii ⇒ 2a_ii = 0 ⇒ a_ii = 0."
          },
          {
            "id": "q6",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Transpose Property",
            "question": "For any two matrices A and B such that AB is defined, (AB)ᵀ equals:",
            "options": [
              "AᵀBᵀ",
              "BᵀAᵀ",
              "ABᵀ",
              "AᵀB"
            ],
            "answerIndex": 1,
            "rubric": "Reversal law of transpose: (AB)ᵀ = BᵀAᵀ."
          },
          {
            "id": "q7",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Symmetric Matrix",
            "question": "If A = [[2, x], [5, 3]] is symmetric, then x equals:",
            "options": [
              "2",
              "3",
              "5",
              "−5"
            ],
            "answerIndex": 2,
            "rubric": "Symmetric means a₁₂ = a₂₁ ⇒ x = 5."
          },
          {
            "id": "q8",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Skew-Symmetric Entry",
            "question": "If A = [[0, 3], [y, 0]] is skew-symmetric, then y equals:",
            "options": [
              "3",
              "−3",
              "0",
              "1/3"
            ],
            "answerIndex": 1,
            "rubric": "Skew-symmetric means a₂₁ = −a₁₂ ⇒ y = −3."
          },
          {
            "id": "q9",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Matrix Addition",
            "question": "If A = [[1, 2], [3, 4]] and B = [[4, 3], [2, 1]], then A + B is:",
            "options": [
              "[[5, 5], [5, 5]]",
              "[[−3, −1], [1, 3]]",
              "[[4, 6], [6, 4]]",
              "[[5, 6], [5, 5]]"
            ],
            "answerIndex": 0,
            "rubric": "Add entrywise: 1+4=5, 2+3=5, 3+2=5, 4+1=5."
          },
          {
            "id": "q10",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Scalar Matrix",
            "question": "A square matrix A = [a_ij] where a_ij = 0 for i ≠ j and a_ii = k (k ≠ 0) is called a:",
            "options": [
              "Identity matrix",
              "Scalar matrix",
              "Null matrix",
              "Symmetric-only matrix"
            ],
            "answerIndex": 1,
            "rubric": "A diagonal matrix with all diagonal elements equal to k is a scalar matrix."
          },
          {
            "id": "q11",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Identity Matrix Power",
            "question": "If I is a 3×3 identity matrix, then I⁵ equals:",
            "options": [
              "5I",
              "I",
              "0",
              "I³ − I"
            ],
            "answerIndex": 1,
            "rubric": "Iⁿ = I for every positive integer n."
          },
          {
            "id": "q12",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Trace/Sum",
            "question": "If A = [[1, −1], [−1, 1]], then A² equals:",
            "options": [
              "A",
              "2A",
              "−2A",
              "O"
            ],
            "answerIndex": 1,
            "rubric": "A² = [[1+1, −1−1], [−1−1, 1+1]] = [[2, −2], [−2, 2]] = 2A."
          },
          {
            "id": "q13",
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Assertion-Reason",
            "question": "Assertion (A): If A is a square matrix, then A + Aᵀ is always a symmetric matrix.\nReason (R): (A + Aᵀ)ᵀ = Aᵀ + (Aᵀ)ᵀ = Aᵀ + A = A + Aᵀ.",
            "options": [
              "Both Assertion (A) and Reason (R) are true and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true but Reason (R) is false.",
              "Assertion (A) is false but Reason (R) is true."
            ],
            "answerIndex": 0,
            "rubric": "Both (A) and (R) are true, and (R) directly proves (A)."
          },
          {
            "id": "q14",
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Assertion-Reason",
            "question": "Assertion (A): For any two 2×2 matrices A and B, (A + B)² = A² + 2AB + B² always holds.\nReason (R): In general, matrix multiplication is not commutative, i.e., AB ≠ BA.",
            "options": [
              "Both Assertion (A) and Reason (R) are true and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true but Reason (R) is false.",
              "Assertion (A) is false but Reason (R) is true."
            ],
            "answerIndex": 3,
            "rubric": "(A + B)² = A² + AB + BA + B², which equals A² + 2AB + B² only when AB = BA. Thus (A) is false and (R) is true."
          },
          {
            "id": "q15",
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Assertion-Reason",
            "question": "Assertion (A): A matrix which is both symmetric and skew-symmetric must be a zero matrix.\nReason (R): If Aᵀ = A and Aᵀ = −A, then A = −A ⇒ 2A = O ⇒ A = O.",
            "options": [
              "Both Assertion (A) and Reason (R) are true and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true but Reason (R) is false.",
              "Assertion (A) is false but Reason (R) is true."
            ],
            "answerIndex": 0,
            "rubric": "Both (A) and (R) are true, and (R) directly explains (A)."
          },
          {
            "id": "q16",
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Matrix Equation",
            "question": "Find x and y if 2[[1, 3], [0, x]] + [[y, 0], [1, 2]] = [[5, 6], [1, 8]].",
            "hint": "Multiply scalar 2, add matrices, and equate corresponding entries.",
            "rubric": "1M finding y = 3 + 1M finding x = 3.",
            "modelAnswer": "LHS = [[2, 6], [0, 2x]] + [[y, 0], [1, 2]] = [[2 + y, 6], [1, 2x + 2]].\nEquating to [[5, 6], [1, 8]]:\n2 + y = 5 ⇒ y = 3.\n2x + 2 = 8 ⇒ 2x = 6 ⇒ x = 3."
          },
          {
            "id": "q17",
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Matrix Multiplication",
            "question": "If A = [[2, 4], [3, 2]] and B = [[1, 3], [−2, 5]], compute AB and BA, and show that AB ≠ BA.",
            "hint": "Use row-by-column multiplication carefully.",
            "rubric": "1M accurate AB + 1M accurate BA showing AB ≠ BA.",
            "modelAnswer": "AB = [[2(1)+4(−2), 2(3)+4(5)], [3(1)+2(−2), 3(3)+2(5)]] = [[−6, 26], [−1, 19]].\nBA = [[1(2)+3(3), 1(4)+3(2)], [−2(2)+5(3), −2(4)+5(2)]] = [[11, 10], [11, 2]].\nClearly AB ≠ BA."
          },
          {
            "id": "q18",
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Non-zero Zero Product",
            "question": "Give an example of two non-zero 2×2 matrices A and B such that AB = O (the zero matrix).",
            "hint": "Put entries in column 1 of A and row 2 of B.",
            "rubric": "1M valid non-zero A, B + 1M product verification AB = O.",
            "modelAnswer": "Take A = [[1, 0], [0, 0]] ≠ O and B = [[0, 0], [0, 1]] ≠ O.\nThen AB = [[1·0+0·0, 1·0+0·1], [0·0+0·0, 0·0+0·1]] = [[0, 0], [0, 0]] = O."
          },
          {
            "id": "q19",
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Quadratic Matrix Expression",
            "question": "If A = [[3, 1], [−1, 2]], show that A² − 5A + 7I = O. Hence find A³.",
            "hint": "Compute A² first, substitute into the expression, then multiply the identity by A.",
            "rubric": "1M A² + 1M verification = O + 1M A³.",
            "modelAnswer": "A² = [[3, 1], [−1, 2]][[3, 1], [−1, 2]] = [[8, 5], [−5, 3]].\n5A = [[15, 5], [−5, 10]], 7I = [[7, 0], [0, 7]].\nA² − 5A + 7I = [[8−15+7, 5−5+0], [−5+5+0, 3−10+7]] = [[0, 0], [0, 0]] = O.\nNow A² = 5A − 7I ⇒ A³ = 5A² − 7A = 5(5A − 7I) − 7A = 18A − 35I\n= [[54−35, 18], [−18, 36−35]] = [[19, 18], [−18, 1]]."
          },
          {
            "id": "q20",
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Verify Reversal Law",
            "question": "If A = [[−2], [4], [5]] and B = [1, 3, −6], verify that (AB)ᵀ = BᵀAᵀ.",
            "hint": "AB is a 3×3 matrix; Bᵀ is 3×1 and Aᵀ is 1×3.",
            "rubric": "1M AB + 0.5M (AB)ᵀ + 1.5M BᵀAᵀ and equality.",
            "modelAnswer": "AB = [[−2, −6, 12], [4, 12, −24], [5, 15, −30]].\n(AB)ᵀ = [[−2, 4, 5], [−6, 12, 15], [12, −24, −30]].\nNow Bᵀ = [[1], [3], [−6]] and Aᵀ = [−2, 4, 5].\nBᵀAᵀ = [[−2, 4, 5], [−6, 12, 15], [12, −24, −30]] = (AB)ᵀ. Verified."
          },
          {
            "id": "q21",
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Symmetric/Skew Decomposition (2×2)",
            "question": "Express the matrix A = [[3, 5], [1, −1]] as the sum of a symmetric matrix P and a skew-symmetric matrix Q.",
            "hint": "Use P = (1/2)(A + Aᵀ) and Q = (1/2)(A − Aᵀ).",
            "rubric": "1M P + 1M Q + 1M verification of symmetry/skew-symmetry and P + Q = A.",
            "modelAnswer": "Aᵀ = [[3, 1], [5, −1]].\nP = (1/2)(A + Aᵀ) = (1/2)[[6, 6], [6, −2]] = [[3, 3], [3, −1]] (since Pᵀ = P, symmetric).\nQ = (1/2)(A − Aᵀ) = (1/2)[[0, 4], [−4, 0]] = [[0, 2], [−2, 0]] (since Qᵀ = −Q, skew-symmetric).\nCheck: P + Q = [[3, 5], [1, −1]] = A."
          },
          {
            "id": "q22",
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "3×3 Symmetric & Skew Decomposition",
            "question": "Express the matrix B = [[2, −2, −4], [−1, 3, 4], [1, −2, −3]] as the sum of a symmetric and a skew-symmetric matrix. Verify explicitly that the first matrix is symmetric, the second is skew-symmetric, and their sum equals B.",
            "hint": "Compute Bᵀ, then P = (B + Bᵀ)/2 and Q = (B − Bᵀ)/2.",
            "rubric": "1M Bᵀ + 1.5M P & verification + 1.5M Q & verification + 1M sum = B.",
            "modelAnswer": "Bᵀ = [[2, −1, 1], [−2, 3, −2], [−4, 4, −3]].\nP = (1/2)(B + Bᵀ) = (1/2)[[4, −3, −3], [−3, 6, 2], [−3, 2, −6]] = [[2, −3/2, −3/2], [−3/2, 3, 1], [−3/2, 1, −3]].\nSince Pᵀ = P, P is symmetric.\n\nQ = (1/2)(B − Bᵀ) = (1/2)[[0, −1, −5], [1, 0, 6], [5, −6, 0]] = [[0, −1/2, −5/2], [1/2, 0, 3], [5/2, −3, 0]].\nSince Qᵀ = −Q, Q is skew-symmetric.\n\nSum: P + Q = [[2, −2, −4], [−1, 3, 4], [1, −2, −3]] = B."
          },
          {
            "id": "q23",
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "Matrix Polynomial & Trigonometry",
            "question": "Let A = [[0, −tan(α/2)], [tan(α/2), 0]] and I be the identity matrix of order 2. Show that I + A = (I − A)[[cos α, −sin α], [sin α, cos α]].",
            "hint": "Let t = tan(α/2), and express cos α = (1−t²)/(1+t²), sin α = 2t/(1+t²).",
            "rubric": "1M LHS + 1M trigonometric substitution + 2M matrix multiplication + 1M simplification = LHS.",
            "modelAnswer": "Let t = tan(α/2). Then cos α = (1 − t²)/(1 + t²) and sin α = 2t/(1 + t²).\nLHS = I + A = [[1, −t], [t, 1]].\nI − A = [[1, t], [−t, 1]].\nRHS = (1/(1+t²)) [[1, t], [−t, 1]] [[1 − t², −2t], [2t, 1 − t²]]\nEntry (1,1): (1 − t² + 2t²)/(1 + t²) = (1 + t²)/(1 + t²) = 1.\nEntry (1,2): (−2t + t − t³)/(1 + t²) = −t(1 + t²)/(1 + t²) = −t.\nEntry (2,1): (−t + t³ + 2t)/(1 + t²) = t(1 + t²)/(1 + t²) = t.\nEntry (2,2): (2t² + 1 − t²)/(1 + t²) = (1 + t²)/(1 + t²) = 1.\nThus RHS = [[1, −t], [t, 1]] = LHS. Hence proved."
          }
        ]
      },
      {
        "id": "maths-ch03-t2",
        "title": "Board Standard — Exemplar & Board Standard",
        "level": 2,
        "levelLabel": "Board Standard",
        "durationMins": 75,
        "sourceTag": "Exemplar & Sample Paper 2026-27",
        "totalMarks": 40,
        "questions": [
          {
            "id": "q1",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Skew-Symmetric Combination",
            "question": "If A and B are symmetric matrices of the same order, then AB − BA is a:",
            "options": [
              "Symmetric matrix",
              "Skew-symmetric matrix",
              "Zero matrix",
              "Identity matrix"
            ],
            "answerIndex": 1,
            "rubric": "(AB − BA)ᵀ = BᵀAᵀ − AᵀBᵀ = BA − AB = −(AB − BA)."
          },
          {
            "id": "q2",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Symmetric Combination",
            "question": "If A is a skew-symmetric matrix and B is any square matrix of same order, then BᵀAB is:",
            "options": [
              "Symmetric",
              "Skew-symmetric",
              "Diagonal",
              "Identity"
            ],
            "answerIndex": 1,
            "rubric": "(BᵀAB)ᵀ = BᵀAᵀ(Bᵀ)ᵀ = Bᵀ(−A)B = −BᵀAB."
          },
          {
            "id": "q3",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Cosine Identity",
            "question": "If A = [[cos α, −sin α], [sin α, cos α]] and A + Aᵀ = I, then the value of α is:",
            "options": [
              "π/6",
              "π/3",
              "π",
              "3π/2"
            ],
            "answerIndex": 1,
            "rubric": "A + Aᵀ = [[2cos α, 0], [0, 2cos α]] = I ⇒ 2cos α = 1 ⇒ cos α = 1/2 ⇒ α = π/3."
          },
          {
            "id": "q4",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Matrix Dimensions",
            "question": "Assume X, Y, Z are matrices of order 2×n, 3×k, 2×p respectively. For the expression XY + Z to be defined, what restriction must hold on n, k, p?",
            "options": [
              "n = 3, k = p",
              "n = 2, k = 3",
              "n = 3, k = 2",
              "n = p, k = 3"
            ],
            "answerIndex": 0,
            "rubric": "XY defined ⇒ n = 3; order of XY is 2×k. Adding Z (2×p) ⇒ k = p."
          },
          {
            "id": "q5",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Binomial Expansion",
            "question": "If A is a square matrix such that A² = A, then (I + A)³ − 7A equals:",
            "options": [
              "A",
              "I − A",
              "I",
              "3A"
            ],
            "answerIndex": 2,
            "rubric": "(I + A)³ = I + 3A + 3A² + A³ = I + 3A + 3A + A = I + 7A. Subtract 7A ⇒ I."
          },
          {
            "id": "q6",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Trace & Power",
            "question": "If A = [[α, β], [γ, −α]] is such that A² = I, then:",
            "options": [
              "1 + α² + βγ = 0",
              "1 − α² + βγ = 0",
              "1 − α² − βγ = 0",
              "1 + α² − βγ = 0"
            ],
            "answerIndex": 2,
            "rubric": "A² = [[α² + βγ, 0], [0, α² + βγ]] = I ⇒ α² + βγ = 1 ⇒ 1 − α² − βγ = 0."
          },
          {
            "id": "q7",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Total Matrices",
            "question": "The number of all possible 3×3 matrices with each entry 0 or 1 is:",
            "options": [
              "27",
              "18",
              "81",
              "512"
            ],
            "answerIndex": 3,
            "rubric": "9 entries with 2 choices each ⇒ 2⁹ = 512."
          },
          {
            "id": "q8",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Matrix Equality",
            "question": "If [[x + y, 2], [5 + z, xy]] = [[6, 2], [5, 8]], then z is:",
            "options": [
              "2",
              "0",
              "4",
              "−5"
            ],
            "answerIndex": 1,
            "rubric": "5 + z = 5 ⇒ z = 0."
          },
          {
            "id": "q9",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Powers of Rotation Matrix",
            "question": "If A = [[cos θ, sin θ], [−sin θ, cos θ]], then A³ equals:",
            "options": [
              "[[cos³θ, sin³θ], [−sin³θ, cos³θ]]",
              "[[cos 3θ, sin 3θ], [−sin 3θ, cos 3θ]]",
              "[[3cos θ, 3sin θ], [−3sin θ, 3cos θ]]",
              "I"
            ],
            "answerIndex": 1,
            "rubric": "Aⁿ = [[cos nθ, sin nθ], [−sin nθ, cos nθ]]."
          },
          {
            "id": "q10",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Invertible Definition",
            "question": "For two square matrices A and B of order n, B is the inverse of A if:",
            "options": [
              "AB = O",
              "AB = BA = I",
              "A + B = I",
              "AB = A only"
            ],
            "answerIndex": 1,
            "rubric": "By definition, square matrix A is invertible if there exists B such that AB = BA = I."
          },
          {
            "id": "q11",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Odd Order Skew-Symmetric",
            "question": "If A is a skew-symmetric matrix of order 3, then the sum of its diagonal elements (trace) is:",
            "options": [
              "3",
              "−3",
              "0",
              "Depends on entries"
            ],
            "answerIndex": 2,
            "rubric": "Every diagonal element is 0, so trace = 0."
          },
          {
            "id": "q12",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Transpose Equality",
            "question": "If A = [[1, 2], [3, 4]] and B = [[0, 1], [1, 0]], then (A + B)ᵀ equals:",
            "options": [
              "[[1, 3], [4, 4]]",
              "[[1, 4], [3, 4]]",
              "[[1, 2], [3, 4]]",
              "[[2, 3], [4, 5]]"
            ],
            "answerIndex": 1,
            "rubric": "A + B = [[1, 3], [4, 4]]. Transpose = [[1, 4], [3, 4]]."
          },
          {
            "id": "q13",
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Assertion-Reason",
            "question": "Assertion (A): If a square matrix A is invertible, then its inverse is unique.\nReason (R): If B and C are two inverses of A, then B = BI = B(AC) = (BA)C = IC = C.",
            "options": [
              "Both Assertion (A) and Reason (R) are true and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true but Reason (R) is false.",
              "Assertion (A) is false but Reason (R) is true."
            ],
            "answerIndex": 0,
            "rubric": "Standard NCERT proof of uniqueness of inverse. Both true and R explains A."
          },
          {
            "id": "q14",
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Assertion-Reason",
            "question": "Assertion (A): If A and B are symmetric matrices of the same order, then AB is always symmetric.\nReason (R): (AB)ᵀ = BᵀAᵀ = BA.",
            "options": [
              "Both Assertion (A) and Reason (R) are true and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true but Reason (R) is false.",
              "Assertion (A) is false but Reason (R) is true."
            ],
            "answerIndex": 3,
            "rubric": "AB is symmetric iff AB = BA. So (A) is false and (R) is true."
          },
          {
            "id": "q15",
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Assertion-Reason",
            "question": "Assertion (A): Matrix multiplication satisfies the associative law: (AB)C = A(BC) whenever products are defined.\nReason (R): If A is m×n, B is n×p, C is p×q, both (AB)C and A(BC) have order m×q.",
            "options": [
              "Both Assertion (A) and Reason (R) are true and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true but Reason (R) is false.",
              "Assertion (A) is false but Reason (R) is true."
            ],
            "answerIndex": 1,
            "rubric": "Both statements are true, but matching dimensions alone does not prove associativity."
          },
          {
            "id": "q16",
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Find Matrix X",
            "question": "Find a 2×2 matrix X such that X [[1, 2, 3], [4, 5, 6]] = [[−7, −8, −9], [2, 4, 6]].",
            "hint": "Let X = [[a, b], [c, d]] and equate entries of the first two columns; verify with column 3.",
            "rubric": "1M setting up equations + 1M exact matrix X verified against column 3.",
            "modelAnswer": "Let X = [[a, b], [c, d]].\nRow 1: a + 4b = −7 and 2a + 5b = −8.\nMultiply first by 2: 2a + 8b = −14. Subtract: 3b = −6 ⇒ b = −2, then a = 1.\nCheck col 3: 3(1) + 6(−2) = −9 ✓.\nRow 2: c + 4d = 2 and 2c + 5d = 4.\nSubtract: 3d = 0 ⇒ d = 0, then c = 2.\nCheck col 3: 3(2) + 6(0) = 6 ✓.\nHence X = [[1, −2], [2, 0]]."
          },
          {
            "id": "q17",
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Solve Linear System in Matrices",
            "question": "Find matrices X and Y if X + Y = [[7, 0], [2, 5]] and X − Y = [[3, 0], [0, 3]].",
            "hint": "Add and subtract the two matrix equations.",
            "rubric": "1M finding X + 1M finding Y.",
            "modelAnswer": "Adding both: 2X = [[10, 0], [2, 8]] ⇒ X = [[5, 0], [1, 4]].\nSubtracting: 2Y = [[4, 0], [2, 2]] ⇒ Y = [[2, 0], [1, 1]]."
          },
          {
            "id": "q18",
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Transpose Inverse Theorem",
            "question": "If A and B are invertible matrices of the same order, prove that (AB)⁻¹ = B⁻¹A⁻¹.",
            "hint": "Show that (AB)(B⁻¹A⁻¹) = I and (B⁻¹A⁻¹)(AB) = I.",
            "rubric": "1M left product + 1M right product and conclusion.",
            "modelAnswer": "(AB)(B⁻¹A⁻¹) = A(BB⁻¹)A⁻¹ = AIA⁻¹ = AA⁻¹ = I.\n(B⁻¹A⁻¹)(AB) = B⁻¹(A⁻¹A)B = B⁻¹IB = B⁻¹B = I.\nSince the inverse of an invertible matrix is unique, (AB)⁻¹ = B⁻¹A⁻¹."
          },
          {
            "id": "q19",
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Zero Product with Trig",
            "question": "Show that the product of two matrices [[cos²θ, cos θ sin θ], [cos θ sin θ, sin²θ]] and [[cos²φ, cos φ sin φ], [cos φ sin φ, sin²φ]] is a zero matrix when θ and φ differ by an odd multiple of π/2.",
            "hint": "Factor cos(θ − φ) out of every entry in the product.",
            "rubric": "1.5M product entries simplified + 1.5M condition cos(θ − φ) = 0.",
            "modelAnswer": "Entry (1,1): cos²θ cos²φ + cos θ sin θ cos φ sin φ = cos θ cos φ cos(θ − φ).\nEntry (1,2): cos²θ cos φ sin φ + cos θ sin θ sin²φ = cos θ sin φ cos(θ − φ).\nEntry (2,1): cos θ sin θ cos²φ + sin²θ cos φ sin φ = sin θ cos φ cos(θ − φ).\nEntry (2,2): cos θ sin θ cos φ sin φ + sin²θ sin²φ = sin θ sin φ cos(θ − φ).\nWhen θ − φ = (2n + 1)π/2, cos(θ − φ) = 0, so every entry is 0 ⇒ product = O."
          },
          {
            "id": "q20",
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Find Unknown Matrix Element",
            "question": "Find the values of x, y, z if the matrix A = [[0, 2y, z], [x, y, −z], [x, −y, z]] satisfies AᵀA = I.",
            "hint": "Compute AᵀA and equate diagonal entries to 1.",
            "rubric": "1M AᵀA + 1.5M solving x², y², z² + 0.5M ± signs.",
            "modelAnswer": "Aᵀ = [[0, x, x], [2y, y, −y], [z, −z, z]].\nCompute AᵀA = I:\n• Entry (1,1) = 2x² = 1 ⇒ x = ±1/√2.\n• Entry (2,2) = 4y² + y² + y² = 6y² = 1 ⇒ y = ±1/√6.\n• Entry (3,3) = z² + z² + z² = 3z² = 1 ⇒ z = ±1/√3.\nCheck off-diagonal entries: (1,2) = 0·2y + x·y + x(−y) = 0; (1,3) = −xz + xz = 0; (2,3) = 2yz − yz − yz = 0.\nHence x = ±1/√2, y = ±1/√6, z = ±1/√3."
          },
          {
            "id": "q21",
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Find x from Matrix Equation",
            "question": "Find x such that [1, x, 1] [[1, 3, 2], [2, 5, 1], [15, 3, 2]] [[1], [2], [x]] = O.",
            "hint": "Multiply the first two matrices first to get a 1×3 row matrix.",
            "rubric": "1.5M intermediate row matrix + 1M quadratic equation + 0.5M roots.",
            "modelAnswer": "First product: [1 + 2x + 15, 3 + 5x + 3, 2 + x + 2] = [2x + 16, 5x + 6, x + 4].\nMultiply by [[1], [2], [x]]:\n(2x + 16)(1) + (5x + 6)(2) + (x + 4)(x) = 0\n⇒ 2x + 16 + 10x + 12 + x² + 4x = 0\n⇒ x² + 16x + 28 = 0\n⇒ (x + 14)(x + 2) = 0 ⇒ x = −2 or x = −14."
          },
          {
            "id": "q22",
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "Case Study: Business Matrix Multiplication",
            "question": "A manufacturer produces three products X, Y, Z sold in two markets.\nAnnual sales:\nMarket I: X = 10,000, Y = 2,000, Z = 18,000\nMarket II: X = 6,000, Y = 20,000, Z = 8,000\n(i) If unit sale prices of X, Y, Z are ₹2.50, ₹1.50, ₹1.00 respectively, find total revenue in each market using matrix algebra. (2.5M)\n(ii) If unit costs of X, Y, Z are ₹2.00, ₹1.00, ₹0.50 respectively, find the gross profit in each market and total gross profit. (2.5M)",
            "hint": "Form a 2×3 quantity matrix Q, 3×1 price matrix P, and 3×1 cost matrix C.",
            "rubric": "2.5M revenues + 2.5M profit matrix & total.",
            "modelAnswer": "Q = [[10000, 2000, 18000], [6000, 20000, 8000]] (order 2×3).\n(i) P = [[2.50], [1.50], [1.00]]. Revenue R = QP:\nMarket I: 25000 + 3000 + 18000 = ₹46,000.\nMarket II: 15000 + 30000 + 8000 = ₹53,000.\n(ii) Cost matrix C = [[2.00], [1.00], [0.50]].\nProfit per unit vector P − C = [[0.50], [0.50], [0.50]].\nProfit = Q(P − C):\nMarket I: 0.50(10000 + 2000 + 18000) = 0.50 × 30000 = ₹15,000.\nMarket II: 0.50(6000 + 20000 + 8000) = 0.50 × 34000 = ₹17,000.\nTotal Gross Profit = ₹15,000 + ₹17,000 = ₹32,000."
          },
          {
            "id": "q23",
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "3×3 Matrix Polynomial & Equation",
            "question": "If A = [[1, 0, 2], [0, 2, 1], [2, 0, 3]], compute A² and A³, and prove that A³ − 6A² + 7A + 2I = O.",
            "hint": "Compute A² accurately first, then multiply A² by A.",
            "rubric": "1.5M A² + 2M A³ + 1.5M exact cancellation verifying = O.",
            "modelAnswer": "A² = [[5, 0, 8], [2, 4, 5], [8, 0, 13]].\nA³ = A²A = [[21, 0, 34], [12, 8, 23], [34, 0, 55]].\n6A² = [[30, 0, 48], [12, 24, 30], [48, 0, 78]].\n7A = [[7, 0, 14], [0, 14, 7], [14, 0, 21]].\n2I = [[2, 0, 0], [0, 2, 0], [0, 0, 2]].\nA³ − 6A² + 7A + 2I:\nRow 1: [21−30+7+2, 0−0+0+0, 34−48+14+0] = [0, 0, 0].\nRow 2: [12−12+0+0, 8−24+14+2, 23−30+7+0] = [0, 0, 0].\nRow 3: [34−48+14+0, 0−0+0+0, 55−78+21+2] = [0, 0, 0].\nHence A³ − 6A² + 7A + 2I = O."
          }
        ]
      },
      {
        "id": "maths-ch03-t3",
        "title": "Mastery / Tough — HOTS & Algebraic Proofs",
        "level": 3,
        "levelLabel": "Mastery / Tough",
        "durationMins": 90,
        "sourceTag": "HOTS & Competency 2026-27",
        "totalMarks": 40,
        "questions": [
          {
            "id": "q1",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Symmetric & Skew Decomposition",
            "question": "If A is a square matrix and A = P + Q where P is symmetric and Q is skew-symmetric, then P − Q equals:",
            "options": [
              "A",
              "−A",
              "Aᵀ",
              "−Aᵀ"
            ],
            "answerIndex": 2,
            "rubric": "Aᵀ = Pᵀ + Qᵀ = P − Q."
          },
          {
            "id": "q2",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Matrix Polynomial",
            "question": "If A = [[0, 1], [1, 0]], then A⁴ equals:",
            "options": [
              "A",
              "−A",
              "I",
              "O"
            ],
            "answerIndex": 2,
            "rubric": "A² = I, so A⁴ = (A²)² = I."
          },
          {
            "id": "q3",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Nilpotent Matrix",
            "question": "If A = [[ab, b²], [−a², −ab]], then A² equals:",
            "options": [
              "A",
              "−A",
              "O",
              "a²b² I"
            ],
            "answerIndex": 2,
            "rubric": "A² = [[a²b²−a²b², ab³−ab³], [−a³b+a³b, −a²b²+a²b²]] = O."
          },
          {
            "id": "q4",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Symmetric Count",
            "question": "The number of symmetric 3×3 matrices with entries from {0, 1} is:",
            "options": [
              "2³",
              "2⁶",
              "2⁹",
              "3²"
            ],
            "answerIndex": 1,
            "rubric": "Independent entries = 3 diagonal + 3 upper triangular = 6 ⇒ 2⁶ = 64."
          },
          {
            "id": "q5",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Skew-Symmetric Count",
            "question": "The number of skew-symmetric 3×3 matrices with entries from {−1, 0, 1} is:",
            "options": [
              "3³",
              "3⁶",
              "3⁹",
              "2³"
            ],
            "answerIndex": 0,
            "rubric": "Diagonal is forced to 0; 3 upper triangular entries choose from 3 values each ⇒ 3³ = 27."
          },
          {
            "id": "q6",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Commuting Matrices",
            "question": "The matrices that commute with A = [[1, 0], [0, 2]] are all matrices of the form:",
            "options": [
              "Symmetric 2×2",
              "Diagonal 2×2",
              "Skew-symmetric 2×2",
              "Scalar 2×2 only"
            ],
            "answerIndex": 1,
            "rubric": "Let B = [[a,b],[c,d]]. AB = BA gives 2b = b ⇒ b = 0 and c = 2c ⇒ c = 0. So B is diagonal."
          },
          {
            "id": "q7",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Idempotent Property",
            "question": "If A² = A and B = I − A, then AB equals:",
            "options": [
              "I",
              "A",
              "B",
              "O"
            ],
            "answerIndex": 3,
            "rubric": "AB = A(I − A) = A − A² = A − A = O."
          },
          {
            "id": "q8",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Idempotent Power",
            "question": "If A is a square matrix with A² = A, then for any integer n ≥ 1, (I − A)ⁿ equals:",
            "options": [
              "I − nA",
              "I − A",
              "I + A",
              "O"
            ],
            "answerIndex": 1,
            "rubric": "(I − A)² = I − 2A + A² = I − A, so by induction (I − A)ⁿ = I − A."
          },
          {
            "id": "q9",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Transpose Product",
            "question": "For any matrix A of order 3×2, the order of AᵀA is:",
            "options": [
              "3×3",
              "2×2",
              "3×2",
              "2×3"
            ],
            "answerIndex": 1,
            "rubric": "Aᵀ is 2×3, A is 3×2 ⇒ AᵀA is 2×2."
          },
          {
            "id": "q10",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Symmetric Criterion",
            "question": "If A = [[5, x], [y, 0]] and A = Aᵀ, then:",
            "options": [
              "x = 0, y = 5",
              "x = 5, y = 0",
              "x = y",
              "x = −y"
            ],
            "answerIndex": 2,
            "rubric": "A = Aᵀ requires a₁₂ = a₂₁, i.e., x = y."
          },
          {
            "id": "q11",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Sum of Entries",
            "question": "If A = [[1, 1], [1, 1]], then the sum of all four entries of A¹⁰ is:",
            "options": [
              "2¹⁰",
              "2¹¹",
              "4¹⁰",
              "2⁹"
            ],
            "answerIndex": 1,
            "rubric": "Aⁿ = 2^(n−1) A. So A¹⁰ = 2⁹ A; sum of entries = 4 × 2⁹ = 2¹¹."
          },
          {
            "id": "q12",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Trace Property",
            "question": "If A = [[2, 3], [5, 7]] and B = [[1, 4], [2, 6]], then trace(AB) − trace(BA) equals:",
            "options": [
              "0",
              "1",
              "−1",
              "2"
            ],
            "answerIndex": 0,
            "rubric": "For any square matrices A, B of same order, tr(AB) = tr(BA)."
          },
          {
            "id": "q13",
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Assertion-Reason",
            "question": "Assertion (A): If A is a skew-symmetric matrix of order 3, then A² is a symmetric matrix.\nReason (R): (A²)ᵀ = (Aᵀ)² = (−A)² = A².",
            "options": [
              "Both Assertion (A) and Reason (R) are true and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true but Reason (R) is false.",
              "Assertion (A) is false but Reason (R) is true."
            ],
            "answerIndex": 0,
            "rubric": "Both (A) and (R) are true, and (R) directly proves (A)."
          },
          {
            "id": "q14",
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Assertion-Reason",
            "question": "Assertion (A): If A and B are square matrices such that AB = O, then either A = O or B = O.\nReason (R): Zero divisors exist in the ring of 2×2 matrices.",
            "options": [
              "Both Assertion (A) and Reason (R) are true and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true but Reason (R) is false.",
              "Assertion (A) is false but Reason (R) is true."
            ],
            "answerIndex": 3,
            "rubric": "Counterexample exists (non-zero matrices with AB = O), so (A) is false and (R) is true."
          },
          {
            "id": "q15",
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Assertion-Reason",
            "question": "Assertion (A): If A = [[1, 0], [0, 1]], then A⁻¹ = A.\nReason (R): For any invertible matrix A, (A⁻¹)ᵀ = (Aᵀ)⁻¹.",
            "options": [
              "Both Assertion (A) and Reason (R) are true and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true but Reason (R) is false.",
              "Assertion (A) is false but Reason (R) is true."
            ],
            "answerIndex": 1,
            "rubric": "Both statements are true, but (R) does not explain why I⁻¹ = I."
          },
          {
            "id": "q16",
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Matrix Induction",
            "question": "If A = [[1, 1], [0, 1]], find Aⁿ for any positive integer n and prove your formula by mathematical induction.",
            "hint": "Compute A², A³ to spot the pattern [[1, n], [0, 1]].",
            "rubric": "0.5M base case + 1.5M inductive step.",
            "modelAnswer": "Guess: Aⁿ = [[1, n], [0, 1]].\nBase case n = 1: A¹ = [[1, 1], [0, 1]] (true).\nInductive step: Assume Aᵏ = [[1, k], [0, 1]].\nThen Aᵏ⁺¹ = Aᵏ · A = [[1, k], [0, 1]] [[1, 1], [0, 1]] = [[1, k + 1], [0, 1]].\nHence by induction, Aⁿ = [[1, n], [0, 1]] for all n ∈ ℕ."
          },
          {
            "id": "q17",
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Symmetric Product Condition",
            "question": "If A and B are symmetric matrices of the same order, prove that AB is symmetric if and only if AB = BA.",
            "hint": "Evaluate (AB)ᵀ using Aᵀ = A and Bᵀ = B.",
            "rubric": "1M forward implication + 1M converse.",
            "modelAnswer": "Since A and B are symmetric, Aᵀ = A and Bᵀ = B.\nNow (AB)ᵀ = BᵀAᵀ = BA.\n• If AB is symmetric, then (AB)ᵀ = AB ⇒ BA = AB.\n• Conversely, if AB = BA, then (AB)ᵀ = BA = AB, so AB is symmetric."
          },
          {
            "id": "q18",
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Skew-Symmetric Diagonal Proof",
            "question": "Prove that for any square matrix A of order n, the matrix A − Aᵀ is skew-symmetric and BᵀAB is symmetric whenever A is symmetric.",
            "hint": "Take transpose of both expressions.",
            "rubric": "1M each proof.",
            "modelAnswer": "1. (A − Aᵀ)ᵀ = Aᵀ − (Aᵀ)ᵀ = Aᵀ − A = −(A − Aᵀ). Hence A − Aᵀ is skew-symmetric.\n2. If A is symmetric (Aᵀ = A), then (BᵀAB)ᵀ = BᵀAᵀ(Bᵀ)ᵀ = BᵀAB. Hence BᵀAB is symmetric."
          },
          {
            "id": "q19",
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Orthogonal-Type Matrix",
            "question": "If A = [[2, −1], [3, 4]], verify that AᵀA is symmetric. Also find a scalar k such that A² = kA − 11I.",
            "hint": "Check (AᵀA)ᵀ = AᵀA, and compute A² directly.",
            "rubric": "1M symmetry of AᵀA + 2M finding k = 6.",
            "modelAnswer": "AᵀA = [[2, 3], [−1, 4]][[2, −1], [3, 4]] = [[13, 10], [10, 17]].\nClearly (AᵀA)ᵀ = AᵀA, so AᵀA is symmetric.\nNow A² = [[2, −1], [3, 4]][[2, −1], [3, 4]] = [[1, −6], [18, 13]].\nAlso A² + 11I = [[12, −6], [18, 24]] = 6[[2, −1], [3, 4]] = 6A.\nTherefore k = 6."
          },
          {
            "id": "q20",
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Matrix Power by Induction",
            "question": "If A = [[3, −4], [1, −1]], prove by mathematical induction that Aⁿ = [[1 + 2n, −4n], [n, 1 − 2n]] for all n ∈ ℕ.",
            "hint": "Multiply Aᵏ by A and simplify each of the four entries.",
            "rubric": "0.5M base case + 2M inductive multiplication + 0.5M conclusion.",
            "modelAnswer": "Base case n = 1: [[1+2, −4], [1, 1−2]] = [[3, −4], [1, −1]] = A (true).\nInductive step: Assume formula holds for n = k.\nAᵏ⁺¹ = [[1+2k, −4k], [k, 1−2k]] [[3, −4], [1, −1]]\n• (1,1) = 3 + 6k − 4k = 1 + 2(k + 1)\n• (1,2) = −4 − 8k + 4k = −4(k + 1)\n• (2,1) = 3k + 1 − 2k = k + 1\n• (2,2) = −4k − 1 + 2k = 1 − 2(k + 1).\nHence formula holds for n = k + 1. Proved by induction."
          },
          {
            "id": "q21",
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Invertible Cancellation",
            "question": "If A and B are square matrices such that A² − A + I = O, prove that A is invertible and find A⁻¹ in terms of A and I.",
            "hint": "Rearrange to A(I − A) = I and also check (I − A)A = I.",
            "rubric": "1.5M left & right products = I + 1.5M concluding A⁻¹ = I − A.",
            "modelAnswer": "Given A² − A + I = O ⇒ A − A² = I ⇒ A(I − A) = I.\nAlso (I − A)A = A − A² = I.\nSince A(I − A) = (I − A)A = I, by definition of invertible matrix, A is invertible and A⁻¹ = I − A."
          },
          {
            "id": "q22",
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "Case Study: Investment Allocation",
            "question": "A trust fund has ₹30,000 that must be invested in two different types of bonds. The first bond pays 5% interest per year, and the second bond pays 7% interest per year.\n(i) Using matrix multiplication, determine how to divide ₹30,000 among the two bonds to obtain an annual total interest of ₹1,800. (2M)\n(ii) Repeat the calculation for an annual total interest of ₹2,000. (2M)\n(iii) What is the maximum possible annual interest achievable with this ₹30,000? (1M)",
            "hint": "Represent investments as [x, 30000 − x] and interest rates as [[5/100], [7/100]].",
            "rubric": "2M part (i) + 2M part (ii) + 1M part (iii).",
            "modelAnswer": "Let investment vector be A = [x, 30000 − x] and rate vector be R = [[0.05], [0.07]].\nInterest = AR = 0.05x + 0.07(30000 − x) = 2100 − 0.02x.\n(i) 2100 − 0.02x = 1800 ⇒ 0.02x = 300 ⇒ x = ₹15,000.\nSo invest ₹15,000 in 5% bond and ₹15,000 in 7% bond.\n(ii) 2100 − 0.02x = 2000 ⇒ 0.02x = 100 ⇒ x = ₹5,000.\nSo invest ₹5,000 in 5% bond and ₹25,000 in 7% bond.\n(iii) Maximum interest occurs when x = 0 (entire ₹30,000 in 7% bond), giving ₹2,100."
          },
          {
            "id": "q23",
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "Symmetric + Skew Uniqueness Proof",
            "question": "(i) Prove that every square matrix A can be uniquely expressed as the sum of a symmetric matrix P and a skew-symmetric matrix Q. (3.5M)\n(ii) If A is a 3×3 matrix with trace(A) = 12, find trace(P) and trace(Q) without knowing the entries of A. (1.5M)",
            "hint": "For uniqueness, assume A = R + S with Rᵀ = R, Sᵀ = −S, and take transpose.",
            "rubric": "1.5M existence + 2M uniqueness + 1.5M traces.",
            "modelAnswer": "(i) Existence: Write A = (1/2)(A + Aᵀ) + (1/2)(A − Aᵀ) = P + Q.\nPᵀ = (1/2)(Aᵀ + A) = P (symmetric).\nQᵀ = (1/2)(Aᵀ − A) = −Q (skew-symmetric).\nUniqueness: Suppose A = R + S where Rᵀ = R and Sᵀ = −S.\nTaking transpose: Aᵀ = Rᵀ + Sᵀ = R − S.\nAdding: A + Aᵀ = 2R ⇒ R = (1/2)(A + Aᵀ) = P.\nSubtracting: A − Aᵀ = 2S ⇒ S = (1/2)(A − Aᵀ) = Q.\nHence the decomposition is unique.\n\n(ii) Since Q is skew-symmetric, all its diagonal entries are 0, so trace(Q) = 0.\nSince A = P + Q, trace(A) = trace(P) + trace(Q) ⇒ trace(P) = trace(A) = 12."
          }
        ]
      }
    ]
  },
  {
    "id": "maths-ch04",
    "number": 4,
    "name": "Determinants",
    "unit": "Unit II: Algebra",
    "book": "NCERT Part I",
    "weightage": 5,
    "keyTopics": [
      "Determinants of Order 2 & 3",
      "Area of Triangle & Collinearity",
      "Minors, Cofactors, Adjoint & Inverse",
      "Consistency & Solving Systems via Matrix Method"
    ],
    "deletedTopics": [
      "Properties of determinants (row/column operations for evaluating/proving determinant identities)"
    ],
    "tests": [
      {
        "id": "maths-ch04-t1",
        "title": "Foundation — Determinants, Minors, Cofactors & Inverse",
        "level": 1,
        "levelLabel": "Foundation",
        "durationMins": 60,
        "sourceTag": "NCERT Direct & Core (2026-27)",
        "totalMarks": 40,
        "questions": [
          {
            "id": "q1",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "2×2 Determinant",
            "question": "The value of |[[2, 4], [−1, 2]]| is:",
            "options": [
              "0",
              "4",
              "8",
              "−8"
            ],
            "answerIndex": 2,
            "rubric": "2(2) − 4(−1) = 4 + 4 = 8."
          },
          {
            "id": "q2",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Scalar Determinant Rule",
            "question": "If A is a square matrix of order 3 such that |A| = 5, then |2A| equals:",
            "options": [
              "10",
              "25",
              "40",
              "125"
            ],
            "answerIndex": 2,
            "rubric": "|kA| = kⁿ|A| = 2³ × 5 = 8 × 5 = 40."
          },
          {
            "id": "q3",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Singular Matrix",
            "question": "For what value of x is the matrix [[x, 2], [3, 6]] singular?",
            "options": [
              "1",
              "−1",
              "2",
              "4"
            ],
            "answerIndex": 0,
            "rubric": "Determinant = 6x − 6 = 0 ⇒ x = 1."
          },
          {
            "id": "q4",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Adjoint Determinant",
            "question": "If A is a square matrix of order 3 with |A| = 4, then |adj A| equals:",
            "options": [
              "4",
              "16",
              "64",
              "12"
            ],
            "answerIndex": 1,
            "rubric": "|adj A| = |A|^(n−1) = 4² = 16."
          },
          {
            "id": "q5",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Inverse Determinant",
            "question": "If A is an invertible matrix of order 2 with |A| = 5, then |A⁻¹| equals:",
            "options": [
              "5",
              "−5",
              "1/5",
              "1/25"
            ],
            "answerIndex": 2,
            "rubric": "|A⁻¹| = 1/|A| = 1/5."
          },
          {
            "id": "q6",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Equality Trap",
            "question": "If |[[x, 2], [18, x]]| = |[[6, 2], [18, 6]]|, then x equals:",
            "options": [
              "6 only",
              "±6",
              "−6 only",
              "0"
            ],
            "answerIndex": 1,
            "rubric": "x² − 36 = 36 − 36 = 0 ⇒ x² = 36 ⇒ x = ±6."
          },
          {
            "id": "q7",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Area of Triangle",
            "question": "The area of a triangle with vertices (0, 0), (4, 0), and (0, 3) using determinants is:",
            "options": [
              "12 sq. units",
              "6 sq. units",
              "7 sq. units",
              "3 sq. units"
            ],
            "answerIndex": 1,
            "rubric": "Area = (1/2)|det| = (1/2)|4 × 3| = 6 sq. units."
          },
          {
            "id": "q8",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Cofactor Sign",
            "question": "In a 3×3 determinant, the cofactor A₂₃ is related to its minor M₂₃ by:",
            "options": [
              "A₂₃ = M₂₃",
              "A₂₃ = −M₂₃",
              "A₂₃ = 2M₂₃",
              "A₂₃ = 3M₂₃"
            ],
            "answerIndex": 1,
            "rubric": "A₂₃ = (−1)^(2+3) M₂₃ = −M₂₃."
          },
          {
            "id": "q9",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Cofactor Identity",
            "question": "For a 3×3 matrix A = [a_ij] with cofactors A_ij, the sum a₁₁A₂₁ + a₁₂A₂₂ + a₁₃A₂₃ equals:",
            "options": [
              "|A|",
              "−|A|",
              "0",
              "1"
            ],
            "answerIndex": 2,
            "rubric": "Sum of elements of one row multiplied by cofactors of another row is always 0."
          },
          {
            "id": "q10",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Trig Determinant",
            "question": "The value of |[[cos θ, −sin θ], [sin θ, cos θ]]| is:",
            "options": [
              "0",
              "1",
              "cos 2θ",
              "−1"
            ],
            "answerIndex": 1,
            "rubric": "cos²θ − (−sin²θ) = cos²θ + sin²θ = 1."
          },
          {
            "id": "q11",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Transpose Determinant",
            "question": "If |A| = −7 for a 3×3 matrix A, then |Aᵀ| equals:",
            "options": [
              "7",
              "−7",
              "1/7",
              "−343"
            ],
            "answerIndex": 1,
            "rubric": "|Aᵀ| = |A| = −7."
          },
          {
            "id": "q12",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Consistency Criterion",
            "question": "A system of linear equations AX = B has a unique solution when:",
            "options": [
              "|A| = 0",
              "|A| ≠ 0",
              "(adj A)B = O",
              "B = O"
            ],
            "answerIndex": 1,
            "rubric": "When |A| ≠ 0, A⁻¹ exists and X = A⁻¹B is the unique solution."
          },
          {
            "id": "q13",
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Assertion-Reason",
            "question": "Assertion (A): The matrix [[1, 2], [2, 4]] does not have an inverse.\nReason (R): A square matrix A is invertible if and only if |A| ≠ 0.",
            "options": [
              "Both Assertion (A) and Reason (R) are true and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true but Reason (R) is false.",
              "Assertion (A) is false but Reason (R) is true."
            ],
            "answerIndex": 0,
            "rubric": "det = 4 − 4 = 0, so singular and non-invertible. Both true and R explains A."
          },
          {
            "id": "q14",
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Assertion-Reason",
            "question": "Assertion (A): If A is a square matrix of order 3, then A(adj A) = |A|I.\nReason (R): For any 3×3 matrix, |adj A| = |A|³.",
            "options": [
              "Both Assertion (A) and Reason (R) are true and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true but Reason (R) is false.",
              "Assertion (A) is false but Reason (R) is true."
            ],
            "answerIndex": 2,
            "rubric": "(A) is true, but (R) is false because |adj A| = |A|^(3−1) = |A|²."
          },
          {
            "id": "q15",
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Assertion-Reason",
            "question": "Assertion (A): If three points (x₁, y₁), (x₂, y₂), (x₃, y₃) are collinear, then the determinant formed by them with a column of 1s is 0.\nReason (R): The area of a triangle formed by three collinear points is zero.",
            "options": [
              "Both Assertion (A) and Reason (R) are true and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true but Reason (R) is false.",
              "Assertion (A) is false but Reason (R) is true."
            ],
            "answerIndex": 0,
            "rubric": "Both (A) and (R) are true, and (R) directly explains (A)."
          },
          {
            "id": "q16",
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Collinear Points",
            "question": "Find the value of k if the points (k, 2 − 2k), (−k + 1, 2k), and (−4 − k, 6 − 2k) are collinear.",
            "hint": "Set the 3×3 area determinant equal to 0 and expand directly.",
            "rubric": "1M determinant setup + 1M solving for k = 1/2 or k = −1.",
            "modelAnswer": "Let A(k, 2 − 2k), B(−k + 1, 2k), and C(−4 − k, 6 − 2k).\nCollinearity condition: |[[k, 2−2k, 1], [−k+1, 2k, 1], [−4−k, 6−2k, 1]]| = 0.\nExpanding via the two displacement vectors from A:\n• AB = (1 − 2k, 4k − 2) = (1 − 2k)(1, −2)\n• AC = (−4 − 2k, 4).\nThe 2×2 area determinant is:\nΔ = (1 − 2k)(4) − (4k − 2)(−4 − 2k) = (1 − 2k)[4 + 2(−4 − 2k)] = (1 − 2k)(−4 − 4k) = 4(2k − 1)(k + 1).\nSetting Δ = 0 gives (2k − 1)(k + 1) = 0 ⇒ k = 1/2 or k = −1.\nCheck: for k = 1/2, A = B = (1/2, 1) (collinear with C); for k = −1, A = (−1, 4), B = (2, −2), C = (−3, 8) all lie on y = −2x + 2."
          },
          {
            "id": "q17",
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "2×2 Adjoint & Inverse",
            "question": "Find the adjoint and inverse of A = [[2, −2], [4, 3]].",
            "hint": "Swap diagonal entries and negate off-diagonal entries for adj A.",
            "rubric": "0.5M |A| + 0.5M adj A + 1M A⁻¹.",
            "modelAnswer": "|A| = 2(3) − (−2)(4) = 6 + 8 = 14 ≠ 0.\nadj A = [[3, 2], [−4, 2]].\nA⁻¹ = (1/14) [[3, 2], [−4, 2]] = [[3/14, 1/7], [−2/7, 1/7]]."
          },
          {
            "id": "q18",
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Equation of Line via Determinant",
            "question": "Find the equation of the line joining (1, 2) and (3, 6) using determinants.",
            "hint": "Any point (x, y) on the line is collinear with (1, 2) and (3, 6).",
            "rubric": "1M determinant setup + 1M expansion to y = 2x.",
            "modelAnswer": "|[[x, y, 1], [1, 2, 1], [3, 6, 1]]| = 0\n⇒ x(2 − 6) − y(1 − 3) + 1(6 − 6) = 0\n⇒ −4x + 2y = 0\n⇒ y = 2x."
          },
          {
            "id": "q19",
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Minors & Cofactors",
            "question": "Find all minors and cofactors of the second row of A = [[5, 3, 8], [2, 0, 1], [1, 2, 3]]. Hence evaluate |A| using the second row.",
            "hint": "Carefully alternate cofactor signs: −, +, − for row 2.",
            "rubric": "1.5M minors & cofactors + 1.5M determinant evaluation.",
            "modelAnswer": "M₂₁ = |[[3, 8], [2, 3]]| = 9 − 16 = −7 ⇒ A₂₁ = −M₂₁ = 7.\nM₂₂ = |[[5, 8], [1, 3]]| = 15 − 8 = 7 ⇒ A₂₂ = +M₂₂ = 7.\nM₂₃ = |[[5, 3], [1, 2]]| = 10 − 3 = 7 ⇒ A₂₃ = −M₂₃ = −7.\n|A| = a₂₁A₂₁ + a₂₂A₂₂ + a₂₃A₂₃ = 2(7) + 0(7) + 1(−7) = 14 − 7 = 7."
          },
          {
            "id": "q20",
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Area of Triangle Finding k",
            "question": "Find the values of k if the area of triangle with vertices (−2, 0), (0, 4), (0, k) is 4 square units.",
            "hint": "Remember the absolute value gives ±4 inside the determinant formula!",
            "rubric": "1M setup with ±4 + 1M expansion + 1M both values k = 0 and k = 8.",
            "modelAnswer": "(1/2) |[[−2, 0, 1], [0, 4, 1], [0, k, 1]]| = ±4\n⇒ |−2(4 − k)| = ±8 (i.e. −2(4 − k) = ±8)\n⇒ 4 − k = ∓4.\nCase 1: 4 − k = −4 ⇒ k = 8.\nCase 2: 4 − k = 4 ⇒ k = 0.\nThus k = 0 or k = 8."
          },
          {
            "id": "q21",
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Solve 2×2 System by Matrix Method",
            "question": "Solve the system of equations using matrix method: 5x + 2y = 4 and 7x + 3y = 5.",
            "hint": "Write AX = B, compute A⁻¹, then X = A⁻¹B.",
            "rubric": "1M matrix form & |A| + 1M A⁻¹ + 1M solution (x=2, y=−3).",
            "modelAnswer": "A = [[5, 2], [7, 3]], X = [[x], [y]], B = [[4], [5]].\n|A| = 15 − 14 = 1 ≠ 0, so unique solution exists.\nadj A = [[3, −2], [−7, 5]] ⇒ A⁻¹ = [[3, −2], [−7, 5]].\nX = A⁻¹B = [[3(4) − 2(5)], [−7(4) + 5(5)]] = [[2], [−3]].\nHence x = 2, y = −3."
          },
          {
            "id": "q22",
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "Solve 3×3 System by Matrix Method",
            "question": "Solve the following system of linear equations by matrix method:\n2x + 3y + 3z = 5\nx − 2y + z = −4\n3x − y − 2z = 3",
            "hint": "Compute |A|, all 9 cofactors, adj A, A⁻¹, and verify your solution in all three equations.",
            "rubric": "1M |A| = 40 + 2M adj A & A⁻¹ + 1.5M X = A⁻¹B + 0.5M final values.",
            "modelAnswer": "A = [[2, 3, 3], [1, −2, 1], [3, −1, −2]], B = [[5], [−4], [3]].\n|A| = 2(4 + 1) − 3(−2 − 3) + 3(−1 + 6) = 10 + 15 + 15 = 40 ≠ 0.\nCofactors:\nA₁₁ = 5, A₁₂ = 5, A₁₃ = 5\nA₂₁ = 3, A₂₂ = −13, A₂₃ = 11\nA₃₁ = 9, A₃₂ = 1, A₃₃ = −7.\nadj A = [[5, 3, 9], [5, −13, 1], [5, 11, −7]].\nX = (1/40) [[5, 3, 9], [5, −13, 1], [5, 11, −7]] [[5], [−4], [3]]\n= (1/40) [[25 − 12 + 27], [25 + 52 + 3], [25 − 44 − 21]]\n= (1/40) [[40], [80], [−40]] = [[1], [2], [−1]].\nHence x = 1, y = 2, z = −1."
          },
          {
            "id": "q23",
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "Matrix Inverse via Polynomial Equation",
            "question": "For the matrix A = [[1, 1, 1], [1, 2, −3], [2, −1, 3]], find A⁻¹ using the adjoint method. Use this inverse to solve:\nx + y + 2z = 0\nx + 2y − z = 9\nx − 3y + 3z = −14\n(Hint: Notice the coefficient matrix is Aᵀ!)",
            "hint": "Compute A⁻¹ = (1/|A|) adj A, and use (Aᵀ)⁻¹ = (A⁻¹)ᵀ.",
            "rubric": "1M |A| = −11 + 2M adj A & A⁻¹ + 2M solving with (A⁻¹)ᵀ.",
            "modelAnswer": "|A| = 1(6 − 3) − 1(3 + 6) + 1(−1 − 4) = 3 − 9 − 5 = −11 ≠ 0.\nCofactors of A:\nA₁₁ = 3, A₁₂ = −9, A₁₃ = −5\nA₂₁ = −4, A₂₂ = 1, A₂₃ = 3\nA₃₁ = −5, A₃₂ = 4, A₃₃ = 1.\nadj A = [[3, −4, −5], [−9, 1, 4], [−5, 3, 1]].\nA⁻¹ = (−1/11) [[3, −4, −5], [−9, 1, 4], [−5, 3, 1]].\n\nNotice the linear system is Aᵀ X = [[0], [9], [−14]].\nHence X = (Aᵀ)⁻¹ B = (A⁻¹)ᵀ B = (−1/11) [[3, −9, −5], [−4, 1, 3], [−5, 4, 1]] [[0], [9], [−14]]\n= (−1/11) [[0 − 81 + 70], [0 + 9 − 42], [0 + 36 − 14]]\n= (−1/11) [[−11], [−33], [22]] = [[1], [3], [−2]].\nTherefore x = 1, y = 3, z = −2."
          }
        ]
      },
      {
        "id": "maths-ch04-t2",
        "title": "Board Standard — Exemplar & Matrix Systems",
        "level": 2,
        "levelLabel": "Board Standard",
        "durationMins": 75,
        "sourceTag": "Exemplar & Sample Paper 2026-27",
        "totalMarks": 40,
        "questions": [
          {
            "id": "q1",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Determinant of Product",
            "question": "If A and B are 3×3 matrices with |A| = 3 and |B| = −2, then |AB| equals:",
            "options": [
              "1",
              "−6",
              "6",
              "−12"
            ],
            "answerIndex": 1,
            "rubric": "|AB| = |A||B| = 3 × (−2) = −6."
          },
          {
            "id": "q2",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Determinant of 2A⁻¹",
            "question": "If A is a 3×3 invertible matrix with |A| = 4, then |2A⁻¹| equals:",
            "options": [
              "1/2",
              "2",
              "4",
              "8"
            ],
            "answerIndex": 1,
            "rubric": "|2A⁻¹| = 2³ |A⁻¹| = 8 × (1/4) = 2."
          },
          {
            "id": "q3",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Adjoint Property",
            "question": "If A is a 3×3 matrix and |adj A| = 64, then |A| equals:",
            "options": [
              "8 only",
              "±8",
              "4",
              "±4"
            ],
            "answerIndex": 1,
            "rubric": "|adj A| = |A|^(3−1) = |A|² = 64 ⇒ |A| = ±8."
          },
          {
            "id": "q4",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Double Adjoint",
            "question": "If A is a 3×3 invertible matrix, then A·(adj A) equals:",
            "options": [
              "|A|³ I",
              "|A|² I",
              "|A| I",
              "I"
            ],
            "answerIndex": 2,
            "rubric": "Fundamental theorem: A(adj A) = (adj A)A = |A|I."
          },
          {
            "id": "q5",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Skew-Symmetric Odd Order",
            "question": "The determinant of any skew-symmetric matrix of order 3 is:",
            "options": [
              "1",
              "−1",
              "0",
              "3"
            ],
            "answerIndex": 2,
            "rubric": "|A| = |Aᵀ| = |−A| = (−1)³|A| = −|A| ⇒ 2|A| = 0 ⇒ |A| = 0."
          },
          {
            "id": "q6",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Matrix Inverse Equation",
            "question": "If A = [[2, 3], [5, 7]], then |adj(adj A)| equals:",
            "options": [
              "−1",
              "1",
              "2",
              "−2"
            ],
            "answerIndex": 0,
            "rubric": "|adj(adj A)| = |A|^((n−1)²). For n=2, (n−1)² = 1, so |adj(adj A)| = |A| = 14 − 15 = −1."
          },
          {
            "id": "q7",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Orthogonal Determinant",
            "question": "If A is a square matrix satisfying AᵀA = I, then |A| equals:",
            "options": [
              "0",
              "1 only",
              "±1",
              "2"
            ],
            "answerIndex": 2,
            "rubric": "|Aᵀ||A| = |A|² = |I| = 1 ⇒ |A| = ±1."
          },
          {
            "id": "q8",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Inconsistency Condition",
            "question": "For a linear system AX = B, if |A| = 0 and (adj A)B ≠ O, the system is:",
            "options": [
              "Consistent with unique solution",
              "Consistent with infinitely many solutions",
              "Inconsistent (no solution)",
              "Homogeneous"
            ],
            "answerIndex": 2,
            "rubric": "Standard CBSE consistency criterion: |A| = 0 and (adj A)B ≠ O ⇒ no solution."
          },
          {
            "id": "q9",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Scalar Cofactor",
            "question": "If A = [[a_ij]] is 3×3 and B = 3A, then |B|/|A| equals (for |A| ≠ 0):",
            "options": [
              "3",
              "9",
              "27",
              "81"
            ],
            "answerIndex": 2,
            "rubric": "|3A| = 3³|A| = 27|A|."
          },
          {
            "id": "q10",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Inverse of Scalar Matrix",
            "question": "If A = [[k, 0], [0, k]] (k ≠ 0), then A⁻¹ equals:",
            "options": [
              "[[−k, 0], [0, −k]]",
              "[[1/k, 0], [0, 1/k]]",
              "k²I",
              "I"
            ],
            "answerIndex": 1,
            "rubric": "A · (1/k)I = I."
          },
          {
            "id": "q11",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Direct 3×3 Determinant",
            "question": "The value of |[[1, 0, 0], [2, 3, 0], [4, 5, 6]]| is:",
            "options": [
              "18",
              "0",
              "12",
              "9"
            ],
            "answerIndex": 0,
            "rubric": "Product of diagonal elements of triangular matrix = 1 × 3 × 6 = 18."
          },
          {
            "id": "q12",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Homogeneous System",
            "question": "The system 2x + 3y = 0, 4x + 6y = 0 has:",
            "options": [
              "Only trivial solution",
              "Infinitely many solutions",
              "No solution",
              "Unique non-zero solution"
            ],
            "answerIndex": 1,
            "rubric": "Homogeneous system with |A| = 12 − 12 = 0 has infinitely many non-trivial solutions."
          },
          {
            "id": "q13",
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Assertion-Reason",
            "question": "Assertion (A): If A is a non-singular 3×3 matrix with |A| = 5, then |A·adj A| = 125.\nReason (R): A·adj A = |A|I, so for order 3, |A·adj A| = ||A|I| = |A|³.",
            "options": [
              "Both Assertion (A) and Reason (R) are true and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true but Reason (R) is false.",
              "Assertion (A) is false but Reason (R) is true."
            ],
            "answerIndex": 0,
            "rubric": "5³ = 125. Both (A) and (R) are true, and (R) explains (A)."
          },
          {
            "id": "q14",
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Assertion-Reason",
            "question": "Assertion (A): If |A| = 0 and (adj A)B = O, then the system AX = B must always have infinitely many solutions.\nReason (R): A singular system with (adj A)B = O can be either consistent (infinitely many solutions) or inconsistent (parallel non-coincident equations in 3 variables).",
            "options": [
              "Both Assertion (A) and Reason (R) are true and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true but Reason (R) is false.",
              "Assertion (A) is false but Reason (R) is true."
            ],
            "answerIndex": 3,
            "rubric": "Consider x+y+z=1, x+y+z=2, x+y+z=3: |A|=0, all cofactors are 0 so (adj A)B = O, yet no solution! So (A) is false and (R) is true."
          },
          {
            "id": "q15",
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Assertion-Reason",
            "question": "Assertion (A): For any 2×2 matrix A, (kA)⁻¹ = (1/k) A⁻¹ provided k ≠ 0 and |A| ≠ 0.\nReason (R): (kA)((1/k)A⁻¹) = (k · 1/k)(AA⁻¹) = I.",
            "options": [
              "Both Assertion (A) and Reason (R) are true and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true but Reason (R) is false.",
              "Assertion (A) is false but Reason (R) is true."
            ],
            "answerIndex": 0,
            "rubric": "Both true and (R) directly proves (A)."
          },
          {
            "id": "q16",
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Consistency Check",
            "question": "Examine the consistency of the system of equations: 2x − y = 5 and x + y = 4.",
            "hint": "Compute |A|; if non-zero, it is consistent with a unique solution.",
            "rubric": "1M determinant calculation + 1M conclusion.",
            "modelAnswer": "A = [[2, −1], [1, 1]], B = [[5], [4]].\n|A| = 2(1) − (−1)(1) = 3 ≠ 0.\nSince |A| ≠ 0, A⁻¹ exists, so the system is consistent and has a unique solution."
          },
          {
            "id": "q17",
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Find A using (A⁻¹)",
            "question": "If A⁻¹ = [[3, −1], [−4, 2]], find the matrix A using A = (A⁻¹)⁻¹.",
            "hint": "Compute |A⁻¹| and adjoint of A⁻¹.",
            "rubric": "1M |A⁻¹| = 2 + 1M A.",
            "modelAnswer": "A = (A⁻¹)⁻¹.\n|A⁻¹| = 3(2) − (−1)(−4) = 6 − 4 = 2.\nadj(A⁻¹) = [[2, 1], [4, 3]].\nHence A = (1/2) [[2, 1], [4, 3]] = [[1, 1/2], [2, 3/2]]."
          },
          {
            "id": "q18",
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Maximum/Minimum Determinant",
            "question": "Find the maximum value of |[[1, 1, 1], [1, 1 + sin θ, 1], [1, 1, 1 + cos θ]]| for θ ∈ ℝ.",
            "hint": "Expand directly along R₁ and simplify to sin θ cos θ.",
            "rubric": "1M expansion to sin θ cos θ + 1M maximum value 1/2.",
            "modelAnswer": "Expanding along R₁:\n1[(1+sin θ)(1+cos θ) − 1] − 1[(1+cos θ) − 1] + 1[1 − (1+sin θ)]\n= (sin θ + cos θ + sin θ cos θ) − cos θ − sin θ = sin θ cos θ = (1/2) sin 2θ.\nSince max(sin 2θ) = 1, the maximum value is 1/2."
          },
          {
            "id": "q19",
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Adjoint Verification",
            "question": "For A = [[3, 1], [−1, 2]], verify that A(adj A) = (adj A)A = |A|I.",
            "hint": "Compute |A|, adj A, and both products.",
            "rubric": "1M |A| & adj A + 2M both matrix multiplications equal 7I.",
            "modelAnswer": "|A| = 6 − (−1) = 7. adj A = [[2, −1], [1, 3]].\nA(adj A) = [[6+1, −3+3], [−2+2, 1+6]] = [[7, 0], [0, 7]] = 7I.\n(adj A)A = [[6+1, 2−2], [3−3, 1+6]] = [[7, 0], [0, 7]] = 7I.\nHence A(adj A) = (adj A)A = |A|I. Verified."
          },
          {
            "id": "q20",
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Inverse from Matrix Equation",
            "question": "Show that A = [[2, −3], [3, 4]] satisfies A² − 6A + 17I = O. Hence find A⁻¹.",
            "hint": "Multiply the matrix identity by A⁻¹.",
            "rubric": "1.5M proving A² − 6A + 17I = O + 1.5M finding A⁻¹.",
            "modelAnswer": "A² = [[4−9, −6−12], [6+12, −9+16]] = [[−5, −18], [18, 7]].\n6A = [[12, −18], [18, 24]], 17I = [[17, 0], [0, 17]].\nA² − 6A + 17I = [[−5−12+17, −18+18], [18−18, 7−24+17]] = O.\nMultiplying by A⁻¹: A − 6I + 17A⁻¹ = O ⇒ A⁻¹ = (1/17)(6I − A)\n= (1/17) [[4, 3], [−3, 2]]."
          },
          {
            "id": "q21",
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Consistency of Singular 2×2 System",
            "question": "Check consistency of: 2x − 3y = 1 and 4x − 6y = 5 using determinant and adjoint.",
            "hint": "Compute |A| and (adj A)B.",
            "rubric": "1M |A| = 0 + 1M (adj A)B ≠ O + 1M conclusion inconsistent.",
            "modelAnswer": "A = [[2, −3], [4, −6]], B = [[1], [5]].\n|A| = −12 − (−12) = 0.\nadj A = [[−6, 3], [−4, 2]].\n(adj A)B = [[−6(1) + 3(5)], [−4(1) + 2(5)]] = [[9], [6]] ≠ O.\nSince |A| = 0 and (adj A)B ≠ O, the system is inconsistent (no solution)."
          },
          {
            "id": "q22",
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "Case Study: Ticket Pricing System",
            "question": "A theatre sells three categories of tickets: Balcony (x), Dress Circle (y), and Stall (z). On three consecutive days:\n• Day 1: 1 Balcony, 1 Dress Circle, and 1 Stall ticket cost ₹600.\n• Day 2: 1 Balcony, 2 Dress Circle, and 3 Stall tickets cost ₹1,400.\n• Day 3: 1 Balcony, 2 Dress Circle, and 2 Stall tickets cost ₹1,100.\nForm the matrix equation AX = B, find A⁻¹, and determine the price of each ticket category using the matrix inverse method.",
            "hint": "Write A = [[1,1,1],[1,2,3],[1,2,2]], find |A| and all cofactors.",
            "rubric": "1M matrix setup + 1M |A| = −1 + 2M adj A & A⁻¹ + 1M ticket prices.",
            "modelAnswer": "System: x + y + z = 600, x + 2y + 3z = 1400, x + 2y + 2z = 1100.\nA = [[1, 1, 1], [1, 2, 3], [1, 2, 2]], B = [[600], [1400], [1100]].\n|A| = 1(4 − 6) − 1(2 − 3) + 1(2 − 2) = −2 + 1 + 0 = −1 ≠ 0.\nCofactors:\nA₁₁ = −2, A₁₂ = 1, A₁₃ = 0\nA₂₁ = 0, A₂₂ = 1, A₂₃ = −1\nA₃₁ = 1, A₃₂ = −2, A₃₃ = 1.\nadj A = [[−2, 0, 1], [1, 1, −2], [0, −1, 1]].\nA⁻¹ = −adj A = [[2, 0, −1], [−1, −1, 2], [0, 1, −1]].\nX = A⁻¹B = [[1200 − 1100], [−600 − 1400 + 2200], [1400 − 1100]] = [[100], [200], [300]].\nHence Balcony = ₹100, Dress Circle = ₹200, Stall = ₹300."
          },
          {
            "id": "q23",
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "Matrix Product & Linear System",
            "question": "Given two matrices A = [[−4, 4, 4], [−7, 1, 3], [5, −3, −1]] and B = [[1, −1, 1], [1, −2, −2], [2, 1, 3]], find the product AB. Use this result to solve the system of linear equations:\nx − y + z = 4\nx − 2y − 2z = 9\n2x + y + 3z = 1",
            "hint": "Compute AB; it should equal a scalar multiple of the identity matrix I!",
            "rubric": "2M product AB = 8I + 1M B⁻¹ = (1/8)A + 2M solving system (x=3, y=−2, z=−1).",
            "modelAnswer": "AB = [[−4+4+8, 4−8+4, −4−8+12], [−7+1+6, 7−2+3, −7−2+9], [5−3−2, −5+6−1, 5+6−3]]\n= [[8, 0, 0], [0, 8, 0], [0, 0, 8]] = 8I.\nTherefore B⁻¹ = (1/8)A = (1/8) [[−4, 4, 4], [−7, 1, 3], [5, −3, −1]].\nThe given system is BX = C, where C = [[4], [9], [1]].\nX = B⁻¹C = (1/8) [[−4(4) + 4(9) + 4(1)], [−7(4) + 1(9) + 3(1)], [5(4) − 3(9) − 1(1)]]\n= (1/8) [[24], [−16], [−8]] = [[3], [−2], [−1]].\nCheck: 3−(−2)+(−1)=4 ✓; 3+4+2=9 ✓; 6−2−3=1 ✓.\nHence x = 3, y = −2, z = −1."
          }
        ]
      },
      {
        "id": "maths-ch04-t3",
        "title": "Mastery / Tough — HOTS & Determinant Theorems",
        "level": 3,
        "levelLabel": "Mastery / Tough",
        "durationMins": 90,
        "sourceTag": "HOTS & Competency 2026-27",
        "totalMarks": 40,
        "questions": [
          {
            "id": "q1",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Determinant Power Rule",
            "question": "If A is a square matrix of order 3 with |A| = 2, then |adj(adj A)| equals:",
            "options": [
              "4",
              "8",
              "16",
              "32"
            ],
            "answerIndex": 2,
            "rubric": "|adj(adj A)| = |A|^((n−1)²) = 2^((3−1)²) = 2⁴ = 16."
          },
          {
            "id": "q2",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Inverse of Adjoint",
            "question": "If A is a 3×3 invertible matrix with |A| = 3, then |(adj A)⁻¹| equals:",
            "options": [
              "9",
              "1/9",
              "1/27",
              "1/3"
            ],
            "answerIndex": 1,
            "rubric": "|adj A| = |A|² = 9 ⇒ |(adj A)⁻¹| = 1/9."
          },
          {
            "id": "q3",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Matrix Equation Determinant",
            "question": "If A and B are 3×3 matrices with |A| = 2 and AᵀB = 4I, then |B| equals:",
            "options": [
              "2",
              "8",
              "32",
              "16"
            ],
            "answerIndex": 2,
            "rubric": "|Aᵀ||B| = |4I| = 4³ = 64 ⇒ 2|B| = 64 ⇒ |B| = 32."
          },
          {
            "id": "q4",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Singular Condition",
            "question": "For what value(s) of x is [[x − 2, 3], [−1, x + 2]] singular?",
            "options": [
              "±1",
              "±2",
              "±√7",
              "0"
            ],
            "answerIndex": 0,
            "rubric": "(x² − 4) − (−3) = x² − 1 = 0 ⇒ x = ±1."
          },
          {
            "id": "q5",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Idempotent Determinant",
            "question": "If A is a square matrix satisfying A² = A, then |A| can only be:",
            "options": [
              "0 or −1",
              "0 or 1",
              "1 or −1",
              "Any real number"
            ],
            "answerIndex": 1,
            "rubric": "|A|² = |A| ⇒ |A|(|A| − 1) = 0 ⇒ |A| = 0 or 1."
          },
          {
            "id": "q6",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Nilpotent Matrix",
            "question": "If A is a 3×3 matrix with A³ = O, then |A + I| is:",
            "options": [
              "Always 0",
              "Always 1",
              "−1",
              "−2"
            ],
            "answerIndex": 1,
            "rubric": "For any matrix A with A³ = O, I + A is invertible with inverse I − A + A², and |I + A| = 1."
          },
          {
            "id": "q7",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Determinant of Scalar Product",
            "question": "If A is a 3×3 matrix such that |5A| = 500, then |A| equals:",
            "options": [
              "100",
              "20",
              "4",
              "5"
            ],
            "answerIndex": 2,
            "rubric": "5³|A| = 125|A| = 500 ⇒ |A| = 4."
          },
          {
            "id": "q8",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Matrix Inverse Product",
            "question": "If A is a 2×2 matrix with |A| = −3, then |(3A)⁻¹| equals:",
            "options": [
              "−1/9",
              "−1/27",
              "−1/3",
              "1/27"
            ],
            "answerIndex": 1,
            "rubric": "|3A| = 3²(−3) = −27 ⇒ |(3A)⁻¹| = −1/27."
          },
          {
            "id": "q9",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Cofactor Matrix Determinant",
            "question": "If C is the matrix of cofactors of a 3×3 matrix A with |A| = −5, then |C| equals:",
            "options": [
              "−5",
              "25",
              "−125",
              "5"
            ],
            "answerIndex": 1,
            "rubric": "C = (adj A)ᵀ, so |C| = |adj A| = |A|² = (−5)² = 25."
          },
          {
            "id": "q10",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Unique Solution Parameter",
            "question": "The system x + y + z = 1, 2x + 3y + kz = 2, x + 2y + 3z = 3 has a unique solution iff:",
            "options": [
              "k = 4",
              "k ≠ 4",
              "k ≠ 3",
              "k ≠ 0"
            ],
            "answerIndex": 1,
            "rubric": "|A| = 1(9−2k) − 1(6−k) + 1(4−3) = 4 − k ≠ 0 ⇒ k ≠ 4."
          },
          {
            "id": "q11",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Invertible Product",
            "question": "If A is invertible and A² = 3I (order 2), then A⁻¹ equals:",
            "options": [
              "3A",
              "A/3",
              "A",
              "−A/3"
            ],
            "answerIndex": 1,
            "rubric": "A(A/3) = I ⇒ A⁻¹ = A/3."
          },
          {
            "id": "q12",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Determinant of Skew Matrix",
            "question": "Let A = [[0, x, −y], [−x, 0, z], [y, −z, 0]]. Then |A| is:",
            "options": [
              "xyz",
              "−xyz",
              "0",
              "2xyz"
            ],
            "answerIndex": 2,
            "rubric": "A is a 3×3 skew-symmetric matrix, so |A| = 0 identically."
          },
          {
            "id": "q13",
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Assertion-Reason",
            "question": "Assertion (A): If A is a 3×3 matrix with |A| = 2, then |A⁻¹ adj A| = 2.\nReason (R): |A⁻¹ adj A| = |A⁻¹| · |adj A| = (1/|A|) · |A|² = |A|.",
            "options": [
              "Both Assertion (A) and Reason (R) are true and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true but Reason (R) is false.",
              "Assertion (A) is false but Reason (R) is true."
            ],
            "answerIndex": 0,
            "rubric": "Both true and (R) directly proves (A)."
          },
          {
            "id": "q14",
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Assertion-Reason",
            "question": "Assertion (A): For any 3×3 invertible matrix A, adj(kA) = k·adj A.\nReason (R): Each cofactor of kA is a 2×2 determinant scaled by k, so adj(kA) = k^(n−1) adj A = k² adj A.",
            "options": [
              "Both Assertion (A) and Reason (R) are true and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true but Reason (R) is false.",
              "Assertion (A) is false but Reason (R) is true."
            ],
            "answerIndex": 3,
            "rubric": "(A) is false (it is k², not k); (R) is true."
          },
          {
            "id": "q15",
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Assertion-Reason",
            "question": "Assertion (A): The determinant |[[1, 2, 3], [4, 5, 6], [7, 8, 9]]| equals 0.\nReason (R): Expanding directly along the first row gives 1(45−48) − 2(36−42) + 3(32−35) = −3 + 12 − 9 = 0.",
            "options": [
              "Both Assertion (A) and Reason (R) are true and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true but Reason (R) is false.",
              "Assertion (A) is false but Reason (R) is true."
            ],
            "answerIndex": 0,
            "rubric": "Both true and (R) directly verifies (A)."
          },
          {
            "id": "q16",
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Prove |adj A| Formula",
            "question": "Prove that for any non-singular square matrix A of order 3, |adj A| = |A|².",
            "hint": "Start from A(adj A) = |A|I and take determinants on both sides.",
            "rubric": "1M taking det of both sides + 1M cancelling |A| ≠ 0.",
            "modelAnswer": "We know A(adj A) = |A|I₃.\nTaking determinant on both sides:\n|A(adj A)| = ||A|I₃|\n⇒ |A| · |adj A| = |A|³ · |I₃| = |A|³.\nSince A is non-singular (|A| ≠ 0), dividing by |A| gives |adj A| = |A|²."
          },
          {
            "id": "q17",
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Find Matrix B from AB = C",
            "question": "Find the matrix X such that [[2, 1], [3, 2]] X = [[−1, 2], [0, 1]].",
            "hint": "Pre-multiply both sides by A⁻¹.",
            "rubric": "1M finding A⁻¹ + 1M computing X = A⁻¹B.",
            "modelAnswer": "Let A = [[2, 1], [3, 2]]. |A| = 4 − 3 = 1.\nA⁻¹ = [[2, −1], [−3, 2]].\nX = A⁻¹ [[−1, 2], [0, 1]] = [[−2+0, 4−1], [3+0, −6+2]] = [[−2, 3], [3, −4]]."
          },
          {
            "id": "q18",
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Determinant of Trig Matrix",
            "question": "Evaluate |[[cos 15°, sin 15°], [sin 75°, cos 75°]]|.",
            "hint": "Use direct expansion and cos(A + B) = cos A cos B − sin A sin B.",
            "rubric": "1M expansion + 1M exact value 0.",
            "modelAnswer": "det = cos 15° cos 75° − sin 15° sin 75° = cos(15° + 75°) = cos 90° = 0."
          },
          {
            "id": "q19",
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Adjoint Identity Proof",
            "question": "Prove that if A is an invertible matrix of order n, then (A⁻¹)ᵀ = (Aᵀ)⁻¹.",
            "hint": "Start from AA⁻¹ = I and take transpose of both sides.",
            "rubric": "1.5M taking transpose + 1.5M using uniqueness of inverse.",
            "modelAnswer": "Since A is invertible, AA⁻¹ = A⁻¹A = I.\nTaking transpose of both sides:\n(AA⁻¹)ᵀ = (A⁻¹A)ᵀ = Iᵀ\n⇒ (A⁻¹)ᵀ Aᵀ = Aᵀ (A⁻¹)ᵀ = I.\nSince the inverse of Aᵀ is unique, (A⁻¹)ᵀ = (Aᵀ)⁻¹."
          },
          {
            "id": "q20",
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Parameter Consistency Analysis",
            "question": "For what values of k does the system 2x + 3y = 5, 4x + ky = 10 have (i) a unique solution, (ii) infinitely many solutions, (iii) no solution?",
            "hint": "Compute |A| and (adj A)B.",
            "rubric": "1M each of the three cases.",
            "modelAnswer": "A = [[2, 3], [4, k]], B = [[5], [10]].\n|A| = 2k − 12.\n(i) Unique solution: |A| ≠ 0 ⇒ k ≠ 6.\nWhen k = 6, adj A = [[6, −3], [−4, 2]].\n(adj A)B = [[30 − 30], [−20 + 20]] = [[0], [0]] = O.\n(ii) Infinitely many solutions: k = 6 (both equations reduce to 2x + 3y = 5).\n(iii) No solution: No real value of k makes the system inconsistent."
          },
          {
            "id": "q21",
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Triangle Area & Geometric Interpretation",
            "question": "A triangle has vertices A(a, 0), B(0, b), and C(1, 1) with ab ≠ 0. Prove using determinants that the points are collinear if and only if 1/a + 1/b = 1.",
            "hint": "Expand |[[a, 0, 1], [0, b, 1], [1, 1, 1]]| = 0 and divide by ab.",
            "rubric": "1.5M expansion to ab − a − b = 0 + 1.5M dividing by ab and stating iff.",
            "modelAnswer": "Collinearity ⇔ |[[a, 0, 1], [0, b, 1], [1, 1, 1]]| = 0\n⇔ a(b − 1) − 0 + 1(0 − b) = 0\n⇔ ab − a − b = 0\n⇔ a + b = ab.\nSince ab ≠ 0, dividing by ab gives 1/b + 1/a = 1, i.e., 1/a + 1/b = 1."
          },
          {
            "id": "q22",
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "3×3 Matrix Inverse & Double Equation",
            "question": "Let A = [[1, −1, 2], [0, 2, −3], [3, −2, 4]].\n(i) Compute A⁻¹ by the adjoint method. (3M)\n(ii) Verify A⁻¹A = I. (1M)\n(iii) Use A⁻¹ to solve x − y + 2z = 1, 2y − 3z = 1, 3x − 2y + 4z = 2. (1M)",
            "hint": "Compute |A| first (it equals −1, making A⁻¹ have clean integer entries!).",
            "rubric": "3M A⁻¹ + 1M verification + 1M solution (x=0, y=5, z=3).",
            "modelAnswer": "(i) |A| = 1(8 − 6) − (−1)(0 + 9) + 2(0 − 6) = 2 + 9 − 12 = −1 ≠ 0.\nCofactors:\nA₁₁ = 2, A₁₂ = −9, A₁₃ = −6\nA₂₁ = 0, A₂₂ = −2, A₂₃ = −1\nA₃₁ = −1, A₃₂ = 3, A₃₃ = 2.\nadj A = [[2, 0, −1], [−9, −2, 3], [−6, −1, 2]].\nA⁻¹ = −adj A = [[−2, 0, 1], [9, 2, −3], [6, 1, −2]].\n(ii) A⁻¹A = [[−2+3, 2−2, −4+4], [9−9, −9+4+6, 18−6−12], [6−6, −6+2+4, 12−3−8]] = [[1,0,0],[0,1,0],[0,0,1]] = I.\n(iii) X = A⁻¹ [[1], [1], [2]] = [[−2+0+2], [9+2−6], [6+1−4]] = [[0], [5], [3]].\nSo x = 0, y = 5, z = 3."
          },
          {
            "id": "q23",
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "HOTS: Reciprocal Linear System",
            "question": "Solve the following non-linear system by substituting u = 1/x, v = 1/y, w = 1/z and using the matrix inverse method:\n2/x + 3/y + 10/z = 4\n4/x − 6/y + 5/z = 1\n6/x + 9/y − 20/z = 2\n(State the final values of x, y, z.)",
            "hint": "Let u = 1/x, v = 1/y, w = 1/z. Form A = [[2,3,10],[4,−6,5],[6,9,−20]].",
            "rubric": "1M substitution + 1M |A| = 1200 + 2M adj A & (u,v,w) + 1M final (x,y,z) = (2, 3, 5).",
            "modelAnswer": "Let u = 1/x, v = 1/y, w = 1/z.\nA = [[2, 3, 10], [4, −6, 5], [6, 9, −20]], B = [[4], [1], [2]].\n|A| = 2(120 − 45) − 3(−80 − 30) + 10(36 + 36) = 150 + 330 + 720 = 1200 ≠ 0.\nCofactors:\nA₁₁ = 75, A₁₂ = 110, A₁₃ = 72\nA₂₁ = 150, A₂₂ = −100, A₂₃ = 0\nA₃₁ = 75, A₃₂ = 30, A₃₃ = −24.\nadj A = [[75, 150, 75], [110, −100, 30], [72, 0, −24]].\n[[u],[v],[w]] = (1/1200) [[75(4)+150(1)+75(2)], [110(4)−100(1)+30(2)], [72(4)+0−24(2)]]\n= (1/1200) [[600], [400], [240]] = [[1/2], [1/3], [1/5]].\nTherefore x = 2, y = 3, z = 5."
          }
        ]
      }
    ]
  },
  {
    "id": "maths-ch05",
    "number": 5,
    "name": "Continuity and Differentiability",
    "unit": "Unit III: Calculus",
    "book": "NCERT Part I",
    "weightage": 8,
    "keyTopics": [
      "Continuity & Discontinuity",
      "Differentiability (LHD & RHD)",
      "Chain, Implicit, Logarithmic & Parametric Differentiation",
      "Second-Order Derivatives"
    ],
    "deletedTopics": [
      "Rolle's Theorem",
      "Lagrange's Mean Value Theorem (LMVT) and its geometric interpretation"
    ],
    "tests": [
      {
        "id": "maths-ch05-t1",
        "title": "Foundation — Continuity & Standard Derivatives",
        "level": 1,
        "levelLabel": "Foundation",
        "durationMins": 60,
        "sourceTag": "NCERT Direct & Core (2026-27)",
        "totalMarks": 40,
        "questions": [
          {
            "id": "q1",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Continuity Check",
            "question": "The value of lim(x→0) (sin 5x)/x is:",
            "options": [
              "1",
              "5",
              "1/5",
              "0"
            ],
            "answerIndex": 1,
            "rubric": "lim(x→0) 5 · (sin 5x)/(5x) = 5 × 1 = 5."
          },
          {
            "id": "q2",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Derivative of sin(x²)",
            "question": "The derivative of sin(x²) with respect to x is:",
            "options": [
              "cos(x²)",
              "2x cos(x²)",
              "2 cos(x²)",
              "−2x cos(x²)"
            ],
            "answerIndex": 1,
            "rubric": "By chain rule: cos(x²) · d/dx(x²) = 2x cos(x²)."
          },
          {
            "id": "q3",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Derivative of e^(3x)",
            "question": "d/dx [e^(3x)] equals:",
            "options": [
              "e^(3x)",
              "3e^(3x)",
              "e^(3x)/3",
              "3xe^(3x−1)"
            ],
            "answerIndex": 1,
            "rubric": "Chain rule: e^(3x) · 3 = 3e^(3x)."
          },
          {
            "id": "q4",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Derivative of log(sin x)",
            "question": "d/dx [log(sin x)] equals:",
            "options": [
              "tan x",
              "cot x",
              "sec x",
              "1/sin x"
            ],
            "answerIndex": 1,
            "rubric": "(1/sin x) · cos x = cot x."
          },
          {
            "id": "q5",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Derivative of sin⁻¹(x)",
            "question": "d/dx [sin⁻¹(x)] for x ∈ (−1, 1) is:",
            "options": [
              "1/√(1 + x²)",
              "1/√(1 − x²)",
              "−1/√(1 − x²)",
              "1/(1 + x²)"
            ],
            "answerIndex": 1,
            "rubric": "Standard derivative formula: 1/√(1 − x²)."
          },
          {
            "id": "q6",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Derivative of tan⁻¹(x)",
            "question": "d/dx [tan⁻¹(x)] is:",
            "options": [
              "1/(1 − x²)",
              "1/(1 + x²)",
              "−1/(1 + x²)",
              "1/√(1 + x²)"
            ],
            "answerIndex": 1,
            "rubric": "Standard derivative formula: 1/(1 + x²)."
          },
          {
            "id": "q7",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Derivative of a^x",
            "question": "d/dx [5^x] equals:",
            "options": [
              "x·5^(x−1)",
              "5^x log 5",
              "5^x / log 5",
              "5^x"
            ],
            "answerIndex": 1,
            "rubric": "d/dx (a^x) = a^x log a."
          },
          {
            "id": "q8",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Second Derivative",
            "question": "If y = x⁴, then d²y/dx² equals:",
            "options": [
              "4x³",
              "12x²",
              "24x",
              "12x³"
            ],
            "answerIndex": 1,
            "rubric": "dy/dx = 4x³ ⇒ d²y/dx² = 12x²."
          },
          {
            "id": "q9",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Modulus Differentiability",
            "question": "The function f(x) = |x| is:",
            "options": [
              "Discontinuous at x = 0",
              "Continuous and differentiable at x = 0",
              "Continuous but not differentiable at x = 0",
              "Neither continuous nor differentiable at x = 0"
            ],
            "answerIndex": 2,
            "rubric": "LHL = RHL = f(0) = 0 (continuous), but LHD = −1 ≠ RHD = 1 (not differentiable)."
          },
          {
            "id": "q10",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Implicit Derivative",
            "question": "If x + y = sin y, then dy/dx equals:",
            "options": [
              "1/(cos y − 1)",
              "1/(1 − cos y)",
              "cos y − 1",
              "1/cos y"
            ],
            "answerIndex": 0,
            "rubric": "1 + dy/dx = cos y · dy/dx ⇒ (cos y − 1) dy/dx = 1 ⇒ dy/dx = 1/(cos y − 1)."
          },
          {
            "id": "q11",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Parametric Derivative",
            "question": "If x = 2t and y = t², then dy/dx equals:",
            "options": [
              "t",
              "2t",
              "1/t",
              "t²"
            ],
            "answerIndex": 0,
            "rubric": "dx/dt = 2, dy/dt = 2t ⇒ dy/dx = (2t)/2 = t."
          },
          {
            "id": "q12",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Continuity Parameter",
            "question": "If f(x) = kx² for x ≤ 2 and 3 for x > 2 is continuous at x = 2, then k equals:",
            "options": [
              "3/2",
              "3/4",
              "4/3",
              "2/3"
            ],
            "answerIndex": 1,
            "rubric": "4k = 3 ⇒ k = 3/4."
          },
          {
            "id": "q13",
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Assertion-Reason",
            "question": "Assertion (A): Every differentiable function is continuous.\nReason (R): If f'(c) exists, then lim(x→c) [f(x) − f(c)] = lim(x→c) [(f(x)−f(c))/(x−c)] · (x−c) = f'(c) · 0 = 0.",
            "options": [
              "Both Assertion (A) and Reason (R) are true and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true but Reason (R) is false.",
              "Assertion (A) is false but Reason (R) is true."
            ],
            "answerIndex": 0,
            "rubric": "Both (A) and (R) are true, and (R) is the exact proof of (A)."
          },
          {
            "id": "q14",
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Assertion-Reason",
            "question": "Assertion (A): Every continuous function is differentiable.\nReason (R): The function f(x) = |x − 1| is continuous at x = 1 but not differentiable at x = 1.",
            "options": [
              "Both Assertion (A) and Reason (R) are true and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true but Reason (R) is false.",
              "Assertion (A) is false but Reason (R) is true."
            ],
            "answerIndex": 3,
            "rubric": "(A) is false and (R) is true (classic counterexample)."
          },
          {
            "id": "q15",
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Assertion-Reason",
            "question": "Assertion (A): The derivative of e^(log x) for x > 0 is 1.\nReason (R): For all x > 0, e^(log x) = x.",
            "options": [
              "Both Assertion (A) and Reason (R) are true and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true but Reason (R) is false.",
              "Assertion (A) is false but Reason (R) is true."
            ],
            "answerIndex": 0,
            "rubric": "Both true and (R) directly explains (A)."
          },
          {
            "id": "q16",
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Continuity at Point",
            "question": "Find the value of k so that f(x) = (sin 5x)/(3x) for x ≠ 0, and f(0) = k, is continuous at x = 0.",
            "hint": "Equate lim(x→0) f(x) to f(0).",
            "rubric": "1M limit evaluation + 1M k = 5/3.",
            "modelAnswer": "lim(x→0) (sin 5x)/(3x) = (5/3) lim(x→0) (sin 5x)/(5x) = (5/3)(1) = 5/3.\nFor continuity at x = 0, f(0) = limit ⇒ k = 5/3."
          },
          {
            "id": "q17",
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Logarithmic Differentiation",
            "question": "Find dy/dx if y = x^x (x > 0).",
            "hint": "Take natural log of both sides before differentiating.",
            "rubric": "1M log step + 1M differentiation to x^x(1 + log x).",
            "modelAnswer": "log y = x log x.\nDifferentiating w.r.t. x:\n(1/y) dy/dx = 1·log x + x·(1/x) = 1 + log x\n⇒ dy/dx = x^x (1 + log x)."
          },
          {
            "id": "q18",
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Parametric Differentiation",
            "question": "Find dy/dx if x = a cos θ and y = a sin θ.",
            "hint": "Compute dx/dθ and dy/dθ, then divide.",
            "rubric": "1M derivatives w.r.t. θ + 1M ratio −cot θ.",
            "modelAnswer": "dx/dθ = −a sin θ, dy/dθ = a cos θ.\ndy/dx = (dy/dθ)/(dx/dθ) = (a cos θ)/(−a sin θ) = −cot θ."
          },
          {
            "id": "q19",
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Implicit Differentiation",
            "question": "Find dy/dx if xy + y² = tan x + y.",
            "hint": "Differentiate term by term using product rule on xy and chain rule on y².",
            "rubric": "1.5M correct differentiation + 1.5M isolating dy/dx.",
            "modelAnswer": "Differentiating w.r.t. x:\n(x dy/dx + y) + 2y dy/dx = sec²x + dy/dx\n⇒ (x + 2y − 1) dy/dx = sec²x − y\n⇒ dy/dx = (sec²x − y)/(x + 2y − 1)."
          },
          {
            "id": "q20",
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Second-Order Derivative",
            "question": "If y = 3e^(2x) + 2e^(3x), prove that d²y/dx² − 5 dy/dx + 6y = 0.",
            "hint": "Find dy/dx and d²y/dx² and substitute into LHS.",
            "rubric": "1M dy/dx + 1M d²y/dx² + 1M substitution = 0.",
            "modelAnswer": "dy/dx = 6e^(2x) + 6e^(3x).\nd²y/dx² = 12e^(2x) + 18e^(3x).\nLHS = (12e^(2x) + 18e^(3x)) − 5(6e^(2x) + 6e^(3x)) + 6(3e^(2x) + 2e^(3x))\n= (12 − 30 + 18)e^(2x) + (18 − 30 + 12)e^(3x) = 0 + 0 = 0."
          },
          {
            "id": "q21",
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Inverse Trig Derivative",
            "question": "Differentiate y = tan⁻¹((2x)/(1 − x²)) with respect to x for |x| < 1.",
            "hint": "Substitute x = tan θ, where θ ∈ (−π/4, π/4).",
            "rubric": "1M substitution + 1M branch check + 1M final derivative 2/(1 + x²).",
            "modelAnswer": "Put x = tan θ ⇒ θ = tan⁻¹x. Since |x| < 1, θ ∈ (−π/4, π/4) ⇒ 2θ ∈ (−π/2, π/2).\nThen y = tan⁻¹(tan 2θ) = 2θ = 2 tan⁻¹x.\nDifferentiating w.r.t. x: dy/dx = 2/(1 + x²)."
          },
          {
            "id": "q22",
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "Continuity Constants (Two Unknowns)",
            "question": "Find the values of a and b such that the function f(x) defined by:\nf(x) = 5, if x ≤ 2\nf(x) = ax + b, if 2 < x < 10\nf(x) = 21, if x ≥ 10\nis a continuous function on ℝ.",
            "hint": "Apply continuity at both junction points x = 2 and x = 10.",
            "rubric": "1.5M equation at x=2 + 1.5M equation at x=10 + 2M solving a=2, b=1.",
            "modelAnswer": "Since f is constant on (−∞, 2), (10, ∞) and linear on (2, 10), it is continuous everywhere except possibly at x = 2 and x = 10.\nAt x = 2: LHL = f(2) = 5; RHL = lim(x→2⁺)(ax + b) = 2a + b.\nSo 2a + b = 5 ... (1)\nAt x = 10: LHL = lim(x→10⁻)(ax + b) = 10a + b; RHL = f(10) = 21.\nSo 10a + b = 21 ... (2)\nSubtracting (1) from (2): 8a = 16 ⇒ a = 2.\nSubstituting in (1): 2(2) + b = 5 ⇒ b = 1.\nHence a = 2, b = 1."
          },
          {
            "id": "q23",
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "Second Derivative Identity (sin⁻¹x)",
            "question": "If y = (sin⁻¹x)², show that (1 − x²) d²y/dx² − x dy/dx = 2.",
            "hint": "Differentiate once, multiply by √(1 − x²), square both sides, and differentiate again!",
            "rubric": "1.5M first derivative + 1M squaring + 2.5M second derivative & simplification.",
            "modelAnswer": "y = (sin⁻¹x)².\ndy/dx = 2 sin⁻¹x · 1/√(1 − x²).\nMultiply both sides by √(1 − x²):\n√(1 − x²) dy/dx = 2 sin⁻¹x.\nSquaring both sides:\n(1 − x²)(dy/dx)² = 4(sin⁻¹x)² = 4y.\nDifferentiating w.r.t. x:\n(1 − x²) · 2(dy/dx)(d²y/dx²) + (−2x)(dy/dx)² = 4 dy/dx.\nDividing throughout by 2 dy/dx (for dy/dx ≠ 0, i.e., x ≠ 0; at x=0 verify directly: y''(0)=2, matches!):\n(1 − x²) d²y/dx² − x dy/dx = 2."
          }
        ]
      },
      {
        "id": "maths-ch05-t2",
        "title": "Board Standard — Exemplar & Board Standard",
        "level": 2,
        "levelLabel": "Board Standard",
        "durationMins": 75,
        "sourceTag": "Exemplar & Sample Paper 2026-27",
        "totalMarks": 40,
        "questions": [
          {
            "id": "q1",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Discontinuity Count",
            "question": "The number of points of discontinuity of f(x) = [x] (greatest integer function) on the open interval (0, 3) is:",
            "options": [
              "1",
              "2",
              "3",
              "Infinite"
            ],
            "answerIndex": 1,
            "rubric": "[x] is discontinuous at every integer in (0, 3), i.e., x = 1 and x = 2 (total 2)."
          },
          {
            "id": "q2",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Derivative of log(log x)",
            "question": "d/dx [log(log x)] for x > 1 is:",
            "options": [
              "1/x",
              "1/(x log x)",
              "log x / x",
              "1/log x"
            ],
            "answerIndex": 1,
            "rubric": "(1/log x) · (1/x) = 1/(x log x)."
          },
          {
            "id": "q3",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Parametric Derivative",
            "question": "If x = at², y = 2at, then d²y/dx² equals:",
            "options": [
              "−1/(2at³)",
              "−1/(at²)",
              "1/t",
              "−1/(2at²)"
            ],
            "answerIndex": 0,
            "rubric": "dy/dx = (2a)/(2at) = 1/t. d²y/dx² = d/dt(1/t) · dt/dx = (−1/t²) · (1/(2at)) = −1/(2at³)."
          },
          {
            "id": "q4",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Derivative of e^(cos x)",
            "question": "If y = e^(cos x), then dy/dx at x = π/2 is:",
            "options": [
              "−1",
              "1",
              "0",
              "−e"
            ],
            "answerIndex": 0,
            "rubric": "dy/dx = −sin x · e^(cos x). At x = π/2: −(1)·e⁰ = −1."
          },
          {
            "id": "q5",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Implicit Derivative",
            "question": "If sin²x + cos²y = 1, then dy/dx equals:",
            "options": [
              "sin 2x / sin 2y",
              "−sin 2x / sin 2y",
              "cos 2x / cos 2y",
              "tan x / tan y"
            ],
            "answerIndex": 0,
            "rubric": "2sin x cos x − 2cos y sin y (dy/dx) = 0 ⇒ dy/dx = sin 2x / sin 2y."
          },
          {
            "id": "q6",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Differentiability of |x|+|x−1|",
            "question": "The function f(x) = |x| + |x − 1| is NOT differentiable at:",
            "options": [
              "x = 0 only",
              "x = 1 only",
              "x = 0 and x = 1",
              "Nowhere"
            ],
            "answerIndex": 2,
            "rubric": "Sharp corners occur at x = 0 and x = 1."
          },
          {
            "id": "q7",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Derivative with Respect to Another Function",
            "question": "The derivative of sin x with respect to cos x is:",
            "options": [
              "tan x",
              "−tan x",
              "cot x",
              "−cot x"
            ],
            "answerIndex": 3,
            "rubric": "(cos x)/(−sin x) = −cot x."
          },
          {
            "id": "q8",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Second Derivative of log x",
            "question": "If y = log x, then d²y/dx² equals:",
            "options": [
              "1/x",
              "−1/x²",
              "1/x²",
              "−2/x³"
            ],
            "answerIndex": 1,
            "rubric": "dy/dx = x⁻¹ ⇒ d²y/dx² = −x⁻² = −1/x²."
          },
          {
            "id": "q9",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Chain Rule",
            "question": "If y = √(sin x), then dy/dx equals:",
            "options": [
              "cos x / (2√(sin x))",
              "1 / (2√(sin x))",
              "cos x / √(sin x)",
              "−cos x / (2√(sin x))"
            ],
            "answerIndex": 0,
            "rubric": "Chain rule: (1/(2√(sin x))) · cos x."
          },
          {
            "id": "q10",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Continuous Piecewise Value",
            "question": "If f(x) = (1 − cos 4x)/x² for x ≠ 0, and f(0) = k is continuous at x = 0, then k equals:",
            "options": [
              "2",
              "4",
              "8",
              "16"
            ],
            "answerIndex": 2,
            "rubric": "1 − cos 4x = 2sin²(2x). lim(x→0) 2sin²(2x)/x² = 2 × 4 = 8."
          },
          {
            "id": "q11",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Base-Change Logarithm",
            "question": "If y = log₇(log x), then dy/dx equals:",
            "options": [
              "1/(x log x log 7)",
              "log 7 / (x log x)",
              "1/(x log 7)",
              "1/(x log x)"
            ],
            "answerIndex": 0,
            "rubric": "y = ln(ln x)/ln 7 ⇒ dy/dx = 1/(x ln x ln 7)."
          },
          {
            "id": "q12",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Value of Derivative",
            "question": "If f(x) = cos⁻¹(sin x) for x ∈ (−π/2, π/2), then f'(x) equals:",
            "options": [
              "1",
              "−1",
              "0",
              "sec x"
            ],
            "answerIndex": 1,
            "rubric": "cos⁻¹(sin x) = π/2 − x on (−π/2, π/2), so f'(x) = −1."
          },
          {
            "id": "q13",
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Assertion-Reason",
            "question": "Assertion (A): The function f(x) = |cos x| is continuous for all x ∈ ℝ.\nReason (R): The composition of two continuous functions (modulus and cosine) is always continuous.",
            "options": [
              "Both Assertion (A) and Reason (R) are true and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true but Reason (R) is false.",
              "Assertion (A) is false but Reason (R) is true."
            ],
            "answerIndex": 0,
            "rubric": "Both (A) and (R) are true, and (R) directly explains (A)."
          },
          {
            "id": "q14",
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Assertion-Reason",
            "question": "Assertion (A): If x = t² and y = t³, then d²y/dx² = (d²y/dt²)/(d²x/dt²).\nReason (R): For parametric functions, dy/dx = (dy/dt)/(dx/dt), provided dx/dt ≠ 0.",
            "options": [
              "Both Assertion (A) and Reason (R) are true and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true but Reason (R) is false.",
              "Assertion (A) is false but Reason (R) is true."
            ],
            "answerIndex": 3,
            "rubric": "True d²y/dx² = (6t)/(2) only? No! d²y/dx² = (3/2)/2t = 3/(4t) ≠ 6t/2 = 3t! So (A) is false and (R) is true."
          },
          {
            "id": "q15",
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Assertion-Reason",
            "question": "Assertion (A): If y = e^(m sin⁻¹x), then (1 − x²)y₂ − xy₁ = m²y.\nReason (R): For any constant m, the derivative of sin⁻¹x is 1/√(1 − x²).",
            "options": [
              "Both Assertion (A) and Reason (R) are true and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true but Reason (R) is false.",
              "Assertion (A) is false but Reason (R) is true."
            ],
            "answerIndex": 1,
            "rubric": "Both statements are true, though (R) alone is just one step and not the full explanation of the second-order ODE."
          },
          {
            "id": "q16",
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Continuity with Trigonometric Limit",
            "question": "Find k if f(x) = (k cos x)/(π − 2x) for x ≠ π/2, and f(π/2) = 3, is continuous at x = π/2.",
            "hint": "Substitute x = π/2 + h, so h → 0 and cos(π/2 + h) = −sin h.",
            "rubric": "1M substitution & limit k/2 + 1M k = 6.",
            "modelAnswer": "Put x = π/2 + h ⇒ π − 2x = −2h, cos x = −sin h.\nlim(x→π/2) f(x) = lim(h→0) k(−sin h)/(−2h) = k/2.\nFor continuity: k/2 = 3 ⇒ k = 6."
          },
          {
            "id": "q17",
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Exponential Implicit",
            "question": "If y = (log x)^(cos x) (for x > 1), find dy/dx.",
            "hint": "Take natural log of both sides: log y = cos x · log(log x).",
            "rubric": "1M log step + 1M product rule differentiation.",
            "modelAnswer": "log y = cos x · log(log x).\nDifferentiating w.r.t. x:\n(1/y) dy/dx = −sin x · log(log x) + cos x · (1/(x log x)).\nHence dy/dx = (log x)^(cos x) [cos x / (x log x) − sin x · log(log x)]."
          },
          {
            "id": "q18",
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Differentiate f w.r.t. g",
            "question": "Differentiate sin²x with respect to e^(cos x).",
            "hint": "Let u = sin²x and v = e^(cos x); compute (du/dx)/(dv/dx).",
            "rubric": "1M du/dx and dv/dx + 1M simplified quotient −2cos x / e^(cos x).",
            "modelAnswer": "du/dx = 2 sin x cos x.\ndv/dx = −sin x · e^(cos x).\ndu/dv = (2 sin x cos x)/(−sin x · e^(cos x)) = −2 cos x · e^(−cos x)."
          },
          {
            "id": "q19",
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Differentiability Proof",
            "question": "Show that the function f(x) = |x − 3| is continuous at x = 3, but NOT differentiable at x = 3.",
            "hint": "Compute LHL, RHL, f(3), and then LHD and RHD.",
            "rubric": "1M continuity + 1.5M LHD = −1 & RHD = 1 + 0.5M conclusion.",
            "modelAnswer": "Continuity: LHL = lim(h→0)|−h| = 0, RHL = lim(h→0)|h| = 0, f(3) = 0. Thus continuous at x = 3.\nDifferentiability:\nLHD = lim(h→0⁻) [f(3+h) − f(3)]/h = lim(h→0⁻) (−h)/h = −1.\nRHD = lim(h→0⁺) [f(3+h) − f(3)]/h = lim(h→0⁺) h/h = 1.\nSince LHD ≠ RHD, f(x) is NOT differentiable at x = 3."
          },
          {
            "id": "q20",
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Logarithmic Sum Derivative",
            "question": "Find dy/dx if y = x^(sin x) + (sin x)^(cos x) (for x ∈ (0, π)).",
            "hint": "Write y = u + v and differentiate u and v separately via logarithms! (Never take log of a sum!)",
            "rubric": "1.5M du/dx + 1.5M dv/dx.",
            "modelAnswer": "Let u = x^(sin x) ⇒ log u = sin x log x ⇒ du/dx = x^(sin x) [cos x log x + (sin x)/x].\nLet v = (sin x)^(cos x) ⇒ log v = cos x log(sin x) ⇒ dv/dx = (sin x)^(cos x) [−sin x log(sin x) + cos x cot x].\nHence dy/dx = x^(sin x) [cos x log x + (sin x)/x] + (sin x)^(cos x) [cos x cot x − sin x log(sin x)]."
          },
          {
            "id": "q21",
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Parametric Second Derivative",
            "question": "If x = a(cos t + t sin t) and y = a(sin t − t cos t), find d²y/dx².",
            "hint": "Simplify dx/dt and dy/dt nicely before dividing!",
            "rubric": "1M dx/dt, dy/dt + 1M dy/dx = tan t + 1M d²y/dx² = sec³t / (at).",
            "modelAnswer": "dx/dt = a(−sin t + sin t + t cos t) = at cos t.\ndy/dt = a(cos t − cos t + t sin t) = at sin t.\ndy/dx = (at sin t)/(at cos t) = tan t.\nd²y/dx² = d/dt(tan t) · (dt/dx) = sec²t · 1/(at cos t) = sec³t / (at)."
          },
          {
            "id": "q22",
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "Implicit Proof (NCERT Classic)",
            "question": "If x√(1 + y) + y√(1 + x) = 0 for −1 < x < 1 and x ≠ y, prove that dy/dx = −1/(1 + x)².",
            "hint": "Move one term to RHS, square both sides, factor out (x − y)!",
            "rubric": "2M algebraic reduction to y = −x/(1+x) + 2M differentiation + 1M conclusion.",
            "modelAnswer": "x√(1 + y) = −y√(1 + x).\nSquaring both sides: x²(1 + y) = y²(1 + x)\n⇒ x² − y² + xy(x − y) = 0\n⇒ (x − y)(x + y + xy) = 0.\nSince x ≠ y, we get x + y + xy = 0\n⇒ y(1 + x) = −x ⇒ y = −x/(1 + x).\nDifferentiating w.r.t. x by quotient rule:\ndy/dx = −[(1 + x)(1) − x(1)] / (1 + x)² = −1/(1 + x)²."
          },
          {
            "id": "q23",
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "Second-Order Differential Proof",
            "question": "If y = a cos(log x) + b sin(log x), show that x² d²y/dx² + x dy/dx + y = 0.",
            "hint": "Differentiate once, multiply by x to clear the denominator, then differentiate again!",
            "rubric": "1.5M dy/dx + 1M clearing x + 2M second differentiation + 0.5M final identity.",
            "modelAnswer": "y = a cos(log x) + b sin(log x).\ndy/dx = [−a sin(log x) + b cos(log x)] / x.\nMultiply by x:\nx dy/dx = −a sin(log x) + b cos(log x).\nDifferentiate w.r.t. x:\nx (d²y/dx²) + dy/dx = [−a cos(log x) − b sin(log x)] / x = −y/x.\nMultiply both sides by x:\nx² d²y/dx² + x dy/dx = −y\n⇒ x² d²y/dx² + x dy/dx + y = 0."
          }
        ]
      },
      {
        "id": "maths-ch05-t3",
        "title": "Mastery / Tough — HOTS & Tricky Differentiability",
        "level": 3,
        "levelLabel": "Mastery / Tough",
        "durationMins": 90,
        "sourceTag": "HOTS & Competency 2026-27",
        "totalMarks": 40,
        "questions": [
          {
            "id": "q1",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Modulus & Sine",
            "question": "The function f(x) = x|x| is:",
            "options": [
              "Discontinuous at x = 0",
              "Continuous, not differentiable at x = 0",
              "Differentiable everywhere on ℝ with f'(0) = 0",
              "Not differentiable at x = 1"
            ],
            "answerIndex": 2,
            "rubric": "f(x) = x² for x ≥ 0 and −x² for x < 0. LHD = RHD = 0 at x = 0!"
          },
          {
            "id": "q2",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Derivative of |x|",
            "question": "For x ≠ 0, d/dx(|x|) equals:",
            "options": [
              "1",
              "−1",
              "x/|x|",
              "0"
            ],
            "answerIndex": 2,
            "rubric": "+1 for x > 0 and −1 for x < 0, compactly written as |x|/x = x/|x|."
          },
          {
            "id": "q3",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Parametric Relation",
            "question": "If x = a(θ − sin θ) and y = a(1 − cos θ), then dy/dx equals:",
            "options": [
              "tan(θ/2)",
              "cot(θ/2)",
              "−tan(θ/2)",
              "−cot(θ/2)"
            ],
            "answerIndex": 1,
            "rubric": "dy/dx = (a sin θ)/(a(1 − cos θ)) = [2sin(θ/2)cos(θ/2)] / [2sin²(θ/2)] = cot(θ/2)."
          },
          {
            "id": "q4",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Implicit Derivative Value",
            "question": "If y = √(x + √(x + √(x + ... ∞))), then dy/dx equals:",
            "options": [
              "1/(2y − 1)",
              "1/(2y + 1)",
              "2y/(2y − 1)",
              "1/y"
            ],
            "answerIndex": 0,
            "rubric": "y² = x + y ⇒ 2y dy/dx = 1 + dy/dx ⇒ dy/dx = 1/(2y − 1)."
          },
          {
            "id": "q5",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Continuity of sin(1/x)",
            "question": "At x = 0, the function f(x) = x sin(1/x) (x ≠ 0), f(0) = 0 is:",
            "options": [
              "Discontinuous",
              "Continuous and differentiable",
              "Continuous but not differentiable",
              "Undefined"
            ],
            "answerIndex": 2,
            "rubric": "By Squeeze theorem lim = 0 = f(0) (continuous). Difference quotient sin(1/h) oscillates (not differentiable)."
          },
          {
            "id": "q6",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Second Derivative Shortcut",
            "question": "If x = e^t sin t and y = e^t cos t, then at t = 0, dy/dx equals:",
            "options": [
              "1",
              "−1",
              "0",
              "2"
            ],
            "answerIndex": 0,
            "rubric": "dx/dt = e^t(sin t + cos t) = 1 at t=0. dy/dt = e^t(cos t − sin t) = 1 at t=0. Ratio = 1."
          },
          {
            "id": "q7",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Logarithmic Rule",
            "question": "If y^x = e^(y − x), then dy/dx equals:",
            "options": [
              "(1 + log y)² / log y",
              "log y / (1 + log y)²",
              "(1 − log y)² / log y",
              "1 / (1 + log y)²"
            ],
            "answerIndex": 0,
            "rubric": "x log y = y − x ⇒ x(1 + log y) = y ⇒ x = y/(1 + log y) ⇒ dx/dy = [(1+log y) − 1]/(1+log y)² = log y / (1+log y)² ⇒ dy/dx = (1+log y)² / log y."
          },
          {
            "id": "q8",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Greatest Integer Continuity",
            "question": "Let f(x) = x − [x]. Then f(x) is discontinuous at:",
            "options": [
              "All real numbers",
              "All integers",
              "No real number",
              "Only x = 0"
            ],
            "answerIndex": 1,
            "rubric": "Fractional part function {x} = x − [x] jumps from 1 to 0 at every integer."
          },
          {
            "id": "q9",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Chain Rule on Inverse Trig",
            "question": "If y = sin⁻¹(2x√(1 − x²)) for −1/√2 < x < 1/√2, then dy/dx equals:",
            "options": [
              "2/√(1 − x²)",
              "−2/√(1 − x²)",
              "1/√(1 − x²)",
              "2/(1 + x²)"
            ],
            "answerIndex": 0,
            "rubric": "Put x = sin θ, θ ∈ (−π/4, π/4) ⇒ y = 2θ = 2 sin⁻¹x ⇒ dy/dx = 2/√(1 − x²)."
          },
          {
            "id": "q10",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Derivative of Determinant",
            "question": "If f(x) = |[[x, 1], [x², 2]]|, then f'(1) equals:",
            "options": [
              "0",
              "1",
              "2",
              "−1"
            ],
            "answerIndex": 0,
            "rubric": "f(x) = 2x − x² ⇒ f'(x) = 2 − 2x ⇒ f'(1) = 0."
          },
          {
            "id": "q11",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Functional Equation",
            "question": "If f(x + y) = f(x)f(y) for all x, y, f(5) = 2, and f'(0) = 3, then f'(5) equals:",
            "options": [
              "2",
              "3",
              "5",
              "6"
            ],
            "answerIndex": 3,
            "rubric": "f'(5) = lim(h→0) f(5)[f(h)−1]/h = f(5)f'(0) = 2 × 3 = 6."
          },
          {
            "id": "q12",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Order of Continuity",
            "question": "The function f(x) = cos|x| − |x| + x² is:",
            "options": [
              "Discontinuous at x = 0",
              "Differentiable at x = 0",
              "Continuous, not differentiable at x = 0",
              "Differentiable only for x > 0"
            ],
            "answerIndex": 2,
            "rubric": "cos|x| = cos x (smooth) and x² is smooth, but −|x| has a corner at x = 0!"
          },
          {
            "id": "q13",
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Assertion-Reason",
            "question": "Assertion (A): If f(x) = x² sin(1/x) for x ≠ 0 and f(0) = 0, then f is differentiable at x = 0.\nReason (R): f'(0) = lim(h→0) [h² sin(1/h) − 0]/h = lim(h→0) h sin(1/h) = 0 by Squeeze Theorem.",
            "options": [
              "Both Assertion (A) and Reason (R) are true and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true but Reason (R) is false.",
              "Assertion (A) is false but Reason (R) is true."
            ],
            "answerIndex": 0,
            "rubric": "Both true and (R) directly proves (A)."
          },
          {
            "id": "q14",
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Assertion-Reason",
            "question": "Assertion (A): The function f(x) = |x² − 1| is NOT differentiable at x = 1 and x = −1.\nReason (R): A function |g(x)| is non-differentiable at every simple root of g(x) = 0 where g'(x) ≠ 0.",
            "options": [
              "Both Assertion (A) and Reason (R) are true and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true but Reason (R) is false.",
              "Assertion (A) is false but Reason (R) is true."
            ],
            "answerIndex": 0,
            "rubric": "At x = ±1, g'(x) = ±2 ≠ 0, so corners occur. Both true and R explains A."
          },
          {
            "id": "q15",
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Assertion-Reason",
            "question": "Assertion (A): For y = tan⁻¹(sec x + tan x), x ∈ (−π/2, π/2), we have dy/dx = 1/2.\nReason (R): sec x + tan x = tan(π/4 + x/2) and for x ∈ (−π/2, π/2), π/4 + x/2 ∈ (0, π/2).",
            "options": [
              "Both Assertion (A) and Reason (R) are true and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true but Reason (R) is false.",
              "Assertion (A) is false but Reason (R) is true."
            ],
            "answerIndex": 0,
            "rubric": "y = π/4 + x/2 ⇒ dy/dx = 1/2. Both true and (R) explains (A)."
          },
          {
            "id": "q16",
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Piecewise Differentiability",
            "question": "Find the values of a and b such that f(x) = x² + 3x + a (x ≤ 1) and f(x) = bx + 2 (x > 1) is differentiable at x = 1.",
            "hint": "Differentiability at x = 1 implies BOTH continuity and LHD = RHD at x = 1.",
            "rubric": "1M continuity eq + 1M derivative eq solving a = 3, b = 5.",
            "modelAnswer": "Since f is differentiable at x = 1, it must be continuous at x = 1:\n1 + 3 + a = b + 2 ⇒ a − b = −2 ... (1)\nAlso LHD = RHD at x = 1:\nLHD = 2(1) + 3 = 5; RHD = b ⇒ b = 5.\nFrom (1): a = 5 − 2 = 3.\nHence a = 3, b = 5."
          },
          {
            "id": "q17",
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Implicit Derivative Identity",
            "question": "If cos y = x cos(a + y) with cos a ≠ ±1, prove that dy/dx = cos²(a + y) / sin a.",
            "hint": "Solve for x = cos y / cos(a + y) and compute dx/dy!",
            "rubric": "1M isolating x + 1M quotient rule for dx/dy and inverting.",
            "modelAnswer": "x = cos y / cos(a + y).\nDifferentiating w.r.t. y:\ndx/dy = [−sin y cos(a+y) + cos y sin(a+y)] / cos²(a+y)\n= sin((a + y) − y) / cos²(a + y) = sin a / cos²(a + y).\nTherefore dy/dx = cos²(a + y) / sin a."
          },
          {
            "id": "q18",
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Derivative of Infinite Power",
            "question": "If y = (sin x)^(sin x^(sin x^... ∞)), prove that dy/dx = (y² cot x) / (1 − y log sin x).",
            "hint": "Recognize y = (sin x)^y and take log of both sides.",
            "rubric": "1M setting up log y = y log(sin x) + 1M implicit differentiation.",
            "modelAnswer": "y = (sin x)^y ⇒ log y = y log(sin x).\nDifferentiating w.r.t. x:\n(1/y) dy/dx = y cot x + log(sin x) dy/dx\n⇒ [1/y − log(sin x)] dy/dx = y cot x\n⇒ dy/dx = (y² cot x) / (1 − y log sin x)."
          },
          {
            "id": "q19",
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Tricky Continuity Limit",
            "question": "Determine the value of k for which f(x) = [√(1 + kx) − √(1 − kx)]/x for −1 ≤ x < 0, and f(x) = (2x + 1)/(x − 1) for 0 ≤ x ≤ 1, is continuous at x = 0.",
            "hint": "Rationalize the numerator of the left-hand expression!",
            "rubric": "1.5M LHL = k + 1M RHL = f(0) = −1 + 0.5M k = −1.",
            "modelAnswer": "RHL = f(0) = (2(0) + 1)/(0 − 1) = −1.\nLHL = lim(x→0⁻) [√(1+kx) − √(1−kx)]/x × [√(1+kx) + √(1−kx)]/[√(1+kx) + √(1−kx)]\n= lim(x→0⁻) [(1 + kx) − (1 − kx)] / [x(√(1+kx) + √(1−kx))]\n= lim(x→0⁻) 2k / [√(1+kx) + √(1−kx)] = 2k / 2 = k.\nFor continuity at x = 0, LHL = RHL ⇒ k = −1."
          },
          {
            "id": "q20",
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Logarithmic & Implicit Combined",
            "question": "If x^m y^n = (x + y)^(m + n), prove that dy/dx = y/x.",
            "hint": "Take natural log of both sides; watch how m and n miraculously cancel!",
            "rubric": "1M log expansion + 1.5M differentiation & grouping + 0.5M cancellation.",
            "modelAnswer": "m log x + n log y = (m + n) log(x + y).\nDifferentiating w.r.t. x:\nm/x + (n/y) dy/dx = [(m + n)/(x + y)] (1 + dy/dx).\nGrouping dy/dx:\n[n/y − (m+n)/(x+y)] dy/dx = (m+n)/(x+y) − m/x\n⇒ [(nx + ny − my − ny) / (y(x+y))] dy/dx = (mx + nx − mx − my) / (x(x+y))\n⇒ [(nx − my)/y] dy/dx = (nx − my)/x\n⇒ dy/dx = y/x."
          },
          {
            "id": "q21",
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Second Derivative of Parametric Cycloid",
            "question": "If x = a(cos t + log tan(t/2)) and y = a sin t, find dy/dx and d²y/dx² at t = π/4.",
            "hint": "Simplify dx/dt = a cos²t / sin t using sin t = 2sin(t/2)cos(t/2).",
            "rubric": "1.5M dx/dt & dy/dx = tan t + 1.5M d²y/dx² and value at π/4.",
            "modelAnswer": "dx/dt = a [−sin t + (1/tan(t/2)) · (1/2) sec²(t/2)] = a [−sin t + 1/(2 sin(t/2)cos(t/2))]\n= a [−sin t + 1/sin t] = a cos²t / sin t.\ndy/dt = a cos t.\nThus dy/dx = (a cos t) / (a cos²t / sin t) = tan t.\nd²y/dx² = sec²t · (dt/dx) = sec²t · [sin t / (a cos²t)] = sin t / (a cos⁴t).\nAt t = π/4: sin(π/4) = 1/√2, cos⁴(π/4) = 1/4 ⇒ d²y/dx² = (4/√2)/a = 2√2/a."
          },
          {
            "id": "q22",
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "HOTS Second-Order Derivative",
            "question": "If y = [x + √(x² + 1)]^m, prove that (x² + 1) d²y/dx² + x dy/dx − m²y = 0.",
            "hint": "Differentiate once to find dy/dx = my/√(x² + 1)!",
            "rubric": "2M simplifying dy/dx = my/√(x²+1) + 1M squaring + 2M second differentiation & proof.",
            "modelAnswer": "dy/dx = m [x + √(x² + 1)]^(m−1) · [1 + x/√(x² + 1)]\n= m [x + √(x² + 1)]^(m−1) · [(√(x² + 1) + x) / √(x² + 1)]\n= m [x + √(x² + 1)]^m / √(x² + 1) = my / √(x² + 1).\nMultiply by √(x² + 1) and square both sides:\n(x² + 1)(dy/dx)² = m²y².\nDifferentiating w.r.t. x:\n(x² + 1) · 2(dy/dx)(d²y/dx²) + 2x(dy/dx)² = 2m²y(dy/dx).\nDividing by 2 dy/dx:\n(x² + 1) d²y/dx² + x dy/dx − m²y = 0."
          },
          {
            "id": "q23",
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "Variable Change: θ = cos⁻¹x",
            "question": "If y = sin(m sin⁻¹x), prove that (1 − x²) d²y/dx² − x dy/dx + m²y = 0. Hence, for m = 2, find the value of d²y/dx² at x = 0 and at x = 1/2.",
            "hint": "Follow the standard multiply-square-differentiate method.",
            "rubric": "3.5M proof of ODE + 1.5M evaluations at x = 0 and x = 1/2 for m = 2.",
            "modelAnswer": "dy/dx = cos(m sin⁻¹x) · m/√(1 − x²).\n√(1 − x²) dy/dx = m cos(m sin⁻¹x).\nSquaring: (1 − x²)(dy/dx)² = m² cos²(m sin⁻¹x) = m²(1 − y²).\nDifferentiating w.r.t. x:\n(1 − x²) · 2(dy/dx)(d²y/dx²) − 2x(dy/dx)² = −2m²y(dy/dx).\nDividing by 2 dy/dx:\n(1 − x²) d²y/dx² − x dy/dx + m²y = 0.\n\nFor m = 2: y = sin(2 sin⁻¹x) = 2x√(1 − x²).\n• At x = 0: y = 0, dy/dx = 2. From ODE: (1)y₂(0) − 0 + 0 = 0 ⇒ y₂(0) = 0.\n• At x = 1/2: sin⁻¹(1/2) = π/6 ⇒ 2 sin⁻¹(1/2) = π/3.\ny = √3/2. dy/dx = 2 cos(π/3) / √(3/4) = 2(1/2)/(√3/2) = 2/√3.\nFrom ODE: (3/4) y₂ − (1/2)(2/√3) + 4(√3/2) = 0\n⇒ (3/4) y₂ = 1/√3 − 2√3 = −5/√3 ⇒ y₂ = −20/(3√3)."
          }
        ]
      }
    ]
  },
  {
    "id": "maths-ch06",
    "number": 6,
    "name": "Application of Derivatives",
    "unit": "Unit III: Calculus",
    "book": "NCERT Part I",
    "weightage": 7,
    "keyTopics": [
      "Rate of Change of Quantities",
      "Increasing & Decreasing Functions",
      "Local Maxima & Minima (First & Second Derivative Tests)",
      "Absolute Extrema & Optimization Word Problems"
    ],
    "deletedTopics": [
      "Tangents and normals",
      "Approximations (differentials dy ≈ Δy)"
    ],
    "tests": [
      {
        "id": "maths-ch06-t1",
        "title": "Foundation — Rates, Monotonicity & Extrema",
        "level": 1,
        "levelLabel": "Foundation",
        "durationMins": 60,
        "sourceTag": "NCERT Direct & Core (2026-27)",
        "totalMarks": 40,
        "questions": [
          {
            "id": "q1",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Rate of Change",
            "question": "The rate of change of the area of a circle with respect to its radius r at r = 5 cm is:",
            "options": [
              "5π cm²/cm",
              "10π cm²/cm",
              "25π cm²/cm",
              "2π cm²/cm"
            ],
            "answerIndex": 1,
            "rubric": "A = πr² ⇒ dA/dr = 2πr. At r = 5, dA/dr = 10π cm²/cm."
          },
          {
            "id": "q2",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Rate of Change (Volume)",
            "question": "The rate of change of the volume of a sphere with respect to its radius r is:",
            "options": [
              "4πr²",
              "(4/3)πr²",
              "2πr²",
              "4πr"
            ],
            "answerIndex": 0,
            "rubric": "V = (4/3)πr³ ⇒ dV/dr = 4πr²."
          },
          {
            "id": "q3",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Marginal Cost",
            "question": "If total cost C(x) = 3x² + 5x + 100, the marginal cost at x = 10 is:",
            "options": [
              "₹65",
              "₹60",
              "₹450",
              "₹35"
            ],
            "answerIndex": 0,
            "rubric": "MC = C'(x) = 6x + 5. At x = 10, MC = 60 + 5 = ₹65."
          },
          {
            "id": "q4",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Increasing Function",
            "question": "The function f(x) = 3x + 17 is:",
            "options": [
              "Strictly increasing on ℝ",
              "Strictly decreasing on ℝ",
              "Neither increasing nor decreasing",
              "Constant"
            ],
            "answerIndex": 0,
            "rubric": "f'(x) = 3 > 0 for all x ∈ ℝ."
          },
          {
            "id": "q5",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Decreasing Function",
            "question": "The function f(x) = e^(−2x) is:",
            "options": [
              "Strictly increasing on ℝ",
              "Strictly decreasing on ℝ",
              "Increasing for x > 0 only",
              "Constant"
            ],
            "answerIndex": 1,
            "rubric": "f'(x) = −2e^(−2x) < 0 for all x ∈ ℝ."
          },
          {
            "id": "q6",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Critical Point",
            "question": "The critical point of f(x) = x² − 6x + 5 is:",
            "options": [
              "x = 6",
              "x = 3",
              "x = −3",
              "x = 5"
            ],
            "answerIndex": 1,
            "rubric": "f'(x) = 2x − 6 = 0 ⇒ x = 3."
          },
          {
            "id": "q7",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Minimum Value",
            "question": "The minimum value of f(x) = (2x − 1)² + 3 is:",
            "options": [
              "−1",
              "0",
              "3",
              "4"
            ],
            "answerIndex": 2,
            "rubric": "Since (2x − 1)² ≥ 0, minimum value is 0 + 3 = 3 (at x = 1/2)."
          },
          {
            "id": "q8",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Second Derivative Test",
            "question": "If f'(c) = 0 and f''(c) < 0, then x = c is a point of:",
            "options": [
              "Local minimum",
              "Local maximum",
              "Point of inflection",
              "Neither max nor min"
            ],
            "answerIndex": 1,
            "rubric": "By Second Derivative Test, f''(c) < 0 gives a local maximum."
          },
          {
            "id": "q9",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Trig Monotonicity",
            "question": "The function f(x) = cos x is strictly decreasing on:",
            "options": [
              "(0, π)",
              "(π, 2π)",
              "(−π/2, π/2)",
              "(0, 2π)"
            ],
            "answerIndex": 0,
            "rubric": "f'(x) = −sin x < 0 on (0, π)."
          },
          {
            "id": "q10",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Rate of Change (Square)",
            "question": "If the side of a square increases at 2 cm/s, the rate of increase of its perimeter is:",
            "options": [
              "4 cm/s",
              "8 cm/s",
              "2 cm/s",
              "16 cm/s"
            ],
            "answerIndex": 1,
            "rubric": "P = 4s ⇒ dP/dt = 4 ds/dt = 4(2) = 8 cm/s."
          },
          {
            "id": "q11",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Local Extrema Existence",
            "question": "The function f(x) = e^x has:",
            "options": [
              "Local minimum at x = 0",
              "Local maximum at x = 0",
              "No local maxima or minima",
              "Both local max and min"
            ],
            "answerIndex": 2,
            "rubric": "f'(x) = e^x > 0 for all x ∈ ℝ; never zero."
          },
          {
            "id": "q12",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Interval of Increase",
            "question": "The function f(x) = x² − 4x + 6 is strictly increasing on:",
            "options": [
              "(−∞, 2)",
              "(2, ∞)",
              "(0, ∞)",
              "(−∞, 4)"
            ],
            "answerIndex": 1,
            "rubric": "f'(x) = 2x − 4 > 0 ⇒ x > 2."
          },
          {
            "id": "q13",
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Assertion-Reason",
            "question": "Assertion (A): The function f(x) = log x is strictly increasing on (0, ∞).\nReason (R): For all x > 0, f'(x) = 1/x > 0.",
            "options": [
              "Both Assertion (A) and Reason (R) are true and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true but Reason (R) is false.",
              "Assertion (A) is false but Reason (R) is true."
            ],
            "answerIndex": 0,
            "rubric": "Both (A) and (R) are true, and (R) directly proves (A)."
          },
          {
            "id": "q14",
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Assertion-Reason",
            "question": "Assertion (A): The function f(x) = x³ has a local minimum at x = 0.\nReason (R): f'(0) = 0 for f(x) = x³.",
            "options": [
              "Both Assertion (A) and Reason (R) are true and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true but Reason (R) is false.",
              "Assertion (A) is false but Reason (R) is true."
            ],
            "answerIndex": 3,
            "rubric": "f'(x) = 3x² ≥ 0 everywhere (doesn't change sign at 0), so x = 0 is a point of inflection, not a local minimum. (A) is false, (R) is true."
          },
          {
            "id": "q15",
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Assertion-Reason",
            "question": "Assertion (A): The total revenue R(x) = 13x² + 26x + 15 has marginal revenue ₹234 at x = 8.\nReason (R): Marginal revenue is the derivative of total revenue with respect to units sold: MR = dR/dx.",
            "options": [
              "Both Assertion (A) and Reason (R) are true and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true but Reason (R) is false.",
              "Assertion (A) is false but Reason (R) is true."
            ],
            "answerIndex": 0,
            "rubric": "MR = 26x + 26. At x = 8, MR = 208 + 26 = ₹234. Both true and R explains A."
          },
          {
            "id": "q16",
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Ripple Rate Problem",
            "question": "A stone is dropped into a quiet lake and waves move in circles at a speed of 5 cm/s. At the instant when the radius of the circular wave is 8 cm, how fast is the enclosed area increasing?",
            "hint": "Use A = πr² and differentiate with respect to time t.",
            "rubric": "1M chain rule dA/dt = 2πr dr/dt + 1M numerical value 80π cm²/s.",
            "modelAnswer": "Given dr/dt = 5 cm/s, r = 8 cm.\nA = πr² ⇒ dA/dt = 2πr (dr/dt) = 2π(8)(5) = 80π cm²/s."
          },
          {
            "id": "q17",
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Intervals of Monotonicity",
            "question": "Find the intervals in which the function f(x) = 2x² − 3x is strictly increasing and strictly decreasing.",
            "hint": "Solve f'(x) > 0 and f'(x) < 0.",
            "rubric": "1M f'(x) = 4x − 3 + 1M both intervals.",
            "modelAnswer": "f'(x) = 4x − 3.\nf'(x) = 0 ⇒ x = 3/4.\n• For x > 3/4, f'(x) > 0 ⇒ strictly increasing on (3/4, ∞).\n• For x < 3/4, f'(x) < 0 ⇒ strictly decreasing on (−∞, 3/4)."
          },
          {
            "id": "q18",
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Two Positive Numbers Sum",
            "question": "Find two positive numbers whose sum is 16 and the sum of whose cubes is minimum.",
            "hint": "Express S = x³ + (16 − x)³, then set S'(x) = 0 and verify S''(x) > 0.",
            "rubric": "1M setup & S'(x) = 0 + 1M S'' verification & numbers (8, 8).",
            "modelAnswer": "Let the numbers be x and 16 − x (0 < x < 16).\nS(x) = x³ + (16 − x)³.\nS'(x) = 3x² − 3(16 − x)² = 3[x² − (256 − 32x + x²)] = 3(32x − 256).\nS'(x) = 0 ⇒ 32x = 256 ⇒ x = 8.\nS''(x) = 96 > 0 (minimum).\nHence the numbers are 8 and 8."
          },
          {
            "id": "q19",
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Absolute Max & Min",
            "question": "Find the absolute maximum and absolute minimum values of f(x) = 2x³ − 15x² + 36x + 1 on the closed interval [1, 5].",
            "hint": "Find critical points in (1, 5) and compare f values at critical points AND endpoints.",
            "rubric": "1M critical points x = 2, 3 + 1.5M table of values + 0.5M final max & min.",
            "modelAnswer": "f'(x) = 6x² − 30x + 36 = 6(x² − 5x + 6) = 6(x − 2)(x − 3).\nCritical points: x = 2, 3 ∈ [1, 5].\nEvaluate at endpoints and critical points:\n• f(1) = 2 − 15 + 36 + 1 = 24\n• f(2) = 16 − 60 + 72 + 1 = 29\n• f(3) = 54 − 135 + 108 + 1 = 28\n• f(5) = 250 − 375 + 180 + 1 = 56.\nHence Absolute Max = 56 (at x = 5) and Absolute Min = 24 (at x = 1)."
          },
          {
            "id": "q20",
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Related Rates: Balloon",
            "question": "A balloon, which always remains spherical, has a variable diameter (3/2)(2x + 1). Find the rate of change of its volume with respect to x.",
            "hint": "First write radius r = (3/4)(2x + 1), then V = (4/3)πr³.",
            "rubric": "1M volume in terms of x + 2M correct differentiation.",
            "modelAnswer": "Radius r = diameter/2 = (3/4)(2x + 1).\nVolume V = (4/3)πr³ = (4/3)π · (27/64)(2x + 1)³ = (9π/16)(2x + 1)³.\ndV/dx = (9π/16) · 3(2x + 1)² · 2 = (27π/8)(2x + 1)²."
          },
          {
            "id": "q21",
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Local Extrema (Second Derivative)",
            "question": "Find all points of local maxima and local minima of f(x) = x³ − 3x + 3, along with the corresponding local maximum and minimum values.",
            "hint": "Set f'(x) = 0 and check the sign of f''(x) at each critical point.",
            "rubric": "1M critical points x = ±1 + 1M second derivative test + 1M values 5 and 1.",
            "modelAnswer": "f'(x) = 3x² − 3 = 3(x − 1)(x + 1).\nf'(x) = 0 ⇒ x = −1 or x = 1.\nf''(x) = 6x.\n• At x = −1: f''(−1) = −6 < 0 ⇒ Local maximum, f(−1) = −1 + 3 + 3 = 5.\n• At x = 1: f''(1) = 6 > 0 ⇒ Local minimum, f(1) = 1 − 3 + 3 = 1."
          },
          {
            "id": "q22",
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "Optimization: Open-Top Box",
            "question": "A square piece of tin of side 18 cm is to be made into a box without top, by cutting a square from each corner and folding up the flaps. What should be the side of the square to be cut off so that the volume of the box is maximum? Also find the maximum volume.",
            "hint": "Volume V(x) = x(18 − 2x)² for 0 < x < 9.",
            "rubric": "1.5M volume function & domain + 1.5M V'(x) = 0 + 1M V'' test + 1M x = 3 cm & V_max = 432 cm³.",
            "modelAnswer": "Let side of each cut-out square be x cm. Then 0 < x < 9.\nDimensions of box: length = 18 − 2x, breadth = 18 − 2x, height = x.\nV(x) = x(18 − 2x)² = 4x(9 − x)².\nV'(x) = 4[(9 − x)² + x · 2(9 − x)(−1)] = 4(9 − x)(9 − 3x) = 12(9 − x)(3 − x).\nV'(x) = 0 ⇒ x = 3 or x = 9 (reject x = 9 since height must be < 9).\nV''(x) = 12[−(3 − x) − (9 − x)] = 12(2x − 12).\nAt x = 3: V''(3) = 12(−6) = −72 < 0 ⇒ Maximum!\nSide of square to cut = 3 cm.\nMaximum volume = 3 × 12 × 12 = 432 cm³."
          },
          {
            "id": "q23",
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "Ladder Sliding Related Rates",
            "question": "A ladder 5 m long is leaning against a wall. The bottom of the ladder is pulled along the ground, away from the wall, at the rate of 2 cm/s. How fast is its height on the wall decreasing when the foot of the ladder is 4 m away from the wall? Also find how fast the angle θ between the ladder and the ground is changing at that instant.",
            "hint": "Use x² + y² = 25 and cos θ = x/5. Watch units (convert 2 cm/s = 0.02 m/s OR state cm/s carefully)!",
            "rubric": "2.5M dy/dt = −8/3 cm/s (or −8/300 m/s) + 2.5M dθ/dt = −2/300 = −1/150 rad/s.",
            "modelAnswer": "Let x m be the distance of foot from wall and y m be height on wall.\nx² + y² = 5² = 25.\nWhen x = 4 m, y = √(25 − 16) = 3 m.\nGiven dx/dt = 2 cm/s = 0.02 m/s.\nDifferentiating x² + y² = 25 w.r.t. t:\n2x(dx/dt) + 2y(dy/dt) = 0 ⇒ dy/dt = −(x/y)(dx/dt) = −(4/3)(2 cm/s) = −8/3 cm/s.\nSo the height is decreasing at 8/3 cm/s (≈ 2.67 cm/s).\n\nFor angle θ with the ground: x = 5 cos θ.\nDifferentiating w.r.t. t: dx/dt = −5 sin θ (dθ/dt).\nAt x = 4, y = 3: sin θ = y/5 = 3/5.\n0.02 = −5(3/5)(dθ/dt) = −3(dθ/dt) ⇒ dθ/dt = −0.02/3 = −1/150 rad/s.\nSo θ is decreasing at 1/150 rad/s."
          }
        ]
      },
      {
        "id": "maths-ch06-t2",
        "title": "Board Standard — Exemplar & Word Problems",
        "level": 2,
        "levelLabel": "Board Standard",
        "durationMins": 75,
        "sourceTag": "Exemplar & Sample Paper 2026-27",
        "totalMarks": 40,
        "questions": [
          {
            "id": "q1",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Increasing Function Interval",
            "question": "The interval in which y = x² e^(−x) is strictly increasing is:",
            "options": [
              "(−∞, ∞)",
              "(−2, 0)",
              "(2, ∞)",
              "(0, 2)"
            ],
            "answerIndex": 3,
            "rubric": "y' = xe^(−x)(2 − x) > 0 ⇔ 0 < x < 2."
          },
          {
            "id": "q2",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Decreasing Quadratic",
            "question": "The function f(x) = −x² + 4x + 1 is strictly decreasing on:",
            "options": [
              "(−∞, 2)",
              "(2, ∞)",
              "(−∞, ∞)",
              "(−2, 2)"
            ],
            "answerIndex": 1,
            "rubric": "f'(x) = −2x + 4 < 0 ⇒ x > 2."
          },
          {
            "id": "q3",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Maximum Value of sin x + cos x",
            "question": "The maximum value of f(x) = sin x + cos x on ℝ is:",
            "options": [
              "1",
              "2",
              "√2",
              "1/√2"
            ],
            "answerIndex": 2,
            "rubric": "sin x + cos x = √2 sin(x + π/4), so max = √2."
          },
          {
            "id": "q4",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Minimum of (1/x)^x",
            "question": "The maximum value of (1/x)^x for x > 0 occurs at:",
            "options": [
              "x = e",
              "x = 1/e",
              "x = 1",
              "x = 2"
            ],
            "answerIndex": 1,
            "rubric": "y = x^(−x) ⇒ ln y = −x ln x ⇒ y'/y = −(1 + ln x) = 0 ⇒ x = e⁻¹ = 1/e."
          },
          {
            "id": "q5",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Minimum Perimeter Rectangle",
            "question": "Among all rectangles of fixed area 100 cm², the one with minimum perimeter has dimensions:",
            "options": [
              "20 cm × 5 cm",
              "25 cm × 4 cm",
              "10 cm × 10 cm",
              "50 cm × 2 cm"
            ],
            "answerIndex": 2,
            "rubric": "For fixed area A, minimum perimeter occurs for a square: side = √100 = 10 cm."
          },
          {
            "id": "q6",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Rate of Change of Cube Surface",
            "question": "The volume of a cube increases at 8 cm³/s. How fast is its surface area increasing when edge length is 12 cm?",
            "options": [
              "8/3 cm²/s",
              "4/3 cm²/s",
              "16/3 cm²/s",
              "2 cm²/s"
            ],
            "answerIndex": 0,
            "rubric": "dV/dt = 3x²(dx/dt) = 8 ⇒ dx/dt = 8/(3x²). dS/dt = 12x(dx/dt) = 32/x = 32/12 = 8/3 cm²/s."
          },
          {
            "id": "q7",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Trig Monotonicity",
            "question": "The function f(x) = tan x − x is:",
            "options": [
              "Strictly increasing on (−π/2, π/2)",
              "Strictly decreasing on (−π/2, π/2)",
              "Neither",
              "Constant"
            ],
            "answerIndex": 0,
            "rubric": "f'(x) = sec²x − 1 = tan²x ≥ 0 (zero only at x = 0) ⇒ strictly increasing."
          },
          {
            "id": "q8",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Maximum of x(1 − x)",
            "question": "The maximum value of f(x) = x(1 − x) for x ∈ [0, 1] is:",
            "options": [
              "0",
              "1/2",
              "1/4",
              "1"
            ],
            "answerIndex": 2,
            "rubric": "f'(x) = 1 − 2x = 0 ⇒ x = 1/2 ⇒ f(1/2) = 1/4."
          },
          {
            "id": "q9",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Marginal Revenue",
            "question": "If R(x) = 3x² + 36x + 5, marginal revenue when x = 15 is:",
            "options": [
              "₹116",
              "₹96",
              "₹90",
              "₹126"
            ],
            "answerIndex": 3,
            "rubric": "MR = 6x + 36. At x = 15: 90 + 36 = ₹126."
          },
          {
            "id": "q10",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Absolute Minimum",
            "question": "The minimum value of f(x) = x + 1/x for x > 0 is:",
            "options": [
              "0",
              "1",
              "2",
              "1/2"
            ],
            "answerIndex": 2,
            "rubric": "f'(x) = 1 − 1/x² = 0 ⇒ x = 1, f''(1) = 2 > 0 ⇒ f(1) = 2."
          },
          {
            "id": "q11",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Point of Inflection",
            "question": "For f(x) = x³ − 6x² + 12x + 5, the point x = 2 is a:",
            "options": [
              "Local maximum",
              "Local minimum",
              "Point of inflection",
              "Discontinuity"
            ],
            "answerIndex": 2,
            "rubric": "f'(x) = 3(x − 2)² ≥ 0 everywhere (no sign change at x = 2) ⇒ point of inflection."
          },
          {
            "id": "q12",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Linear Combination Extrema",
            "question": "The maximum value of 3 sin x + 4 cos x is:",
            "options": [
              "7",
              "5",
              "√7",
              "4"
            ],
            "answerIndex": 1,
            "rubric": "√(3² + 4²) = 5."
          },
          {
            "id": "q13",
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Assertion-Reason",
            "question": "Assertion (A): The function f(x) = x³ − 3x² + 3x − 100 is strictly increasing on ℝ.\nReason (R): f'(x) = 3(x − 1)² ≥ 0 for all x ∈ ℝ and equals 0 only at the isolated point x = 1.",
            "options": [
              "Both Assertion (A) and Reason (R) are true and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true but Reason (R) is false.",
              "Assertion (A) is false but Reason (R) is true."
            ],
            "answerIndex": 0,
            "rubric": "Both (A) and (R) are true, and (R) correctly explains (A)."
          },
          {
            "id": "q14",
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Assertion-Reason",
            "question": "Assertion (A): A function f(x) defined on a closed interval [a, b] attains its maximum value only at critical points where f'(x) = 0.\nReason (R): The absolute maximum of a continuous function on [a, b] can occur either at interior critical points or at endpoints a and b.",
            "options": [
              "Both Assertion (A) and Reason (R) are true and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true but Reason (R) is false.",
              "Assertion (A) is false but Reason (R) is true."
            ],
            "answerIndex": 3,
            "rubric": "(A) is false (endpoints must be checked too!); (R) is true."
          },
          {
            "id": "q15",
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Assertion-Reason",
            "question": "Assertion (A): The rate of change of area of a circle per unit change in circumference is equal to its radius r.\nReason (R): A = C²/(4π), so dA/dC = C/(2π) = r.",
            "options": [
              "Both Assertion (A) and Reason (R) are true and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true but Reason (R) is false.",
              "Assertion (A) is false but Reason (R) is true."
            ],
            "answerIndex": 0,
            "rubric": "Both true and (R) directly proves (A)."
          },
          {
            "id": "q16",
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Monotonicity with Logarithms",
            "question": "Prove that y = 4 sin θ / (2 + cos θ) − θ is an increasing function of θ in [0, π/2].",
            "hint": "Differentiate by quotient rule and show dy/dθ ≥ 0 using cos θ ∈ [0, 1].",
            "rubric": "1M derivative + 1M simplifying numerator to cos θ(4 − cos θ) ≥ 0.",
            "modelAnswer": "dy/dθ = [(2+cos θ)(4cos θ) − 4sin θ(−sin θ)] / (2+cos θ)² − 1\n= (8cos θ + 4) / (2+cos θ)² − (4 + 4cos θ + cos²θ)/(2+cos θ)²\n= (4cos θ − cos²θ) / (2+cos θ)² = cos θ(4 − cos θ) / (2+cos θ)².\nFor θ ∈ [0, π/2], cos θ ≥ 0 and 4 − cos θ ≥ 3 > 0 ⇒ dy/dθ ≥ 0.\nHence y is increasing on [0, π/2]."
          },
          {
            "id": "q17",
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Sand Pouring Cone Rate",
            "question": "Sand is pouring from a pipe at 12 cm³/s. The falling sand forms a cone such that its height is always one-sixth of the radius of the base. How fast is the height of the sand cone increasing when the height is 4 cm?",
            "hint": "Substitute r = 6h into V = (1/3)πr²h before differentiating.",
            "rubric": "1M V = 12πh³ + 1M dh/dt = 1/(48π) cm/s.",
            "modelAnswer": "h = r/6 ⇒ r = 6h.\nV = (1/3)π(6h)²h = 12πh³.\ndV/dt = 36πh² (dh/dt).\nAt h = 4, dV/dt = 12:\n12 = 36π(16)(dh/dt) ⇒ dh/dt = 12/(576π) = 1/(48π) cm/s."
          },
          {
            "id": "q18",
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Two Numbers Product Max",
            "question": "Find two positive numbers x and y such that x + y = 60 and xy³ is maximum.",
            "hint": "Maximize P(y) = (60 − y)y³ for 0 < y < 60.",
            "rubric": "1M P'(y) = 0 ⇒ y = 45 + 1M P'' verification & (15, 45).",
            "modelAnswer": "x = 60 − y. Maximize P(y) = (60 − y)y³ = 60y³ − y⁴.\nP'(y) = 180y² − 4y³ = 4y²(45 − y) = 0 ⇒ y = 45 (since y > 0).\nP''(y) = 360y − 12y²; at y = 45, P''(45) = 45(360 − 540) < 0 (maximum).\nThus y = 45 and x = 15."
          },
          {
            "id": "q19",
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Intervals of Cubic Function",
            "question": "Find the intervals in which f(x) = −2x³ − 9x² − 12x + 1 is (i) strictly increasing, (ii) strictly decreasing.",
            "hint": "Factor f'(x) completely and use a sign chart.",
            "rubric": "1M factorization + 2M sign chart and exact intervals.",
            "modelAnswer": "f'(x) = −6x² − 18x − 12 = −6(x² + 3x + 2) = −6(x + 2)(x + 1).\nCritical points: x = −2, −1.\nSign of f'(x):\n• (−∞, −2): (−)(−)(−) < 0 (decreasing)\n• (−2, −1): (−)(+)(−) > 0 (increasing)\n• (−1, ∞): (−)(+)(+) < 0 (decreasing).\n(i) Strictly increasing on (−2, −1).\n(ii) Strictly decreasing on (−∞, −2) ∪ (−1, ∞)."
          },
          {
            "id": "q20",
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Nearest Point on Curve",
            "question": "Find the point on the curve x² = 2y which is nearest to the point (0, 5).",
            "hint": "Minimize D² = x² + (y − 5)² = 2y + (y − 5)².",
            "rubric": "1M distance-squared function + 1M derivative & y = 4 + 1M both points (±2√2, 4).",
            "modelAnswer": "Let P(x, y) lie on x² = 2y. Minimize S = D² = x² + (y − 5)².\nSubstitute x² = 2y: S(y) = 2y + y² − 10y + 25 = y² − 8y + 25.\nS'(y) = 2y − 8 = 0 ⇒ y = 4.\nS''(y) = 2 > 0 (minimum).\nWhen y = 4, x² = 8 ⇒ x = ±2√2.\nNearest points: (2√2, 4) and (−2√2, 4)."
          },
          {
            "id": "q21",
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Logarithmic Optimization",
            "question": "Prove that the function f(x) = (log x)/x has a local maximum at x = e, and find its maximum value.",
            "hint": "Compute f'(x) and use the First or Second Derivative Test at x = e.",
            "rubric": "1.5M f'(x) & critical point x = e + 1M derivative test + 0.5M max value 1/e.",
            "modelAnswer": "Domain: x > 0.\nf'(x) = [x(1/x) − log x(1)] / x² = (1 − log x)/x².\nf'(x) = 0 ⇒ log x = 1 ⇒ x = e.\nFirst Derivative Test:\n• For 0 < x < e: log x < 1 ⇒ f'(x) > 0.\n• For x > e: log x > 1 ⇒ f'(x) < 0.\nSince f'(x) changes sign from + to − at x = e, f attains a local (in fact global) maximum at x = e.\nMaximum value = f(e) = (log e)/e = 1/e."
          },
          {
            "id": "q22",
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "Closed Cylinder Minimum Surface Area",
            "question": "Show that of all closed right circular cylinders of a given volume V, the one with minimum total surface area has its height equal to the diameter of its base (h = 2r).",
            "hint": "Express h = V/(πr²) and substitute into S = 2πr² + 2πrh.",
            "rubric": "1.5M S(r) in one variable + 1.5M S'(r) = 0 + 1M S''(r) > 0 + 1M proving h = 2r.",
            "modelAnswer": "Let radius be r and height be h. Given volume V = πr²h ⇒ h = V/(πr²).\nTotal surface area: S(r) = 2πr² + 2πrh = 2πr² + 2V/r.\nDifferentiating w.r.t. r:\nS'(r) = 4πr − 2V/r².\nSet S'(r) = 0 ⇒ 4πr = 2V/r² ⇒ V = 2πr³.\nSecond derivative: S''(r) = 4π + 4V/r³ > 0 for all r > 0 ⇒ Minimum surface area!\nSince V = πr²h and V = 2πr³:\nπr²h = 2πr³ ⇒ h = 2r (height equals diameter). Hence proved."
          },
          {
            "id": "q23",
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "Case Study: Norman Window",
            "question": "A window is in the form of a rectangle surmounted by a semicircular opening. The total perimeter of the window is 10 m.\n(i) Express the area A of the window as a function of the radius r of the semicircle. (2M)\n(ii) Find the dimensions (radius/breadth and height of the rectangular part) of the window to admit maximum light through the whole opening. (3M)",
            "hint": "Perimeter = 2r + 2h + πr = 10 (the horizontal inner line between rectangle and semicircle is NOT part of the outer perimeter).",
            "rubric": "2M area A(r) + 1.5M A'(r)=0 solving r = 10/(π+4) + 1M A'' test + 0.5M height h = r.",
            "modelAnswer": "(i) Let radius of semicircle = r (so width of rectangle = 2r) and height of rectangle = h.\nOuter perimeter: 2r + 2h + πr = 10 ⇒ 2h = 10 − (π + 2)r ⇒ h = 5 − ((π + 2)/2)r.\nTotal area: A(r) = 2rh + (1/2)πr²\n= r[10 − (π + 2)r] + (1/2)πr² = 10r − (π/2 + 2)r² = 10r − ((π + 4)/2)r².\n\n(ii) A'(r) = 10 − (π + 4)r.\nSet A'(r) = 0 ⇒ r = 10/(π + 4) m.\nA''(r) = −(π + 4) < 0 ⇒ Maximum area!\nWidth of rectangle = 2r = 20/(π + 4) m.\nHeight of rectangle: h = 5 − ((π + 2)/2) · [10/(π + 4)] = 5[1 − (π + 2)/(π + 4)] = 10/(π + 4) m (so h = r)."
          }
        ]
      },
      {
        "id": "maths-ch06-t3",
        "title": "Mastery / Tough — HOTS & Geometric Optimization",
        "level": 3,
        "levelLabel": "Mastery / Tough",
        "durationMins": 90,
        "sourceTag": "HOTS & Competency 2026-27",
        "totalMarks": 40,
        "questions": [
          {
            "id": "q1",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Inscribed Cone in Sphere",
            "question": "The altitude of the right circular cone of maximum volume inscribed in a sphere of radius R is:",
            "options": [
              "R",
              "4R/3",
              "3R/2",
              "5R/3"
            ],
            "answerIndex": 1,
            "rubric": "Standard NCERT result: height h = R + x with x = R/3 ⇒ h = 4R/3."
          },
          {
            "id": "q2",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Open Tank Minimum Cost",
            "question": "If a box with square base (side x) and open top has fixed volume 32 cm³, minimum surface area occurs at x =",
            "options": [
              "2 cm",
              "4 cm",
              "8 cm",
              "16 cm"
            ],
            "answerIndex": 1,
            "rubric": "S = x² + 4(32/x) = x² + 128/x. S' = 2x − 128/x² = 0 ⇒ x³ = 64 ⇒ x = 4 cm."
          },
          {
            "id": "q3",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Maximum Value of sin^p x cos^q x",
            "question": "For x ∈ (0, π/2), sin²x cos x attains its maximum at:",
            "options": [
              "tan x = 1",
              "tan x = √2",
              "tan x = 1/√2",
              "tan x = 2"
            ],
            "answerIndex": 1,
            "rubric": "f'(x) = 2sin x cos²x − sin³x = sin x(2cos²x − sin²x) = 0 ⇒ tan²x = 2 ⇒ tan x = √2."
          },
          {
            "id": "q4",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Trig Monotonicity",
            "question": "The function f(x) = sin⁴x + cos⁴x is strictly increasing on:",
            "options": [
              "(0, π/4)",
              "(π/4, π/2)",
              "(0, π/2)",
              "(π/2, π)"
            ],
            "answerIndex": 1,
            "rubric": "f(x) = 1 − (1/2)sin²(2x) = 3/4 + (1/4)cos 4x. f'(x) = −sin 4x > 0 on (π/4, π/2) since 4x ∈ (π, 2π)."
          },
          {
            "id": "q5",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Point of Maximum Slope",
            "question": "For the curve y = −x³ + 3x² + 9x − 27, the slope is maximum at x =",
            "options": [
              "−1",
              "1",
              "3",
              "0"
            ],
            "answerIndex": 1,
            "rubric": "Slope m = −3x² + 6x + 9. m' = −6x + 6 = 0 ⇒ x = 1 (m'' = −6 < 0)."
          },
          {
            "id": "q6",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Strictly Increasing Cubic",
            "question": "f(x) = ax³ + bx² + cx + d (a > 0) is strictly increasing on ℝ if:",
            "options": [
              "b² − 3ac ≤ 0",
              "b² − 4ac ≤ 0",
              "b² − 3ac > 0",
              "a + b + c > 0"
            ],
            "answerIndex": 0,
            "rubric": "f'(x) = 3ax² + 2bx + c ≥ 0 ∀x ⇔ D = 4b² − 12ac ≤ 0 ⇔ b² − 3ac ≤ 0."
          },
          {
            "id": "q7",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Wire Cut Optimization",
            "question": "A wire of length 28 m is cut into two pieces to form a square and a circle. For minimum combined area, the ratio of side of square to radius of circle is:",
            "options": [
              "1 : 1",
              "2 : 1",
              "1 : 2",
              "π : 2"
            ],
            "answerIndex": 1,
            "rubric": "Standard NCERT result: x = 2r, so side : radius = 2 : 1 (circle inscribed inside square!)."
          },
          {
            "id": "q8",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Shadow Rate Problem",
            "question": "A man 2 m tall walks away from a lamp-post 5 m high at 1.5 m/s. The length of his shadow increases at:",
            "options": [
              "1.5 m/s",
              "1 m/s",
              "0.9 m/s",
              "2.5 m/s"
            ],
            "answerIndex": 1,
            "rubric": "5/(x+s) = 2/s ⇒ 3s = 2x ⇒ ds/dt = (2/3)(1.5) = 1 m/s."
          },
          {
            "id": "q9",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Absolute Min on Closed Interval",
            "question": "The minimum value of f(x) = sin x + (1/2)cos 2x on [0, π/2] is:",
            "options": [
              "0",
              "1/2",
              "3/4",
              "−1/2"
            ],
            "answerIndex": 1,
            "rubric": "f(x) = sin x + 1/2 − sin²x. At x = 0: 1/2; at x = π/6: 3/4 (max); at x = π/2: 1/2. Min = 1/2."
          },
          {
            "id": "q10",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Rate of Volume vs Surface",
            "question": "If the radius of a sphere increases at a constant rate, then dV/dS at radius r is:",
            "options": [
              "r",
              "r/2",
              "2r",
              "r/3"
            ],
            "answerIndex": 1,
            "rubric": "dV/dS = (dV/dr)/(dS/dr) = (4πr²)/(8πr) = r/2."
          },
          {
            "id": "q11",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Extrema of x e^(−x)",
            "question": "The global maximum value of f(x) = x e^(−x) on ℝ is:",
            "options": [
              "1",
              "e",
              "1/e",
              "0"
            ],
            "answerIndex": 2,
            "rubric": "f'(x) = (1 − x)e^(−x) = 0 ⇒ x = 1, max = 1/e."
          },
          {
            "id": "q12",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Critical Points Count",
            "question": "How many points of local extrema does f(x) = |x² − 4| have on ℝ?",
            "options": [
              "1",
              "2",
              "3",
              "4"
            ],
            "answerIndex": 2,
            "rubric": "Local minima at x = −2 and x = 2 (value 0); local maximum at x = 0 (value 4). Total = 3."
          },
          {
            "id": "q13",
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Assertion-Reason",
            "question": "Assertion (A): Of all rectangles inscribed in a given fixed circle, the square has the maximum area.\nReason (R): Area A = 4R² sin θ cos θ = 2R² sin 2θ, which is maximized at θ = π/4.",
            "options": [
              "Both Assertion (A) and Reason (R) are true and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true but Reason (R) is false.",
              "Assertion (A) is false but Reason (R) is true."
            ],
            "answerIndex": 0,
            "rubric": "Both true and (R) directly proves (A)."
          },
          {
            "id": "q14",
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Assertion-Reason",
            "question": "Assertion (A): The function f(x) = x + cos x is strictly increasing on ℝ.\nReason (R): f'(x) = 1 − sin x ≥ 0 for all x ∈ ℝ and equals 0 only at isolated points x = 2nπ + π/2.",
            "options": [
              "Both Assertion (A) and Reason (R) are true and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true but Reason (R) is false.",
              "Assertion (A) is false but Reason (R) is true."
            ],
            "answerIndex": 0,
            "rubric": "Both true and (R) directly explains (A)."
          },
          {
            "id": "q15",
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Assertion-Reason",
            "question": "Assertion (A): If a differentiable function f on an open interval I has a unique local maximum at c ∈ I and no other critical points, then f(c) is its absolute maximum on I.\nReason (R): If there were any x ∈ I with f(x) > f(c), the continuous function f on the closed interval between c and x would attain an interior local minimum.",
            "options": [
              "Both Assertion (A) and Reason (R) are true and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true but Reason (R) is false.",
              "Assertion (A) is false but Reason (R) is true."
            ],
            "answerIndex": 0,
            "rubric": "Both (A) and (R) are true, and (R) directly proves (A) by contradiction (if f(x) > f(c), the Extreme Value Theorem yields an interior local minimum between c and x)."
          },
          {
            "id": "q16",
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Logarithmic Inequality",
            "question": "Using monotonicity, prove that log(1 + x) < x for all x > 0.",
            "hint": "Define f(x) = x − log(1 + x) and show f'(x) > 0 for x > 0.",
            "rubric": "1M derivative f'(x) = x/(1+x) > 0 + 1M f(0) = 0 conclusion.",
            "modelAnswer": "Let f(x) = x − log(1 + x) for x ≥ 0.\nf'(x) = 1 − 1/(1 + x) = x/(1 + x) > 0 for all x > 0.\nThus f is strictly increasing on [0, ∞).\nSo for x > 0, f(x) > f(0) = 0 − log 1 = 0 ⇒ log(1 + x) < x."
          },
          {
            "id": "q17",
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Inverted Cone Draining",
            "question": "Water is leaking from a conical funnel (vertex downward) at 2 cm³/s. If the radius of the top is 5 cm and height is 10 cm, find how fast the water level is dropping when the water is 4 cm deep.",
            "hint": "By similar triangles r/h = 5/10 = 1/2 ⇒ r = h/2.",
            "rubric": "1M V = (π/12)h³ + 1M dh/dt = −1/(2π) cm/s.",
            "modelAnswer": "By similar triangles: r/h = 5/10 ⇒ r = h/2.\nV = (1/3)πr²h = (1/3)π(h/2)²h = (π/12)h³.\ndV/dt = (π/4)h² (dh/dt).\nGiven dV/dt = −2 cm³/s and h = 4 cm:\n−2 = (π/4)(16)(dh/dt) = 4π(dh/dt) ⇒ dh/dt = −1/(2π) cm/s.\nWater level drops at 1/(2π) cm/s."
          },
          {
            "id": "q18",
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Parameter for Monotonicity",
            "question": "Find the least value of 'a' such that the function f(x) = x² + ax + 1 is strictly increasing on [1, 2].",
            "hint": "We need f'(x) = 2x + a ≥ 0 for all x ∈ [1, 2] (minimum of 2x + a occurs at x = 1).",
            "rubric": "1M condition 2x + a ≥ 0 on [1, 2] + 1M a = −2.",
            "modelAnswer": "f'(x) = 2x + a.\nOn [1, 2], f'(x) is increasing, so its minimum value occurs at x = 1: f'(1) = 2 + a.\nFor f to be strictly increasing on [1, 2], we need 2 + a ≥ 0 (at isolated endpoint x=1, f'(x) > 0 for all x > 1).\nHence a ≥ −2, so the least value of a is −2."
          },
          {
            "id": "q19",
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Trigonometric Extrema",
            "question": "Find the absolute maximum and absolute minimum values of f(x) = cos²x + sin x on [0, π].",
            "hint": "Rewrite f(x) in terms of sin x, or set f'(x) = cos x(1 − 2 sin x) = 0.",
            "rubric": "1M critical points π/6, π/2, 5π/6 + 1.5M evaluating all points + 0.5M max=5/4, min=1.",
            "modelAnswer": "f'(x) = −2cos x sin x + cos x = cos x(1 − 2sin x).\nf'(x) = 0 ⇒ cos x = 0 (x = π/2) or sin x = 1/2 (x = π/6, 5π/6).\nValues on [0, π]:\n• f(0) = 1 + 0 = 1\n• f(π/6) = 3/4 + 1/2 = 5/4\n• f(π/2) = 0 + 1 = 1\n• f(5π/6) = 3/4 + 1/2 = 5/4\n• f(π) = 1 + 0 = 1.\nAbsolute Max = 5/4 (at π/6, 5π/6); Absolute Min = 1 (at 0, π/2, π)."
          },
          {
            "id": "q20",
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Wire Cut Optimization",
            "question": "A piece of wire 28 m long is cut into two pieces. One piece is made into a square and the other into a circle. What should be the length of each piece so that the combined area is minimum?",
            "hint": "Let circle piece = y (circumference 2πr) and square piece = 28 − y (side x = (28 − y)/4).",
            "rubric": "1M combined area A(r) + 1.5M minimizing r = 14/(π+4) + 0.5M both lengths.",
            "modelAnswer": "Let radius of circle = r and side of square = x.\n2πr + 4x = 28 ⇒ x = (14 − πr)/2.\nArea A(r) = πr² + x² = πr² + (14 − πr)²/4.\nA'(r) = 2πr − (π/2)(14 − πr) = 0\n⇒ 4r = 14 − πr ⇒ r(π + 4) = 14 ⇒ r = 14/(π + 4) m.\nA''(r) = 2π + π²/2 > 0 (minimum).\nCircle piece length = 2πr = 28π/(π + 4) m.\nSquare piece length = 28 − 28π/(π + 4) = 112/(π + 4) m."
          },
          {
            "id": "q21",
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Semi-Vertical Angle of Cone",
            "question": "Prove that the semi-vertical angle of the right circular cone of maximum volume and of given slant height l is tan⁻¹(√2).",
            "hint": "Write r = l sin α and h = l cos α, so V(α) = (1/3)πl³ sin²α cos α.",
            "rubric": "1M V(α) + 1M V'(α) = 0 ⇒ tan α = √2 + 1M second derivative/sign check.",
            "modelAnswer": "Let semi-vertical angle be α ∈ (0, π/2). Then r = l sin α, h = l cos α.\nV(α) = (1/3)πr²h = (1/3)πl³ sin²α cos α.\nV'(α) = (1/3)πl³ [2sin α cos²α − sin³α] = (1/3)πl³ sin α (2cos²α − sin²α).\nV'(α) = 0 ⇒ sin²α = 2cos²α ⇒ tan²α = 2 ⇒ tan α = √2 ⇒ α = tan⁻¹(√2).\nSign check: for tan α < √2, V'(α) > 0; for tan α > √2, V'(α) < 0. Hence maximum!"
          },
          {
            "id": "q22",
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "Cylinder Inscribed in Cone",
            "question": "Show that the height of the cylinder of maximum volume that can be inscribed in a cone of height H and base radius R is H/3, and prove that its maximum volume is (4/27)πR²H (i.e., 4/9 of the volume of the cone).",
            "hint": "Use similar triangles to relate cylinder radius r and height h: r/R = (H − h)/H.",
            "rubric": "1.5M V(h) using similar triangles + 1.5M V'(h)=0 & h=H/3 + 1M V''(h)<0 + 1M V_max = (4/9)V_cone.",
            "modelAnswer": "Let cylinder have radius r and height h. By similar triangles:\nr/R = (H − h)/H ⇒ r = R(1 − h/H).\nVolume of cylinder: V(h) = πr²h = (πR²/H²) h(H − h)² (0 < h < H).\nV'(h) = (πR²/H²) [(H − h)² − 2h(H − h)] = (πR²/H²)(H − h)(H − 3h).\nSet V'(h) = 0 ⇒ h = H/3 (reject h = H as V = 0).\nV''(h) = (πR²/H²)(6h − 4H). At h = H/3, V''(H/3) = −2πR²/H < 0 ⇒ Maximum!\nMaximum volume = (πR²/H²)(H/3)(2H/3)² = (4/27)πR²H = (4/9)[(1/3)πR²H] = (4/9) V_cone."
          },
          {
            "id": "q23",
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "Case Study: Shortest Hypotenuse / Fencing",
            "question": "The sum of the hypotenuse and one side of a right-angled triangle is given as a constant k.\n(i) Express the area A of the triangle as a function of the side x (where hypotenuse h = k − x). (2M)\n(ii) Prove that the area is maximum when the angle between the given side and the hypotenuse is π/3. (3M)",
            "hint": "Other side y = √((k − x)² − x²) = √(k² − 2kx). Maximize S = A² = (1/4)x²(k² − 2kx)!",
            "rubric": "2M area & S = A² + 1.5M S'(x)=0 ⇒ x = k/3 + 1M S''<0 + 0.5M cos θ = x/h = 1/2 ⇒ θ = π/3.",
            "modelAnswer": "(i) Let side be x and hypotenuse be h = k − x (0 < x < k/2).\nBy Pythagoras, other side y = √(h² − x²) = √((k − x)² − x²) = √(k² − 2kx).\nArea A = (1/2)xy = (1/2)x√(k² − 2kx).\n\n(ii) Maximizing A (A > 0) is equivalent to maximizing S = A²:\nS(x) = (1/4)(k²x² − 2kx³).\nS'(x) = (1/4)(2k²x − 6kx²) = (kx/2)(k − 3x).\nS'(x) = 0 ⇒ x = k/3 (since x > 0).\nS''(x) = (1/4)(2k² − 12kx); at x = k/3, S''(k/3) = −k²/2 < 0 ⇒ Maximum!\nThen h = k − k/3 = 2k/3.\nIf θ is the angle between side x and hypotenuse h:\ncos θ = x/h = (k/3)/(2k/3) = 1/2 ⇒ θ = π/3. Hence proved."
          }
        ]
      }
    ]
  },
  {
    "id": "maths-ch07",
    "number": 7,
    "name": "Integrals",
    "unit": "Unit III: Calculus",
    "book": "NCERT Part II",
    "weightage": 10,
    "keyTopics": [
      "Integration by Substitution & Standard Forms",
      "Partial Fractions & Integration by Parts",
      "Special Form ∫ e^x[f(x) + f'(x)] dx",
      "Definite Integrals & Properties (King's Rule, Even/Odd)"
    ],
    "deletedTopics": [
      "Definite integrals as a limit of a sum (Riemann sum)"
    ],
    "tests": [
      {
        "id": "maths-ch07-t1",
        "title": "Foundation — Standard Formulas & Substitution",
        "level": 1,
        "levelLabel": "Foundation",
        "durationMins": 60,
        "sourceTag": "NCERT Direct & Core (2026-27)",
        "totalMarks": 40,
        "questions": [
          {
            "id": "q1",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Basic Integration",
            "question": "∫ (x³ + 2x) dx equals:",
            "options": [
              "x⁴/4 + x² + C",
              "3x² + 2 + C",
              "x⁴/4 + 2x² + C",
              "x⁴ + x² + C"
            ],
            "answerIndex": 0,
            "rubric": "Power rule: ∫xⁿ dx = x^(n+1)/(n+1) + C."
          },
          {
            "id": "q2",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Trigonometric Integral",
            "question": "∫ sec²(x) dx equals:",
            "options": [
              "sec x + C",
              "tan x + C",
              "cot x + C",
              "−tan x + C"
            ],
            "answerIndex": 1,
            "rubric": "Since d/dx(tan x) = sec²x, ∫sec²x dx = tan x + C."
          },
          {
            "id": "q3",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Exponential Integral",
            "question": "∫ e^(2x) dx equals:",
            "options": [
              "2e^(2x) + C",
              "e^(2x) + C",
              "(1/2)e^(2x) + C",
              "e^(2x+1)/(2x+1) + C"
            ],
            "answerIndex": 2,
            "rubric": "Divide by the derivative of 2x, which is 2."
          },
          {
            "id": "q4",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Substitution",
            "question": "∫ (2x)/(1 + x²) dx equals:",
            "options": [
              "tan⁻¹x + C",
              "log(1 + x²) + C",
              "1/(1 + x²)² + C",
              "2 log(1 + x²) + C"
            ],
            "answerIndex": 1,
            "rubric": "Let t = 1 + x², dt = 2x dx ⇒ ∫dt/t = log|t| + C = log(1 + x²) + C."
          },
          {
            "id": "q5",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Standard Form",
            "question": "∫ 1/(1 + x²) dx equals:",
            "options": [
              "sin⁻¹x + C",
              "tan⁻¹x + C",
              "log(1 + x²) + C",
              "sec⁻¹x + C"
            ],
            "answerIndex": 1,
            "rubric": "Standard antiderivative: tan⁻¹x + C."
          },
          {
            "id": "q6",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Standard Form",
            "question": "∫ 1/√(1 − x²) dx equals:",
            "options": [
              "sin⁻¹x + C",
              "tan⁻¹x + C",
              "cos⁻¹x + C",
              "log|x| + C"
            ],
            "answerIndex": 0,
            "rubric": "Standard antiderivative: sin⁻¹x + C."
          },
          {
            "id": "q7",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Definite Integral",
            "question": "The value of ∫₀¹ 3x² dx is:",
            "options": [
              "0",
              "1",
              "2",
              "3"
            ],
            "answerIndex": 1,
            "rubric": "[x³]₀¹ = 1 − 0 = 1."
          },
          {
            "id": "q8",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Definite Trig Integral",
            "question": "The value of ∫₀^(π/2) cos x dx is:",
            "options": [
              "0",
              "1",
              "−1",
              "2"
            ],
            "answerIndex": 1,
            "rubric": "[sin x]₀^(π/2) = 1 − 0 = 1."
          },
          {
            "id": "q9",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Special Form e^x[f+f']",
            "question": "∫ e^x (sin x + cos x) dx equals:",
            "options": [
              "e^x cos x + C",
              "e^x sin x + C",
              "e^x(sin x − cos x) + C",
              "e^x tan x + C"
            ],
            "answerIndex": 1,
            "rubric": "Using ∫e^x[f(x) + f'(x)] dx = e^x f(x) + C with f(x) = sin x."
          },
          {
            "id": "q10",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Logarithm Antiderivative",
            "question": "∫ (log x)/x dx equals:",
            "options": [
              "(log x)² + C",
              "(log x)²/2 + C",
              "log(log x) + C",
              "1/x² + C"
            ],
            "answerIndex": 1,
            "rubric": "Put t = log x, dt = dx/x ⇒ ∫t dt = t²/2 + C."
          },
          {
            "id": "q11",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Odd Function Property",
            "question": "The value of ∫₋₂² x³ dx is:",
            "options": [
              "8",
              "16",
              "0",
              "−8"
            ],
            "answerIndex": 2,
            "rubric": "f(x) = x³ is an odd function on symmetric interval [−2, 2], so integral = 0."
          },
          {
            "id": "q12",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Substitution",
            "question": "∫ tan x dx equals:",
            "options": [
              "log|sin x| + C",
              "log|sec x| + C",
              "sec²x + C",
              "−log|sec x| + C"
            ],
            "answerIndex": 1,
            "rubric": "∫(sin x/cos x) dx = −log|cos x| + C = log|sec x| + C."
          },
          {
            "id": "q13",
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Assertion-Reason",
            "question": "Assertion (A): ∫₋₁¹ x⁵ cos²x dx = 0.\nReason (R): The product of an odd function and an even function is an odd function, and ∫₋ₐᵃ f(x) dx = 0 for odd f.",
            "options": [
              "Both Assertion (A) and Reason (R) are true and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true but Reason (R) is false.",
              "Assertion (A) is false but Reason (R) is true."
            ],
            "answerIndex": 0,
            "rubric": "x⁵ is odd, cos²x is even ⇒ product is odd. Both true and R explains A."
          },
          {
            "id": "q14",
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Assertion-Reason",
            "question": "Assertion (A): ∫ 1/(x² + 4) dx = tan⁻¹(x/2) + C.\nReason (R): ∫ 1/(x² + a²) dx = (1/a) tan⁻¹(x/a) + C.",
            "options": [
              "Both Assertion (A) and Reason (R) are true and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true but Reason (R) is false.",
              "Assertion (A) is false but Reason (R) is true."
            ],
            "answerIndex": 3,
            "rubric": "Missing factor 1/2 in (A), so (A) is false; (R) is the correct formula."
          },
          {
            "id": "q15",
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Assertion-Reason",
            "question": "Assertion (A): The value of ∫₀^(π/2) sin²x dx is π/4.\nReason (R): By King's rule ∫₀ᵃ f(x) dx = ∫₀ᵃ f(a − x) dx, we get ∫₀^(π/2) sin²x dx = ∫₀^(π/2) cos²x dx.",
            "options": [
              "Both Assertion (A) and Reason (R) are true and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true but Reason (R) is false.",
              "Assertion (A) is false but Reason (R) is true."
            ],
            "answerIndex": 0,
            "rubric": "Adding both gives ∫₀^(π/2) 1 dx = π/2 ⇒ I = π/4. Both true and R explains A."
          },
          {
            "id": "q16",
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Trig Identity Integration",
            "question": "Evaluate ∫ sin²(x) dx.",
            "hint": "Use the double-angle identity sin²x = (1 − cos 2x)/2.",
            "rubric": "1M identity + 1M exact antiderivative.",
            "modelAnswer": "∫ sin²x dx = ∫ (1 − cos 2x)/2 dx = x/2 − (sin 2x)/4 + C."
          },
          {
            "id": "q17",
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Integration by Parts",
            "question": "Evaluate ∫ x e^x dx.",
            "hint": "Use ILATE rule: u = x, dv = e^x dx.",
            "rubric": "1M IBP formula + 1M answer e^x(x − 1) + C.",
            "modelAnswer": "Take u = x, dv = e^x dx ⇒ du = dx, v = e^x.\n∫ x e^x dx = x e^x − ∫ e^x dx = x e^x − e^x + C = e^x(x − 1) + C."
          },
          {
            "id": "q18",
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Definite Integral by Substitution",
            "question": "Evaluate ∫₀¹ x / (x² + 1) dx.",
            "hint": "Substitute t = x² + 1 and change the limits of integration.",
            "rubric": "1M substitution & new limits + 1M final value (1/2) log 2.",
            "modelAnswer": "Let t = x² + 1 ⇒ dt = 2x dx ⇒ x dx = dt/2.\nLimits: x = 0 ⇒ t = 1; x = 1 ⇒ t = 2.\nI = (1/2) ∫₁² dt/t = (1/2) [log t]₁² = (1/2) log 2."
          },
          {
            "id": "q19",
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Partial Fractions",
            "question": "Evaluate ∫ x / [(x + 1)(x + 2)] dx.",
            "hint": "Decompose as A/(x + 1) + B/(x + 2).",
            "rubric": "1.5M partial fractions A = −1, B = 2 + 1.5M integration.",
            "modelAnswer": "x / [(x+1)(x+2)] = A/(x+1) + B/(x+2) ⇒ x = A(x+2) + B(x+1).\n• x = −1: −1 = A ⇒ A = −1.\n• x = −2: −2 = −B ⇒ B = 2.\nI = ∫ [2/(x+2) − 1/(x+1)] dx = 2 log|x+2| − log|x+1| + C = log|(x+2)²/(x+1)| + C."
          },
          {
            "id": "q20",
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Integration by Parts (log x)",
            "question": "Evaluate ∫ log x dx and hence compute ∫₁^e log x dx.",
            "hint": "Write log x as (log x) · 1 and integrate by parts.",
            "rubric": "2M indefinite integral + 1M definite value 1.",
            "modelAnswer": "Take u = log x, dv = 1 dx ⇒ du = dx/x, v = x.\n∫ log x dx = x log x − ∫ x(1/x) dx = x log x − x + C.\nNow ∫₁^e log x dx = [x log x − x]₁^e = (e·1 − e) − (1·0 − 1) = 0 − (−1) = 1."
          },
          {
            "id": "q21",
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Completing the Square",
            "question": "Evaluate ∫ 1 / (x² + 2x + 2) dx.",
            "hint": "Complete the square in the denominator: (x + 1)² + 1.",
            "rubric": "1.5M completing the square + 1.5M tan⁻¹(x + 1) + C.",
            "modelAnswer": "x² + 2x + 2 = (x² + 2x + 1) + 1 = (x + 1)² + 1².\n∫ 1/[(x+1)² + 1²] dx = tan⁻¹(x + 1) + C."
          },
          {
            "id": "q22",
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "Definite Integral (King's Rule)",
            "question": "Evaluate: ∫₀^(π/2) √(sin x) / [√(sin x) + √(cos x)] dx.",
            "hint": "Apply the property ∫₀ᵃ f(x) dx = ∫₀ᵃ f(a − x) dx and add the two integrals.",
            "rubric": "1.5M stating property + 2M forming I + I = ∫₀^(π/2) 1 dx + 1.5M final answer π/4.",
            "modelAnswer": "Let I = ∫₀^(π/2) √(sin x) / [√(sin x) + √(cos x)] dx ... (1)\nUsing ∫₀ᵃ f(x) dx = ∫₀ᵃ f(a − x) dx:\nsin(π/2 − x) = cos x, cos(π/2 − x) = sin x.\nI = ∫₀^(π/2) √(cos x) / [√(cos x) + √(sin x)] dx ... (2)\nAdding (1) and (2):\n2I = ∫₀^(π/2) [√(sin x) + √(cos x)] / [√(sin x) + √(cos x)] dx = ∫₀^(π/2) 1 dx = π/2.\nHence I = π/4."
          },
          {
            "id": "q23",
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "Linear over Quadratic Form",
            "question": "Evaluate: ∫ (5x − 2) / (1 + 2x + 3x²) dx.",
            "hint": "Write numerator 5x − 2 = A·d/dx(3x² + 2x + 1) + B = A(6x + 2) + B.",
            "rubric": "1.5M finding A = 5/6, B = −11/3 + 1.5M log term + 1.5M tan⁻¹ term + 0.5M final combined answer.",
            "modelAnswer": "5x − 2 = A(6x + 2) + B.\nComparing coefficients: 6A = 5 ⇒ A = 5/6; 2A + B = −2 ⇒ B = −2 − 5/3 = −11/3.\nI = (5/6) ∫ (6x + 2)/(3x² + 2x + 1) dx − (11/3) ∫ 1/(3x² + 2x + 1) dx.\nFirst integral = (5/6) log|3x² + 2x + 1|.\nFor second integral, factor out 3:\n3x² + 2x + 1 = 3[(x + 1/3)² + 2/9] = 3[(x + 1/3)² + (√2/3)²].\n(11/3) · (1/3) · (3/√2) tan⁻¹[(x + 1/3)/(√2/3)] = (11/(3√2)) tan⁻¹[(3x + 1)/√2].\nHence I = (5/6) log(3x² + 2x + 1) − (11/(3√2)) tan⁻¹((3x + 1)/√2) + C."
          }
        ]
      },
      {
        "id": "maths-ch07-t2",
        "title": "Board Standard — Exemplar & Core Techniques",
        "level": 2,
        "levelLabel": "Board Standard",
        "durationMins": 75,
        "sourceTag": "Exemplar & Sample Paper 2026-27",
        "totalMarks": 40,
        "questions": [
          {
            "id": "q1",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Special Form e^x[f+f']",
            "question": "∫ e^x (tan⁻¹x + 1/(1 + x²)) dx equals:",
            "options": [
              "e^x/(1 + x²) + C",
              "e^x tan⁻¹x + C",
              "e^x (tan⁻¹x)² + C",
              "log(1 + x²) + C"
            ],
            "answerIndex": 1,
            "rubric": "f(x) = tan⁻¹x, f'(x) = 1/(1 + x²) ⇒ e^x tan⁻¹x + C."
          },
          {
            "id": "q2",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Special Form e^x[f+f']",
            "question": "∫ e^x (1/x − 1/x²) dx equals:",
            "options": [
              "−e^x/x² + C",
              "e^x/x + C",
              "e^x log x + C",
              "e^x/x² + C"
            ],
            "answerIndex": 1,
            "rubric": "f(x) = 1/x, f'(x) = −1/x² ⇒ e^x/x + C."
          },
          {
            "id": "q3",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Modulus Integral",
            "question": "The value of ∫₋₁¹ |x| dx is:",
            "options": [
              "0",
              "1/2",
              "1",
              "2"
            ],
            "answerIndex": 2,
            "rubric": "Even function: 2 ∫₀¹ x dx = 2(1/2) = 1."
          },
          {
            "id": "q4",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Substitution",
            "question": "∫ 1 / (x + x log x) dx equals:",
            "options": [
              "log|x + x log x| + C",
              "log|1 + log x| + C",
              "log|log x| + C",
              "(1 + log x)²/2 + C"
            ],
            "answerIndex": 1,
            "rubric": "Factor x: dx / [x(1 + log x)]. Let t = 1 + log x, dt = dx/x ⇒ log|1 + log x| + C."
          },
          {
            "id": "q5",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Standard Form",
            "question": "∫ 1 / (x² − 9) dx equals:",
            "options": [
              "(1/6) log|(x − 3)/(x + 3)| + C",
              "(1/3) log|(x − 3)/(x + 3)| + C",
              "(1/3) tan⁻¹(x/3) + C",
              "(1/6) log|(x + 3)/(x − 3)| + C"
            ],
            "answerIndex": 0,
            "rubric": "Formula: (1/(2a)) log|(x − a)/(x + a)| + C with a = 3."
          },
          {
            "id": "q6",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Trig Substitution",
            "question": "∫₀^(π/4) tan x dx equals:",
            "options": [
              "log 2",
              "(1/2) log 2",
              "−(1/2) log 2",
              "1"
            ],
            "answerIndex": 1,
            "rubric": "[log|sec x|]₀^(π/4) = log(√2) − 0 = (1/2) log 2."
          },
          {
            "id": "q7",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Even/Odd Integral",
            "question": "The value of ∫₋_(π/2)^(π/2) sin⁷x dx is:",
            "options": [
              "1",
              "−1",
              "2",
              "0"
            ],
            "answerIndex": 3,
            "rubric": "sin⁷x is an odd function on symmetric interval [−π/2, π/2]."
          },
          {
            "id": "q8",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "King's Rule",
            "question": "∫₀^(π/2) sin x / (sin x + cos x) dx equals:",
            "options": [
              "π/2",
              "π/4",
              "π/8",
              "1"
            ],
            "answerIndex": 1,
            "rubric": "Standard King's rule result: π/4."
          },
          {
            "id": "q9",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Integration by Parts",
            "question": "∫ e^x sec x (1 + tan x) dx equals:",
            "options": [
              "e^x tan x + C",
              "e^x sec x + C",
              "e^x cos x + C",
              "e^x(sec x + tan x) + C"
            ],
            "answerIndex": 1,
            "rubric": "Expand: e^x(sec x + sec x tan x) = e^x[f(x) + f'(x)] with f(x) = sec x."
          },
          {
            "id": "q10",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Antiderivative Check",
            "question": "If d/dx f(x) = 4x³ − 3/x⁴ such that f(2) = 0, then f(x) is:",
            "options": [
              "x⁴ + 1/x³ − 129/8",
              "x³ + 1/x⁴ + 129/8",
              "x⁴ + 1/x³ + 129/8",
              "x⁴ − 1/x³ − 129/8"
            ],
            "answerIndex": 0,
            "rubric": "f(x) = x⁴ + x⁻³ + C. f(2) = 16 + 1/8 + C = 0 ⇒ C = −129/8."
          },
          {
            "id": "q11",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Standard √(a² − x²)",
            "question": "∫₀¹ √(1 − x²) dx equals:",
            "options": [
              "π",
              "π/2",
              "π/4",
              "π/8"
            ],
            "answerIndex": 2,
            "rubric": "Quarter circle of radius 1: area = π(1)²/4 = π/4."
          },
          {
            "id": "q12",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Substitution",
            "question": "∫ cos(√x) / √x dx equals:",
            "options": [
              "sin(√x) + C",
              "2 sin(√x) + C",
              "−2 sin(√x) + C",
              "(1/2) sin(√x) + C"
            ],
            "answerIndex": 1,
            "rubric": "Let t = √x, dt = dx/(2√x) ⇒ 2∫cos t dt = 2 sin(√x) + C."
          },
          {
            "id": "q13",
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Assertion-Reason",
            "question": "Assertion (A): ∫₂⁸ |x − 5| dx = 9.\nReason (R): Splitting at x = 5: ∫₂⁵ (5 − x) dx + ∫₅⁸ (x − 5) dx = 9/2 + 9/2 = 9.",
            "options": [
              "Both Assertion (A) and Reason (R) are true and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true but Reason (R) is false.",
              "Assertion (A) is false but Reason (R) is true."
            ],
            "answerIndex": 0,
            "rubric": "Both (A) and (R) are true, and (R) directly proves (A)."
          },
          {
            "id": "q14",
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Assertion-Reason",
            "question": "Assertion (A): ∫₀^(2π) cos⁵x dx = 0.\nReason (R): For any integrable function, ∫₀^(2a) f(x) dx = 0 whenever f(2a − x) = −f(x).",
            "options": [
              "Both Assertion (A) and Reason (R) are true and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true but Reason (R) is false.",
              "Assertion (A) is false but Reason (R) is true."
            ],
            "answerIndex": 1,
            "rubric": "Here cos⁵(2π − x) = +cos⁵x, so (R) does not directly vanish on [0, 2π]; instead ∫₀^(2π) = 2∫₀^π cos⁵x dx, and cos⁵(π − x) = −cos⁵x gives 0. Hence both (A) and (R) are true, but (R) is not the correct explanation of (A)."
          },
          {
            "id": "q15",
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Assertion-Reason",
            "question": "Assertion (A): The indefinite integral ∫ dx / (x² + 1) equals both tan⁻¹x + C₁ and −cot⁻¹x + C₂.\nReason (R): tan⁻¹x and −cot⁻¹x differ by a constant π/2, so both are valid antiderivatives.",
            "options": [
              "Both Assertion (A) and Reason (R) are true and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true but Reason (R) is false.",
              "Assertion (A) is false but Reason (R) is true."
            ],
            "answerIndex": 0,
            "rubric": "Both true and (R) explains (A)."
          },
          {
            "id": "q16",
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Trig Simplification Integral",
            "question": "Evaluate ∫ (1 − cos 2x) / (1 + cos 2x) dx.",
            "hint": "Replace using 2sin²x and 2cos²x.",
            "rubric": "1M reducing to tan²x = sec²x − 1 + 1M final answer tan x − x + C.",
            "modelAnswer": "∫ (2sin²x)/(2cos²x) dx = ∫ tan²x dx = ∫ (sec²x − 1) dx = tan x − x + C."
          },
          {
            "id": "q17",
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Special Substitution",
            "question": "Evaluate ∫ (x³ sin(tan⁻¹x⁴)) / (1 + x⁸) dx.",
            "hint": "Let t = tan⁻¹(x⁴)!",
            "rubric": "1M substitution dt = 4x³/(1+x⁸) dx + 1M answer −(1/4)cos(tan⁻¹x⁴) + C.",
            "modelAnswer": "Put t = tan⁻¹(x⁴) ⇒ dt = [4x³ / (1 + x⁸)] dx ⇒ x³ dx / (1 + x⁸) = dt/4.\nI = (1/4) ∫ sin t dt = −(1/4) cos t + C = −(1/4) cos(tan⁻¹x⁴) + C."
          },
          {
            "id": "q18",
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Definite Integral with Symmetry",
            "question": "Evaluate ∫_(−π/4)^(π/4) sin²x dx.",
            "hint": "Use even function property and sin²x = (1 − cos 2x)/2.",
            "rubric": "1M even function reduction + 1M exact value (π − 2)/4.",
            "modelAnswer": "sin²x is even, so I = 2 ∫₀^(π/4) (1 − cos 2x)/2 dx = ∫₀^(π/4) (1 − cos 2x) dx\n= [x − (sin 2x)/2]₀^(π/4) = π/4 − 1/2 = (π − 2)/4."
          },
          {
            "id": "q19",
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Partial Fractions (Repeated/Quadratic)",
            "question": "Evaluate ∫ (2x) / (x² + 1)(x² + 3) dx.",
            "hint": "Substitute t = x² first! Then it becomes a simple linear partial fraction!",
            "rubric": "1M substitution t = x² + 1M partial fractions + 1M final answer (1/2)log|(x²+1)/(x²+3)| + C.",
            "modelAnswer": "Let t = x² ⇒ dt = 2x dx.\nI = ∫ dt / [(t + 1)(t + 3)] = (1/2) ∫ [1/(t + 1) − 1/(t + 3)] dt\n= (1/2) [log|t + 1| − log|t + 3|] + C = (1/2) log[(x² + 1)/(x² + 3)] + C."
          },
          {
            "id": "q20",
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Integration by Parts (Inverse Trig)",
            "question": "Evaluate ∫ x tan⁻¹x dx.",
            "hint": "Choose u = tan⁻¹x, dv = x dx.",
            "rubric": "1M IBP setup + 1.5M evaluating ∫ x²/(1+x²) dx + 0.5M final answer.",
            "modelAnswer": "u = tan⁻¹x, dv = x dx ⇒ du = dx/(1+x²), v = x²/2.\nI = (x²/2) tan⁻¹x − (1/2) ∫ x²/(1 + x²) dx\n= (x²/2) tan⁻¹x − (1/2) ∫ [1 − 1/(1 + x²)] dx\n= (x²/2) tan⁻¹x − x/2 + (1/2) tan⁻¹x + C\n= ((x² + 1)/2) tan⁻¹x − x/2 + C."
          },
          {
            "id": "q21",
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Modulus Definite Integral",
            "question": "Evaluate ∫₁⁴ (|x − 1| + |x − 2| + |x − 3|) dx.",
            "hint": "Split each modulus separately or partition [1, 4] into [1, 2], [2, 3], [3, 4].",
            "rubric": "1M correct splitting + 1.5M integrating each piece + 0.5M final value 19/2.",
            "modelAnswer": "Split each integral separately:\n• ∫₁⁴ |x − 1| dx = ∫₁⁴ (x − 1) dx = [(x−1)²/2]₁⁴ = 9/2.\n• ∫₁⁴ |x − 2| dx = ∫₁² (2−x) dx + ∫₂⁴ (x−2) dx = 1/2 + 2 = 5/2.\n• ∫₁⁴ |x − 3| dx = ∫₁³ (3−x) dx + ∫₃⁴ (x−3) dx = 2 + 1/2 = 5/2.\nTotal = 9/2 + 5/2 + 5/2 = 19/2."
          },
          {
            "id": "q22",
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "Partial Fractions (3 Factors)",
            "question": "Evaluate: ∫ (3x − 1) / [(x − 1)(x − 2)(x − 3)] dx.",
            "hint": "Decompose into A/(x − 1) + B/(x − 2) + C/(x − 3) using the cover-up method.",
            "rubric": "2M partial fraction constants A=1, B=−5, C=4 + 2M integration + 1M verification/clean form.",
            "modelAnswer": "(3x − 1) / [(x−1)(x−2)(x−3)] = A/(x−1) + B/(x−2) + C/(x−3).\n3x − 1 = A(x−2)(x−3) + B(x−1)(x−3) + C(x−1)(x−2).\n• x = 1: 2 = A(−1)(−2) = 2A ⇒ A = 1.\n• x = 2: 5 = B(1)(−1) = −B ⇒ B = −5.\n• x = 3: 8 = C(2)(1) = 2C ⇒ C = 4.\nI = ∫ [1/(x−1) − 5/(x−2) + 4/(x−3)] dx\n= log|x − 1| − 5 log|x − 2| + 4 log|x − 3| + C."
          },
          {
            "id": "q23",
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "King's Rule Classic: x sin x / (1 + cos²x)",
            "question": "Evaluate: ∫₀^π (x sin x) / (1 + cos²x) dx.",
            "hint": "Apply King's rule ∫₀^π f(x) dx = ∫₀^π f(π − x) dx to eliminate the x factor, then substitute t = cos x!",
            "rubric": "1.5M King's rule eliminating x + 1M reducing to (π/2) ∫₀^π sin x/(1+cos²x) dx + 1.5M substitution + 1M final value π²/4.",
            "modelAnswer": "Let I = ∫₀^π (x sin x)/(1 + cos²x) dx ... (1)\nUsing ∫₀ᵃ f(x) dx = ∫₀ᵃ f(a − x) dx:\nI = ∫₀^π (π − x) sin(π − x) / [1 + cos²(π − x)] dx = ∫₀^π (π − x) sin x / (1 + cos²x) dx ... (2)\nAdding (1) and (2):\n2I = π ∫₀^π sin x / (1 + cos²x) dx ⇒ I = (π/2) ∫₀^π sin x / (1 + cos²x) dx.\nPut t = cos x ⇒ dt = −sin x dx.\nLimits: x = 0 ⇒ t = 1; x = π ⇒ t = −1.\nI = (π/2) ∫₁⁻¹ (−dt)/(1 + t²) = (π/2) ∫₋₁¹ dt/(1 + t²) = (π/2) [tan⁻¹t]₋₁¹\n= (π/2) [π/4 − (−π/4)] = (π/2)(π/2) = π²/4."
          }
        ]
      },
      {
        "id": "maths-ch07-t3",
        "title": "Mastery / Tough — HOTS & Olympiad-Grade Integrals",
        "level": 3,
        "levelLabel": "Mastery / Tough",
        "durationMins": 90,
        "sourceTag": "HOTS & Competency 2026-27",
        "totalMarks": 40,
        "questions": [
          {
            "id": "q1",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Log-Sine Integral",
            "question": "The value of ∫₀^(π/2) log(tan x) dx is:",
            "options": [
              "π log 2",
              "−(π/2) log 2",
              "0",
              "π/2"
            ],
            "answerIndex": 2,
            "rubric": "By King's rule I = ∫ log(cot x) dx = −I ⇒ 2I = 0 ⇒ I = 0."
          },
          {
            "id": "q2",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Symmetric Substitution",
            "question": "∫₀^(π/2) sin³x / (sin³x + cos³x) dx equals:",
            "options": [
              "π/2",
              "π/4",
              "π/6",
              "π/3"
            ],
            "answerIndex": 1,
            "rubric": "King's rule: 2I = ∫₀^(π/2) 1 dx = π/2 ⇒ I = π/4."
          },
          {
            "id": "q3",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Exponential Special Form",
            "question": "∫ e^x [(1 + sin x)/(1 + cos x)] dx equals:",
            "options": [
              "e^x tan(x/2) + C",
              "e^x cot(x/2) + C",
              "e^x sec(x/2) + C",
              "e^x sin(x/2) + C"
            ],
            "answerIndex": 0,
            "rubric": "(1+sin x)/(1+cos x) = [1 + 2sin(x/2)cos(x/2)] / [2cos²(x/2)] = (1/2)sec²(x/2) + tan(x/2) ⇒ e^x tan(x/2) + C."
          },
          {
            "id": "q4",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Greatest Integer Integral",
            "question": "The value of ∫₀³ [x] dx (where [x] is greatest integer ≤ x) is:",
            "options": [
              "1",
              "2",
              "3",
              "6"
            ],
            "answerIndex": 2,
            "rubric": "∫₀¹ 0 dx + ∫₁² 1 dx + ∫₂³ 2 dx = 0 + 1 + 2 = 3."
          },
          {
            "id": "q5",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Tricky Substitution",
            "question": "∫ dx / (sin²x cos²x) equals:",
            "options": [
              "tan x + cot x + C",
              "tan x − cot x + C",
              "tan²x − cot²x + C",
              "sin x − cos x + C"
            ],
            "answerIndex": 1,
            "rubric": "Write 1 = sin²x + cos²x ⇒ ∫(sec²x + cosec²x) dx = tan x − cot x + C."
          },
          {
            "id": "q6",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Tricky Log Integral",
            "question": "∫ [1/log x − 1/(log x)²] dx equals:",
            "options": [
              "x/log x + C",
              "−x/log x + C",
              "x log x + C",
              "log(log x) + C"
            ],
            "answerIndex": 0,
            "rubric": "Differentiate x/log x: [log x − 1]/(log x)² = 1/log x − 1/(log x)²."
          },
          {
            "id": "q7",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Power Reduction",
            "question": "The value of ∫₋₁¹ x¹⁷ cos⁴x dx is:",
            "options": [
              "2/9",
              "−2/9",
              "0",
              "1/18"
            ],
            "answerIndex": 2,
            "rubric": "x¹⁷ is odd, cos⁴x is even ⇒ product is odd ⇒ integral = 0."
          },
          {
            "id": "q8",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Definite Radical Integral",
            "question": "The value of ∫₀^(π/2) cos x / [(1 + sin x)(2 + sin x)] dx is:",
            "options": [
              "log(4/3)",
              "log(3/4)",
              "log 2",
              "log(3/2)"
            ],
            "answerIndex": 0,
            "rubric": "Let t = sin x (0 to 1): ∫₀¹ [1/(t+1) − 1/(t+2)] dt = [log((t+1)/(t+2))]₀¹ = log(2/3) − log(1/2) = log(4/3)."
          },
          {
            "id": "q9",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Fractional Power",
            "question": "∫ dx / [√x + x] equals:",
            "options": [
              "2 log|1 + √x| + C",
              "log|1 + √x| + C",
              "2√x + C",
              "log|x + √x| + C"
            ],
            "answerIndex": 0,
            "rubric": "Let t = √x, dx = 2t dt ⇒ ∫ 2t/[t(1+t)] dt = 2 log|1 + √x| + C."
          },
          {
            "id": "q10",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Inverse Function Derivative",
            "question": "If ∫₀ᵃ 1/(4 + x²) dx = π/8, then a equals:",
            "options": [
              "1",
              "2",
              "4",
              "√2"
            ],
            "answerIndex": 1,
            "rubric": "(1/2) tan⁻¹(a/2) = π/8 ⇒ tan⁻¹(a/2) = π/4 ⇒ a/2 = 1 ⇒ a = 2."
          },
          {
            "id": "q11",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Periodicity Integral",
            "question": "The value of ∫₀^(10π) |sin x| dx is:",
            "options": [
              "10",
              "20",
              "0",
              "5π"
            ],
            "answerIndex": 1,
            "rubric": "Period of |sin x| is π, and ∫₀^π sin x dx = 2. So 10 × 2 = 20."
          },
          {
            "id": "q12",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Substitution Integral",
            "question": "∫₀¹ x(1 − x)ⁿ dx equals:",
            "options": [
              "1/[(n+1)(n+2)]",
              "1/(n+1)",
              "1/(n+2)",
              "n/[(n+1)(n+2)]"
            ],
            "answerIndex": 0,
            "rubric": "By King's rule: ∫₀¹ (1−x)xⁿ dx = ∫₀¹ (xⁿ − x^(n+1)) dx = 1/(n+1) − 1/(n+2) = 1/[(n+1)(n+2)]."
          },
          {
            "id": "q13",
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Assertion-Reason",
            "question": "Assertion (A): ∫₀^(π/2) log(sin x) dx = −(π/2) log 2.\nReason (R): ∫₀^(π/2) log(sin x) dx = ∫₀^(π/2) log(cos x) dx, and adding gives ∫₀^(π/2) log(sin 2x) dx − (π/2) log 2.",
            "options": [
              "Both Assertion (A) and Reason (R) are true and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true but Reason (R) is false.",
              "Assertion (A) is false but Reason (R) is true."
            ],
            "answerIndex": 0,
            "rubric": "Standard classic theorem; both true and (R) gives the key derivation step."
          },
          {
            "id": "q14",
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Assertion-Reason",
            "question": "Assertion (A): ∫₋₂² (x³ + x cos x + tan⁵x + 1) dx = 4.\nReason (R): x³, x cos x, and tan⁵x are all odd functions on [−2, 2], so only ∫₋₂² 1 dx = 4 remains.",
            "options": [
              "Both Assertion (A) and Reason (R) are true and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true but Reason (R) is false.",
              "Assertion (A) is false but Reason (R) is true."
            ],
            "answerIndex": 0,
            "rubric": "Both true and (R) directly explains (A)."
          },
          {
            "id": "q15",
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Assertion-Reason",
            "question": "Assertion (A): ∫ dx / (e^x + e^(−x)) = tan⁻¹(e^x) + C.\nReason (R): Multiplying numerator and denominator by e^x gives ∫ e^x / (e^(2x) + 1) dx.",
            "options": [
              "Both Assertion (A) and Reason (R) are true and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true but Reason (R) is false.",
              "Assertion (A) is false but Reason (R) is true."
            ],
            "answerIndex": 0,
            "rubric": "Put t = e^x ⇒ ∫ dt/(t² + 1) = tan⁻¹(e^x) + C. Both true and R explains A."
          },
          {
            "id": "q16",
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Integration by Parts (Cyclic)",
            "question": "Evaluate ∫ e^x sin x dx.",
            "hint": "Integrate by parts twice and solve algebraically for I.",
            "rubric": "1M two IBP steps + 1M solving 2I = e^x(sin x − cos x).",
            "modelAnswer": "I = ∫ e^x sin x dx = e^x sin x − ∫ e^x cos x dx\n= e^x sin x − [e^x cos x + ∫ e^x sin x dx]\n= e^x(sin x − cos x) − I\n⇒ 2I = e^x(sin x − cos x) ⇒ I = (e^x/2)(sin x − cos x) + C."
          },
          {
            "id": "q17",
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Special Substitution",
            "question": "Evaluate ∫ 1 / (cos(x − a) cos(x − b)) dx (where sin(a − b) ≠ 0).",
            "hint": "Multiply and divide by sin(a − b) = sin[(x − b) − (x − a)].",
            "rubric": "1M trig numerator split + 1M final log answer.",
            "modelAnswer": "I = [1/sin(a−b)] ∫ sin[(x−b) − (x−a)] / [cos(x−a) cos(x−b)] dx\n= [1/sin(a−b)] ∫ [tan(x−b) − tan(x−a)] dx\n= [1/sin(a−b)] [log|sec(x−b)| − log|sec(x−a)|] + C\n= [1/sin(a−b)] log|cos(x−a)/cos(x−b)| + C."
          },
          {
            "id": "q18",
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Definite Integral (King's Rule)",
            "question": "Evaluate ∫₀^a √x / [√x + √(a − x)] dx (a > 0).",
            "hint": "Replace x by a − x and add.",
            "rubric": "1M property application + 1M value a/2.",
            "modelAnswer": "Let I = ∫₀^a √x / [√x + √(a−x)] dx. By King's rule, I = ∫₀^a √(a−x) / [√(a−x) + √x] dx.\nAdding: 2I = ∫₀^a 1 dx = a ⇒ I = a/2."
          },
          {
            "id": "q19",
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Reciprocal Quadratic Form",
            "question": "Evaluate ∫ (x² + 1) / (x⁴ + 1) dx.",
            "hint": "Divide numerator and denominator by x², then substitute t = x − 1/x.",
            "rubric": "1M divide by x² + 1M substitution t = x − 1/x + 1M tan⁻¹ answer.",
            "modelAnswer": "Divide numerator and denominator by x²:\nI = ∫ (1 + 1/x²) / (x² + 1/x²) dx = ∫ (1 + 1/x²) / [(x − 1/x)² + 2] dx.\nLet t = x − 1/x ⇒ dt = (1 + 1/x²) dx.\nI = ∫ dt / [t² + (√2)²] = (1/√2) tan⁻¹(t/√2) + C = (1/√2) tan⁻¹[(x² − 1)/(x√2)] + C."
          },
          {
            "id": "q20",
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Definite Trig Integral",
            "question": "Evaluate ∫₀^(π/4) log(1 + tan x) dx.",
            "hint": "Use King's rule and tan(π/4 − x) = (1 − tan x)/(1 + tan x)!",
            "rubric": "1M King's rule + 1M simplifying log(2/(1+tan x)) + 1M final answer (π/8) log 2.",
            "modelAnswer": "I = ∫₀^(π/4) log(1 + tan x) dx\n= ∫₀^(π/4) log[1 + tan(π/4 − x)] dx\n= ∫₀^(π/4) log[1 + (1 − tan x)/(1 + tan x)] dx\n= ∫₀^(π/4) log[2 / (1 + tan x)] dx\n= ∫₀^(π/4) log 2 dx − I\n⇒ 2I = (π/4) log 2 ⇒ I = (π/8) log 2."
          },
          {
            "id": "q21",
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Partial Fractions with Quadratic",
            "question": "Evaluate ∫ x / [(x − 1)(x² + 1)] dx.",
            "hint": "Decompose x / [(x − 1)(x² + 1)] = A/(x − 1) + (Bx + C)/(x² + 1).",
            "rubric": "1.5M partial fractions + 1.5M exact integration.",
            "modelAnswer": "x / [(x−1)(x²+1)] = A/(x−1) + (Bx + C)/(x² + 1).\nx = A(x² + 1) + (Bx + C)(x − 1).\n• x = 1: 1 = 2A ⇒ A = 1/2.\n• Coefficient of x²: 0 = A + B ⇒ B = −1/2.\n• x = 0: 0 = A − C ⇒ C = 1/2.\nI = (1/2) ∫ dx/(x − 1) − (1/2) ∫ x/(x² + 1) dx + (1/2) ∫ dx/(x² + 1)\n= (1/2) log|x − 1| − (1/4) log(x² + 1) + (1/2) tan⁻¹x + C."
          },
          {
            "id": "q22",
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "Master Definite Integral: ∫₀^(π/2) log(sin x) dx",
            "question": "Prove that ∫₀^(π/2) log(sin x) dx = −(π/2) log 2.",
            "hint": "Let I = ∫₀^(π/2) log(sin x) dx = ∫₀^(π/2) log(cos x) dx. Add them to get log(sin 2x/2), then substitute t = 2x.",
            "rubric": "1.5M doubling to log(sin 2x) − log 2 + 2M substitution t = 2x reducing to I + 1.5M solving I = −(π/2) log 2.",
            "modelAnswer": "I = ∫₀^(π/2) log(sin x) dx ... (1)\nBy King's rule: I = ∫₀^(π/2) log(cos x) dx ... (2)\nAdding (1) and (2):\n2I = ∫₀^(π/2) log(sin x cos x) dx = ∫₀^(π/2) log[(sin 2x)/2] dx\n= ∫₀^(π/2) log(sin 2x) dx − ∫₀^(π/2) log 2 dx\n= ∫₀^(π/2) log(sin 2x) dx − (π/2) log 2.\nIn the first integral, put t = 2x ⇒ dx = dt/2 (limits 0 to π):\nJ = (1/2) ∫₀^π log(sin t) dt.\nSince sin(π − t) = sin t, by symmetry property:\nJ = (1/2) · 2 ∫₀^(π/2) log(sin t) dt = ∫₀^(π/2) log(sin t) dt = I.\nSubstitute J = I back:\n2I = I − (π/2) log 2 ⇒ I = −(π/2) log 2. Hence proved."
          },
          {
            "id": "q23",
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "HOTS Integration: ∫ (√(tan x) + √(cot x)) dx",
            "question": "Evaluate: ∫ [√(tan x) + √(cot x)] dx (for 0 < x < π/2).",
            "hint": "Combine into (sin x + cos x)/√(sin x cos x), then substitute t = sin x − cos x so dt = (cos x + sin x) dx and sin x cos x = (1 − t²)/2!",
            "rubric": "1.5M combining terms + 1.5M substitution t = sin x − cos x + 2M final sin⁻¹ answer.",
            "modelAnswer": "√(tan x) + √(cot x) = √(sin x)/√(cos x) + √(cos x)/√(sin x) = (sin x + cos x) / √(sin x cos x).\nLet t = sin x − cos x ⇒ dt = (cos x + sin x) dx.\nSquaring: t² = sin²x + cos²x − 2 sin x cos x = 1 − 2 sin x cos x\n⇒ sin x cos x = (1 − t²)/2.\nSo I = ∫ dt / √((1 − t²)/2) = √2 ∫ dt / √(1 − t²)\n= √2 sin⁻¹(t) + C = √2 sin⁻¹(sin x − cos x) + C."
          }
        ]
      }
    ]
  },
  {
    "id": "maths-ch08",
    "number": 8,
    "name": "Application of Integrals",
    "unit": "Unit III: Calculus",
    "book": "NCERT Part II",
    "weightage": 5,
    "keyTopics": [
      "Area Under Simple Curves & Lines",
      "Area Bounded by Circles & Standard Ellipses",
      "Area Bounded by Parabolas (Horizontal/Vertical Strips)",
      "Area Using Symmetry & Modulus Splitting"
    ],
    "deletedTopics": [
      "Area between two curves (intersection of two non-axis curves)"
    ],
    "tests": [
      {
        "id": "maths-ch08-t1",
        "title": "Foundation — Areas Under Lines, Circles & Parabolas",
        "level": 1,
        "levelLabel": "Foundation",
        "durationMins": 60,
        "sourceTag": "NCERT Direct & Core (2026-27)",
        "totalMarks": 40,
        "questions": [
          {
            "id": "q1",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Area Under Line",
            "question": "The area bounded by the line y = x, the x-axis, and the lines x = 0 and x = 4 is:",
            "options": [
              "4 sq. units",
              "8 sq. units",
              "16 sq. units",
              "2 sq. units"
            ],
            "answerIndex": 1,
            "rubric": "∫₀⁴ x dx = [x²/2]₀⁴ = 8 sq. units (triangle of base 4, height 4)."
          },
          {
            "id": "q2",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Area of Circle",
            "question": "Using integration, the area enclosed by the circle x² + y² = 16 is:",
            "options": [
              "4π sq. units",
              "8π sq. units",
              "16π sq. units",
              "32π sq. units"
            ],
            "answerIndex": 2,
            "rubric": "Circle of radius 4: area = 4 ∫₀⁴ √(16 − x²) dx = π(4)² = 16π sq. units."
          },
          {
            "id": "q3",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Area of Ellipse",
            "question": "The area enclosed by the ellipse x²/9 + y²/4 = 1 is:",
            "options": [
              "36π sq. units",
              "6π sq. units",
              "12π sq. units",
              "3π sq. units"
            ],
            "answerIndex": 1,
            "rubric": "Area of ellipse x²/a² + y²/b² = 1 is πab = π(3)(2) = 6π sq. units."
          },
          {
            "id": "q4",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "First Quadrant Circle",
            "question": "The area of the region bounded by x² + y² = 25 in the first quadrant is:",
            "options": [
              "25π sq. units",
              "25π/2 sq. units",
              "25π/4 sq. units",
              "5π sq. units"
            ],
            "answerIndex": 2,
            "rubric": "Quarter circle of radius 5: (1/4)π(25) = 25π/4 sq. units."
          },
          {
            "id": "q5",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Area Under Parabola",
            "question": "The area bounded by the parabola y = x², the x-axis, and the lines x = 0 and x = 3 is:",
            "options": [
              "3 sq. units",
              "6 sq. units",
              "9 sq. units",
              "27 sq. units"
            ],
            "answerIndex": 2,
            "rubric": "∫₀³ x² dx = [x³/3]₀³ = 27/3 = 9 sq. units."
          },
          {
            "id": "q6",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Area Bounded by y-axis",
            "question": "The area bounded by the curve x = y², the y-axis, and the lines y = 0 and y = 2 is:",
            "options": [
              "4/3 sq. units",
              "8/3 sq. units",
              "4 sq. units",
              "8 sq. units"
            ],
            "answerIndex": 1,
            "rubric": "∫₀² y² dy = [y³/3]₀² = 8/3 sq. units."
          },
          {
            "id": "q7",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Area Below x-axis",
            "question": "The area bounded by y = −x, the x-axis, and x = 0 to x = 2 is:",
            "options": [
              "−2 sq. units",
              "2 sq. units",
              "4 sq. units",
              "0 sq. units"
            ],
            "answerIndex": 1,
            "rubric": "Area is always non-negative: ∫₀² |−x| dx = 2 sq. units."
          },
          {
            "id": "q8",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Horizontal Line Area",
            "question": "The area bounded by y = 5, the x-axis, x = 1, and x = 4 is:",
            "options": [
              "5 sq. units",
              "15 sq. units",
              "20 sq. units",
              "12 sq. units"
            ],
            "answerIndex": 1,
            "rubric": "∫₁⁴ 5 dx = 5(4 − 1) = 15 sq. units."
          },
          {
            "id": "q9",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Symmetry of y² = 4ax",
            "question": "The region bounded by y² = 4x and x = 4 is symmetric about:",
            "options": [
              "The y-axis",
              "The x-axis",
              "The origin only",
              "The line y = x"
            ],
            "answerIndex": 1,
            "rubric": "Replacing y by −y leaves y² = 4x unchanged, so symmetric about x-axis."
          },
          {
            "id": "q10",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "First Quadrant Line",
            "question": "The area of the triangle bounded by x + y = 2 and the coordinate axes is:",
            "options": [
              "1 sq. unit",
              "2 sq. units",
              "4 sq. units",
              "1/2 sq. unit"
            ],
            "answerIndex": 1,
            "rubric": "∫₀² (2 − x) dx = [2x − x²/2]₀² = 4 − 2 = 2 sq. units."
          },
          {
            "id": "q11",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Standard Ellipse Formula",
            "question": "For x²/a² + y²/b² = 1, the area in the first quadrant equals:",
            "options": [
              "πab",
              "πab/2",
              "πab/4",
              "π(a + b)/4"
            ],
            "answerIndex": 2,
            "rubric": "By symmetry across both axes, first quadrant area is 1/4 of πab."
          },
          {
            "id": "q12",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Area Under Sine",
            "question": "The area bounded by y = sin x and the x-axis from x = 0 to x = π is:",
            "options": [
              "0 sq. units",
              "1 sq. unit",
              "2 sq. units",
              "π sq. units"
            ],
            "answerIndex": 2,
            "rubric": "∫₀^π sin x dx = [−cos x]₀^π = −(−1) − (−1) = 2 sq. units."
          },
          {
            "id": "q13",
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Assertion-Reason",
            "question": "Assertion (A): The area bounded by y = x³ and the x-axis from x = −2 to x = 2 is 8 sq. units.\nReason (R): Area is computed using ∫₋₂² |x³| dx = 2 ∫₀² x³ dx = 2(16/4) = 8.",
            "options": [
              "Both Assertion (A) and Reason (R) are true and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true but Reason (R) is false.",
              "Assertion (A) is false but Reason (R) is true."
            ],
            "answerIndex": 0,
            "rubric": "Both (A) and (R) are true, and (R) directly explains (A)."
          },
          {
            "id": "q14",
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Assertion-Reason",
            "question": "Assertion (A): The integral ∫₀^(2π) sin x dx = 0 means the area bounded by y = sin x and the x-axis on [0, 2π] is 0 sq. units.\nReason (R): Signed definite integrals cancel areas above and below the x-axis.",
            "options": [
              "Both Assertion (A) and Reason (R) are true and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true but Reason (R) is false.",
              "Assertion (A) is false but Reason (R) is true."
            ],
            "answerIndex": 3,
            "rubric": "True area is 2 + 2 = 4 sq. units, not 0. So (A) is false and (R) is true."
          },
          {
            "id": "q15",
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Assertion-Reason",
            "question": "Assertion (A): The area enclosed by the ellipse x²/16 + y²/9 = 1 is 12π sq. units.\nReason (R): For the ellipse x²/a² + y²/b² = 1, total enclosed area is πab.",
            "options": [
              "Both Assertion (A) and Reason (R) are true and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true but Reason (R) is false.",
              "Assertion (A) is false but Reason (R) is true."
            ],
            "answerIndex": 0,
            "rubric": "a = 4, b = 3 ⇒ π(4)(3) = 12π. Both true and R explains A."
          },
          {
            "id": "q16",
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Area Under Parabola",
            "question": "Find the area of the region bounded by the curve y² = 4x and the line x = 3 (using integration).",
            "hint": "By symmetry about the x-axis, area = 2 ∫₀³ 2√x dx.",
            "rubric": "1M symmetry setup + 1M exact value 8√3 sq. units.",
            "modelAnswer": "y² = 4x ⇒ y = ±2√x (symmetric about x-axis).\nArea = 2 ∫₀³ 2√x dx = 4 [x^(3/2) / (3/2)]₀³ = (8/3)(3√3) = 8√3 sq. units."
          },
          {
            "id": "q17",
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Area Under Line",
            "question": "Find the area bounded by the line y = 3x + 2, the x-axis, and the ordinates x = −1 and x = 1.",
            "hint": "Check where 3x + 2 changes sign on [−1, 1] (at x = −2/3)!",
            "rubric": "1M splitting at x = −2/3 + 1M exact sum 13/3 sq. units.",
            "modelAnswer": "3x + 2 = 0 ⇒ x = −2/3 ∈ [−1, 1].\n• On [−1, −2/3], y ≤ 0.\n• On [−2/3, 1], y ≥ 0.\nArea = ∫₋₁^(−2/3) −(3x + 2) dx + ∫_(−2/3)¹ (3x + 2) dx\n= [−3x²/2 − 2x]₋₁^(−2/3) + [3x²/2 + 2x]_(−2/3)¹\n= (2/3 − (−1/2)) + (7/2 − (−2/3)) = 1/6 + 25/6 = 26/6 = 13/3 sq. units."
          },
          {
            "id": "q18",
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Area of Circle Quadrant",
            "question": "Find the area of the region bounded by the circle x² + y² = 4, the x-axis, and the line x = 0 to x = 2 in the first quadrant using integration.",
            "hint": "Use ∫₀ᵃ √(a² − x²) dx = [(x/2)√(a²−x²) + (a²/2)sin⁻¹(x/a)]₀ᵃ.",
            "rubric": "1M standard integral formula + 1M answer π sq. units.",
            "modelAnswer": "y = √(4 − x²) in the first quadrant.\nArea = ∫₀² √(4 − x²) dx = [(x/2)√(4 − x²) + 2 sin⁻¹(x/2)]₀²\n= (0 + 2 sin⁻¹(1)) − (0 + 0) = 2(π/2) = π sq. units."
          },
          {
            "id": "q19",
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Area Bounded by Ellipse",
            "question": "Using integration, find the area of the region bounded by the ellipse x²/16 + y²/9 = 1.",
            "hint": "Use symmetry across all 4 quadrants: Area = 4 ∫₀⁴ (3/4)√(16 − x²) dx.",
            "rubric": "1M symmetry setup + 1.5M exact integration + 0.5M 12π sq. units.",
            "modelAnswer": "From x²/16 + y²/9 = 1, in Q₁: y = (3/4)√(16 − x²).\nTotal area = 4 × (3/4) ∫₀⁴ √(16 − x²) dx = 3 ∫₀⁴ √(4² − x²) dx\n= 3 [(x/2)√(16 − x²) + 8 sin⁻¹(x/4)]₀⁴\n= 3 [0 + 8(π/2) − 0] = 3(4π) = 12π sq. units."
          },
          {
            "id": "q20",
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Area Bounded by Parabola & Ordinates",
            "question": "Find the area of the region bounded by y² = 9x, x = 2, x = 4, and the x-axis in the first quadrant.",
            "hint": "Evaluate ∫₂⁴ 3√x dx carefully.",
            "rubric": "1M integral setup + 1.5M evaluation + 0.5M exact simplified answer 16 − 4√2.",
            "modelAnswer": "In Q₁, y = 3√x.\nArea = ∫₂⁴ 3√x dx = 3 [(2/3) x^(3/2)]₂⁴ = 2 [x^(3/2)]₂⁴\n= 2 (4^(3/2) − 2^(3/2)) = 2(8 − 2√2) = 16 − 4√2 sq. units."
          },
          {
            "id": "q21",
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Area Bounded by Curve & y-axis",
            "question": "Find the area of the region bounded by x² = 4y, y = 2, y = 4, and the y-axis in the first quadrant.",
            "hint": "Integrate with respect to y: Area = ∫₂⁴ x dy.",
            "rubric": "1M setup ∫₂⁴ 2√y dy + 1.5M integration + 0.5M (32 − 8√2)/3 sq. units.",
            "modelAnswer": "In Q₁, x = 2√y.\nArea = ∫₂⁴ 2√y dy = 2 [(2/3) y^(3/2)]₂⁴ = (4/3)(4^(3/2) − 2^(3/2))\n= (4/3)(8 − 2√2) = (32 − 8√2)/3 sq. units."
          },
          {
            "id": "q22",
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "Area of Standard Circle (Full Derivation)",
            "question": "Find the area of the region enclosed by the circle x² + y² = a² (a > 0) using definite integration. Show all substitution/formula steps clearly. Hence find the area of the circle x² + y² = 25.",
            "hint": "Use Area = 4 ∫₀ᵃ √(a² − x²) dx and substitute x = a sin θ.",
            "rubric": "1M symmetry setup + 2M trig substitution x = a sin θ + 1.5M exact result πa² + 0.5M 25π sq. units.",
            "modelAnswer": "The circle x² + y² = a² is symmetric about both axes.\nArea = 4 × (Area in Q₁) = 4 ∫₀ᵃ √(a² − x²) dx.\nPut x = a sin θ ⇒ dx = a cos θ dθ.\nLimits: x = 0 ⇒ θ = 0; x = a ⇒ θ = π/2.\nArea = 4 ∫₀^(π/2) (a cos θ)(a cos θ dθ) = 4a² ∫₀^(π/2) cos²θ dθ\n= 4a² ∫₀^(π/2) (1 + cos 2θ)/2 dθ = 2a² [θ + (sin 2θ)/2]₀^(π/2)\n= 2a² (π/2 + 0 − 0) = πa² sq. units.\nFor x² + y² = 25, a = 5 ⇒ Area = 25π sq. units."
          },
          {
            "id": "q23",
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "Area Bounded by Modulus Line",
            "question": "Sketch/describe the graph of y = |x + 3| and evaluate ∫₋₆⁰ |x + 3| dx using definite integration. Explain geometrically what this value represents.",
            "hint": "Split |x + 3| at x = −3 into −(x + 3) for x < −3 and (x + 3) for x ≥ −3.",
            "rubric": "1.5M piecewise definition + 2.5M integration giving 9 sq. units + 1M geometric verification (two right triangles).",
            "modelAnswer": "y = |x + 3| = −(x + 3) for x < −3, and x + 3 for x ≥ −3.\nThe graph is V-shaped with vertex at (−3, 0), passing through (−6, 3) and (0, 3).\n∫₋₆⁰ |x + 3| dx = ∫₋₆⁻³ −(x + 3) dx + ∫₋₃⁰ (x + 3) dx\n= [−(x + 3)²/2]₋₆⁻³ + [(x + 3)²/2]₋₃⁰\n= [0 − (−9/2)] + [9/2 − 0] = 9/2 + 9/2 = 9 sq. units.\nGeometric check: The region consists of two congruent right triangles, each of base 3 and height 3. Total area = 2 × (1/2)(3)(3) = 9 sq. units."
          }
        ]
      },
      {
        "id": "maths-ch08-t2",
        "title": "Board Standard — Exemplar & Line-Bounded Regions",
        "level": 2,
        "levelLabel": "Board Standard",
        "durationMins": 75,
        "sourceTag": "Exemplar & Sample Paper 2026-27",
        "totalMarks": 40,
        "questions": [
          {
            "id": "q1",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Modulus Area",
            "question": "The area bounded by y = |x|, the x-axis, x = −2, and x = 3 is:",
            "options": [
              "2.5 sq. units",
              "6.5 sq. units",
              "5 sq. units",
              "4.5 sq. units"
            ],
            "answerIndex": 1,
            "rubric": "∫₋₂⁰ (−x) dx + ∫₀³ x dx = 2 + 4.5 = 6.5 sq. units."
          },
          {
            "id": "q2",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Ellipse Quadrant Area",
            "question": "The area bounded by x²/25 + y²/16 = 1 in the first quadrant is:",
            "options": [
              "20π",
              "10π",
              "5π",
              "40π"
            ],
            "answerIndex": 2,
            "rubric": "Total area = π(5)(4) = 20π ⇒ Q₁ area = 20π/4 = 5π sq. units."
          },
          {
            "id": "q3",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Area Under Cosine",
            "question": "The area bounded by y = cos x and the x-axis from x = 0 to x = π is:",
            "options": [
              "0 sq. units",
              "1 sq. unit",
              "2 sq. units",
              "4 sq. units"
            ],
            "answerIndex": 2,
            "rubric": "∫₀^(π/2) cos x dx + ∫_(π/2)^π (−cos x) dx = 1 + 1 = 2 sq. units."
          },
          {
            "id": "q4",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Area Under Cubic",
            "question": "The area bounded by y = x³, the x-axis, and lines x = 1 and x = 2 is:",
            "options": [
              "15/4 sq. units",
              "17/4 sq. units",
              "7/4 sq. units",
              "4 sq. units"
            ],
            "answerIndex": 0,
            "rubric": "[x⁴/4]₁² = (16 − 1)/4 = 15/4 sq. units."
          },
          {
            "id": "q5",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Symmetry of Circle Slice",
            "question": "The area of the circle x² + y² = a² cut off by the line x = a/√2 (smaller part) is in the ratio of what angle at the center?",
            "options": [
              "π/4",
              "π/2",
              "π/3",
              "2π/3"
            ],
            "answerIndex": 1,
            "rubric": "cos θ = (a/√2)/a = 1/√2 ⇒ θ = π/4 above and below x-axis ⇒ central angle = π/2."
          },
          {
            "id": "q6",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Area by y-axis Integration",
            "question": "The area bounded by x = 2y + 3, the y-axis, y = −1, and y = 1 is:",
            "options": [
              "3 sq. units",
              "6 sq. units",
              "4 sq. units",
              "8 sq. units"
            ],
            "answerIndex": 1,
            "rubric": "Note x = 2y + 3 > 0 on [−1, 1]. ∫₋₁¹ (2y + 3) dy = [y² + 3y]₋₁¹ = 4 − (−2) = 6 sq. units."
          },
          {
            "id": "q7",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Area Under e^x",
            "question": "The area bounded by y = e^x, the x-axis, x = 0, and x = 1 is:",
            "options": [
              "e",
              "e − 1",
              "e + 1",
              "1"
            ],
            "answerIndex": 1,
            "rubric": "[e^x]₀¹ = e − 1 sq. units."
          },
          {
            "id": "q8",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Area Under 1/x",
            "question": "The area bounded by y = 1/x, the x-axis, x = 1, and x = e is:",
            "options": [
              "1 sq. unit",
              "e sq. units",
              "e − 1 sq. units",
              "log 2 sq. units"
            ],
            "answerIndex": 0,
            "rubric": "[log x]₁^e = 1 − 0 = 1 sq. unit."
          },
          {
            "id": "q9",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Area of Shifted Circle",
            "question": "The area enclosed by (x − 2)² + (y + 1)² = 9 is:",
            "options": [
              "3π sq. units",
              "6π sq. units",
              "9π sq. units",
              "18π sq. units"
            ],
            "answerIndex": 2,
            "rubric": "Shifting center doesn't change area; radius = 3 ⇒ π(3)² = 9π sq. units."
          },
          {
            "id": "q10",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Parabola Area Bisection",
            "question": "If the line x = k divides the area bounded by y² = 4x and x = 4 into two equal parts, then k equals:",
            "options": [
              "2",
              "4^(1/3)",
              "2^(4/3)",
              "2√2"
            ],
            "answerIndex": 2,
            "rubric": "∫₀^k √x dx = (1/2) ∫₀⁴ √x dx ⇒ k^(3/2) = (1/2)(8) = 4 ⇒ k = 4^(2/3) = 2^(4/3)."
          },
          {
            "id": "q11",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Area of Line Segment",
            "question": "The area bounded by y = 2x − 4, the x-axis, x = 0, and x = 4 is:",
            "options": [
              "0 sq. units",
              "4 sq. units",
              "8 sq. units",
              "16 sq. units"
            ],
            "answerIndex": 2,
            "rubric": "Two right triangles around x = 2: each has base 2, height 4 ⇒ 4 + 4 = 8 sq. units."
          },
          {
            "id": "q12",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Area Under √x",
            "question": "The area bounded by y = √x, the x-axis, x = 0, and x = 9 is:",
            "options": [
              "9 sq. units",
              "18 sq. units",
              "27 sq. units",
              "12 sq. units"
            ],
            "answerIndex": 1,
            "rubric": "[(2/3)x^(3/2)]₀⁹ = (2/3)(27) = 18 sq. units."
          },
          {
            "id": "q13",
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Assertion-Reason",
            "question": "Assertion (A): To find the area bounded by y = x² − 1 and the x-axis from x = 0 to x = 2, we must split the integral at x = 1.\nReason (R): The curve y = x² − 1 lies below the x-axis for x ∈ [0, 1) and above the x-axis for x ∈ (1, 2].",
            "options": [
              "Both Assertion (A) and Reason (R) are true and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true but Reason (R) is false.",
              "Assertion (A) is false but Reason (R) is true."
            ],
            "answerIndex": 0,
            "rubric": "Both (A) and (R) are true, and (R) directly explains (A)."
          },
          {
            "id": "q14",
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Assertion-Reason",
            "question": "Assertion (A): The area bounded by the ellipse x²/a² + y²/b² = 1 is independent of which axis is the major axis.\nReason (R): The enclosed area is πab, which is symmetric in a and b.",
            "options": [
              "Both Assertion (A) and Reason (R) are true and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true but Reason (R) is false.",
              "Assertion (A) is false but Reason (R) is true."
            ],
            "answerIndex": 0,
            "rubric": "Both true and (R) directly explains (A)."
          },
          {
            "id": "q15",
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Assertion-Reason",
            "question": "Assertion (A): The area bounded by y = sin x from x = 0 to x = 2π is equal to 2 ∫₀^π sin x dx.\nReason (R): sin x is an odd function on [0, 2π].",
            "options": [
              "Both Assertion (A) and Reason (R) are true and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true but Reason (R) is false.",
              "Assertion (A) is false but Reason (R) is true."
            ],
            "answerIndex": 2,
            "rubric": "The area IS 2 ∫₀^π sin x dx = 4 sq. units (so A is true), but sin x is NOT odd about x = π (actually |sin x| is periodic with period π, and sin(π+x) = −sin x). So (R) is false!"
          },
          {
            "id": "q16",
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Smaller Circle Segment",
            "question": "Find the area of the smaller part of the circle x² + y² = a² cut off by the line x = a/√2.",
            "hint": "Area = 2 ∫_(a/√2)^a √(a² − x²) dx.",
            "rubric": "1M integral setup + 1M exact value (a²/2)(π/2 − 1).",
            "modelAnswer": "By symmetry about the x-axis:\nArea = 2 ∫_(a/√2)^a √(a² − x²) dx\n= 2 [(x/2)√(a² − x²) + (a²/2)sin⁻¹(x/a)]_(a/√2)^a\n= 2 [(0 + (a²/2)(π/2)) − ((a/(2√2))(a/√2) + (a²/2)(π/4))]\n= 2 [πa²/4 − a²/4 − πa²/8] = 2 [πa²/8 − a²/4] = (a²/2)(π/2 − 1) = (a²/4)(π − 2) sq. units."
          },
          {
            "id": "q17",
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Line & y-axis Area",
            "question": "Find the area of the region bounded by the curve y = x³ + 1, the x-axis, and the ordinates x = −1 and x = 2.",
            "hint": "Notice x³ + 1 ≥ 0 for all x ≥ −1!",
            "rubric": "1M verifying sign on [−1, 2] + 1M exact integral 27/4 sq. units.",
            "modelAnswer": "For x ∈ [−1, 2], x³ + 1 ≥ 0 (zero at x = −1).\nArea = ∫₋₁² (x³ + 1) dx = [x⁴/4 + x]₋₁²\n= (4 + 2) − (1/4 − 1) = 6 − (−3/4) = 27/4 sq. units."
          },
          {
            "id": "q18",
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Area Dividing Parameter",
            "question": "The area between x = y² and x = 4 is divided into two equal parts by the line x = a. Find the value of a.",
            "hint": "Write ∫₀^a 2√x dx = ∫_a⁴ 2√x dx (or (1/2) ∫₀⁴ 2√x dx).",
            "rubric": "1M setting up equation + 1M solving a = 4^(2/3).",
            "modelAnswer": "Area from 0 to a = 2 ∫₀^a √x dx = (4/3) a^(3/2).\nArea from 0 to 4 = (4/3) 4^(3/2) = 32/3.\nGiven (4/3) a^(3/2) = (1/2)(32/3) = 16/3\n⇒ a^(3/2) = 4 ⇒ a = 4^(2/3)."
          },
          {
            "id": "q19",
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Area of Region in Q₁ (Axis Intercepts)",
            "question": "Using integration, find the area of the region bounded by the line 2x + 3y = 6 and the coordinate axes.",
            "hint": "Find intercepts (3, 0) and (0, 2); integrate y = (6 − 2x)/3 from 0 to 3.",
            "rubric": "1M intercepts & setup + 1.5M integration + 0.5M 3 sq. units (with geometric check).",
            "modelAnswer": "Intercepts: (3, 0) on x-axis, (0, 2) on y-axis. Here y = 2 − (2/3)x.\nArea = ∫₀³ (2 − (2/3)x) dx = [2x − x²/3]₀³ = 6 − 3 = 3 sq. units.\nCheck: (1/2) × base × height = (1/2) × 3 × 2 = 3 sq. units."
          },
          {
            "id": "q20",
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Area Under Parabola (Horizontal Strip)",
            "question": "Find the area of the region bounded by the curve x² = 4y, the y-axis, and the line y = 4 (in the first quadrant AND total symmetric region).",
            "hint": "Use horizontal strips x = 2√y from y = 0 to y = 4.",
            "rubric": "1.5M Q₁ area = 32/3 + 1.5M total symmetric area = 64/3.",
            "modelAnswer": "From x² = 4y, x = 2√y in Q₁.\nQ₁ area = ∫₀⁴ 2√y dy = 2 [(2/3)y^(3/2)]₀⁴ = (4/3)(8) = 32/3 sq. units.\nSince x² = 4y is symmetric about the y-axis:\nTotal area bounded by x² = 4y and y = 4 = 2 × (32/3) = 64/3 sq. units."
          },
          {
            "id": "q21",
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Modulus Curve Area",
            "question": "Find the area bounded by the curve y = |x − 1| and the x-axis from x = −1 to x = 3 using integration.",
            "hint": "Split the integral at the vertex x = 1.",
            "rubric": "1M split at x = 1 + 1.5M integration + 0.5M exact answer 4 sq. units.",
            "modelAnswer": "y = |x − 1| = 1 − x for x < 1, and x − 1 for x ≥ 1.\nArea = ∫₋₁¹ (1 − x) dx + ∫₁³ (x − 1) dx\n= [−(1 − x)²/2]₋₁¹ + [(x − 1)²/2]₁³\n= (0 − (−2)) + (2 − 0) = 2 + 2 = 4 sq. units."
          },
          {
            "id": "q22",
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "Area of Standard Ellipse (Full Proof)",
            "question": "Find the area of the region bounded by the ellipse x²/a² + y²/b² = 1 (a > 0, b > 0) using integration with complete trigonometric substitution steps. Hence determine the area of the region bounded by 9x² + 4y² = 36.",
            "hint": "Write y = (b/a)√(a² − x²) in Q₁ and multiply by 4.",
            "rubric": "1M symmetry setup + 2.5M full integration to πab + 1.5M applying to 9x² + 4y² = 36 (6π sq. units).",
            "modelAnswer": "In Q₁, y = (b/a)√(a² − x²). By symmetry about both axes:\nTotal Area = 4(b/a) ∫₀ᵃ √(a² − x²) dx.\nPut x = a sin θ ⇒ dx = a cos θ dθ; limits θ = 0 to π/2.\nArea = 4(b/a) ∫₀^(π/2) a² cos²θ dθ = 4ab ∫₀^(π/2) (1 + cos 2θ)/2 dθ\n= 2ab [θ + (sin 2θ)/2]₀^(π/2) = 2ab(π/2) = πab sq. units.\n\nFor 9x² + 4y² = 36, divide by 36: x²/4 + y²/9 = 1 ⇒ a = 2, b = 3.\nArea = π(2)(3) = 6π sq. units."
          },
          {
            "id": "q23",
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "Case Study: Parabolic Arch Gate",
            "question": "A decorative garden arch is modeled by the parabola y = 4 − x² above the ground (the x-axis y = 0).\n(i) Find the width of the arch at ground level (where y = 0). (1M)\n(ii) Using integration, find the total area enclosed under the arch above the x-axis. (2.5M)\n(iii) If a rectangular pillar section is marked from x = −1 to x = 1 under the arch, find the fraction of the arch's area that lies between x = −1 and x = 1. (1.5M)",
            "hint": "Roots of 4 − x² = 0 are x = ±2. Use symmetry about y-axis.",
            "rubric": "1M width = 4 + 2.5M total area = 32/3 + 1.5M fraction = 11/16.",
            "modelAnswer": "(i) Set y = 0 ⇒ 4 − x² = 0 ⇒ x = ±2. Width = 2 − (−2) = 4 units.\n(ii) Since y = 4 − x² is even (symmetric about y-axis):\nTotal area = 2 ∫₀² (4 − x²) dx = 2 [4x − x³/3]₀² = 2 (8 − 8/3) = 2(16/3) = 32/3 sq. units.\n(iii) Area between x = −1 and x = 1:\n= 2 ∫₀¹ (4 − x²) dx = 2 [4 − 1/3] = 2(11/3) = 22/3 sq. units.\nFraction = (22/3) / (32/3) = 22/32 = 11/16."
          }
        ]
      },
      {
        "id": "maths-ch08-t3",
        "title": "Mastery / Tough — HOTS & Tricky Single-Curve Areas",
        "level": 3,
        "levelLabel": "Mastery / Tough",
        "durationMins": 90,
        "sourceTag": "HOTS & Competency 2026-27",
        "totalMarks": 40,
        "questions": [
          {
            "id": "q1",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Area Under sin 2x",
            "question": "The area bounded by y = sin 2x and the x-axis for x ∈ [0, π] is:",
            "options": [
              "0 sq. units",
              "1 sq. unit",
              "2 sq. units",
              "4 sq. units"
            ],
            "answerIndex": 2,
            "rubric": "Two half-waves on [0, π/2] and [π/2, π]: each has area ∫₀^(π/2) sin 2x dx = 1 ⇒ total = 2."
          },
          {
            "id": "q2",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Area Under Quadratic",
            "question": "The area bounded by y = 2x − x² and the x-axis is:",
            "options": [
              "4/3 sq. units",
              "2/3 sq. units",
              "8/3 sq. units",
              "1 sq. unit"
            ],
            "answerIndex": 0,
            "rubric": "Roots 0 and 2: ∫₀² (2x − x²) dx = [x² − x³/3]₀² = 4 − 8/3 = 4/3 sq. units."
          },
          {
            "id": "q3",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Ellipse Major Slice",
            "question": "The line x = a/2 divides the ellipse x²/a² + y²/b² = 1 into two parts. The smaller part has area:",
            "options": [
              "ab(π/3 − √3/4)",
              "ab(π/3 + √3/4)",
              "πab/6",
              "ab(π/6 − √3/8)"
            ],
            "answerIndex": 0,
            "rubric": "2(b/a) ∫_(a/2)^a √(a²−x²) dx = 2ab[(π/4) − (√3/8 + π/12)] = 2ab[π/6 − √3/8] = ab(π/3 − √3/4)."
          },
          {
            "id": "q4",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Area Under x|x|",
            "question": "The area bounded by y = x|x|, the x-axis, and the ordinates x = −1 and x = 1 is:",
            "options": [
              "0 sq. units",
              "1/3 sq. unit",
              "2/3 sq. units",
              "1 sq. unit"
            ],
            "answerIndex": 2,
            "rubric": "2 ∫₀¹ x² dx = 2/3 sq. units."
          },
          {
            "id": "q5",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Symmetry Check",
            "question": "The area enclosed by the curve |x| + |y| = 1 is:",
            "options": [
              "1 sq. unit",
              "2 sq. units",
              "4 sq. units",
              "1/2 sq. unit"
            ],
            "answerIndex": 1,
            "rubric": "Square rotated by 45° with vertices (±1, 0), (0, ±1): 4 × (1/2)(1)(1) = 2 sq. units."
          },
          {
            "id": "q6",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Area of Latus Rectum Region",
            "question": "The area bounded by the parabola y² = 4ax and its latus rectum (x = a) is:",
            "options": [
              "4a²/3",
              "8a²/3",
              "16a²/3",
              "2a²/3"
            ],
            "answerIndex": 1,
            "rubric": "2 ∫₀ᵃ 2√(ax) dx = 4√a · (2/3)a^(3/2) = 8a²/3 sq. units."
          },
          {
            "id": "q7",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Area Under log x",
            "question": "The area bounded by y = log x, the x-axis, x = 1, and x = e² is:",
            "options": [
              "e² + 1",
              "e² − 1",
              "2e²",
              "e²"
            ],
            "answerIndex": 0,
            "rubric": "[x log x − x]₁^(e²) = (2e² − e²) − (0 − 1) = e² + 1 sq. units."
          },
          {
            "id": "q8",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Area Under tan x",
            "question": "The area bounded by y = tan x, the x-axis, and x = π/4 is:",
            "options": [
              "log 2",
              "(1/2) log 2",
              "1",
              "π/4"
            ],
            "answerIndex": 1,
            "rubric": "[log|sec x|]₀^(π/4) = log √2 = (1/2) log 2 sq. units."
          },
          {
            "id": "q9",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Area with Negative Curve",
            "question": "The area bounded by y = x² − 4 and the x-axis is:",
            "options": [
              "16/3 sq. units",
              "32/3 sq. units",
              "8/3 sq. units",
              "64/3 sq. units"
            ],
            "answerIndex": 1,
            "rubric": "2 ∫₀² (4 − x²) dx = 2(8 − 8/3) = 32/3 sq. units."
          },
          {
            "id": "q10",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Diamond/Astroid? No, Line + Abs",
            "question": "The area enclosed by |x|/2 + |y|/3 = 1 is:",
            "options": [
              "6 sq. units",
              "12 sq. units",
              "24 sq. units",
              "3 sq. units"
            ],
            "answerIndex": 1,
            "rubric": "Rhombus with diagonals 4 and 6: area = (1/2)(4)(6) = 12 sq. units."
          },
          {
            "id": "q11",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Parabola Area Ratio",
            "question": "If y = 4x² is bounded by y = 1 and y = 4 in Q₁, the area is:",
            "options": [
              "7/3 sq. units",
              "14/3 sq. units",
              "7/6 sq. units",
              "3/2 sq. units"
            ],
            "answerIndex": 0,
            "rubric": "∫₁⁴ (√y / 2) dy = (1/2)(2/3)(8 − 1) = 7/3 sq. units."
          },
          {
            "id": "q12",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Area Under e^(−x)",
            "question": "The area bounded by y = e^(−x), the x-axis, x = 0, and x = log 2 is:",
            "options": [
              "1/2 sq. unit",
              "1 sq. unit",
              "2 sq. units",
              "log 2 sq. units"
            ],
            "answerIndex": 0,
            "rubric": "[−e^(−x)]₀^(log 2) = −1/2 − (−1) = 1/2 sq. unit."
          },
          {
            "id": "q13",
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Assertion-Reason",
            "question": "Assertion (A): The area enclosed by the curve |x| + |y| = a (a > 0) is 2a² sq. units.\nReason (R): By symmetry across both axes, total area = 4 ∫₀ᵃ (a − x) dx = 4(a²/2) = 2a².",
            "options": [
              "Both Assertion (A) and Reason (R) are true and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true but Reason (R) is false.",
              "Assertion (A) is false but Reason (R) is true."
            ],
            "answerIndex": 0,
            "rubric": "Both true and (R) directly proves (A)."
          },
          {
            "id": "q14",
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Assertion-Reason",
            "question": "Assertion (A): The area bounded by y = x(x − 1)(x − 2) and the x-axis from x = 0 to x = 2 is 0 sq. units.\nReason (R): y is positive on (0, 1) and negative on (1, 2), and the two loops have equal areas of 1/4 sq. unit each.",
            "options": [
              "Both Assertion (A) and Reason (R) are true and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true but Reason (R) is false.",
              "Assertion (A) is false but Reason (R) is true."
            ],
            "answerIndex": 3,
            "rubric": "Total geometric area is 1/4 + 1/4 = 1/2 sq. unit, NOT 0! So (A) is false and (R) is true."
          },
          {
            "id": "q15",
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Assertion-Reason",
            "question": "Assertion (A): The area bounded by the parabola y² = 4ax and its latus rectum x = a is 2/3 times the area of the bounding rectangle of width a and height 4a.\nReason (R): The rectangle has area 4a², and (2/3)(4a²) = 8a²/3.",
            "options": [
              "Both Assertion (A) and Reason (R) are true and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true but Reason (R) is false.",
              "Assertion (A) is false but Reason (R) is true."
            ],
            "answerIndex": 0,
            "rubric": "Archimedes' famous parabola theorem! Both true and (R) explains (A)."
          },
          {
            "id": "q16",
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Area of Rhombus via Integration",
            "question": "Using integration, find the area of the region bounded by |x| + |y| = 2.",
            "hint": "By symmetry across both axes, compute 4 ∫₀² (2 − x) dx.",
            "rubric": "1M symmetry reduction + 1M exact value 8 sq. units.",
            "modelAnswer": "The boundary is symmetric about both axes. In Q₁: x + y = 2 ⇒ y = 2 − x.\nArea = 4 ∫₀² (2 − x) dx = 4 [2x − x²/2]₀² = 4(4 − 2) = 8 sq. units."
          },
          {
            "id": "q17",
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Area Bounded by Cubic & Axes",
            "question": "Find the area of the region bounded by y = x(x − 1)(x − 2) and the x-axis between x = 0 and x = 2.",
            "hint": "Split at x = 1; y > 0 on (0, 1) and y < 0 on (1, 2).",
            "rubric": "1M splitting at x = 1 + 1M exact value 1/2 sq. unit.",
            "modelAnswer": "y = x³ − 3x² + 2x.\nArea = ∫₀¹ (x³ − 3x² + 2x) dx + ∫₁² −(x³ − 3x² + 2x) dx.\nAntiderivative F(x) = x⁴/4 − x³ + x².\nF(0) = 0, F(1) = 1/4, F(2) = 4 − 8 + 4 = 0.\nArea = |F(1) − F(0)| + |F(2) − F(1)| = 1/4 + 1/4 = 1/2 sq. unit."
          },
          {
            "id": "q18",
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Area Under Secant Curve",
            "question": "Find the area bounded by y = sec²x, the x-axis, x = 0, and x = π/3.",
            "hint": "sec²x > 0 on [0, π/3] and its antiderivative is tan x.",
            "rubric": "1M integral setup + 1M √3 sq. units.",
            "modelAnswer": "Area = ∫₀^(π/3) sec²x dx = [tan x]₀^(π/3) = tan(π/3) − tan 0 = √3 sq. units."
          },
          {
            "id": "q19",
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Area of Shifted Circle Segment",
            "question": "Find the area of the region bounded by the curve y = √(4 − (x − 2)²), the x-axis, and the lines x = 2 and x = 4.",
            "hint": "Substitute u = x − 2! Notice it is a quarter circle of radius 2 centered at (2, 0).",
            "rubric": "1M substitution u = x − 2 + 1.5M definite integration + 0.5M π sq. units.",
            "modelAnswer": "Let u = x − 2 ⇒ du = dx. Limits: x = 2 ⇒ u = 0; x = 4 ⇒ u = 2.\nArea = ∫₀² √(4 − u²) du = [(u/2)√(4 − u²) + 2 sin⁻¹(u/2)]₀² = 2(π/2) = π sq. units."
          },
          {
            "id": "q20",
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Ellipse Area Split by Line",
            "question": "Find the area of the smaller region bounded by the ellipse x²/9 + y²/4 = 1 and the line x = 3/2.",
            "hint": "Use symmetry about the x-axis: Area = 2 ∫_(3/2)³ (2/3)√(9 − x²) dx.",
            "rubric": "1M integral setup + 1.5M exact evaluation + 0.5M 2π − (3√3)/2 sq. units.",
            "modelAnswer": "In Q₁, y = (2/3)√(9 − x²).\nArea = 2 × (2/3) ∫_(3/2)³ √(9 − x²) dx\n= (4/3) [(x/2)√(9 − x²) + (9/2)sin⁻¹(x/3)]_(3/2)³\n= (4/3) [(0 + (9/2)(π/2)) − ((3/4)(3√3/2) + (9/2)(π/6))]\n= (4/3) [9π/4 − 3π/4 − 9√3/8] = (4/3) [3π/2 − 9√3/8] = 2π − (3√3)/2 sq. units."
          },
          {
            "id": "q21",
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Area Under 1 + cos 2x",
            "question": "Find the area bounded by the curve y = 4 cos²x, the x-axis, and the lines x = 0 and x = π.",
            "hint": "Use 2 cos²x = 1 + cos 2x, so 4 cos²x = 2 + 2 cos 2x ≥ 0 everywhere.",
            "rubric": "1M trig identity + 1.5M integration + 0.5M 2π sq. units.",
            "modelAnswer": "4 cos²x = 2(1 + cos 2x) ≥ 0 on [0, π].\nArea = ∫₀^π (2 + 2 cos 2x) dx = [2x + sin 2x]₀^π = (2π + 0) − (0 + 0) = 2π sq. units."
          },
          {
            "id": "q22",
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "Area of Parabola Cut by Double Ordinate",
            "question": "Consider the parabola y² = 4ax (a > 0) and a vertical line x = c (c > 0).\n(i) Find the area A(c) enclosed between the parabola and x = c using integration. (2.5M)\n(ii) Find the area of the bounding rectangle formed by the vertex, x = c, and the endpoints of the double ordinate through x = c. Prove that A(c) is always 2/3 of this rectangle's area. (1M)\n(iii) If a = 1 and A(c) = 64/3 sq. units, find the value of c. (1.5M)",
            "hint": "Area A(c) = 2 ∫₀^c 2√(ax) dx.",
            "rubric": "2.5M A(c) = (8/3)c√(ac) + 1M rectangle ratio 2/3 + 1.5M solving c = 4.",
            "modelAnswer": "(i) By symmetry about x-axis:\nA(c) = 2 ∫₀^c 2√(ax) dx = 4√a [(2/3) x^(3/2)]₀^c = (8/3)√a · c^(3/2) = (8/3) c √(ac) sq. units.\n(ii) At x = c, y = ±2√(ac), so rectangle height = 4√(ac) and width = c.\nRectangle area R = c × 4√(ac) = 4c√(ac).\nRatio A(c)/R = [(8/3)c√(ac)] / [4c√(ac)] = 2/3.\n(iii) For a = 1: (8/3) c^(3/2) = 64/3 ⇒ c^(3/2) = 8 ⇒ c = 8^(2/3) = 4."
          },
          {
            "id": "q23",
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "Modulus Piecewise Integral & Area",
            "question": "Find the area of the region bounded by the curve y = |x − 1| + |x − 2| and the x-axis between the ordinates x = 0 and x = 3 using definite integration. Express the function cleanly in all three intervals first.",
            "hint": "Break into [0, 1], [1, 2], and [2, 3].",
            "rubric": "2M clean piecewise definition + 2.5M integration of all 3 intervals + 0.5M exact area = 5 sq. units.",
            "modelAnswer": "Piecewise definition:\n• For 0 ≤ x < 1: y = (1 − x) + (2 − x) = 3 − 2x\n• For 1 ≤ x ≤ 2: y = (x − 1) + (2 − x) = 1\n• For 2 < x ≤ 3: y = (x − 1) + (x − 2) = 2x − 3.\nNote y ≥ 1 > 0 everywhere on [0, 3].\nArea = ∫₀¹ (3 − 2x) dx + ∫₁² 1 dx + ∫₂³ (2x − 3) dx\n= [3x − x²]₀¹ + [x]₁² + [x² − 3x]₂³\n= (3 − 1) + (2 − 1) + [(9 − 9) − (4 − 6)]\n= 2 + 1 + 2 = 5 sq. units."
          }
        ]
      }
    ]
  },
  {
    "id": "maths-ch09",
    "number": 9,
    "name": "Differential Equations",
    "unit": "Unit III: Calculus",
    "book": "NCERT Part II",
    "weightage": 5,
    "keyTopics": [
      "Order, Degree & Verifying Solutions",
      "Variable Separable Method",
      "Homogeneous Differential Equations",
      "Linear Differential Equations (dy/dx & dx/dy forms)"
    ],
    "deletedTopics": [
      "Formation of differential equations whose general solution is given"
    ],
    "tests": [
      {
        "id": "maths-ch09-t1",
        "title": "Foundation — Order, Degree & Basic Methods",
        "level": 1,
        "levelLabel": "Foundation",
        "durationMins": 60,
        "sourceTag": "NCERT Direct & Core (2026-27)",
        "totalMarks": 40,
        "questions": [
          {
            "id": "q1",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Order of ODE",
            "question": "The order of the differential equation d²y/dx² + 3(dy/dx)³ + y = 0 is:",
            "options": [
              "1",
              "2",
              "3",
              "0"
            ],
            "answerIndex": 1,
            "rubric": "Highest order derivative present is d²y/dx², so order = 2."
          },
          {
            "id": "q2",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Degree of ODE",
            "question": "The degree of the differential equation (d³y/dx³)² + (dy/dx)⁴ + sin y = 0 is:",
            "options": [
              "3",
              "2",
              "4",
              "Not defined"
            ],
            "answerIndex": 1,
            "rubric": "Polynomial in derivatives; highest order derivative d³y/dx³ has power 2, so degree = 2."
          },
          {
            "id": "q3",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Undefined Degree",
            "question": "The degree of the differential equation d²y/dx² + cos(dy/dx) = 0 is:",
            "options": [
              "1",
              "2",
              "0",
              "Not defined"
            ],
            "answerIndex": 3,
            "rubric": "Not a polynomial equation in derivatives because of cos(dy/dx)."
          },
          {
            "id": "q4",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "General Solution Constants",
            "question": "The number of arbitrary constants in the general solution of a differential equation of fourth order is:",
            "options": [
              "0",
              "2",
              "3",
              "4"
            ],
            "answerIndex": 3,
            "rubric": "Equal to the order of the differential equation = 4."
          },
          {
            "id": "q5",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Particular Solution Constants",
            "question": "The number of arbitrary constants in the particular solution of a differential equation of third order is:",
            "options": [
              "3",
              "2",
              "1",
              "0"
            ],
            "answerIndex": 3,
            "rubric": "In a particular solution, all arbitrary constants are assigned specific values ⇒ 0."
          },
          {
            "id": "q6",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Variable Separable",
            "question": "The general solution of dy/dx = e^(x + y) is:",
            "options": [
              "e^x + e^(−y) = C",
              "e^x + e^y = C",
              "e^(−x) + e^y = C",
              "e^(x − y) = C"
            ],
            "answerIndex": 0,
            "rubric": "e^(−y) dy = e^x dx ⇒ −e^(−y) = e^x + C₁ ⇒ e^x + e^(−y) = C."
          },
          {
            "id": "q7",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Integrating Factor",
            "question": "The integrating factor of the linear ODE dy/dx + y = x is:",
            "options": [
              "e^(−x)",
              "e^x",
              "x",
              "e^(x²)"
            ],
            "answerIndex": 1,
            "rubric": "P = 1 ⇒ IF = e^(∫1 dx) = e^x."
          },
          {
            "id": "q8",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Integrating Factor",
            "question": "The integrating factor of x dy/dx − y = 2x² is:",
            "options": [
              "e^(−x)",
              "x",
              "1/x",
              "e^(−1/x)"
            ],
            "answerIndex": 2,
            "rubric": "Divide by x: dy/dx − (1/x)y = 2x. P = −1/x ⇒ IF = e^(−log x) = 1/x."
          },
          {
            "id": "q9",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Variable Separable",
            "question": "The general solution of dy/dx = y/x is:",
            "options": [
              "y = Cx",
              "xy = C",
              "y = x + C",
              "y² = Cx"
            ],
            "answerIndex": 0,
            "rubric": "dy/y = dx/x ⇒ log|y| = log|x| + log|C| ⇒ y = Cx."
          },
          {
            "id": "q10",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Homogeneous Check",
            "question": "A differential equation dy/dx = F(x, y) is homogeneous if F(λx, λy) equals:",
            "options": [
              "λ F(x, y)",
              "F(x, y)",
              "λ² F(x, y)",
              "0"
            ],
            "answerIndex": 1,
            "rubric": "Degree 0 homogeneity: F(λx, λy) = λ⁰ F(x, y) = F(x, y)."
          },
          {
            "id": "q11",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Order & Degree Sum",
            "question": "The sum of order and degree of (d²y/dx²)³ + x(dy/dx) = 5 is:",
            "options": [
              "3",
              "4",
              "5",
              "6"
            ],
            "answerIndex": 2,
            "rubric": "Order = 2, Degree = 3 ⇒ Sum = 5."
          },
          {
            "id": "q12",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Simple Integration",
            "question": "The general solution of dy/dx = sec²x is:",
            "options": [
              "y = sec x + C",
              "y = tan x + C",
              "y = 2sec²x tan x + C",
              "y = cot x + C"
            ],
            "answerIndex": 1,
            "rubric": "Integrate both sides: y = tan x + C."
          },
          {
            "id": "q13",
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Assertion-Reason",
            "question": "Assertion (A): The degree of the differential equation √(1 + (dy/dx)²) = d²y/dx² is 2.\nReason (R): Squaring both sides removes the radical and gives (d²y/dx²)² = 1 + (dy/dx)², where the highest derivative has exponent 2.",
            "options": [
              "Both Assertion (A) and Reason (R) are true and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true but Reason (R) is false.",
              "Assertion (A) is false but Reason (R) is true."
            ],
            "answerIndex": 0,
            "rubric": "Both (A) and (R) are true, and (R) explains (A)."
          },
          {
            "id": "q14",
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Assertion-Reason",
            "question": "Assertion (A): The differential equation dy/dx + P(x)y = Q(x) becomes exact (product-rule derivative) after multiplying by IF = e^(∫P dx).\nReason (R): d/dx [y · e^(∫P dx)] = e^(∫P dx) [dy/dx + P(x)y].",
            "options": [
              "Both Assertion (A) and Reason (R) are true and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true but Reason (R) is false.",
              "Assertion (A) is false but Reason (R) is true."
            ],
            "answerIndex": 0,
            "rubric": "Both true and (R) directly proves why the IF method works."
          },
          {
            "id": "q15",
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Assertion-Reason",
            "question": "Assertion (A): y = e^x is a solution of d²y/dx² − y = 0.\nReason (R): Every solution of a second-order ODE must contain two arbitrary constants.",
            "options": [
              "Both Assertion (A) and Reason (R) are true and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true but Reason (R) is false.",
              "Assertion (A) is false but Reason (R) is true."
            ],
            "answerIndex": 2,
            "rubric": "y = e^x IS a particular solution (A true). (R) is false — only the GENERAL solution must contain two arbitrary constants."
          },
          {
            "id": "q16",
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Verify Solution",
            "question": "Verify that y = cos x + C is a solution of the differential equation y' + sin x = 0.",
            "hint": "Differentiate y w.r.t. x and substitute into LHS.",
            "rubric": "1M y' = −sin x + 1M verification LHS = 0.",
            "modelAnswer": "y = cos x + C ⇒ y' = −sin x.\nLHS = y' + sin x = −sin x + sin x = 0 = RHS.\nHence y = cos x + C is a solution."
          },
          {
            "id": "q17",
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Variable Separable",
            "question": "Find the general solution of the differential equation dy/dx = (1 + y²)/(1 + x²).",
            "hint": "Separate variables: dy/(1 + y²) = dx/(1 + x²).",
            "rubric": "1M separation + 1M integration tan⁻¹y = tan⁻¹x + C.",
            "modelAnswer": "dy / (1 + y²) = dx / (1 + x²).\nIntegrating both sides:\ntan⁻¹y = tan⁻¹x + C."
          },
          {
            "id": "q18",
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Linear ODE (Basic)",
            "question": "Find the general solution of dy/dx + 2y = sin x.",
            "hint": "Compute IF = e^(∫2 dx) = e^(2x), then integrate e^(2x) sin x by parts.",
            "rubric": "0.5M IF = e^(2x) + 1.5M exact solution.",
            "modelAnswer": "Here P = 2, Q = sin x.\nIF = e^(∫2 dx) = e^(2x).\nSolution: y·e^(2x) = ∫ e^(2x) sin x dx + C.\nUsing ∫ e^(ax) sin bx dx = [e^(ax)/(a²+b²)](a sin bx − b cos bx):\ny·e^(2x) = (e^(2x)/5)(2 sin x − cos x) + C\n⇒ y = (1/5)(2 sin x − cos x) + Ce^(−2x)."
          },
          {
            "id": "q19",
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Particular Solution (Separable)",
            "question": "Find the particular solution of dy/dx = −4xy² given that y = 1 when x = 0.",
            "hint": "Separate as dy/y² = −4x dx, integrate, and use (0, 1) to find C.",
            "rubric": "1.5M general solution + 1.5M finding C = −1 and exact answer y = 1/(2x² + 1).",
            "modelAnswer": "dy / y² = −4x dx.\nIntegrating: −1/y = −2x² + C ⇒ 1/y = 2x² − C.\nAt x = 0, y = 1: 1 = 0 − C ⇒ C = −1.\nTherefore 1/y = 2x² + 1 ⇒ y = 1/(2x² + 1)."
          },
          {
            "id": "q20",
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Linear ODE (dx/dy Form)",
            "question": "Find the general solution of the differential equation y dx − (x + 2y²) dy = 0.",
            "hint": "Rewrite as dx/dy − (1/y)x = 2y — linear in x!",
            "rubric": "1M rearranging to dx/dy form + 1M IF = 1/y + 1M solution x = 2y² + Cy.",
            "modelAnswer": "Divide by y dy: dx/dy − (1/y)x = 2y.\nHere P = −1/y, Q = 2y.\nIF = e^(∫−(1/y) dy) = e^(−log y) = 1/y.\nSolution: x(1/y) = ∫ (2y)(1/y) dy = ∫ 2 dy = 2y + C\n⇒ x = 2y² + Cy."
          },
          {
            "id": "q21",
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Exponential Growth Model",
            "question": "In a bank, principal increases continuously at the rate of 5% per year. In how many years will ₹1,000 double itself? (Leave answer in terms of log 2.)",
            "hint": "Form dP/dt = 0.05P, integrate, and use P(0) = 1000, P(t) = 2000.",
            "rubric": "1M ODE setup + 1M solving P = 1000 e^(0.05t) + 1M t = 20 log 2 years.",
            "modelAnswer": "dP/dt = (5/100)P = 0.05P ⇒ dP/P = 0.05 dt.\nIntegrating: log P = 0.05t + C.\nAt t = 0, P = 1000 ⇒ C = log 1000.\nSo log(P/1000) = 0.05t.\nWhen P = 2000: log 2 = 0.05t ⇒ t = (log 2)/0.05 = 20 log 2 years."
          },
          {
            "id": "q22",
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "Homogeneous Differential Equation",
            "question": "Show that the differential equation (x² + xy) dy = (x² + y²) dx is homogeneous, and find its general solution.",
            "hint": "Write dy/dx = (x² + y²)/(x² + xy), verify degree 0, and substitute y = vx.",
            "rubric": "1M homogeneity proof + 1.5M substituting y = vx & separating + 1.5M partial fractions/integration + 1M back-substitution.",
            "modelAnswer": "dy/dx = (x² + y²)/(x² + xy) = F(x, y).\nF(λx, λy) = λ²(x² + y²) / [λ²(x² + xy)] = F(x, y), so it is homogeneous of degree 0.\nPut y = vx ⇒ dy/dx = v + x dv/dx.\nv + x dv/dx = (1 + v²)/(1 + v)\n⇒ x dv/dx = (1 + v²)/(1 + v) − v = (1 − v)/(1 + v)\n⇒ [(1 + v)/(1 − v)] dv = dx/x.\nRewrite (1 + v)/(1 − v) = [2/(1 − v) − 1].\nIntegrating both sides:\n−2 log|1 − v| − v = log|x| + C\n⇒ log[|x|(1 − v)²] + v = −C\nSubstitute v = y/x:\nlog[(x − y)² / |x|] + y/x = C' (or (x − y)² = K x e^(−y/x))."
          },
          {
            "id": "q23",
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "Linear ODE Particular Solution",
            "question": "Find the particular solution of the differential equation dy/dx + 2y tan x = sin x, given that y = 0 when x = π/3.",
            "hint": "Compute IF = e^(∫2 tan x dx) = sec²x.",
            "rubric": "1.5M IF = sec²x + 2M general solution y sec²x = sec x + C + 1.5M finding C = −2 & final answer.",
            "modelAnswer": "Linear in y with P = 2 tan x, Q = sin x.\nIF = e^(∫2 tan x dx) = e^(2 log|sec x|) = sec²x.\nSolution: y sec²x = ∫ sec²x sin x dx = ∫ sec x tan x dx = sec x + C.\nHence y = cos x + C cos²x.\nGiven y = 0 at x = π/3 (cos π/3 = 1/2):\n0 = 1/2 + C(1/4) ⇒ C = −2.\nParticular solution: y = cos x − 2 cos²x."
          }
        ]
      },
      {
        "id": "maths-ch09-t2",
        "title": "Board Standard — Exemplar & Board Standard",
        "level": 2,
        "levelLabel": "Board Standard",
        "durationMins": 75,
        "sourceTag": "Exemplar & Sample Paper 2026-27",
        "totalMarks": 40,
        "questions": [
          {
            "id": "q1",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Degree Trap",
            "question": "The degree of the differential equation (1 + (dy/dx)²)^(3/2) = k d²y/dx² is:",
            "options": [
              "1",
              "2",
              "3",
              "Not defined"
            ],
            "answerIndex": 1,
            "rubric": "Square both sides to clear 3/2: (1 + (y')²)³ = k²(y'')². Power of y'' is 2."
          },
          {
            "id": "q2",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Integrating Factor",
            "question": "The integrating factor of (1 − x²) dy/dx + xy = ax is:",
            "options": [
              "1/√(1 − x²)",
              "√(1 − x²)",
              "1/(1 − x²)",
              "1 − x²"
            ],
            "answerIndex": 0,
            "rubric": "P = x/(1−x²). ∫P dx = −(1/2)log(1−x²) ⇒ IF = (1−x²)^(−1/2) = 1/√(1−x²)."
          },
          {
            "id": "q3",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Integrating Factor (dx/dy)",
            "question": "The integrating factor of y dx/dy + x = y² is:",
            "options": [
              "e^y",
              "y",
              "1/y",
              "log y"
            ],
            "answerIndex": 1,
            "rubric": "dx/dy + (1/y)x = y ⇒ P = 1/y ⇒ IF = e^(log y) = y."
          },
          {
            "id": "q4",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Homogeneous Check",
            "question": "Which of the following is a homogeneous differential equation?",
            "options": [
              "(4x + 6y + 5)dy − (3y + 2x + 4)dx = 0",
              "(xy)dx − (x³ + y³)dy = 0",
              "(x³ + 2y²)dx + 2xy dy = 0",
              "y²dx + (x² − xy − y²)dy = 0"
            ],
            "answerIndex": 3,
            "rubric": "Every term in y² dx + (x² − xy − y²) dy = 0 has total degree 2."
          },
          {
            "id": "q5",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Order of ODE",
            "question": "The order of 2x² d²y/dx² − 3 dy/dx + y = 0 is:",
            "options": [
              "0",
              "1",
              "2",
              "3"
            ],
            "answerIndex": 2,
            "rubric": "Highest derivative is second order."
          },
          {
            "id": "q6",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Separable Trig",
            "question": "The general solution of dy/dx = (1 − cos x)/(1 + cos x) is:",
            "options": [
              "y = 2tan(x/2) − x + C",
              "y = tan(x/2) − x + C",
              "y = 2sec²(x/2) + C",
              "y = 2tan(x/2) + x + C"
            ],
            "answerIndex": 0,
            "rubric": "∫tan²(x/2) dx = ∫(sec²(x/2) − 1) dx = 2 tan(x/2) − x + C."
          },
          {
            "id": "q7",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "General Solution",
            "question": "The general solution of x dy/dx = y is:",
            "options": [
              "y = Cx",
              "xy = C",
              "y = x + C",
              "x + y = C"
            ],
            "answerIndex": 0,
            "rubric": "dy/y = dx/x ⇒ y = Cx."
          },
          {
            "id": "q8",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Degree of Log ODE",
            "question": "The degree of dy/dx + log(dy/dx) = x is:",
            "options": [
              "1",
              "0",
              "2",
              "Not defined"
            ],
            "answerIndex": 3,
            "rubric": "Contains transcendental term log(dy/dx), so degree is not defined."
          },
          {
            "id": "q9",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Solution Check",
            "question": "Which of the following is a general solution of d²y/dx² + y = 0?",
            "options": [
              "y = A sin x + B cos x",
              "y = A e^x + B e^(−x)",
              "y = Ax + B",
              "y = A sin x"
            ],
            "answerIndex": 0,
            "rubric": "Differentiating A sin x + B cos x twice gives −(A sin x + B cos x) = −y."
          },
          {
            "id": "q10",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Integrating Factor",
            "question": "The integrating factor of dy/dx + (sec x)y = tan x is:",
            "options": [
              "sec x + tan x",
              "log(sec x + tan x)",
              "sec x",
              "tan x"
            ],
            "answerIndex": 0,
            "rubric": "IF = e^(∫sec x dx) = e^(log(sec x + tan x)) = sec x + tan x."
          },
          {
            "id": "q11",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Particular Solution Value",
            "question": "If dy/dx = 2x and y(1) = 3, then y(2) equals:",
            "options": [
              "4",
              "5",
              "6",
              "7"
            ],
            "answerIndex": 2,
            "rubric": "y = x² + C. 3 = 1 + C ⇒ C = 2. At x = 2: 4 + 2 = 6."
          },
          {
            "id": "q12",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Separable Solution",
            "question": "The general solution of dy/dx + y/x = 0 is:",
            "options": [
              "y = Cx",
              "xy = C",
              "y = e^(−x) + C",
              "x² + y² = C"
            ],
            "answerIndex": 1,
            "rubric": "dy/y = −dx/x ⇒ log|y| + log|x| = log|C| ⇒ xy = C."
          },
          {
            "id": "q13",
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Assertion-Reason",
            "question": "Assertion (A): The differential equation dy/dx = (x + y)/(x − y) is homogeneous.\nReason (R): Dividing numerator and denominator by x expresses dy/dx as (1 + y/x)/(1 − y/x), a function of y/x alone.",
            "options": [
              "Both Assertion (A) and Reason (R) are true and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true but Reason (R) is false.",
              "Assertion (A) is false but Reason (R) is true."
            ],
            "answerIndex": 0,
            "rubric": "Both true and (R) directly proves (A)."
          },
          {
            "id": "q14",
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Assertion-Reason",
            "question": "Assertion (A): The general solution of dy/dx + y cot x = 2 cos x is y sin x = sin²x + C.\nReason (R): The integrating factor is e^(∫cot x dx) = e^(log sin x) = sin x.",
            "options": [
              "Both Assertion (A) and Reason (R) are true and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true but Reason (R) is false.",
              "Assertion (A) is false but Reason (R) is true."
            ],
            "answerIndex": 0,
            "rubric": "∫2 cos x sin x dx = sin²x + C. Both true and R explains A."
          },
          {
            "id": "q15",
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Assertion-Reason",
            "question": "Assertion (A): The differential equation x² dy/dx = y² is linear.\nReason (R): A first-order ODE is linear only if y and dy/dx appear linearly (degree 1) and are not multiplied together.",
            "options": [
              "Both Assertion (A) and Reason (R) are true and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true but Reason (R) is false.",
              "Assertion (A) is false but Reason (R) is true."
            ],
            "answerIndex": 3,
            "rubric": "Because of y², it is non-linear (separable!). So (A) is false and (R) is true."
          },
          {
            "id": "q16",
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Verify Parametric/Exponential Solution",
            "question": "Verify that y = e^(−3x) is a solution of d²y/dx² + dy/dx − 6y = 0.",
            "hint": "Compute y' and y'' and substitute into LHS.",
            "rubric": "1M derivatives + 1M LHS = 0.",
            "modelAnswer": "y' = −3e^(−3x), y'' = 9e^(−3x).\nLHS = 9e^(−3x) + (−3e^(−3x)) − 6e^(−3x) = (9 − 3 − 6)e^(−3x) = 0 = RHS."
          },
          {
            "id": "q17",
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Variable Separable (Trig)",
            "question": "Solve: dy/dx = √(1 − y²) / √(1 − x²).",
            "hint": "Separate to dy/√(1 − y²) = dx/√(1 − x²).",
            "rubric": "1M separation + 1M answer sin⁻¹y = sin⁻¹x + C.",
            "modelAnswer": "∫ dy/√(1 − y²) = ∫ dx/√(1 − x²)\n⇒ sin⁻¹y = sin⁻¹x + C."
          },
          {
            "id": "q18",
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Linear ODE",
            "question": "Solve: x dy/dx + 2y = x² (x ≠ 0).",
            "hint": "Divide by x first to get dy/dx + (2/x)y = x.",
            "rubric": "0.5M IF = x² + 1.5M solution y = x²/4 + C/x².",
            "modelAnswer": "dy/dx + (2/x)y = x.\nIF = e^(∫(2/x) dx) = e^(2 log x) = x².\nSolution: y·x² = ∫ x³ dx = x⁴/4 + C\n⇒ y = x²/4 + C/x²."
          },
          {
            "id": "q19",
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Particular Solution (Separable)",
            "question": "Find the equation of the curve passing through (0, 0) whose differential equation is y' = e^x sin x.",
            "hint": "Integrate e^x sin x by parts twice, then apply y(0) = 0.",
            "rubric": "2M indefinite integral + 1M finding C = 1/2.",
            "modelAnswer": "y = ∫ e^x sin x dx = (e^x/2)(sin x − cos x) + C.\nAt (0, 0): 0 = (1/2)(0 − 1) + C ⇒ C = 1/2.\nHence y = (e^x/2)(sin x − cos x) + 1/2."
          },
          {
            "id": "q20",
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Homogeneous ODE (Simple)",
            "question": "Solve the homogeneous differential equation x dy/dx = y + √(x² + y²) (for x > 0).",
            "hint": "Divide by x and put y = vx.",
            "rubric": "1M substitution + 1.5M integration log|v + √(1+v²)| = log x + C + 0.5M simplified answer.",
            "modelAnswer": "dy/dx = y/x + √(1 + (y/x)²).\nPut y = vx ⇒ v + x dv/dx = v + √(1 + v²) ⇒ dv/√(1 + v²) = dx/x.\nIntegrating: log|v + √(1 + v²)| = log x + log K\n⇒ y/x + √(1 + y²/x²) = Kx\n⇒ y + √(x² + y²) = Kx²."
          },
          {
            "id": "q21",
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Linear ODE (dx/dy Form)",
            "question": "Find the general solution of (tan⁻¹y − x) dy = (1 + y²) dx.",
            "hint": "Rearrange into dx/dy + x/(1 + y²) = tan⁻¹y / (1 + y²).",
            "rubric": "1M IF = e^(tan⁻¹y) + 2M integrating t e^t dt with t = tan⁻¹y.",
            "modelAnswer": "dx/dy + [1/(1+y²)] x = tan⁻¹y / (1 + y²).\nIF = e^(∫dy/(1+y²)) = e^(tan⁻¹y).\nSolution: x e^(tan⁻¹y) = ∫ [tan⁻¹y / (1+y²)] e^(tan⁻¹y) dy.\nPut t = tan⁻¹y, dt = dy/(1+y²): ∫ t e^t dt = e^t(t − 1) + C.\nHence x e^(tan⁻¹y) = e^(tan⁻¹y)(tan⁻¹y − 1) + C\n⇒ x = tan⁻¹y − 1 + C e^(−tan⁻¹y)."
          },
          {
            "id": "q22",
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "Homogeneous Particular Solution",
            "question": "Find the particular solution of the differential equation [x sin²(y/x) − y] dx + x dy = 0, given that y = π/4 when x = 1.",
            "hint": "Rewrite as dy/dx = y/x − sin²(y/x) and put y = vx.",
            "rubric": "1.5M substitution y = vx + 2M integrating −cosec²v dv = dx/x + 1.5M finding C = 1 & final answer.",
            "modelAnswer": "dy/dx = y/x − sin²(y/x).\nPut y = vx ⇒ v + x dv/dx = v − sin²v ⇒ x dv/dx = −sin²v\n⇒ −cosec²v dv = dx/x.\nIntegrating: cot v = log|x| + C\n⇒ cot(y/x) = log|x| + C.\nAt x = 1, y = π/4: cot(π/4) = log 1 + C ⇒ 1 = 0 + C ⇒ C = 1.\nParticular solution: cot(y/x) = log|x| + 1."
          },
          {
            "id": "q23",
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "Case Study: Newton's Cooling Law",
            "question": "A cup of hot coffee cools according to the differential equation dT/dt = −k(T − 25), where T is the temperature (°C) at time t (minutes), 25°C is room temperature, and k > 0 is a constant.\n(i) Find the general solution for T(t). (2M)\n(ii) If T(0) = 95°C and T(10) = 60°C, find the value of k in terms of log 2. (1.5M)\n(iii) Find the temperature of the coffee after 20 minutes. (1.5M)",
            "hint": "Separate dT/(T − 25) = −k dt.",
            "rubric": "2M T = 25 + Ae^(−kt) + 1.5M k = (log 2)/10 + 1.5M T(20) = 42.5°C.",
            "modelAnswer": "(i) dT / (T − 25) = −k dt.\nIntegrating: log(T − 25) = −kt + C ⇒ T(t) = 25 + Ae^(−kt) (where A = e^C).\n(ii) At t = 0, T = 95: 95 = 25 + A ⇒ A = 70.\nSo T(t) = 25 + 70e^(−kt).\nAt t = 10, T = 60: 60 = 25 + 70e^(−10k) ⇒ e^(−10k) = 35/70 = 1/2\n⇒ −10k = −log 2 ⇒ k = (log 2)/10 min⁻¹.\n(iii) At t = 20: e^(−20k) = (e^(−10k))² = (1/2)² = 1/4.\nT(20) = 25 + 70(1/4) = 25 + 17.5 = 42.5°C."
          }
        ]
      },
      {
        "id": "maths-ch09-t3",
        "title": "Mastery / Tough — HOTS & Non-Routine First-Order ODEs",
        "level": 3,
        "levelLabel": "Mastery / Tough",
        "durationMins": 90,
        "sourceTag": "HOTS & Competency 2026-27",
        "totalMarks": 40,
        "questions": [
          {
            "id": "q1",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Degree with Radical",
            "question": "The degree of [1 + (dy/dx)²]^(1/3) = (d²y/dx²)^(1/2) is:",
            "options": [
              "1",
              "2",
              "3",
              "6"
            ],
            "answerIndex": 2,
            "rubric": "Raise both sides to power 6: [1 + (y')²]² = (y'')³. Degree = 3."
          },
          {
            "id": "q2",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Integrating Factor",
            "question": "The integrating factor of (x log x) dy/dx + y = 2 log x is:",
            "options": [
              "x",
              "log x",
              "1/log x",
              "e^x"
            ],
            "answerIndex": 1,
            "rubric": "P = 1/(x log x) ⇒ ∫P dx = log(log x) ⇒ IF = log x."
          },
          {
            "id": "q3",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Integrating Factor",
            "question": "The integrating factor of cos²x dy/dx + y = tan x is:",
            "options": [
              "e^(tan x)",
              "e^(cot x)",
              "sec x",
              "tan x"
            ],
            "answerIndex": 0,
            "rubric": "Divide by cos²x: dy/dx + (sec²x)y = tan x sec²x ⇒ IF = e^(∫sec²x dx) = e^(tan x)."
          },
          {
            "id": "q4",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Substitution Separable",
            "question": "To solve dy/dx = (x + y)² directly by separation, substitute:",
            "options": [
              "y = vx",
              "t = x + y",
              "t = x − y",
              "t = y/x"
            ],
            "answerIndex": 1,
            "rubric": "Let t = x + y ⇒ dt/dx = 1 + t² (separable!)."
          },
          {
            "id": "q5",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Homogeneous Substitution",
            "question": "For the homogeneous ODE dx/dy = f(x/y), the most efficient substitution is:",
            "options": [
              "y = vx",
              "x = vy",
              "v = xy",
              "v = x + y"
            ],
            "answerIndex": 1,
            "rubric": "x = vy gives dx/dy = v + y dv/dy directly."
          },
          {
            "id": "q6",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "General Solution",
            "question": "The general solution of dy/dx = y tan x is:",
            "options": [
              "y = C cos x",
              "y = C sec x",
              "y = C sin x",
              "y = C e^(tan x)"
            ],
            "answerIndex": 1,
            "rubric": "dy/y = tan x dx ⇒ log|y| = log|sec x| + log|C| ⇒ y = C sec x."
          },
          {
            "id": "q7",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Order of Particular Solution",
            "question": "If y = c₁ e^x + c₂ e^(−x) + c₃ sin x is the general solution of an ODE, its order is:",
            "options": [
              "1",
              "2",
              "3",
              "4"
            ],
            "answerIndex": 2,
            "rubric": "3 independent arbitrary constants ⇒ order 3."
          },
          {
            "id": "q8",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Exact Observation",
            "question": "The solution of x dy + y dx = 0 is:",
            "options": [
              "x + y = C",
              "xy = C",
              "x/y = C",
              "x² + y² = C"
            ],
            "answerIndex": 1,
            "rubric": "x dy + y dx = d(xy) = 0 ⇒ xy = C."
          },
          {
            "id": "q9",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Solution of y' = (y/x) + 1",
            "question": "The general solution of dy/dx = y/x + 1 is:",
            "options": [
              "y = x log|x| + Cx",
              "y = Cx − x",
              "y = x + C",
              "y = e^x + Cx"
            ],
            "answerIndex": 0,
            "rubric": "Put y = vx ⇒ x dv/dx = 1 ⇒ v = log|x| + C ⇒ y = x log|x| + Cx."
          },
          {
            "id": "q10",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Integrating Factor of dx/dy",
            "question": "The integrating factor of (x + 2y³) dy/dx = y is:",
            "options": [
              "y",
              "1/y",
              "e^y",
              "−1/y"
            ],
            "answerIndex": 1,
            "rubric": "dx/dy − (1/y)x = 2y² ⇒ IF = e^(−log y) = 1/y."
          },
          {
            "id": "q11",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Particular Solution",
            "question": "The solution of dy/dx = e^(x−y) + x² e^(−y) passing through (0, 0) is:",
            "options": [
              "e^y = e^x + x³/3",
              "e^y = e^x + x³/3 + 1",
              "e^(−y) = e^x + x³/3",
              "y = x + x³/3"
            ],
            "answerIndex": 0,
            "rubric": "e^y dy = (e^x + x²) dx ⇒ e^y = e^x + x³/3 + C. At (0,0): 1 = 1 + 0 + C ⇒ C = 0."
          },
          {
            "id": "q12",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Separable Trap",
            "question": "The general solution of dy/dx = 1 + x + y + xy is:",
            "options": [
              "log|1 + y| = x + x²/2 + C",
              "log|y| = x + x²/2 + C",
              "y = e^(x + x²/2) + C",
              "1 + y = x + x²/2 + C"
            ],
            "answerIndex": 0,
            "rubric": "Factor RHS: (1 + x)(1 + y). Separate: dy/(1+y) = (1+x) dx ⇒ log|1+y| = x + x²/2 + C."
          },
          {
            "id": "q13",
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Assertion-Reason",
            "question": "Assertion (A): The differential equation (x − y) dy − (x + y) dx = 0 is homogeneous of degree 0.\nReason (R): Writing dy/dx = (x + y)/(x − y) = (1 + y/x)/(1 − y/x) shows it is a function of y/x alone.",
            "options": [
              "Both Assertion (A) and Reason (R) are true and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true but Reason (R) is false.",
              "Assertion (A) is false but Reason (R) is true."
            ],
            "answerIndex": 0,
            "rubric": "Both true and (R) directly proves (A)."
          },
          {
            "id": "q14",
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Assertion-Reason",
            "question": "Assertion (A): The general solution of dy/dx = y²/x² can be obtained either by variable separation OR as a homogeneous equation.\nReason (R): Both methods yield the same family of curves 1/x − 1/y = C.",
            "options": [
              "Both Assertion (A) and Reason (R) are true and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true but Reason (R) is false.",
              "Assertion (A) is false but Reason (R) is true."
            ],
            "answerIndex": 0,
            "rubric": "Check: dy/y² = dx/x² ⇒ −1/y = −1/x + C ⇒ 1/x − 1/y = C. Both true and R explains A."
          },
          {
            "id": "q15",
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Assertion-Reason",
            "question": "Assertion (A): For dy/dx + Py = Q, the constant of integration C must be multiplied by e^(−∫P dx) when solving for y.\nReason (R): The general formula is y·(IF) = ∫ Q·(IF) dx + C, so dividing by IF gives y = (1/IF)∫Q·(IF)dx + C/IF.",
            "options": [
              "Both Assertion (A) and Reason (R) are true and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true but Reason (R) is false.",
              "Assertion (A) is false but Reason (R) is true."
            ],
            "answerIndex": 0,
            "rubric": "Both true and (R) directly proves (A)."
          },
          {
            "id": "q16",
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Linear ODE (Trigonometric)",
            "question": "Find the general solution of cos²x dy/dx + y = tan x (0 ≤ x < π/2).",
            "hint": "Divide by cos²x to get IF = e^(tan x), then substitute t = tan x.",
            "rubric": "0.5M IF = e^(tan x) + 1.5M solution y = tan x − 1 + Ce^(−tan x).",
            "modelAnswer": "dy/dx + (sec²x)y = tan x sec²x.\nIF = e^(∫sec²x dx) = e^(tan x).\ny e^(tan x) = ∫ (tan x e^(tan x)) sec²x dx.\nPut t = tan x: ∫ t e^t dt = e^t(t − 1) + C.\nHence y = tan x − 1 + C e^(−tan x)."
          },
          {
            "id": "q17",
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Substitution Reducible to Separable",
            "question": "Solve the differential equation dy/dx = cos(x + y) + sin(x + y).",
            "hint": "Let t = x + y, so dt/dx = 1 + cos t + sin t.",
            "rubric": "1M substitution & separation + 1M exact tan(t/2) integration.",
            "modelAnswer": "Let t = x + y ⇒ dy/dx = dt/dx − 1.\ndt/dx = 1 + cos t + sin t = 2cos²(t/2) + 2sin(t/2)cos(t/2) = 2cos²(t/2)(1 + tan(t/2)).\nSeparate: [(1/2)sec²(t/2) / (1 + tan(t/2))] dt = dx.\nIntegrating: log|1 + tan((x + y)/2)| = x + C."
          },
          {
            "id": "q18",
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Particular Solution (Linear)",
            "question": "Solve (x + 3y²) dy/dx = y (y > 0), given x = 1 when y = 1.",
            "hint": "Rewrite as dx/dy − x/y = 3y (linear in x).",
            "rubric": "1M IF = 1/y & general solution x = 3y² + Cy + 1M C = −2.",
            "modelAnswer": "dx/dy − (1/y)x = 3y.\nIF = e^(−log y) = 1/y.\nx/y = ∫ 3 dy = 3y + C ⇒ x = 3y² + Cy.\nAt y = 1, x = 1: 1 = 3 + C ⇒ C = −2.\nHence x = 3y² − 2y."
          },
          {
            "id": "q19",
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Homogeneous ODE (x = vy)",
            "question": "Solve: 2y e^(x/y) dx + (y − 2x e^(x/y)) dy = 0.",
            "hint": "Rewrite as dx/dy = (2x e^(x/y) − y)/(2y e^(x/y)) and substitute x = vy!",
            "rubric": "1M substitution x = vy + 1.5M separating & integrating 2e^v dv = −dy/y + 0.5M final answer.",
            "modelAnswer": "dx/dy = x/y − 1/(2e^(x/y)).\nPut x = vy ⇒ v + y dv/dy = v − 1/(2e^v) ⇒ 2e^v dv = −dy/y.\nIntegrating: 2e^v = −log|y| + C.\nSubstitute v = x/y:\n2e^(x/y) + log|y| = C."
          },
          {
            "id": "q20",
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Linear ODE (x log x)",
            "question": "Solve: (x log x) dy/dx + y = (2/x) log x.",
            "hint": "Divide by x log x; IF = log x.",
            "rubric": "1M IF = log x + 2M integrating (2 log x)/x² by parts.",
            "modelAnswer": "dy/dx + [1/(x log x)] y = 2/x².\nIF = e^(∫dx/(x log x)) = e^(log(log x)) = log x.\ny log x = 2 ∫ (log x)/x² dx.\nBy parts (u = log x, dv = x⁻² dx): ∫ (log x)/x² dx = −(log x)/x − 1/x.\nHence y log x = −(2/x)(1 + log x) + C."
          },
          {
            "id": "q21",
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Tangent-Slope Geometric ODE",
            "question": "Find the equation of a curve passing through (0, 1) such that the slope of the tangent at any point (x, y) equals the sum of its coordinates (x + y).",
            "hint": "Set up dy/dx − y = x and solve as a linear ODE.",
            "rubric": "1M ODE setup + 1.5M general solution + 0.5M applying (0, 1) giving y = 2e^x − x − 1.",
            "modelAnswer": "dy/dx = x + y ⇒ dy/dx − y = x.\nIF = e^(−x).\ny e^(−x) = ∫ x e^(−x) dx = −e^(−x)(x + 1) + C\n⇒ y = −x − 1 + C e^x.\nAt (0, 1): 1 = 0 − 1 + C ⇒ C = 2.\nHence y = 2e^x − x − 1."
          },
          {
            "id": "q22",
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "Homogeneous ODE with Trig & Log",
            "question": "Find the particular solution of the differential equation:\nx dy/dx − y + x sin(y/x) = 0,\ngiven that y = π/2 when x = 1 (x > 0).",
            "hint": "Divide by x, put y = vx, and integrate cosec v dv = log|tan(v/2)|.",
            "rubric": "1.5M substitution y = vx + 2M exact integration −log|tan(v/2)| = log x + C + 1.5M finding C = 0 & answer.",
            "modelAnswer": "dy/dx = y/x − sin(y/x).\nPut y = vx ⇒ v + x dv/dx = v − sin v ⇒ cosec v dv = −dx/x.\nIntegrating: log|tan(v/2)| = −log|x| + log K\n⇒ x tan(y/(2x)) = K (for x > 0).\nAt x = 1, y = π/2: 1 · tan(π/4) = K ⇒ K = 1.\nParticular solution: x tan(y/(2x)) = 1, i.e., tan(y/(2x)) = 1/x."
          },
          {
            "id": "q23",
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "Linear ODE (Mixed Algebra + Log)",
            "question": "Find the particular solution of the differential equation:\n(1 + x²) dy/dx + 2xy = 1/(1 + x²),\ngiven that y = 0 when x = 1.",
            "hint": "Notice the LHS is already d/dx[(1 + x²)y]!! Divide by (1 + x²) to confirm IF = 1 + x².",
            "rubric": "1.5M IF = 1 + x² + 2M general solution y(1+x²) = tan⁻¹x + C + 1.5M finding C = −π/4 & final answer.",
            "modelAnswer": "Divide by (1 + x²): dy/dx + [2x/(1 + x²)] y = 1/(1 + x²)².\nIF = e^(∫ 2x/(1+x²) dx) = e^(log(1+x²)) = 1 + x².\nSolution: y(1 + x²) = ∫ [1/(1 + x²)²](1 + x²) dx = ∫ dx/(1 + x²) = tan⁻¹x + C.\nAt x = 1, y = 0: 0 = tan⁻¹(1) + C = π/4 + C ⇒ C = −π/4.\nParticular solution: y(1 + x²) = tan⁻¹x − π/4, or y = (tan⁻¹x − π/4)/(1 + x²)."
          }
        ]
      }
    ]
  },
  {
    "id": "maths-ch10",
    "number": 10,
    "name": "Vector Algebra",
    "unit": "Unit IV: Vectors and 3D Geometry",
    "book": "NCERT Part II",
    "weightage": 6,
    "keyTopics": [
      "Magnitude, Unit Vectors & Direction Cosines",
      "Section Formula & Collinearity",
      "Dot (Scalar) Product & Projection",
      "Cross (Vector) Product & Area of Triangle/Parallelogram"
    ],
    "deletedTopics": [
      "Scalar triple product a⃗ · (b⃗ × c⃗) and volume of parallelepiped"
    ],
    "tests": [
      {
        "id": "maths-ch10-t1",
        "title": "Foundation — Magnitude, Dot & Cross Product",
        "level": 1,
        "levelLabel": "Foundation",
        "durationMins": 60,
        "sourceTag": "NCERT Direct & Core (2026-27)",
        "totalMarks": 40,
        "questions": [
          {
            "id": "q1",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Magnitude of Vector",
            "question": "The magnitude of the vector a⃗ = 2î − 3ĵ + 6k̂ is:",
            "options": [
              "5",
              "7",
              "√11",
              "49"
            ],
            "answerIndex": 1,
            "rubric": "|a⃗| = √(4 + 9 + 36) = √49 = 7."
          },
          {
            "id": "q2",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Unit Vector",
            "question": "A unit vector in the direction of î + ĵ + k̂ is:",
            "options": [
              "î + ĵ + k̂",
              "(î + ĵ + k̂)/√3",
              "(î + ĵ + k̂)/3",
              "√3(î + ĵ + k̂)"
            ],
            "answerIndex": 1,
            "rubric": "Divide by magnitude √(1 + 1 + 1) = √3."
          },
          {
            "id": "q3",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Dot Product",
            "question": "If a⃗ = 2î + ĵ − k̂ and b⃗ = î − 2ĵ + 3k̂, then a⃗ · b⃗ equals:",
            "options": [
              "−3",
              "3",
              "−1",
              "7"
            ],
            "answerIndex": 0,
            "rubric": "2(1) + 1(−2) + (−1)(3) = 2 − 2 − 3 = −3."
          },
          {
            "id": "q4",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Perpendicular Vectors",
            "question": "If 2î + λĵ + k̂ is perpendicular to î − 2ĵ + 3k̂, then λ equals:",
            "options": [
              "5/2",
              "−5/2",
              "2/5",
              "5"
            ],
            "answerIndex": 0,
            "rubric": "Dot product = 0 ⇒ 2 − 2λ + 3 = 0 ⇒ 2λ = 5 ⇒ λ = 5/2."
          },
          {
            "id": "q5",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Cross Product Basis",
            "question": "The value of ĵ × k̂ is:",
            "options": [
              "−î",
              "î",
              "0",
              "1"
            ],
            "answerIndex": 1,
            "rubric": "Cyclic right-hand rule: î → ĵ → k̂ → î, so ĵ × k̂ = î."
          },
          {
            "id": "q6",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Cross Product Zero",
            "question": "If a⃗ × b⃗ = 0⃗ for two non-zero vectors a⃗ and b⃗, then they are:",
            "options": [
              "Perpendicular",
              "Parallel (collinear)",
              "Unit vectors",
              "Equal in magnitude"
            ],
            "answerIndex": 1,
            "rubric": "|a⃗||b⃗| sin θ = 0 ⇒ sin θ = 0 ⇒ θ = 0 or π (parallel/collinear)."
          },
          {
            "id": "q7",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Direction Cosines Sum",
            "question": "If l, m, n are the direction cosines of a vector, then l² + m² + n² equals:",
            "options": [
              "0",
              "1",
              "2",
              "3"
            ],
            "answerIndex": 1,
            "rubric": "Fundamental identity: l² + m² + n² = 1."
          },
          {
            "id": "q8",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Direction Cosines",
            "question": "The direction cosines of the vector î + 2ĵ + 3k̂ are:",
            "options": [
              "1, 2, 3",
              "1/√14, 2/√14, 3/√14",
              "1/6, 2/6, 3/6",
              "1/14, 2/14, 3/14"
            ],
            "answerIndex": 1,
            "rubric": "Magnitude = √(1 + 4 + 9) = √14."
          },
          {
            "id": "q9",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Scalar Projection",
            "question": "The projection of a⃗ = î + ĵ on b⃗ = î − ĵ is:",
            "options": [
              "0",
              "√2",
              "2",
              "1"
            ],
            "answerIndex": 0,
            "rubric": "a⃗ · b⃗ = 1 − 1 = 0 ⇒ projection = 0."
          },
          {
            "id": "q10",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Vector Joining Points",
            "question": "The vector joining P(1, 2, 3) to Q(4, 5, 6) is:",
            "options": [
              "3î + 3ĵ + 3k̂",
              "−3î − 3ĵ − 3k̂",
              "5î + 7ĵ + 9k̂",
              "î + ĵ + k̂"
            ],
            "answerIndex": 0,
            "rubric": "PQ⃗ = (4−1)î + (5−2)ĵ + (6−3)k̂ = 3î + 3ĵ + 3k̂."
          },
          {
            "id": "q11",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Self Cross Product",
            "question": "The value of î × î is:",
            "options": [
              "1",
              "0",
              "0⃗",
              "î"
            ],
            "answerIndex": 2,
            "rubric": "Cross product of any vector with itself is the zero vector 0⃗."
          },
          {
            "id": "q12",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Angle Between Vectors",
            "question": "If |a⃗| = 2, |b⃗| = 3, and a⃗ · b⃗ = 3, then the angle between a⃗ and b⃗ is:",
            "options": [
              "π/6",
              "π/4",
              "π/3",
              "π/2"
            ],
            "answerIndex": 2,
            "rubric": "cos θ = 3/(2×3) = 1/2 ⇒ θ = π/3."
          },
          {
            "id": "q13",
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Assertion-Reason",
            "question": "Assertion (A): For any two vectors a⃗ and b⃗, |a⃗ × b⃗| = |a⃗||b⃗| sin θ.\nReason (R): Cross product is anti-commutative: a⃗ × b⃗ = −(b⃗ × a⃗).",
            "options": [
              "Both Assertion (A) and Reason (R) are true and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true but Reason (R) is false.",
              "Assertion (A) is false but Reason (R) is true."
            ],
            "answerIndex": 1,
            "rubric": "Both statements are true, but anti-commutativity does not explain the magnitude formula."
          },
          {
            "id": "q14",
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Assertion-Reason",
            "question": "Assertion (A): The vectors 2î − 3ĵ + 4k̂ and −4î + 6ĵ − 8k̂ are collinear.\nReason (R): Two non-zero vectors are collinear if one is a scalar multiple of the other.",
            "options": [
              "Both Assertion (A) and Reason (R) are true and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true but Reason (R) is false.",
              "Assertion (A) is false but Reason (R) is true."
            ],
            "answerIndex": 0,
            "rubric": "Second vector = −2 × (first vector). Both true and R explains A."
          },
          {
            "id": "q15",
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Assertion-Reason",
            "question": "Assertion (A): If a vector makes equal angles with the three coordinate axes, each direction cosine is ±1/√3.\nReason (R): l = m = n and l² + m² + n² = 1 ⇒ 3l² = 1 ⇒ l = ±1/√3.",
            "options": [
              "Both Assertion (A) and Reason (R) are true and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true but Reason (R) is false.",
              "Assertion (A) is false but Reason (R) is true."
            ],
            "answerIndex": 0,
            "rubric": "Both true and (R) directly proves (A)."
          },
          {
            "id": "q16",
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Vector of Given Magnitude",
            "question": "Find a vector in the direction of a⃗ = î − 2ĵ + 2k̂ that has magnitude 15 units.",
            "hint": "Multiply unit vector â = a⃗/|a⃗| by 15.",
            "rubric": "1M unit vector + 1M scaled vector 5î − 10ĵ + 10k̂.",
            "modelAnswer": "|a⃗| = √(1 + 4 + 4) = 3.\nâ = (1/3)(î − 2ĵ + 2k̂).\nRequired vector = 15â = 5(î − 2ĵ + 2k̂) = 5î − 10ĵ + 10k̂."
          },
          {
            "id": "q17",
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Section Formula",
            "question": "Find the position vector of a point R which divides the line joining P(î + 2ĵ − k̂) and Q(−î + ĵ + k̂) in the ratio 2 : 1 (i) internally, (ii) externally.",
            "hint": "Use r⃗ = (mb⃗ + na⃗)/(m + n) internally and (mb⃗ − na⃗)/(m − n) externally.",
            "rubric": "1M internal + 1M external.",
            "modelAnswer": "Let a⃗ = î + 2ĵ − k̂, b⃗ = −î + ĵ + k̂, m = 2, n = 1.\n(i) Internal: (2b⃗ + a⃗)/3 = [(−2î+2ĵ+2k̂) + (î+2ĵ−k̂)]/3 = (−î + 4ĵ + k̂)/3.\n(ii) External: (2b⃗ − a⃗)/1 = (−2î+2ĵ+2k̂) − (î+2ĵ−k̂) = −3î + 3k̂."
          },
          {
            "id": "q18",
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Projection Formula",
            "question": "Find the projection of the vector a⃗ = 2î + 3ĵ + 2k̂ on the vector b⃗ = î + 2ĵ + k̂.",
            "hint": "Use (a⃗ · b⃗)/|b⃗|.",
            "rubric": "1M dot product & magnitude + 1M final value 10/√6 (or 5√6/3).",
            "modelAnswer": "a⃗ · b⃗ = 2(1) + 3(2) + 2(1) = 2 + 6 + 2 = 10.\n|b⃗| = √(1 + 4 + 1) = √6.\nProjection = 10/√6 = 5√6/3."
          },
          {
            "id": "q19",
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Unit Vector Perpendicular to Two",
            "question": "Find a unit vector perpendicular to each of the vectors a⃗ + b⃗ and a⃗ − b⃗, where a⃗ = 3î + 2ĵ + 2k̂ and b⃗ = î + 2ĵ − 2k̂.",
            "hint": "Compute p⃗ = a⃗ + b⃗, q⃗ = a⃗ − b⃗, then normalize p⃗ × q⃗.",
            "rubric": "1M p⃗ & q⃗ + 1.5M cross product + 0.5M unit vector ±(2/3 î − 2/3 ĵ − 1/3 k̂).",
            "modelAnswer": "p⃗ = a⃗ + b⃗ = 4î + 4ĵ.\nq⃗ = a⃗ − b⃗ = 2î + 4k̂.\np⃗ × q⃗ = |[[î, ĵ, k̂], [4, 4, 0], [2, 0, 4]]| = 16î − 16ĵ − 8k̂ = 8(2î − 2ĵ − k̂).\n|2î − 2ĵ − k̂| = √(4 + 4 + 1) = 3.\nRequired unit vectors: ±(2/3 î − 2/3 ĵ − 1/3 k̂)."
          },
          {
            "id": "q20",
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Area of Triangle",
            "question": "Find the area of the triangle with vertices A(1, 1, 2), B(2, 3, 5), and C(1, 5, 5).",
            "hint": "Area = (1/2) |AB⃗ × AC⃗|.",
            "rubric": "1M AB⃗ and AC⃗ + 1.5M cross product + 0.5M area √61/2 sq. units.",
            "modelAnswer": "AB⃗ = (1, 2, 3), AC⃗ = (0, 4, 3).\nAB⃗ × AC⃗ = |[[î, ĵ, k̂], [1, 2, 3], [0, 4, 3]]| = î(6−12) − ĵ(3−0) + k̂(4−0) = −6î − 3ĵ + 4k̂.\n|AB⃗ × AC⃗| = √(36 + 9 + 16) = √61.\nArea = √61 / 2 sq. units."
          },
          {
            "id": "q21",
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Right-Angled Triangle Proof",
            "question": "Show that the points A(2î − ĵ + k̂), B(î − 3ĵ − 5k̂), and C(3î − 4ĵ − 4k̂) form the vertices of a right-angled triangle.",
            "hint": "Compute AB⃗, BC⃗, CA⃗ and check both zero dot product AND triangle inequality / non-collinearity.",
            "rubric": "1M three side vectors + 1.5M showing CA⃗ · AB⃗ = 0 (or Pythagoras) + 0.5M conclusion.",
            "modelAnswer": "AB⃗ = −î − 2ĵ − 6k̂ ⇒ |AB⃗|² = 1 + 4 + 36 = 41.\nBC⃗ = 2î − ĵ + k̂ ⇒ |BC⃗|² = 4 + 1 + 1 = 6.\nCA⃗ = −î + 3ĵ + 5k̂ ⇒ |CA⃗|² = 1 + 9 + 25 = 35.\nSince |BC⃗|² + |CA⃗|² = 6 + 35 = 41 = |AB⃗|² (and BC⃗ · CA⃗ = −2 − 3 + 5 = 0), ABC is a right-angled triangle with ∠C = 90°."
          },
          {
            "id": "q22",
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "Vector Algebra Identities & Finding Vector",
            "question": "If a⃗, b⃗, c⃗ are three vectors such that a⃗ + b⃗ + c⃗ = 0⃗, and |a⃗| = 3, |b⃗| = 5, |c⃗| = 7:\n(i) Evaluate a⃗ · b⃗ + b⃗ · c⃗ + c⃗ · a⃗. (2.5M)\n(ii) Find the angle between a⃗ and b⃗. (2.5M)",
            "hint": "For (i), expand |a⃗ + b⃗ + c⃗|² = 0. For (ii), isolate c⃗ = −(a⃗ + b⃗) and square both sides!",
            "rubric": "2.5M dot sum = −83/2 + 2.5M angle = π/3 (60°).",
            "modelAnswer": "(i) |a⃗ + b⃗ + c⃗|² = |a⃗|² + |b⃗|² + |c⃗|² + 2(a⃗·b⃗ + b⃗·c⃗ + c⃗·a⃗) = 0.\n9 + 25 + 49 + 2(a⃗·b⃗ + b⃗·c⃗ + c⃗·a⃗) = 0\n⇒ 83 + 2(a⃗·b⃗ + b⃗·c⃗ + c⃗·a⃗) = 0 ⇒ a⃗·b⃗ + b⃗·c⃗ + c⃗·a⃗ = −83/2.\n\n(ii) From a⃗ + b⃗ = −c⃗, take squared magnitude:\n|a⃗|² + |b⃗|² + 2|a⃗||b⃗| cos θ = |c⃗|²\n⇒ 9 + 25 + 2(3)(5) cos θ = 49\n⇒ 34 + 30 cos θ = 49 ⇒ 30 cos θ = 15 ⇒ cos θ = 1/2 ⇒ θ = π/3 (60°)."
          },
          {
            "id": "q23",
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "Vector Decomposition & Perpendicularity",
            "question": "Let a⃗ = 4î + 5ĵ − k̂, b⃗ = î − 4ĵ + 5k̂, and c⃗ = 3î + ĵ − k̂.\n(i) Find a vector d⃗ which is perpendicular to both b⃗ and c⃗, and satisfies d⃗ · a⃗ = 21. (3.5M)\n(ii) Verify that d⃗ is perpendicular to both b⃗ and c⃗, and compute |d⃗|. (1.5M)",
            "hint": "Since d⃗ is perpendicular to both b⃗ and c⃗, write d⃗ = λ(b⃗ × c⃗) and solve for λ using d⃗ · a⃗ = 21.",
            "rubric": "2M cross product b⃗ × c⃗ + 1.5M solving λ = 1/3 & d⃗ + 1.5M verification & magnitude.",
            "modelAnswer": "(i) b⃗ × c⃗ = |[[î, ĵ, k̂], [1, −4, 5], [3, 1, −1]]| = î(4 − 5) − ĵ(−1 − 15) + k̂(1 + 12) = −î + 16ĵ + 13k̂.\nLet d⃗ = λ(−î + 16ĵ + 13k̂).\nGiven d⃗ · a⃗ = 21:\nλ[−1(4) + 16(5) + 13(−1)] = 21\n⇒ λ(−4 + 80 − 13) = 21 ⇒ 63λ = 21 ⇒ λ = 1/3.\nHence d⃗ = (1/3)(−î + 16ĵ + 13k̂) = −(1/3)î + (16/3)ĵ + (13/3)k̂.\n\n(ii) Check: d⃗ · b⃗ = (1/3)(−1 − 64 + 65) = 0 ✓.\nd⃗ · c⃗ = (1/3)(−3 + 16 − 13) = 0 ✓.\n|d⃗| = (1/3)√(1 + 256 + 169) = √426 / 3."
          }
        ]
      },
      {
        "id": "maths-ch10-t2",
        "title": "Board Standard — Exemplar & Geometric Applications",
        "level": 2,
        "levelLabel": "Board Standard",
        "durationMins": 75,
        "sourceTag": "Exemplar & Sample Paper 2026-27",
        "totalMarks": 40,
        "questions": [
          {
            "id": "q1",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Lagrange Identity",
            "question": "If |a⃗| = 4, |b⃗| = 5, and a⃗ · b⃗ = 12, then |a⃗ × b⃗| equals:",
            "options": [
              "12",
              "16",
              "20",
              "8"
            ],
            "answerIndex": 1,
            "rubric": "|a⃗ × b⃗|² + (a⃗ · b⃗)² = |a⃗|²|b⃗|² ⇒ |a⃗×b⃗|² = 400 − 144 = 256 ⇒ |a⃗×b⃗| = 16."
          },
          {
            "id": "q2",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Equal Magnitude Sum/Diff",
            "question": "If |a⃗ + b⃗| = |a⃗ − b⃗|, then the angle between non-zero vectors a⃗ and b⃗ is:",
            "options": [
              "0",
              "π/4",
              "π/2",
              "π"
            ],
            "answerIndex": 2,
            "rubric": "Squaring gives 4 a⃗ · b⃗ = 0 ⇒ a⃗ ⊥ b⃗."
          },
          {
            "id": "q3",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Unit Vectors Angle",
            "question": "If a⃗ and b⃗ are unit vectors and a⃗ + b⃗ is also a unit vector, then the angle between a⃗ and b⃗ is:",
            "options": [
              "π/3",
              "π/2",
              "2π/3",
              "π"
            ],
            "answerIndex": 2,
            "rubric": "1 + 1 + 2cos θ = 1 ⇒ cos θ = −1/2 ⇒ θ = 2π/3."
          },
          {
            "id": "q4",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Area of Parallelogram (Diagonals)",
            "question": "If diagonals of a parallelogram are d⃗₁ = 2î and d⃗₂ = 2ĵ, its area is:",
            "options": [
              "4 sq. units",
              "2 sq. units",
              "1 sq. unit",
              "8 sq. units"
            ],
            "answerIndex": 1,
            "rubric": "Area = (1/2)|d⃗₁ × d⃗₂| = (1/2)|4k̂| = 2 sq. units."
          },
          {
            "id": "q5",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Angle with Axes",
            "question": "If a vector makes angles π/3 with x-axis, π/4 with y-axis, and acute angle θ with z-axis, then θ equals:",
            "options": [
              "π/6",
              "π/4",
              "π/3",
              "π/2"
            ],
            "answerIndex": 2,
            "rubric": "cos²(π/3) + cos²(π/4) + cos²θ = 1 ⇒ 1/4 + 1/2 + cos²θ = 1 ⇒ cos θ = 1/2 ⇒ θ = π/3."
          },
          {
            "id": "q6",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Dot Product Sum",
            "question": "The value of î·î + ĵ·ĵ + k̂·k̂ is:",
            "options": [
              "0",
              "1",
              "3",
              "−1"
            ],
            "answerIndex": 2,
            "rubric": "1 + 1 + 1 = 3."
          },
          {
            "id": "q7",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Vector Identity",
            "question": "If |a⃗| = 2 and |b⃗| = 3 and θ = π/3, then |a⃗ − b⃗| equals:",
            "options": [
              "√7",
              "√13",
              "√19",
              "1"
            ],
            "answerIndex": 0,
            "rubric": "|a⃗ − b⃗|² = 4 + 9 − 2(2)(3)(1/2) = 13 − 6 = 7 ⇒ √7."
          },
          {
            "id": "q8",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Direction Ratios",
            "question": "The direction ratios of a vector perpendicular to both î + ĵ and ĵ + k̂ are proportional to:",
            "options": [
              "1, −1, 1",
              "1, 1, 1",
              "−1, 1, 1",
              "1, 1, −1"
            ],
            "answerIndex": 0,
            "rubric": "(î + ĵ) × (ĵ + k̂) = î − ĵ + k̂."
          },
          {
            "id": "q9",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Cross Product Sum",
            "question": "The value of î × (ĵ + k̂) + ĵ × (k̂ + î) + k̂ × (î + ĵ) is:",
            "options": [
              "î + ĵ + k̂",
              "0⃗",
              "2(î + ĵ + k̂)",
              "−(î + ĵ + k̂)"
            ],
            "answerIndex": 1,
            "rubric": "(k̂ − ĵ) + (î − k̂) + (ĵ − î) = 0⃗."
          },
          {
            "id": "q10",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Scalar Projection",
            "question": "The scalar projection of a⃗ = 3î − ĵ + 2k̂ on b⃗ = î + 2ĵ − 2k̂ is:",
            "options": [
              "−1",
              "1",
              "−1/3",
              "3"
            ],
            "answerIndex": 0,
            "rubric": "a⃗·b⃗ = 3 − 2 − 4 = −3; |b⃗| = √(1+4+4) = 3 ⇒ projection = −3/3 = −1."
          },
          {
            "id": "q11",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Magnitude Scaling",
            "question": "If a⃗ is a non-zero vector of magnitude 'a' and λ is a non-zero scalar, then λa⃗ is a unit vector if:",
            "options": [
              "λ = 1",
              "λ = −1",
              "a = |λ|",
              "a = 1/|λ|"
            ],
            "answerIndex": 3,
            "rubric": "|λa⃗| = |λ|a = 1 ⇒ a = 1/|λ|."
          },
          {
            "id": "q12",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Angle Range",
            "question": "If a⃗ · b⃗ = −|a⃗||b⃗|, then the angle between a⃗ and b⃗ is:",
            "options": [
              "0",
              "π/2",
              "π",
              "3π/2"
            ],
            "answerIndex": 2,
            "rubric": "cos θ = −1 ⇒ θ = π."
          },
          {
            "id": "q13",
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Assertion-Reason",
            "question": "Assertion (A): For any vector a⃗, |a⃗ × î|² + |a⃗ × ĵ|² + |a⃗ × k̂|² = 2|a⃗|².\nReason (R): If a⃗ = xî + yĵ + zk̂, then |a⃗ × î|² = y² + z², |a⃗ × ĵ|² = x² + z², and |a⃗ × k̂|² = x² + y².",
            "options": [
              "Both Assertion (A) and Reason (R) are true and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true but Reason (R) is false.",
              "Assertion (A) is false but Reason (R) is true."
            ],
            "answerIndex": 0,
            "rubric": "Summing gives 2(x² + y² + z²) = 2|a⃗|². Both true and R explains A."
          },
          {
            "id": "q14",
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Assertion-Reason",
            "question": "Assertion (A): The vectors a⃗ = 3î − 6ĵ + 9k̂ and b⃗ = −î + 2ĵ − 3k̂ are anti-parallel (θ = π).\nReason (R): a⃗ = −3b⃗, and the scalar multiplier −3 is negative.",
            "options": [
              "Both Assertion (A) and Reason (R) are true and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true but Reason (R) is false.",
              "Assertion (A) is false but Reason (R) is true."
            ],
            "answerIndex": 0,
            "rubric": "Both true and (R) directly explains (A)."
          },
          {
            "id": "q15",
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Assertion-Reason",
            "question": "Assertion (A): If a⃗ · b⃗ = a⃗ · c⃗ and a⃗ ≠ 0⃗, then b⃗ must equal c⃗.\nReason (R): a⃗ · (b⃗ − c⃗) = 0 only implies that b⃗ − c⃗ is perpendicular to a⃗ (or zero).",
            "options": [
              "Both Assertion (A) and Reason (R) are true and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true but Reason (R) is false.",
              "Assertion (A) is false but Reason (R) is true."
            ],
            "answerIndex": 3,
            "rubric": "(A) is false (no cancellation law for dot product!); (R) is true."
          },
          {
            "id": "q16",
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Angle Between Vectors",
            "question": "If a⃗ = î + ĵ − k̂ and b⃗ = î − ĵ + k̂, find the cosine of the angle between them and the angle between (a⃗ + b⃗) and (a⃗ − b⃗).",
            "hint": "Compute dot products directly.",
            "rubric": "1M cos θ = −1/3 + 1M angle between sum & diff = π/2.",
            "modelAnswer": "a⃗ · b⃗ = 1 − 1 − 1 = −1, |a⃗| = |b⃗| = √3 ⇒ cos θ = −1/3.\nNow a⃗ + b⃗ = 2î, a⃗ − b⃗ = 2ĵ − 2k̂.\n(a⃗ + b⃗) · (a⃗ − b⃗) = 0 ⇒ angle is π/2 (90°)."
          },
          {
            "id": "q17",
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Vector Condition",
            "question": "If |a⃗ + b⃗| = 60, |a⃗ − b⃗| = 40, and |b⃗| = 46, find |a⃗|.",
            "hint": "Use the parallelogram law: |a⃗ + b⃗|² + |a⃗ − b⃗|² = 2(|a⃗|² + |b⃗|²).",
            "rubric": "1M parallelogram identity + 1M solving |a⃗| = 22.",
            "modelAnswer": "|a⃗ + b⃗|² + |a⃗ − b⃗|² = 2(|a⃗|² + |b⃗|²)\n⇒ 3600 + 1600 = 2(|a⃗|² + 2116)\n⇒ 5200 = 2|a⃗|² + 4232\n⇒ 2|a⃗|² = 968 ⇒ |a⃗|² = 484 ⇒ |a⃗| = 22."
          },
          {
            "id": "q18",
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Position Vector Midpoint",
            "question": "Find the area of a parallelogram whose diagonals are represented by a⃗ = 3î + ĵ − 2k̂ and b⃗ = î − 3ĵ + 4k̂.",
            "hint": "Area = (1/2) |a⃗ × b⃗| (don't forget the factor 1/2 for diagonals!).",
            "rubric": "1M cross product + 1M area 5√3 sq. units.",
            "modelAnswer": "a⃗ × b⃗ = |[[î, ĵ, k̂], [3, 1, −2], [1, −3, 4]]| = î(4 − 6) − ĵ(12 + 2) + k̂(−9 − 1) = −2î − 14ĵ − 10k̂.\n|a⃗ × b⃗| = √(4 + 196 + 100) = √300 = 10√3.\nArea = (1/2)(10√3) = 5√3 sq. units."
          },
          {
            "id": "q19",
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Collinearity via Vectors",
            "question": "Show that the points A(1, −2, −8), B(5, 0, −2), and C(11, 3, 7) are collinear, and find the ratio in which B divides AC.",
            "hint": "Show AB⃗ and BC⃗ are scalar multiples of each other.",
            "rubric": "1.5M proving collinearity + 1.5M ratio 2 : 3.",
            "modelAnswer": "AB⃗ = (4, 2, 6) = 2(2, 1, 3).\nBC⃗ = (6, 3, 9) = 3(2, 1, 3).\nSince BC⃗ = (3/2) AB⃗ and B is common, points A, B, C are collinear.\nAlso AB⃗ / BC⃗ = 2/3, so B divides AC internally in the ratio 2 : 3."
          },
          {
            "id": "q20",
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Component Decomposition",
            "question": "Express the vector a⃗ = 5î − 2ĵ + 5k̂ as the sum of two vectors such that one is parallel to b⃗ = 3î + k̂ and the other is perpendicular to b⃗.",
            "hint": "The parallel component is [(a⃗ · b⃗)/|b⃗|²] b⃗.",
            "rubric": "1.5M parallel component a⃗₁ = 6î + 2k̂ + 1.5M perpendicular component a⃗₂ = −î − 2ĵ + 3k̂.",
            "modelAnswer": "a⃗ · b⃗ = 5(3) + (−2)(0) + 5(1) = 20.\n|b⃗|² = 9 + 0 + 1 = 10.\nParallel vector a⃗₁ = [(a⃗·b⃗)/|b⃗|²] b⃗ = (20/10)(3î + k̂) = 6î + 2k̂.\nPerpendicular vector a⃗₂ = a⃗ − a⃗₁ = (5î − 2ĵ + 5k̂) − (6î + 2k̂) = −î − 2ĵ + 3k̂.\nCheck: a⃗₂ · b⃗ = −3 + 0 + 3 = 0 ✓."
          },
          {
            "id": "q21",
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Three Mutually Perpendicular Unit Vectors",
            "question": "If a⃗, b⃗, c⃗ are unit vectors such that a⃗ + b⃗ + c⃗ = 0⃗, find the value of a⃗ · b⃗ + b⃗ · c⃗ + c⃗ · a⃗. Also find |a⃗ − b⃗|.",
            "hint": "Expand |a⃗ + b⃗ + c⃗|² = 0; note symmetry gives each dot product = −1/2.",
            "rubric": "1.5M dot sum = −3/2 + 1.5M |a⃗ − b⃗| = √3.",
            "modelAnswer": "|a⃗ + b⃗ + c⃗|² = |a⃗|² + |b⃗|² + |c⃗|² + 2(a⃗·b⃗ + b⃗·c⃗ + c⃗·a⃗) = 0\n⇒ 3 + 2(a⃗·b⃗ + b⃗·c⃗ + c⃗·a⃗) = 0 ⇒ a⃗·b⃗ + b⃗·c⃗ + c⃗·a⃗ = −3/2.\nAlso from a⃗ + b⃗ = −c⃗: |a⃗|² + |b⃗|² + 2a⃗·b⃗ = |c⃗|² ⇒ 2 + 2a⃗·b⃗ = 1 ⇒ a⃗·b⃗ = −1/2.\nHence |a⃗ − b⃗|² = |a⃗|² + |b⃗|² − 2a⃗·b⃗ = 1 + 1 − 2(−1/2) = 3 ⇒ |a⃗ − b⃗| = √3."
          },
          {
            "id": "q22",
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "Direction Cosines & Vector Equation",
            "question": "The scalar product of the vector a⃗ = î + ĵ + k̂ with a unit vector along the sum of vectors b⃗ = 2î + 4ĵ − 5k̂ and c⃗ = λî + 2ĵ + 3k̂ is equal to 1.\n(i) Find the value of λ. (3M)\n(ii) Hence write the unit vector along b⃗ + c⃗ and find the angle it makes with the z-axis. (2M)",
            "hint": "Form s⃗ = b⃗ + c⃗ = (λ + 2)î + 6ĵ − 2k̂, set (a⃗ · s⃗)/|s⃗| = 1, and square both sides.",
            "rubric": "3M finding λ = 1 + 2M unit vector & angle with z-axis.",
            "modelAnswer": "(i) s⃗ = b⃗ + c⃗ = (λ + 2)î + 6ĵ − 2k̂.\nUnit vector ŝ = s⃗ / |s⃗|.\nGiven a⃗ · ŝ = 1 ⇒ a⃗ · s⃗ = |s⃗|.\n(λ + 2) + 6 − 2 = √((λ + 2)² + 36 + 4)\n⇒ λ + 6 = √(λ² + 4λ + 44).\nSquaring: λ² + 12λ + 36 = λ² + 4λ + 44\n⇒ 8λ = 8 ⇒ λ = 1.\n(Check: LHS = 7 > 0, valid!)\n\n(ii) For λ = 1, s⃗ = 3î + 6ĵ − 2k̂, |s⃗| = √(9 + 36 + 4) = 7.\nUnit vector ŝ = (3/7)î + (6/7)ĵ − (2/7)k̂.\nAngle γ with z-axis satisfies cos γ = −2/7 ⇒ γ = cos⁻¹(−2/7)."
          },
          {
            "id": "q23",
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "Vector Proof: Angle in Semicircle & Altitudes",
            "question": "(i) Using vectors, prove that the angle inscribed in a semicircle is a right angle. (2.5M)\n(ii) Using vectors, prove that sin(A − B) = sin A cos B − cos A sin B (place two unit vectors in the XY-plane at angles A and B from the positive x-axis). (2.5M)",
            "hint": "For (i), let center be origin O, endpoints be a⃗ and −a⃗, and circle point be p⃗ with |p⃗| = |a⃗|. For (ii), take cross product!",
            "rubric": "2.5M semicircle vector proof + 2.5M sin(A−B) cross-product proof.",
            "modelAnswer": "(i) Take center of circle as origin O. Let diameter endpoints have position vectors a⃗ and −a⃗, and let P be any point on the circle with position vector p⃗.\nThen |p⃗| = |a⃗| = radius r.\nVectors along the chords: AP⃗ = p⃗ − a⃗ and BP⃗ = p⃗ + a⃗.\nDot product: AP⃗ · BP⃗ = (p⃗ − a⃗) · (p⃗ + a⃗) = |p⃗|² − |a⃗|² = r² − r² = 0.\nThus AP⃗ ⊥ BP⃗, so ∠APB = 90°.\n\n(ii) Take unit vectors û = cos A î + sin A ĵ and v̂ = cos B î + sin B ĵ (assuming A ≥ B).\nAngle between û and v̂ is (A − B).\nBy definition: v̂ × û = sin(A − B) k̂.\nBy determinant: v̂ × û = |[[î, ĵ, k̂], [cos B, sin B, 0], [cos A, sin A, 0]]| = (sin A cos B − cos A sin B) k̂.\nComparing k̂ components: sin(A − B) = sin A cos B − cos A sin B."
          }
        ]
      },
      {
        "id": "maths-ch10-t3",
        "title": "Mastery / Tough — HOTS & Vector Proofs",
        "level": 3,
        "levelLabel": "Mastery / Tough",
        "durationMins": 90,
        "sourceTag": "HOTS & Competency 2026-27",
        "totalMarks": 40,
        "questions": [
          {
            "id": "q1",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Cross Product Norm",
            "question": "If |a⃗| = 10, |b⃗| = 2, and a⃗ · b⃗ = 12, then |a⃗ × b⃗| equals:",
            "options": [
              "12",
              "14",
              "16",
              "20"
            ],
            "answerIndex": 2,
            "rubric": "√(10²·2² − 12²) = √(400 − 144) = √256 = 16."
          },
          {
            "id": "q2",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Unit Vector Difference",
            "question": "If θ is the angle between two unit vectors â and b̂, then sin(θ/2) equals:",
            "options": [
              "|â − b̂|",
              "(1/2)|â − b̂|",
              "(1/2)|â + b̂|",
              "|â + b̂|"
            ],
            "answerIndex": 1,
            "rubric": "|â − b̂|² = 2 − 2cos θ = 4sin²(θ/2) ⇒ |â − b̂| = 2sin(θ/2)."
          },
          {
            "id": "q3",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Cosine Half-Angle",
            "question": "If θ is the angle between two unit vectors â and b̂, then cos(θ/2) equals:",
            "options": [
              "|â + b̂|",
              "(1/2)|â + b̂|",
              "(1/2)|â − b̂|",
              "2|â + b̂|"
            ],
            "answerIndex": 1,
            "rubric": "|â + b̂|² = 2 + 2cos θ = 4cos²(θ/2) ⇒ cos(θ/2) = (1/2)|â + b̂|."
          },
          {
            "id": "q4",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Triple Sum Unit Vectors",
            "question": "If a⃗, b⃗, c⃗ are mutually perpendicular vectors of equal magnitude m, the angle that a⃗ + b⃗ + c⃗ makes with each of them is:",
            "options": [
              "cos⁻¹(1/3)",
              "cos⁻¹(1/√3)",
              "π/4",
              "π/3"
            ],
            "answerIndex": 1,
            "rubric": "(a⃗+b⃗+c⃗)·a⃗ = m²; |a⃗+b⃗+c⃗| = m√3 ⇒ cos θ = 1/√3."
          },
          {
            "id": "q5",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Orthogonal Condition",
            "question": "If a⃗, b⃗, c⃗ are non-zero vectors such that a⃗ · b⃗ = a⃗ · c⃗ and a⃗ × b⃗ = a⃗ × c⃗, then:",
            "options": [
              "b⃗ ⊥ c⃗",
              "b⃗ = c⃗",
              "b⃗ = −c⃗",
              "b⃗ ∥ a⃗"
            ],
            "answerIndex": 1,
            "rubric": "b⃗ − c⃗ cannot be simultaneously perpendicular and parallel to a⃗ ≠ 0⃗ unless b⃗ − c⃗ = 0⃗ ⇒ b⃗ = c⃗!"
          },
          {
            "id": "q6",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Vector Sum of 3 Unit Vectors",
            "question": "The minimum value of |a⃗ + b⃗ + c⃗|² for three unit vectors a⃗, b⃗, c⃗ is:",
            "options": [
              "−3",
              "0",
              "1",
              "3"
            ],
            "answerIndex": 1,
            "rubric": "Norm squared is always ≥ 0; attained when they form an equilateral triangle (120° apart)."
          },
          {
            "id": "q7",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Cross Product with Sum",
            "question": "For any three vectors a⃗, b⃗, c⃗, the value of a⃗×(b⃗+c⃗) + b⃗×(c⃗+a⃗) + c⃗×(a⃗+b⃗) is:",
            "options": [
              "a⃗×b⃗ + b⃗×c⃗ + c⃗×a⃗",
              "0⃗",
              "2(a⃗×b⃗)",
              "a⃗ + b⃗ + c⃗"
            ],
            "answerIndex": 1,
            "rubric": "All pairs cancel: (a⃗×b⃗ + b⃗×a⃗) + (b⃗×c⃗ + c⃗×b⃗) + (c⃗×a⃗ + a⃗×c⃗) = 0⃗."
          },
          {
            "id": "q8",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Dot Product Bound",
            "question": "For any two vectors a⃗ and b⃗ with |a⃗| = 3 and |b⃗| = 4, the minimum value of a⃗ · b⃗ is:",
            "options": [
              "0",
              "−7",
              "−12",
              "−1"
            ],
            "answerIndex": 2,
            "rubric": "−|a⃗||b⃗| = −12 (when θ = π)."
          },
          {
            "id": "q9",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Direction Cosine Angle",
            "question": "If a line makes angles 90°, 60°, and θ with the x, y, and z axes respectively (θ acute), then θ equals:",
            "options": [
              "30°",
              "45°",
              "60°",
              "90°"
            ],
            "answerIndex": 0,
            "rubric": "0 + 1/4 + cos²θ = 1 ⇒ cos θ = √3/2 ⇒ θ = 30°."
          },
          {
            "id": "q10",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Vector Equation",
            "question": "If a⃗ × b⃗ = c⃗ × d⃗ and a⃗ × c⃗ = b⃗ × d⃗, then (a⃗ − d⃗) is parallel to:",
            "options": [
              "b⃗ + c⃗",
              "b⃗ − c⃗",
              "b⃗ × c⃗",
              "a⃗ + d⃗"
            ],
            "answerIndex": 1,
            "rubric": "Subtracting gives (a⃗ − d⃗) × (b⃗ − c⃗) = 0⃗."
          },
          {
            "id": "q11",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Dot Product Identity",
            "question": "If |a⃗| = |b⃗| = 1 and a⃗ ⊥ b⃗, then |3a⃗ + 4b⃗| equals:",
            "options": [
              "7",
              "5",
              "1",
              "25"
            ],
            "answerIndex": 1,
            "rubric": "√(9|a⃗|² + 16|b⃗|²) = √(9 + 16) = 5."
          },
          {
            "id": "q12",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Projection Sum",
            "question": "For any vector a⃗ = xî + yĵ + zk̂, (a⃗·î)î + (a⃗·ĵ)ĵ + (a⃗·k̂)k̂ equals:",
            "options": [
              "0⃗",
              "a⃗",
              "3a⃗",
              "|a⃗|²"
            ],
            "answerIndex": 1,
            "rubric": "xî + yĵ + zk̂ = a⃗."
          },
          {
            "id": "q13",
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Assertion-Reason",
            "question": "Assertion (A): If a⃗ = 2î + ĵ + k̂ and b⃗ = î − ĵ + k̂, then |a⃗ × b⃗| = √14.\nReason (R): a⃗ × b⃗ = 2î − ĵ − 3k̂, whose magnitude is √(4 + 1 + 9) = √14.",
            "options": [
              "Both Assertion (A) and Reason (R) are true and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true but Reason (R) is false.",
              "Assertion (A) is false but Reason (R) is true."
            ],
            "answerIndex": 0,
            "rubric": "a⃗ × b⃗ = |[[î, ĵ, k̂], [2, 1, 1], [1, −1, 1]]| = 2î − ĵ − 3k̂, |a⃗ × b⃗| = √14. Both true and (R) explains (A)."
          },
          {
            "id": "q14",
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Assertion-Reason",
            "question": "Assertion (A): If two vectors a⃗ and b⃗ satisfy a⃗ × b⃗ = 0⃗ and a⃗ · b⃗ = 0, then at least one of a⃗ or b⃗ is the zero vector.\nReason (R): If both were non-zero, they could not have both sin θ = 0 and cos θ = 0 simultaneously.",
            "options": [
              "Both Assertion (A) and Reason (R) are true and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true but Reason (R) is false.",
              "Assertion (A) is false but Reason (R) is true."
            ],
            "answerIndex": 0,
            "rubric": "Both true and (R) directly proves (A)."
          },
          {
            "id": "q15",
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Assertion-Reason",
            "question": "Assertion (A): The area of a triangle with adjacent sides a⃗ and b⃗ is |a⃗ × b⃗|.\nReason (R): The area of a parallelogram with adjacent sides a⃗ and b⃗ is |a⃗ × b⃗|.",
            "options": [
              "Both Assertion (A) and Reason (R) are true and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true but Reason (R) is false.",
              "Assertion (A) is false but Reason (R) is true."
            ],
            "answerIndex": 3,
            "rubric": "Area of triangle is HALF of |a⃗ × b⃗|. So (A) is false and (R) is true."
          },
          {
            "id": "q16",
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Dot & Cross Simultaneous",
            "question": "If a⃗ = î + ĵ + k̂ and b⃗ = ĵ − k̂, find a vector c⃗ such that a⃗ × c⃗ = b⃗ and a⃗ · c⃗ = 3.",
            "hint": "Let c⃗ = xî + yĵ + zk̂; solve the linear equations from both conditions.",
            "rubric": "1M setting up equations + 1M exact vector c⃗ = (5î + 2ĵ + 2k̂)/3.",
            "modelAnswer": "a⃗ × c⃗ = (z − y)î + (x − z)ĵ + (y − x)k̂ = 0î + 1ĵ − 1k̂.\nThus z = y, x − z = 1 ⇒ x = y + 1.\nAlso a⃗ · c⃗ = x + y + z = 3 ⇒ (y + 1) + y + y = 3 ⇒ 3y = 2 ⇒ y = 2/3.\nSo z = 2/3, x = 5/3.\nHence c⃗ = (5/3)î + (2/3)ĵ + (2/3)k̂."
          },
          {
            "id": "q17",
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Vector Inequality",
            "question": "Using dot product, prove the Cauchy-Schwarz inequality: |a⃗ · b⃗| ≤ |a⃗||b⃗|, and state when equality holds.",
            "hint": "Use a⃗ · b⃗ = |a⃗||b⃗| cos θ and |cos θ| ≤ 1.",
            "rubric": "1M proof + 1M equality condition (collinear or one is zero).",
            "modelAnswer": "If a⃗ = 0⃗ or b⃗ = 0⃗, both sides are 0.\nOtherwise, a⃗ · b⃗ = |a⃗||b⃗| cos θ ⇒ |a⃗ · b⃗| = |a⃗||b⃗| |cos θ| ≤ |a⃗||b⃗| (since |cos θ| ≤ 1).\nEquality holds iff |cos θ| = 1 (i.e., θ = 0 or π, so a⃗ and b⃗ are collinear) or one of the vectors is 0⃗."
          },
          {
            "id": "q18",
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Direction Cosines Proof",
            "question": "If a vector r⃗ makes angles α, β, γ with the positive x, y, z axes respectively, prove that sin²α + sin²β + sin²γ = 2.",
            "hint": "Start from cos²α + cos²β + cos²γ = 1 and substitute cos²θ = 1 − sin²θ.",
            "rubric": "1M identity + 1M exact rearrangement to 2.",
            "modelAnswer": "We know cos²α + cos²β + cos²γ = 1.\n⇒ (1 − sin²α) + (1 − sin²β) + (1 − sin²γ) = 1\n⇒ 3 − (sin²α + sin²β + sin²γ) = 1\n⇒ sin²α + sin²β + sin²γ = 2."
          },
          {
            "id": "q19",
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Angle of Sum & Cross Norm",
            "question": "If a⃗, b⃗, c⃗ are three mutually perpendicular vectors of equal magnitude, prove that a⃗ + b⃗ + c⃗ is equally inclined to a⃗, b⃗, and c⃗.",
            "hint": "Compute |a⃗ + b⃗ + c⃗| and the dot product with each vector.",
            "rubric": "1.5M magnitude √3|a⃗| + 1.5M showing all three cosines equal 1/√3.",
            "modelAnswer": "Let |a⃗| = |b⃗| = |c⃗| = k > 0 and a⃗·b⃗ = b⃗·c⃗ = c⃗·a⃗ = 0.\n|a⃗ + b⃗ + c⃗|² = |a⃗|² + |b⃗|² + |c⃗|² + 0 = 3k² ⇒ |a⃗ + b⃗ + c⃗| = k√3.\nIf θ₁, θ₂, θ₃ are angles with a⃗, b⃗, c⃗:\ncos θ₁ = [(a⃗ + b⃗ + c⃗)·a⃗] / [k√3 · k] = k²/(k²√3) = 1/√3.\nSimilarly cos θ₂ = 1/√3 and cos θ₃ = 1/√3.\nHence θ₁ = θ₂ = θ₃ = cos⁻¹(1/√3)."
          },
          {
            "id": "q20",
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Cross Product Area Proof",
            "question": "Let A, B, C have position vectors a⃗, b⃗, c⃗. Prove that the area of triangle ABC is (1/2)|a⃗ × b⃗ + b⃗ × c⃗ + c⃗ × a⃗|.",
            "hint": "Compute AB⃗ × AC⃗ = (b⃗ − a⃗) × (c⃗ − a⃗) and expand carefully.",
            "rubric": "2M cross product expansion + 1M area formula & collinearity remark.",
            "modelAnswer": "AB⃗ = b⃗ − a⃗, AC⃗ = c⃗ − a⃗.\nAB⃗ × AC⃗ = (b⃗ − a⃗) × (c⃗ − a⃗) = b⃗×c⃗ − b⃗×a⃗ − a⃗×c⃗ + a⃗×a⃗\n= b⃗×c⃗ + a⃗×b⃗ + c⃗×a⃗ + 0⃗ = a⃗×b⃗ + b⃗×c⃗ + c⃗×a⃗.\nTherefore Area(△ABC) = (1/2)|AB⃗ × AC⃗| = (1/2)|a⃗×b⃗ + b⃗×c⃗ + c⃗×a⃗|."
          },
          {
            "id": "q21",
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Centroid & Vector Sum",
            "question": "In a triangle ABC, prove using vectors that the line joining the midpoints of two sides AB and AC is parallel to the third side BC and half its length.",
            "hint": "Let D = (a⃗+b⃗)/2 and E = (a⃗+c⃗)/2; compute DE⃗.",
            "rubric": "1.5M DE⃗ = (c⃗ − b⃗)/2 = (1/2)BC⃗ + 1.5M concluding parallel & half length.",
            "modelAnswer": "Let position vectors of A, B, C be a⃗, b⃗, c⃗.\nMidpoint D of AB: d⃗ = (a⃗ + b⃗)/2.\nMidpoint E of AC: e⃗ = (a⃗ + c⃗)/2.\nDE⃗ = e⃗ − d⃗ = (a⃗ + c⃗)/2 − (a⃗ + b⃗)/2 = (c⃗ − b⃗)/2 = (1/2) BC⃗.\nHence DE⃗ ∥ BC⃗ and |DE⃗| = (1/2)|BC⃗|."
          },
          {
            "id": "q22",
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "Vector Algebra: Two Simultaneous Equations",
            "question": "Three vectors a⃗, b⃗, c⃗ satisfy the condition a⃗ + b⃗ + c⃗ = 0⃗. Prove that a⃗ × b⃗ = b⃗ × c⃗ = c⃗ × a⃗. Using this result, explain the Law of Sines (a/sin A = b/sin B = c/sin C) for any triangle ABC.",
            "hint": "Take cross product of a⃗ + b⃗ + c⃗ = 0⃗ with a⃗, then with b⃗. Then take magnitudes!",
            "rubric": "2.5M proving a⃗×b⃗ = b⃗×c⃗ = c⃗×a⃗ + 2.5M deriving Law of Sines with exterior/interior angle check.",
            "modelAnswer": "Given a⃗ + b⃗ + c⃗ = 0⃗.\nTake cross product with a⃗ on left: a⃗×a⃗ + a⃗×b⃗ + a⃗×c⃗ = 0⃗ ⇒ a⃗×b⃗ = −(a⃗×c⃗) = c⃗×a⃗.\nTake cross product with b⃗ on left: b⃗×a⃗ + b⃗×b⃗ + b⃗×c⃗ = 0⃗ ⇒ b⃗×c⃗ = −(b⃗×a⃗) = a⃗×b⃗.\nHence a⃗ × b⃗ = b⃗ × c⃗ = c⃗ × a⃗.\n\nLaw of Sines: In △ABC, let a⃗ = BC⃗, b⃗ = CA⃗, c⃗ = AB⃗. Then a⃗ + b⃗ + c⃗ = 0⃗.\nTaking magnitudes: |a⃗ × b⃗| = |b⃗ × c⃗| = |c⃗ × a⃗|\n⇒ ab sin(π − C) = bc sin(π − A) = ca sin(π − B)\n⇒ ab sin C = bc sin A = ca sin B.\nDividing throughout by abc:\nsin C / c = sin A / a = sin B / b ⇒ a/sin A = b/sin B = c/sin C."
          },
          {
            "id": "q23",
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "Finding Unknown Vector with Cross & Dot",
            "question": "If a⃗ = 2î + 2ĵ + 3k̂, b⃗ = −î + 2ĵ + k̂, and c⃗ = 3î + ĵ are such that a⃗ + λb⃗ is perpendicular to c⃗:\n(i) Find the value of λ. (2M)\n(ii) Compute a unit vector perpendicular to both (a⃗ + λb⃗) and c⃗. (3M)",
            "hint": "Use (a⃗ + λb⃗) · c⃗ = 0 to solve for λ, then take cross product.",
            "rubric": "2M finding λ = 8 + 2M cross product + 1M unit vector.",
            "modelAnswer": "(i) a⃗ + λb⃗ = (2 − λ)î + (2 + 2λ)ĵ + (3 + λ)k̂.\nPerpendicular to c⃗ = 3î + ĵ + 0k̂:\n3(2 − λ) + 1(2 + 2λ) + 0 = 0\n⇒ 6 − 3λ + 2 + 2λ = 0 ⇒ 8 − λ = 0 ⇒ λ = 8.\n\n(ii) For λ = 8, v⃗ = a⃗ + 8b⃗ = −6î + 18ĵ + 11k̂.\nv⃗ × c⃗ = |[[î, ĵ, k̂], [−6, 18, 11], [3, 1, 0]]|\n= î(0 − 11) − ĵ(0 − 33) + k̂(−6 − 54) = −11î + 33ĵ − 60k̂.\n|v⃗ × c⃗| = √(121 + 1089 + 3600) = √4810.\nUnit vector = ±(−11î + 33ĵ − 60k̂) / √4810."
          }
        ]
      }
    ]
  },
  {
    "id": "maths-ch11",
    "number": 11,
    "name": "Three Dimensional Geometry",
    "unit": "Unit IV: Vectors and 3D Geometry",
    "book": "NCERT Part II",
    "weightage": 8,
    "keyTopics": [
      "Direction Cosines & Direction Ratios of a Line",
      "Cartesian & Vector Equations of a Line",
      "Angle Between Two Lines & Perpendicularity",
      "Shortest Distance Between Skew & Parallel Lines"
    ],
    "deletedTopics": [
      "Planes completely (equation of a plane, angle between two planes, angle between line and plane, distance of a point from a plane, coplanarity via plane equation)"
    ],
    "tests": [
      {
        "id": "maths-ch11-t1",
        "title": "Foundation — Direction Cosines & Line Equations",
        "level": 1,
        "levelLabel": "Foundation",
        "durationMins": 60,
        "sourceTag": "NCERT Direct & Core (2026-27)",
        "totalMarks": 40,
        "questions": [
          {
            "id": "q1",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "DCs of x-axis",
            "question": "The direction cosines of the x-axis are:",
            "options": [
              "1, 1, 1",
              "1, 0, 0",
              "0, 1, 0",
              "0, 0, 1"
            ],
            "answerIndex": 1,
            "rubric": "x-axis makes angles 0°, 90°, 90° with x, y, z axes ⇒ (1, 0, 0)."
          },
          {
            "id": "q2",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "DCs from Angles",
            "question": "If a line makes angles 90°, 135°, 45° with the x, y, z axes respectively, its direction cosines are:",
            "options": [
              "0, −1/√2, 1/√2",
              "0, 1/√2, 1/√2",
              "1, −1/√2, 1/√2",
              "0, −1/2, 1/2"
            ],
            "answerIndex": 0,
            "rubric": "cos 90° = 0, cos 135° = −1/√2, cos 45° = 1/√2."
          },
          {
            "id": "q3",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "DRs Joining Two Points",
            "question": "The direction ratios of the line joining A(2, −1, 3) and B(4, 3, 1) are:",
            "options": [
              "2, 4, −2",
              "6, 2, 4",
              "−2, 4, 2",
              "1, 1, 2"
            ],
            "answerIndex": 0,
            "rubric": "(4−2, 3−(−1), 1−3) = (2, 4, −2) (proportional to 1, 2, −1)."
          },
          {
            "id": "q4",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Cartesian Form of Line",
            "question": "The Cartesian equation of a line passing through (1, −2, 3) with direction ratios 2, −3, 4 is:",
            "options": [
              "(x−1)/2 = (y+2)/(−3) = (z−3)/4",
              "(x+1)/2 = (y−2)/(−3) = (z+3)/4",
              "(x−2)/1 = (y+3)/(−2) = (z−4)/3",
              "x/2 = y/(−3) = z/4"
            ],
            "answerIndex": 0,
            "rubric": "(x − x₁)/a = (y − y₁)/b = (z − z₁)/c."
          },
          {
            "id": "q5",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Vector Form of Line",
            "question": "A line passes through (5, 2, −4) and is parallel to 3î + 2ĵ − 8k̂. Its vector equation is:",
            "options": [
              "r⃗ = (3î+2ĵ−8k̂) + λ(5î+2ĵ−4k̂)",
              "r⃗ = (5î+2ĵ−4k̂) + λ(3î+2ĵ−8k̂)",
              "r⃗ = (5î+2ĵ−4k̂) · (3î+2ĵ−8k̂)",
              "r⃗ = λ(3î+2ĵ−8k̂)"
            ],
            "answerIndex": 1,
            "rubric": "r⃗ = a⃗ + λb⃗ where a⃗ is the point and b⃗ is the parallel direction vector."
          },
          {
            "id": "q6",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Perpendicular Lines",
            "question": "Two lines with direction ratios (a₁, b₁, c₁) and (a₂, b₂, c₂) are perpendicular if:",
            "options": [
              "a₁/a₂ = b₁/b₂ = c₁/c₂",
              "a₁a₂ + b₁b₂ + c₁c₂ = 0",
              "a₁ + a₂ = b₁ + b₂",
              "a₁a₂ + b₁b₂ + c₁c₂ = 1"
            ],
            "answerIndex": 1,
            "rubric": "Dot product of direction vectors equals 0."
          },
          {
            "id": "q7",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Parallel Lines",
            "question": "The lines with direction ratios (2, 3, 6) and (4, 6, 12) are:",
            "options": [
              "Perpendicular",
              "Parallel",
              "Skew",
              "Intersecting at origin only"
            ],
            "answerIndex": 1,
            "rubric": "2/4 = 3/6 = 6/12 = 1/2 ⇒ parallel."
          },
          {
            "id": "q8",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Distance from Origin",
            "question": "The distance of the point (3, 4, 12) from the origin is:",
            "options": [
              "13",
              "19",
              "√169 = 12",
              "5"
            ],
            "answerIndex": 0,
            "rubric": "√(9 + 16 + 144) = √169 = 13."
          },
          {
            "id": "q9",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "DCs of y-axis",
            "question": "The angle between the y-axis and the line x/1 = y/0 = z/0 is:",
            "options": [
              "0°",
              "45°",
              "60°",
              "90°"
            ],
            "answerIndex": 3,
            "rubric": "DRs (0,1,0) · (1,0,0) = 0 ⇒ 90°."
          },
          {
            "id": "q10",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Angle Formula",
            "question": "The cosine of the acute angle between lines with DCs (l₁, m₁, n₁) and (l₂, m₂, n₂) is:",
            "options": [
              "l₁l₂ + m₁m₂ + n₁n₂",
              "|l₁l₂ + m₁m₂ + n₁n₂|",
              "√(l₁l₂ + m₁m₂ + n₁n₂)",
              "1 − (l₁l₂ + m₁m₂ + n₁n₂)"
            ],
            "answerIndex": 1,
            "rubric": "Absolute value ensures acute angle θ ∈ [0, π/2]."
          },
          {
            "id": "q11",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Standard Form Conversion",
            "question": "For the line (x − 1)/2 = (2 − y)/3 = (z + 4)/5, the direction ratios are:",
            "options": [
              "2, 3, 5",
              "2, −3, 5",
              "−2, 3, 5",
              "1, −2, −4"
            ],
            "answerIndex": 1,
            "rubric": "Rewrite (2 − y)/3 = (y − 2)/(−3). So DRs are (2, −3, 5)."
          },
          {
            "id": "q12",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Skew Lines Definition",
            "question": "Two lines in 3D space that are neither parallel nor intersecting are called:",
            "options": [
              "Coincident lines",
              "Coplanar lines",
              "Skew lines",
              "Concurrent lines"
            ],
            "answerIndex": 2,
            "rubric": "By definition, skew lines are non-parallel, non-intersecting lines in different planes."
          },
          {
            "id": "q13",
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Assertion-Reason",
            "question": "Assertion (A): A line in 3D space can have infinitely many sets of direction ratios, but only two sets of direction cosines.\nReason (R): Direction ratios can be scaled by any non-zero real k, whereas direction cosines satisfy l² + m² + n² = 1.",
            "options": [
              "Both Assertion (A) and Reason (R) are true and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true but Reason (R) is false.",
              "Assertion (A) is false but Reason (R) is true."
            ],
            "answerIndex": 0,
            "rubric": "Both true and (R) directly explains (A)."
          },
          {
            "id": "q14",
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Assertion-Reason",
            "question": "Assertion (A): The shortest distance between two intersecting lines is 0.\nReason (R): Two skew lines always have a strictly positive shortest distance.",
            "options": [
              "Both Assertion (A) and Reason (R) are true and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true but Reason (R) is false.",
              "Assertion (A) is false but Reason (R) is true."
            ],
            "answerIndex": 1,
            "rubric": "Both statements are true, but (R) does not explain (A) (it's about skew lines)."
          },
          {
            "id": "q15",
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Assertion-Reason",
            "question": "Assertion (A): There exists a line making angles 45°, 45°, and 45° with the three coordinate axes.\nReason (R): For any line, cos²α + cos²β + cos²γ = 1.",
            "options": [
              "Both Assertion (A) and Reason (R) are true and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true but Reason (R) is false.",
              "Assertion (A) is false but Reason (R) is true."
            ],
            "answerIndex": 3,
            "rubric": "cos²45° + cos²45° + cos²45° = 3/2 ≠ 1. So (A) is false and (R) is true."
          },
          {
            "id": "q16",
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "DCs of Line Joining Points",
            "question": "Find the direction cosines of the line passing through the points (−2, 4, −5) and (1, 2, 3).",
            "hint": "First find DRs (x₂−x₁, y₂−y₁, z₂−z₁), then divide by magnitude.",
            "rubric": "1M DRs (3, −2, 8) + 1M DCs divided by √77.",
            "modelAnswer": "DRs = (1 − (−2), 2 − 4, 3 − (−5)) = (3, −2, 8).\nMagnitude = √(9 + 4 + 64) = √77.\nDirection cosines: 3/√77, −2/√77, 8/√77."
          },
          {
            "id": "q17",
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Angle Between Two Lines",
            "question": "Find the angle between the pair of lines:\n(x − 2)/2 = (y − 1)/5 = (z + 3)/(−3) and (x + 2)/(−1) = (y − 4)/8 = (z − 5)/4.",
            "hint": "Use cos θ = |b⃗₁ · b⃗₂| / (|b⃗₁||b⃗₂|).",
            "rubric": "1M dot product & norms + 1M θ = cos⁻¹(26/(9√38)).",
            "modelAnswer": "b⃗₁ = 2î + 5ĵ − 3k̂, b⃗₂ = −î + 8ĵ + 4k̂.\nb⃗₁ · b⃗₂ = −2 + 40 − 12 = 26.\n|b⃗₁| = √(4 + 25 + 9) = √38.\n|b⃗₂| = √(1 + 64 + 16) = √81 = 9.\ncos θ = 26 / (9√38) ⇒ θ = cos⁻¹(26 / (9√38))."
          },
          {
            "id": "q18",
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Cartesian to Vector Form",
            "question": "Convert the Cartesian line (x + 3)/2 = (y − 5)/4 = (z + 6)/2 into vector form.",
            "hint": "Read off the point (−3, 5, −6) and direction vector (2, 4, 2).",
            "rubric": "1M identifying point & direction + 1M vector equation.",
            "modelAnswer": "Point on line: (−3, 5, −6) ⇒ a⃗ = −3î + 5ĵ − 6k̂.\nDirection vector: b⃗ = 2î + 4ĵ + 2k̂ (or î + 2ĵ + k̂).\nVector equation: r⃗ = (−3î + 5ĵ − 6k̂) + λ(î + 2ĵ + k̂), λ ∈ ℝ."
          },
          {
            "id": "q19",
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Value of p for Perpendicular Lines",
            "question": "Find the value of p so that the lines (1 − x)/3 = (7y − 14)/(2p) = (z − 3)/2 and (7 − 7x)/(3p) = (y − 5)/1 = (6 − z)/5 are at right angles.",
            "hint": "Convert both lines STRICTLY to standard form (x−x₁)/a = (y−y₁)/b = (z−z₁)/c first!",
            "rubric": "1.5M converting both lines to standard form + 1.5M dot product = 0 ⇒ p = 70/11.",
            "modelAnswer": "Line 1: (x − 1)/(−3) = (y − 2)/(2p/7) = (z − 3)/2 ⇒ DRs: (−3, 2p/7, 2).\nLine 2: (x − 1)/(−3p/7) = (y − 5)/1 = (z − 6)/(−5) ⇒ DRs: (−3p/7, 1, −5).\nPerpendicular condition: a₁a₂ + b₁b₂ + c₁c₂ = 0\n⇒ (−3)(−3p/7) + (2p/7)(1) + (2)(−5) = 0\n⇒ 9p/7 + 2p/7 = 10 ⇒ 11p/7 = 10 ⇒ p = 70/11."
          },
          {
            "id": "q20",
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Collinearity of 3 Points via DCs",
            "question": "Show that the points A(2, 3, 4), B(−1, −2, 1), and C(5, 8, 7) are collinear using direction ratios.",
            "hint": "Compare DRs of AB and BC.",
            "rubric": "1.5M DRs of AB & BC + 1.5M proportionality & common point conclusion.",
            "modelAnswer": "DRs of AB = (−1−2, −2−3, 1−4) = (−3, −5, −3).\nDRs of BC = (5−(−1), 8−(−2), 7−1) = (6, 10, 6) = −2(−3, −5, −3).\nSince DRs of AB and BC are proportional and B is a common point, A, B, and C are collinear."
          },
          {
            "id": "q21",
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Distance Between Parallel Lines",
            "question": "Find the shortest distance between the parallel lines:\nr⃗ = (î + 2ĵ − 4k̂) + λ(2î + 3ĵ + 6k̂) and r⃗ = (3î + 3ĵ − 5k̂) + μ(2î + 3ĵ + 6k̂).",
            "hint": "Use d = |b⃗ × (a⃗₂ − a⃗₁)| / |b⃗|.",
            "rubric": "1M formula & a⃗₂ − a⃗₁ + 1.5M cross product + 0.5M distance √293/7.",
            "modelAnswer": "a⃗₁ = î + 2ĵ − 4k̂, a⃗₂ = 3î + 3ĵ − 5k̂, b⃗ = 2î + 3ĵ + 6k̂.\na⃗₂ − a⃗₁ = 2î + ĵ − k̂.\nb⃗ × (a⃗₂ − a⃗₁) = |[[î, ĵ, k̂], [2, 3, 6], [2, 1, −1]]| = î(−3−6) − ĵ(−2−12) + k̂(2−6) = −9î + 14ĵ − 4k̂.\n|b⃗ × (a⃗₂ − a⃗₁)| = √(81 + 196 + 16) = √293.\n|b⃗| = √(4 + 9 + 36) = 7.\nShortest distance = √293 / 7 units."
          },
          {
            "id": "q22",
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "Shortest Distance Between Skew Lines",
            "question": "Find the shortest distance between the lines:\nr⃗ = (î + 2ĵ + k̂) + λ(î − ĵ + k̂) and\nr⃗ = (2î − ĵ − k̂) + μ(2î + ĵ + 2k̂).",
            "hint": "Use d = |(a⃗₂ − a⃗₁) · (b⃗₁ × b⃗₂)| / |b⃗₁ × b⃗₂|.",
            "rubric": "1M identifying vectors & a⃗₂ − a⃗₁ + 2M b⃗₁ × b⃗₂ & its norm + 1M dot product + 1M final distance 3√2/2 (or 3/√2).",
            "modelAnswer": "a⃗₁ = î + 2ĵ + k̂, b⃗₁ = î − ĵ + k̂.\na⃗₂ = 2î − ĵ − k̂, b⃗₂ = 2î + ĵ + 2k̂.\na⃗₂ − a⃗₁ = î − 3ĵ − 2k̂.\nb⃗₁ × b⃗₂ = |[[î, ĵ, k̂], [1, −1, 1], [2, 1, 2]]| = î(−2−1) − ĵ(2−2) + k̂(1+2) = −3î + 0ĵ + 3k̂.\n|b⃗₁ × b⃗₂| = √(9 + 0 + 9) = 3√2.\n(a⃗₂ − a⃗₁) · (b⃗₁ × b⃗₂) = 1(−3) + (−3)(0) + (−2)(3) = −9.\nShortest distance d = |−9| / (3√2) = 3/√2 = 3√2/2 units."
          },
          {
            "id": "q23",
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "Foot of Perpendicular from Point to Line",
            "question": "Find the coordinates of the foot of the perpendicular drawn from the point P(0, 2, 3) to the line (x + 3)/5 = (y − 1)/2 = (z + 4)/3. Also find the perpendicular distance from P to the line.",
            "hint": "Take a general point M(5λ−3, 2λ+1, 3λ−4) on the line, set PM⃗ · b⃗ = 0 to find λ.",
            "rubric": "1.5M general point & PM⃗ + 1.5M solving λ = 1 + 1M foot (2, 3, −1) + 1M distance √21.",
            "modelAnswer": "General point M on the line: (5λ − 3, 2λ + 1, 3λ − 4).\nDRs of PM: (5λ − 3, 2λ − 1, 3λ − 7).\nDirection vector of line: b⃗ = (5, 2, 3).\nSince PM ⊥ line:\n5(5λ − 3) + 2(2λ − 1) + 3(3λ − 7) = 0\n⇒ 25λ − 15 + 4λ − 2 + 9λ − 21 = 0\n⇒ 38λ = 38 ⇒ λ = 1.\nFoot of perpendicular M = (5(1)−3, 2(1)+1, 3(1)−4) = (2, 3, −1).\nPerpendicular distance PM = √[(2−0)² + (3−2)² + (−1−3)²] = √(4 + 1 + 16) = √21 units."
          }
        ]
      },
      {
        "id": "maths-ch11-t2",
        "title": "Board Standard — Exemplar & Intersection/SD",
        "level": 2,
        "levelLabel": "Board Standard",
        "durationMins": 75,
        "sourceTag": "Exemplar & Sample Paper 2026-27",
        "totalMarks": 40,
        "questions": [
          {
            "id": "q1",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "DCs Check",
            "question": "If a line has direction ratios −18, 12, −4, then its direction cosines are:",
            "options": [
              "−9/11, 6/11, −2/11",
              "−18/11, 12/11, −4/11",
              "9/11, 6/11, 2/11",
              "−9/22, 6/22, −2/22"
            ],
            "answerIndex": 0,
            "rubric": "Simplify DRs to (−9, 6, −2); norm = √(81+36+4) = √121 = 11."
          },
          {
            "id": "q2",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Line Parallel to z-axis",
            "question": "The direction cosines of a line parallel to the z-axis are:",
            "options": [
              "1, 0, 0",
              "0, 1, 0",
              "0, 0, 1",
              "1, 1, 0"
            ],
            "answerIndex": 2,
            "rubric": "Same direction as z-axis: (0, 0, 1) (or (0, 0, −1))."
          },
          {
            "id": "q3",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Perpendicular Condition",
            "question": "The lines x/1 = y/2 = z/3 and x/k = y/(−2) = z/1 are perpendicular. Then k equals:",
            "options": [
              "1",
              "−1",
              "−7",
              "7"
            ],
            "answerIndex": 0,
            "rubric": "1(k) + 2(−2) + 3(1) = 0 ⇒ k − 1 = 0 ⇒ k = 1."
          },
          {
            "id": "q4",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Distance to y-axis",
            "question": "The perpendicular distance of the point (3, 4, 5) from the y-axis is:",
            "options": [
              "3",
              "4",
              "√34",
              "√41"
            ],
            "answerIndex": 2,
            "rubric": "Foot on y-axis is (0, 4, 0). Distance = √(3² + 0² + 5²) = √34."
          },
          {
            "id": "q5",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Skew Lines SD Formula",
            "question": "The shortest distance between x/1 = y/0 = z/0 and (x−1)/0 = (y−1)/1 = z/0 is:",
            "options": [
              "0",
              "1",
              "√2",
              "2"
            ],
            "answerIndex": 0,
            "rubric": "Line 1 is the x-axis (y = 0, z = 0) and Line 2 passes through (1, 1, 0) along the y-axis direction (1, 1 + μ, 0). They intersect at (1, 0, 0), so shortest distance = 0."
          },
          {
            "id": "q6",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Angle Between Lines",
            "question": "The angle between r⃗ = (î+ĵ) + λ(î+ĵ+k̂) and r⃗ = 2k̂ + μ(î−ĵ) is:",
            "options": [
              "0°",
              "45°",
              "60°",
              "90°"
            ],
            "answerIndex": 3,
            "rubric": "(1)(1) + (1)(−1) + (1)(0) = 0 ⇒ 90°."
          },
          {
            "id": "q7",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Line Through Origin",
            "question": "The vector equation of the line passing through the origin and (5, −2, 3) is:",
            "options": [
              "r⃗ = λ(5î − 2ĵ + 3k̂)",
              "r⃗ = (5î − 2ĵ + 3k̂) + λî",
              "r⃗ = 5î − 2ĵ + 3k̂",
              "r⃗ = λ(5î + 2ĵ + 3k̂)"
            ],
            "answerIndex": 0,
            "rubric": "a⃗ = 0⃗, b⃗ = 5î − 2ĵ + 3k̂."
          },
          {
            "id": "q8",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Distance from xz-plane? No, x-axis",
            "question": "The perpendicular distance of P(2, 3, 6) from the z-axis is:",
            "options": [
              "6",
              "√13",
              "√40",
              "√45"
            ],
            "answerIndex": 1,
            "rubric": "√(x² + y²) = √(4 + 9) = √13."
          },
          {
            "id": "q9",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Parallel Lines Condition",
            "question": "Lines (x−1)/2 = (y−2)/3 = (z−3)/k and (x−4)/4 = (y−5)/6 = (z−6)/10 are parallel if k =",
            "options": [
              "3",
              "5",
              "6",
              "10"
            ],
            "answerIndex": 1,
            "rubric": "2/4 = 3/6 = k/10 ⇒ k = 5."
          },
          {
            "id": "q10",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Point Check on Line",
            "question": "Which point lies on the line (x − 2)/3 = (y + 1)/4 = (z − 2)/12?",
            "options": [
              "(2, 1, 2)",
              "(5, 3, 14)",
              "(−1, 3, 10)",
              "(0, 0, 0)"
            ],
            "answerIndex": 1,
            "rubric": "At (5, 3, 14): 3/3 = 4/4 = 12/12 = 1 ✓."
          },
          {
            "id": "q11",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Direction Cosines Sum",
            "question": "If α, β, γ are the direction angles of a line, then cos 2α + cos 2β + cos 2γ equals:",
            "options": [
              "−1",
              "1",
              "0",
              "2"
            ],
            "answerIndex": 0,
            "rubric": "2(cos²α + cos²β + cos²γ) − 3 = 2(1) − 3 = −1."
          },
          {
            "id": "q12",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Midpoint on Line",
            "question": "The midpoint of A(2, 3, 4) and B(4, 1, −2) is:",
            "options": [
              "(3, 2, 1)",
              "(6, 4, 2)",
              "(1, −1, −3)",
              "(3, 4, 1)"
            ],
            "answerIndex": 0,
            "rubric": "((2+4)/2, (3+1)/2, (4−2)/2) = (3, 2, 1)."
          },
          {
            "id": "q13",
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Assertion-Reason",
            "question": "Assertion (A): The lines r⃗ = (î + 2ĵ − 4k̂) + λ(2î + 3ĵ + 6k̂) and r⃗ = (3î + 3ĵ − 5k̂) + μ(4î + 6ĵ + 12k̂) are parallel.\nReason (R): The direction vector 4î + 6ĵ + 12k̂ is twice 2î + 3ĵ + 6k̂.",
            "options": [
              "Both Assertion (A) and Reason (R) are true and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true but Reason (R) is false.",
              "Assertion (A) is false but Reason (R) is true."
            ],
            "answerIndex": 0,
            "rubric": "Both true and (R) explains (A)."
          },
          {
            "id": "q14",
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Assertion-Reason",
            "question": "Assertion (A): If a line makes angle α with x-axis, β with y-axis, and γ with z-axis, then sin²α + sin²β + sin²γ = 1.\nReason (R): cos²α + cos²β + cos²γ = 1.",
            "options": [
              "Both Assertion (A) and Reason (R) are true and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true but Reason (R) is false.",
              "Assertion (A) is false but Reason (R) is true."
            ],
            "answerIndex": 3,
            "rubric": "sin²α + sin²β + sin²γ = 3 − 1 = 2, NOT 1! So (A) is false and (R) is true."
          },
          {
            "id": "q15",
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Assertion-Reason",
            "question": "Assertion (A): Two skew lines lie in two different planes and never intersect.\nReason (R): The shortest distance between two skew lines is measured along their unique common perpendicular.",
            "options": [
              "Both Assertion (A) and Reason (R) are true and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true but Reason (R) is false.",
              "Assertion (A) is false but Reason (R) is true."
            ],
            "answerIndex": 1,
            "rubric": "Both statements are true, though (R) describes how to measure the distance rather than explaining the definition."
          },
          {
            "id": "q16",
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Angle Between Two Lines",
            "question": "Find the angle between the lines r⃗ = (2î − 5ĵ + k̂) + λ(3î + 2ĵ + 6k̂) and r⃗ = (7î − 6k̂) + μ(î + 2ĵ + 2k̂).",
            "hint": "Compute |b⃗₁ · b⃗₂| / (|b⃗₁||b⃗₂|).",
            "rubric": "1M dot product 19 & magnitudes 7, 3 + 1M cos⁻¹(19/21).",
            "modelAnswer": "b⃗₁ = 3î + 2ĵ + 6k̂ ⇒ |b⃗₁| = √(9 + 4 + 36) = 7.\nb⃗₂ = î + 2ĵ + 2k̂ ⇒ |b⃗₂| = √(1 + 4 + 4) = 3.\nb⃗₁ · b⃗₂ = 3 + 4 + 12 = 19.\ncos θ = 19 / (7 × 3) = 19/21 ⇒ θ = cos⁻¹(19/21)."
          },
          {
            "id": "q17",
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Line Through Two Points",
            "question": "Find both the vector and Cartesian equations of the line passing through (3, −2, −5) and (3, −2, 6).",
            "hint": "Notice x and y stay constant while z changes from −5 to 6!",
            "rubric": "1M vector equation + 1M Cartesian form with 0 denominators explained.",
            "modelAnswer": "a⃗ = 3î − 2ĵ − 5k̂, b⃗ − a⃗ = 0î + 0ĵ + 11k̂ (parallel to k̂).\nVector form: r⃗ = (3î − 2ĵ − 5k̂) + λk̂.\nCartesian form: (x − 3)/0 = (y + 2)/0 = (z + 5)/11 (i.e., x = 3, y = −2, z ∈ ℝ)."
          },
          {
            "id": "q18",
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Distance Between Parallel Lines",
            "question": "Find the distance between the parallel lines (x−1)/2 = (y−2)/3 = (z−3)/4 and (x−2)/4 = (y−3)/6 = (z−4)/8.",
            "hint": "Use the common direction vector b⃗ = (2, 3, 4) and a⃗₂ − a⃗₁ = (1, 1, 1).",
            "rubric": "1M cross product + 1M distance √6 / √29 = √(6/29).",
            "modelAnswer": "a⃗₁ = (1, 2, 3), a⃗₂ = (2, 3, 4) ⇒ a⃗₂ − a⃗₁ = (1, 1, 1).\nb⃗ = (2, 3, 4).\nb⃗ × (a⃗₂ − a⃗₁) = |[[î, ĵ, k̂], [2, 3, 4], [1, 1, 1]]| = î(3−4) − ĵ(2−4) + k̂(2−3) = −î + 2ĵ − k̂.\n|b⃗ × (a⃗₂ − a⃗₁)| = √(1 + 4 + 1) = √6.\n|b⃗| = √(4 + 9 + 16) = √29.\nd = √(6/29) units."
          },
          {
            "id": "q19",
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Check Intersection of Lines",
            "question": "Show that the lines (x − 1)/2 = (y − 2)/3 = (z − 3)/4 and (x − 4)/5 = (y − 1)/2 = z intersect. Also find their point of intersection.",
            "hint": "Write general points in λ and μ, equate x, y, z, solve two equations, and verify in the third!",
            "rubric": "1.5M solving λ, μ + 0.5M verifying in third eq + 1M point (−1, −1, −1).",
            "modelAnswer": "Line 1: (2λ + 1, 3λ + 2, 4λ + 3).\nLine 2: (5μ + 4, 2μ + 1, μ).\nEquating:\n2λ + 1 = 5μ + 4 ⇒ 2λ − 5μ = 3 ... (1)\n3λ + 2 = 2μ + 1 ⇒ 3λ − 2μ = −1 ... (2)\n4λ + 3 = μ ... (3)\nSolving (1) and (2): multiply (1) by 3 and (2) by 2:\n6λ − 15μ = 9 and 6λ − 4μ = −2 ⇒ −11μ = 11 ⇒ μ = −1.\nFrom (1): 2λ + 5 = 3 ⇒ λ = −1.\nCheck in (3): 4(−1) + 3 = −1 = μ ✓!\nPoint of intersection: (−1, −1, −1)."
          },
          {
            "id": "q20",
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Line Perpendicular to Two Lines",
            "question": "Find the vector equation of the line passing through (1, 2, −4) and perpendicular to the two lines (x−8)/3 = (y+19)/(−16) = (z−10)/7 and (x−15)/3 = (y−29)/8 = (z−5)/(−5).",
            "hint": "The direction vector is b⃗ = b⃗₁ × b⃗₂.",
            "rubric": "2M cross product & simplifying to (2, 3, 6) + 1M vector equation.",
            "modelAnswer": "b⃗₁ = (3, −16, 7), b⃗₂ = (3, 8, −5).\nb⃗₁ × b⃗₂ = |[[î, ĵ, k̂], [3, −16, 7], [3, 8, −5]]|\n= î(80 − 56) − ĵ(−15 − 21) + k̂(24 + 48) = 24î + 36ĵ + 72k̂ = 12(2î + 3ĵ + 6k̂).\nRequired line: r⃗ = (î + 2ĵ − 4k̂) + λ(2î + 3ĵ + 6k̂)."
          },
          {
            "id": "q21",
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Image of Point in a Line",
            "question": "Find the image of the point P(1, 6, 3) in the line x/1 = (y − 1)/2 = (z − 2)/3.",
            "hint": "Find foot of perpendicular M first, then M is the midpoint of PP'!",
            "rubric": "1.5M foot M(1, 3, 5) + 1.5M image P'(1, 0, 7).",
            "modelAnswer": "General point M(λ, 2λ + 1, 3λ + 2).\nDRs of PM: (λ − 1, 2λ − 5, 3λ − 1).\nSince PM ⊥ (1, 2, 3):\n1(λ − 1) + 2(2λ − 5) + 3(3λ − 1) = 0 ⇒ 14λ − 14 = 0 ⇒ λ = 1.\nFoot M = (1, 3, 5).\nLet image be P'(α, β, γ). M is midpoint of PP':\n(α+1)/2 = 1 ⇒ α = 1; (β+6)/2 = 3 ⇒ β = 0; (γ+3)/2 = 5 ⇒ γ = 7.\nImage P' = (1, 0, 7)."
          },
          {
            "id": "q22",
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "Shortest Distance (Cartesian Skew Lines)",
            "question": "Find the shortest distance between the lines:\n(x + 1)/7 = (y + 1)/(−6) = (z + 1)/1 and\n(x − 3)/1 = (y − 5)/(−2) = (z − 7)/1.\nAlso verify that the lines are non-intersecting (skew).",
            "hint": "Extract a⃗₁ = (−1,−1,−1), a⃗₂ = (3,5,7), b⃗₁ = (7,−6,1), b⃗₂ = (1,−2,1).",
            "rubric": "1M vector extraction + 2M b⃗₁ × b⃗₂ & magnitude 2√29 + 1M dot product −116 + 1M SD = 2√29 units.",
            "modelAnswer": "a⃗₁ = −î − ĵ − k̂, b⃗₁ = 7î − 6ĵ + k̂.\na⃗₂ = 3î + 5ĵ + 7k̂, b⃗₂ = î − 2ĵ + k̂.\na⃗₂ − a⃗₁ = 4î + 6ĵ + 8k̂.\nb⃗₁ × b⃗₂ = |[[î, ĵ, k̂], [7, −6, 1], [1, −2, 1]]|\n= î(−6 + 2) − ĵ(7 − 1) + k̂(−14 + 6) = −4î − 6ĵ − 8k̂.\n|b⃗₁ × b⃗₂| = √(16 + 36 + 64) = √116 = 2√29.\n(a⃗₂ − a⃗₁) · (b⃗₁ × b⃗₂) = 4(−4) + 6(−6) + 8(−8) = −16 − 36 − 64 = −116.\nShortest distance d = |−116| / √116 = √116 = 2√29 units.\nSince d ≠ 0 and b⃗₁ ∦ b⃗₂, the lines are skew."
          },
          {
            "id": "q23",
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "Case Study: Flight Paths in 3D Airspace",
            "question": "Two drones fly along straight-line paths modeled by:\nDrone A: r⃗ = (2î + ĵ − k̂) + λ(î + 2ĵ + k̂)\nDrone B: r⃗ = (î − ĵ + 2k̂) + μ(2î − ĵ + 3k̂).\n(i) Check whether the flight paths are parallel. (1M)\n(ii) Compute the acute angle between the two flight paths. (1.5M)\n(iii) Find the minimum clearance distance between the two drone paths to assess collision risk. (2.5M)",
            "hint": "Use dot product for angle and skew-line formula for minimum clearance.",
            "rubric": "1M non-parallel check + 1.5M angle cos⁻¹(√21/14) + 2.5M SD = 4√3/3 units.",
            "modelAnswer": "(i) b⃗₁ = (1, 2, 1), b⃗₂ = (2, −1, 3). Since 1/2 ≠ 2/(−1), paths are NOT parallel.\n(ii) b⃗₁ · b⃗₂ = 2 − 2 + 3 = 3; |b⃗₁| = √6, |b⃗₂| = √14.\ncos θ = 3 / (√6√14) = 3 / √84 = √21 / 14 ⇒ θ = cos⁻¹(√21 / 14).\n(iii) a⃗₂ − a⃗₁ = (−1, −2, 3).\nb⃗₁ × b⃗₂ = |[[î, ĵ, k̂], [1, 2, 1], [2, −1, 3]]| = 7î − ĵ − 5k̂.\n|b⃗₁ × b⃗₂| = √(49 + 1 + 25) = √75 = 5√3.\n(a⃗₂ − a⃗₁) · (b⃗₁ × b⃗₂) = −7 + 2 − 15 = −20.\nShortest distance = |−20| / (5√3) = 4/√3 = 4√3/3 units (> 0, so no path collision)."
          }
        ]
      },
      {
        "id": "maths-ch11-t3",
        "title": "Mastery / Tough — HOTS & Spatial Geometry",
        "level": 3,
        "levelLabel": "Mastery / Tough",
        "durationMins": 90,
        "sourceTag": "HOTS & Competency 2026-27",
        "totalMarks": 40,
        "questions": [
          {
            "id": "q1",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Cube Diagonal Angle",
            "question": "The acute angle between any two diagonals of a cube is:",
            "options": [
              "cos⁻¹(1/2)",
              "cos⁻¹(1/3)",
              "cos⁻¹(1/√3)",
              "π/2"
            ],
            "answerIndex": 1,
            "rubric": "Diagonals (1,1,1) and (1,1,−1): cos θ = |(1+1−1)/3| = 1/3 ⇒ cos⁻¹(1/3)."
          },
          {
            "id": "q2",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Line-Axis Angle",
            "question": "If a line makes equal angles θ with all three axes, then cos θ equals:",
            "options": [
              "±1/3",
              "±1/√3",
              "±√3/2",
              "±1/2"
            ],
            "answerIndex": 1,
            "rubric": "3cos²θ = 1 ⇒ cos θ = ±1/√3."
          },
          {
            "id": "q3",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Perpendicular to Both Axes",
            "question": "A line perpendicular to both the x-axis and y-axis has direction ratios proportional to:",
            "options": [
              "1, 1, 0",
              "0, 0, 1",
              "1, 0, 1",
              "0, 1, 1"
            ],
            "answerIndex": 1,
            "rubric": "Parallel to z-axis ⇒ (0, 0, 1)."
          },
          {
            "id": "q4",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Distance to z-axis",
            "question": "The shortest distance from the point (a, b, c) to the x-axis is:",
            "options": [
              "a",
              "√(b² + c²)",
              "√(a² + b²)",
              "√(a² + c²)"
            ],
            "answerIndex": 1,
            "rubric": "Foot on x-axis is (a, 0, 0) ⇒ √(b² + c²)."
          },
          {
            "id": "q5",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Angle Between Lines (DCs)",
            "question": "If two lines have DCs satisfying l + m + n = 0 and l² + m² − n² = 0, the angle between them is:",
            "options": [
              "π/6",
              "π/4",
              "π/3",
              "π/2"
            ],
            "answerIndex": 2,
            "rubric": "Substitute n = −(l+m): l²+m²−(l+m)² = 0 ⇒ −2lm = 0 ⇒ l=0 or m=0. Lines are (0, 1, −1)/√2 and (1, 0, −1)/√2. cos θ = 1/2 ⇒ π/3!"
          },
          {
            "id": "q6",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Skew Lines Condition",
            "question": "For r⃗ = a⃗₁ + λb⃗₁ and r⃗ = a⃗₂ + μb⃗₂ to be skew lines, we need:",
            "options": [
              "(a⃗₂−a⃗₁)·(b⃗₁×b⃗₂) = 0",
              "(a⃗₂−a⃗₁)·(b⃗₁×b⃗₂) ≠ 0",
              "b⃗₁ × b⃗₂ = 0⃗",
              "b⃗₁ · b⃗₂ = 0"
            ],
            "answerIndex": 1,
            "rubric": "Non-zero numerator ensures both non-parallel and non-intersecting."
          },
          {
            "id": "q7",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Parameter for Intersecting Lines",
            "question": "Lines (x−1)/2 = (y+1)/3 = z/4 and (x−3)/1 = (y−k)/2 = z/1 intersect if k =",
            "options": [
              "0",
              "1",
              "4",
              "−1"
            ],
            "answerIndex": 2,
            "rubric": "z: μ = 4λ; x: 2λ+1 = 4λ+3 ⇒ λ = −1, μ = −4; y: −4 = −8+k ⇒ k = 4."
          },
          {
            "id": "q8",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "DCs Transformation",
            "question": "If l, m, n are direction cosines of a line, then max value of lmn is:",
            "options": [
              "1",
              "1/3",
              "1/(3√3)",
              "1/√3"
            ],
            "answerIndex": 2,
            "rubric": "By AM-GM: (l²+m²+n²)/3 ≥ (l²m²n²)^(1/3) ⇒ 1/27 ≥ l²m²n² ⇒ lmn ≤ 1/(3√3)."
          },
          {
            "id": "q9",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Distance Between Two Parallel Lines",
            "question": "The distance between r⃗ = λ(î + ĵ) and r⃗ = k̂ + μ(î + ĵ) is:",
            "options": [
              "0",
              "1",
              "√2",
              "1/√2"
            ],
            "answerIndex": 1,
            "rubric": "Parallel lines shifted vertically by k̂ ⇒ distance = 1."
          },
          {
            "id": "q10",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Sum of Projections",
            "question": "A line segment of length 10 has projections 6 and 8 on x and y axes. Its projection on z-axis is:",
            "options": [
              "0",
              "2",
              "5",
              "10"
            ],
            "answerIndex": 0,
            "rubric": "6² + 8² + c² = 10² ⇒ c² = 0 ⇒ c = 0."
          },
          {
            "id": "q11",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Non-Standard Cartesian Line",
            "question": "The direction vector of the line 2x = 3y = −z is proportional to:",
            "options": [
              "(2, 3, −1)",
              "(3, 2, −6)",
              "(1, 1, −1)",
              "(6, 4, −1)"
            ],
            "answerIndex": 1,
            "rubric": "Divide by 6: x/3 = y/2 = z/(−6) ⇒ (3, 2, −6)."
          },
          {
            "id": "q12",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Perpendicular Diagonal",
            "question": "The angle between two lines with DRs (1, 1, 0) and (0, 1, −1) is:",
            "options": [
              "30°",
              "45°",
              "60°",
              "90°"
            ],
            "answerIndex": 2,
            "rubric": "cos θ = 1/(√2 · √2) = 1/2 ⇒ θ = 60°."
          },
          {
            "id": "q13",
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Assertion-Reason",
            "question": "Assertion (A): The shortest distance between the lines r⃗ = (î + ĵ) + λ(2î − ĵ + k̂) and r⃗ = (2î + ĵ − k̂) + μ(3î − 5ĵ + 2k̂) is 10/√59.\nReason (R): Check: a⃗₂−a⃗₁ = (1, 0, −1); b⃗₁×b⃗₂ = (3, −1, −7); |b⃗₁×b⃗₂| = √59; dot = 3 + 0 + 7 = 10.",
            "options": [
              "Both Assertion (A) and Reason (R) are true and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true but Reason (R) is false.",
              "Assertion (A) is false but Reason (R) is true."
            ],
            "answerIndex": 0,
            "rubric": "Both true and (R) directly gives the exact computation."
          },
          {
            "id": "q14",
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Assertion-Reason",
            "question": "Assertion (A): The lines 2x = 3y = 4z and 6x = 4y = 3z are perpendicular.\nReason (R): Their direction ratios are (6, 4, 3) and (2, 3, 4), whose dot product is 12 + 12 + 12 = 36 ≠ 0.",
            "options": [
              "Both Assertion (A) and Reason (R) are true and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true but Reason (R) is false.",
              "Assertion (A) is false but Reason (R) is true."
            ],
            "answerIndex": 3,
            "rubric": "(A) is false and (R) is true!"
          },
          {
            "id": "q15",
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Assertion-Reason",
            "question": "Assertion (A): Two lines with equal direction ratios are always identical (coincident).\nReason (R): Lines with proportional direction ratios are parallel, and become coincident only if they share a common point.",
            "options": [
              "Both Assertion (A) and Reason (R) are true and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true but Reason (R) is false.",
              "Assertion (A) is false but Reason (R) is true."
            ],
            "answerIndex": 3,
            "rubric": "Distinct parallel lines also share direction ratios. So (A) is false and (R) is true."
          },
          {
            "id": "q16",
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Angle Between Two Lines (DCs)",
            "question": "Find the acute angle between the lines whose direction cosines satisfy l + m + n = 0 and l² + m² − n² = 0.",
            "hint": "Eliminate n = −(l + m) from the second equation.",
            "rubric": "1M finding both sets of DRs (1,0,−1) and (0,1,−1) + 1M angle π/3.",
            "modelAnswer": "From l + m + n = 0 ⇒ n = −(l + m).\nSubstitute in l² + m² − n² = 0:\nl² + m² − (l² + 2lm + m²) = 0 ⇒ −2lm = 0 ⇒ l = 0 or m = 0.\n• If l = 0: n = −m ⇒ DRs (0, 1, −1).\n• If m = 0: n = −l ⇒ DRs (1, 0, −1).\ncos θ = |0 + 0 + 1| / (√2 · √2) = 1/2 ⇒ θ = π/3 (60°)."
          },
          {
            "id": "q17",
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Find Direction Cosines of Cube Diagonal",
            "question": "Find the angle between a main diagonal of a cube and one of its edges.",
            "hint": "Place one corner at the origin and take edge = (1, 0, 0) and diagonal = (1, 1, 1).",
            "rubric": "1M vector setup + 1M angle cos⁻¹(1/√3).",
            "modelAnswer": "Let edges lie along coordinate axes from origin. Edge vector = î, diagonal vector = î + ĵ + k̂.\ncos θ = (1)/(1 · √3) = 1/√3 ⇒ θ = cos⁻¹(1/√3)."
          },
          {
            "id": "q18",
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Shortest Distance (Skew Lines with k)",
            "question": "Find the value of k so that the lines (x − 1)/(−3) = (y − 2)/(2k) = (z − 3)/2 and (x − 1)/(3k) = (y − 1)/1 = (z − 6)/(−5) are perpendicular.",
            "hint": "Apply dot product of direction vectors = 0.",
            "rubric": "1M dot product + 1M k = −10/7.",
            "modelAnswer": "Direction vectors: b⃗₁ = (−3, 2k, 2), b⃗₂ = (3k, 1, −5).\nb⃗₁ · b⃗₂ = 0 ⇒ −9k + 2k − 10 = 0 ⇒ −7k = 10 ⇒ k = −10/7."
          },
          {
            "id": "q19",
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Angle Bisector Line",
            "question": "A line makes angles α, β, γ, δ with the four diagonals of a cube. Prove that cos²α + cos²β + cos²γ + cos²δ = 4/3.",
            "hint": "Take unit vector along the line as (l, m, n) and the 4 cube diagonals as (±1, ±1, ±1).",
            "rubric": "1M writing 4 diagonals + 1.5M squaring & summing all 4 cosines + 0.5M 4/3.",
            "modelAnswer": "Let the four diagonals of the cube have direction vectors:\nd⃗₁ = (1, 1, 1), d⃗₂ = (1, 1, −1), d⃗₃ = (1, −1, 1), d⃗₄ = (−1, 1, 1), each of length √3.\nLet the line have unit vector û = (l, m, n) with l² + m² + n² = 1.\nThen:\ncos²α + cos²β + cos²γ + cos²δ\n= [(l+m+n)² + (l+m−n)² + (l−m+n)² + (−l+m+n)²] / 3\nAll cross terms (lm, mn, nl) cancel out completely!\n= 4(l² + m² + n²) / 3 = 4(1)/3 = 4/3. Hence proved."
          },
          {
            "id": "q20",
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Line Passing Through Point & Intersecting Another",
            "question": "Find the vector and Cartesian equations of the line passing through P(1, 2, 3) and intersecting the line x/1 = (y − 1)/2 = (z − 2)/3 perpendicularly.",
            "hint": "Find the foot of perpendicular M from P(1, 2, 3) to the line; then the required line is PM!",
            "rubric": "1.5M foot M(3/7, 13/7, 23/7) and DRs of PM (4, 1, −2) + 1.5M Cartesian & vector equations.",
            "modelAnswer": "General point M(λ, 2λ + 1, 3λ + 2).\nDRs of PM: (λ − 1, 2λ − 1, 3λ − 1).\nSet PM ⊥ (1, 2, 3):\n1(λ−1) + 2(2λ−1) + 3(3λ−1) = 0 ⇒ 14λ − 6 = 0 ⇒ λ = 3/7.\nDRs of PM = (−4/7, −1/7, 2/7) ∝ (−4, −1, 2) (or 4, 1, −2).\nCartesian equation: (x − 1)/4 = (y − 2)/1 = (z − 3)/(−2).\nVector equation: r⃗ = (î + 2ĵ + 3k̂) + t(4î + ĵ − 2k̂)."
          },
          {
            "id": "q21",
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Shortest Distance (Algebraic Vector Form)",
            "question": "Find the shortest distance between the lines:\nr⃗ = (1 − t)î + (t − 2)ĵ + (3 − 2t)k̂ and\nr⃗ = (s + 1)î + (2s − 1)ĵ − (2s + 1)k̂.",
            "hint": "First rewrite both lines in standard r⃗ = a⃗ + λb⃗ form by grouping coefficients of t and s!",
            "rubric": "1M standard form conversion + 1.5M cross & dot products + 0.5M SD = 8/√29 units.",
            "modelAnswer": "Line 1: a⃗₁ = î − 2ĵ + 3k̂, b⃗₁ = −î + ĵ − 2k̂.\nLine 2: a⃗₂ = î − ĵ − k̂, b⃗₂ = î + 2ĵ − 2k̂.\na⃗₂ − a⃗₁ = 0î + ĵ − 4k̂.\nb⃗₁ × b⃗₂ = |[[î, ĵ, k̂], [−1, 1, −2], [1, 2, −2]]| = î(−2+4) − ĵ(2+2) + k̂(−2−1) = 2î − 4ĵ − 3k̂.\n|b⃗₁ × b⃗₂| = √(4 + 16 + 9) = √29.\n(a⃗₂ − a⃗₁) · (b⃗₁ × b⃗₂) = 0 − 4 + 12 = 8.\nShortest distance = 8 / √29 = 8√29/29 units."
          },
          {
            "id": "q22",
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "Intersection & Common Perpendicular Line",
            "question": "Consider two lines:\nL₁: (x − 1)/2 = (y − 2)/3 = (z − 3)/4\nL₂: (x − 4)/5 = (y − 1)/2 = z/1\n(i) Verify that L₁ and L₂ intersect and find their point of intersection P. (2.5M)\n(ii) Find the vector equation of the line L₃ passing through P and perpendicular to both L₁ and L₂. (2.5M)",
            "hint": "Use parameters λ, μ for (i), and direction vector b⃗₃ = b⃗₁ × b⃗₂ for (ii).",
            "rubric": "2.5M P(−1, −1, −1) + 2M b⃗₁ × b⃗₂ = (−5, 18, −11) + 0.5M line L₃.",
            "modelAnswer": "(i) L₁: (2λ+1, 3λ+2, 4λ+3); L₂: (5μ+4, 2μ+1, μ).\nFrom z: μ = 4λ + 3.\nSub into x: 2λ + 1 = 5(4λ + 3) + 4 = 20λ + 19 ⇒ −18λ = 18 ⇒ λ = −1 ⇒ μ = −1.\nCheck y: 3(−1) + 2 = −1; 2(−1) + 1 = −1 ✓.\nPoint of intersection P = (−1, −1, −1).\n\n(ii) b⃗₁ = (2, 3, 4), b⃗₂ = (5, 2, 1).\nb⃗₃ = b⃗₁ × b⃗₂ = |[[î, ĵ, k̂], [2, 3, 4], [5, 2, 1]]| = î(3−8) − ĵ(2−20) + k̂(4−15) = −5î + 18ĵ − 11k̂.\nLine L₃: r⃗ = (−î − ĵ − k̂) + t(−5î + 18ĵ − 11k̂)."
          },
          {
            "id": "q23",
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "Line Through Point with Specified Angles / Image",
            "question": "Find the coordinates of the foot of the perpendicular M and the image P' of the point P(1, 3, 4) in the line r⃗ = (2î + ĵ − k̂) + λ(î − ĵ + 2k̂). Also find the exact area of triangle P P' Q where Q(2, 1, −1) is the given point on the line.",
            "hint": "Use PM⃗ · b⃗ = 0 to find M, midpoint rule for P', and (1/2) × PP' × MQ for area!",
            "rubric": "2M foot M + 1M image P' + 2M area of △PP'Q.",
            "modelAnswer": "General point on the line: M(2 + λ, 1 − λ, −1 + 2λ).\nPM⃗ = (λ + 1, −λ − 2, 2λ − 5).\nSince PM ⊥ (1, −1, 2):\n1(λ + 1) − 1(−λ − 2) + 2(2λ − 5) = 0 ⇒ 6λ − 7 = 0 ⇒ λ = 7/6.\nFoot of perpendicular: M = (19/6, −1/6, 4/3).\nImage P' = 2M − P = (16/3, −10/3, −4/3).\nPM = √[(13/6)² + (−19/6)² + (−16/6)²] = √786 / 6 ⇒ PP' = √786 / 3.\nMQ = λ|b⃗| = (7/6)√(1 + 1 + 4) = 7√6 / 6.\nSince QM ⊥ PP', Area(△PP'Q) = (1/2) × PP' × MQ = (1/2)(√786 / 3)(7√6 / 6) = (7√4716)/36 = (7√131)/6 sq. units."
          }
        ]
      }
    ]
  },
  {
    "id": "maths-ch12",
    "number": 12,
    "name": "Linear Programming",
    "unit": "Unit V: Linear Programming",
    "book": "NCERT Part II",
    "weightage": 5,
    "keyTopics": [
      "Objective Function, Constraints & Feasible Region",
      "Graphical Method & Corner Point Theorem",
      "Bounded vs Unbounded Feasible Regions",
      "Multiple Optimal Solutions & Open Half-Plane Test"
    ],
    "deletedTopics": [
      "Formulation of LPP from word problems (diet, manufacturing, transportation)"
    ],
    "tests": [
      {
        "id": "maths-ch12-t1",
        "title": "Foundation — Terminology & Bounded Graphical LPP",
        "level": 1,
        "levelLabel": "Foundation",
        "durationMins": 60,
        "sourceTag": "NCERT Direct & Core (2026-27)",
        "totalMarks": 40,
        "questions": [
          {
            "id": "q1",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "LPP Terminology",
            "question": "The linear function Z = ax + by (where a, b are constants) which is to be maximized or minimized is called the:",
            "options": [
              "Constraint",
              "Objective function",
              "Feasible region",
              "Optimal value"
            ],
            "answerIndex": 1,
            "rubric": "Z = ax + by is the objective function."
          },
          {
            "id": "q2",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Non-Negativity Constraints",
            "question": "The constraints x ≥ 0 and y ≥ 0 restrict the feasible region to which quadrant?",
            "options": [
              "First quadrant",
              "Second quadrant",
              "Third quadrant",
              "Fourth quadrant"
            ],
            "answerIndex": 0,
            "rubric": "x ≥ 0, y ≥ 0 defines the first quadrant (including the positive axes)."
          },
          {
            "id": "q3",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Optimal Value Location",
            "question": "For a bounded feasible region, the optimal value (maximum or minimum) of a linear objective function always occurs at:",
            "options": [
              "The origin only",
              "An interior point",
              "A corner point (vertex) of the feasible region",
              "The centroid of the region"
            ],
            "answerIndex": 2,
            "rubric": "Fundamental Corner Point Theorem of Linear Programming."
          },
          {
            "id": "q4",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Half-Plane Check",
            "question": "Which of the following points lies in the half-plane 2x + 3y ≤ 12?",
            "options": [
              "(4, 3)",
              "(2, 2)",
              "(5, 1)",
              "(3, 3)"
            ],
            "answerIndex": 1,
            "rubric": "Check (2, 2): 2(2) + 3(2) = 10 ≤ 12 ✓. Others give 17, 13, 15."
          },
          {
            "id": "q5",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Corner Point Evaluation",
            "question": "If the corner points of a bounded feasible region are (0, 0), (4, 0), (2, 3), and (0, 4), the maximum value of Z = 3x + 4y is:",
            "options": [
              "12",
              "16",
              "18",
              "20"
            ],
            "answerIndex": 2,
            "rubric": "At (0,0): 0; (4,0): 12; (2,3): 6+12=18; (0,4): 16. Max = 18."
          },
          {
            "id": "q6",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Minimum Value",
            "question": "If the corner points of a bounded feasible region are (0, 2), (3, 0), (6, 0), (6, 8), (0, 5), the minimum value of Z = 4x + 6y is:",
            "options": [
              "12",
              "24",
              "72",
              "30"
            ],
            "answerIndex": 0,
            "rubric": "At (0,2): 12; (3,0): 12; (6,0): 24; (6,8): 72; (0,5): 30. Min = 12 (along segment joining (0,2) and (3,0))."
          },
          {
            "id": "q7",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Feasible Region Property",
            "question": "The feasible region for a system of linear inequalities is always:",
            "options": [
              "Concave",
              "Convex",
              "Circular",
              "Unbounded"
            ],
            "answerIndex": 1,
            "rubric": "Intersection of closed half-planes is always a convex polygon/region."
          },
          {
            "id": "q8",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Infeasible Point",
            "question": "Which point does NOT satisfy the constraint x + 2y ≥ 6?",
            "options": [
              "(2, 2)",
              "(0, 3)",
              "(6, 0)",
              "(1, 2)"
            ],
            "answerIndex": 3,
            "rubric": "Check (1, 2): 1 + 2(2) = 5 < 6, fails constraint."
          },
          {
            "id": "q9",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Optimal Line Slope",
            "question": "The objective function Z = 5x + 10y is maximized at (10, 5) and (0, 10). Then the value of Z at (6, 7) on the joining segment is:",
            "options": [
              "70",
              "90",
              "100",
              "110"
            ],
            "answerIndex": 2,
            "rubric": "At (10,5): 50+50=100; at (0,10): 100; at (6,7): 30+70=100 (every point on the segment gives 100)."
          },
          {
            "id": "q10",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Strict vs Slack Inequality",
            "question": "The line ax + by = c is included in the solution set of:",
            "options": [
              "ax + by < c",
              "ax + by > c",
              "ax + by ≤ c",
              "None of these"
            ],
            "answerIndex": 2,
            "rubric": "≤ (or ≥) defines a closed half-plane that includes the boundary line."
          },
          {
            "id": "q11",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Origin Test",
            "question": "The half-plane represented by x + y ≥ 4:",
            "options": [
              "Contains the origin",
              "Does not contain the origin",
              "Passes through the origin",
              "Is parallel to x-axis"
            ],
            "answerIndex": 1,
            "rubric": "At (0, 0): 0 + 0 = 0 ≥ 4 is false, so origin is not in the region."
          },
          {
            "id": "q12",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Empty Feasible Region",
            "question": "The constraints x + y ≤ 2 and x + y ≥ 5 (with x, y ≥ 0) yield a feasible region that is:",
            "options": [
              "Bounded",
              "Unbounded",
              "Empty (infeasible)",
              "A single line segment"
            ],
            "answerIndex": 2,
            "rubric": "No point can simultaneously satisfy x + y ≤ 2 and x + y ≥ 5."
          },
          {
            "id": "q13",
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Assertion-Reason",
            "question": "Assertion (A): If a linear programming problem has an empty feasible region, it has no optimal solution.\nReason (R): Every optimal solution must first be a feasible solution satisfying all constraints.",
            "options": [
              "Both Assertion (A) and Reason (R) are true and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true but Reason (R) is false.",
              "Assertion (A) is false but Reason (R) is true."
            ],
            "answerIndex": 0,
            "rubric": "Both (A) and (R) are true, and (R) directly explains (A)."
          },
          {
            "id": "q14",
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Assertion-Reason",
            "question": "Assertion (A): The maximum value of Z = 3x + 2y subject to x + y ≤ 4, x ≥ 0, y ≥ 0 is 12.\nReason (R): Corner points are (0, 0), (4, 0), and (0, 4), giving Z = 0, 12, and 8 respectively.",
            "options": [
              "Both Assertion (A) and Reason (R) are true and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true but Reason (R) is false.",
              "Assertion (A) is false but Reason (R) is true."
            ],
            "answerIndex": 0,
            "rubric": "Both true and (R) directly proves (A)."
          },
          {
            "id": "q15",
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Assertion-Reason",
            "question": "Assertion (A): For an unbounded feasible region, a linear objective function can NEVER have a minimum or maximum value.\nReason (R): An optimal value exists for an unbounded region if the open half-plane Z < m (for min) or Z > M (for max) has no point in common with the feasible region.",
            "options": [
              "Both Assertion (A) and Reason (R) are true and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true but Reason (R) is false.",
              "Assertion (A) is false but Reason (R) is true."
            ],
            "answerIndex": 3,
            "rubric": "Unbounded regions CAN have a min (e.g., minimize x + y on x+y ≥ 4, x,y ≥ 0 gives min = 4). So (A) is false and (R) is true."
          },
          {
            "id": "q16",
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Corner Points of Bounded Region",
            "question": "Find all corner points of the feasible region determined by the constraints: x + y ≤ 4, x ≥ 0, y ≥ 0, and find the maximum value of Z = 3x + 4y.",
            "hint": "Find axis intercepts of x + y = 4.",
            "rubric": "1M corner points (0,0), (4,0), (0,4) + 1M Z_max = 16 at (0, 4).",
            "modelAnswer": "Boundary line x + y = 4 has intercepts (4, 0) and (0, 4). Region includes origin.\nCorner points:\n• O(0, 0): Z = 0\n• A(4, 0): Z = 3(4) + 0 = 12\n• B(0, 4): Z = 0 + 4(4) = 16.\nMaximum value Z = 16 at (0, 4)."
          },
          {
            "id": "q17",
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Intersection of Two Lines",
            "question": "Find the point of intersection of the boundary lines 2x + y = 10 and x + 3y = 15, and evaluate Z = 4x + 5y at that point.",
            "hint": "Solve the 2×2 simultaneous equations.",
            "rubric": "1M point (3, 4) + 1M Z = 32.",
            "modelAnswer": "From eq (1): y = 10 − 2x.\nSub into eq (2): x + 3(10 − 2x) = 15 ⇒ −5x = −15 ⇒ x = 3.\nThen y = 10 − 6 = 4.\nIntersection point: (3, 4).\nZ(3, 4) = 4(3) + 5(4) = 12 + 20 = 32."
          },
          {
            "id": "q18",
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Multiple Optimal Solutions Check",
            "question": "For a bounded feasible region with corner points (0, 0), (3, 0), (2, 2), and (0, 4), evaluate Z = 2x + y at every vertex and identify all optimal points for maximizing Z.",
            "hint": "Substitute all four vertices into Z = 2x + y.",
            "rubric": "1M table of values + 1M concluding infinitely many optimal points on segment joining (3, 0) and (2, 2).",
            "modelAnswer": "• (0, 0): Z = 0\n• (3, 0): Z = 6\n• (2, 2): Z = 4 + 2 = 6\n• (0, 4): Z = 4.\nMaximum Z = 6 occurs at BOTH (3, 0) and (2, 2), hence at every point on the line segment joining (3, 0) and (2, 2)."
          },
          {
            "id": "q19",
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Two-Constraint Minimization",
            "question": "Solve the following LPP graphically (compute all corner points and verify with the corner point table):\nMinimize Z = −3x + 4y\nsubject to: x + 2y ≤ 8, 3x + 2y ≤ 12, x ≥ 0, y ≥ 0.",
            "hint": "Find intercepts of both lines and their intersection (2, 3).",
            "rubric": "1M line intercepts & intersection + 1.5M corner-point table + 0.5M Z_min = −12 at (4, 0).",
            "modelAnswer": "Line 1: x + 2y = 8 passes through (8, 0) and (0, 4).\nLine 2: 3x + 2y = 12 passes through (4, 0) and (0, 6).\nIntersection: subtracting eq (1) from eq (2): 2x = 4 ⇒ x = 2, y = 3.\nBounded feasible region has corner points:\n• O(0, 0): Z = 0\n• A(4, 0): Z = −12\n• B(2, 3): Z = −6 + 12 = 6\n• C(0, 4): Z = 16.\nMinimum value Z = −12 at (4, 0)."
          },
          {
            "id": "q20",
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Two-Constraint Maximization",
            "question": "Solve the following LPP using the corner point method:\nMaximize Z = 5x + 3y\nsubject to: 3x + 5y ≤ 15, 5x + 2y ≤ 10, x ≥ 0, y ≥ 0.",
            "hint": "Solve 3x + 5y = 15 and 5x + 2y = 10 for the interior vertex.",
            "rubric": "1M vertices including (20/19, 45/19) + 1.5M Z evaluation + 0.5M Z_max = 235/19.",
            "modelAnswer": "Line 1: (5, 0), (0, 3). Line 2: (2, 0), (0, 5).\nIntersection: 6x + 10y = 30 and 25x + 10y = 50 ⇒ 19x = 20 ⇒ x = 20/19, y = 45/19.\nCorner points:\n• (0, 0): Z = 0\n• (2, 0): Z = 10\n• (20/19, 45/19): Z = (100 + 135)/19 = 235/19 ≈ 12.37\n• (0, 3): Z = 9.\nMaximum value Z = 235/19 at (20/19, 45/19)."
          },
          {
            "id": "q21",
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Minimize Z = 200x + 500y",
            "question": "Solve the following LPP using the Corner Point Method:\nMinimize Z = 200x + 500y\nsubject to: x + 2y ≥ 10, 3x + 4y ≤ 24, x ≥ 0, y ≥ 0.",
            "hint": "Check carefully: x + 2y ≥ 10 and 3x + 4y ≤ 24 actually form a BOUNDED triangle!",
            "rubric": "1M vertices (0,5), (0,6), (4,3) + 1.5M table + 0.5M Z_min = 2300 at (4, 3).",
            "modelAnswer": "Line 1: x + 2y = 10 ⇒ (10, 0), (0, 5) (shade away from origin).\nLine 2: 3x + 4y = 24 ⇒ (8, 0), (0, 6) (shade toward origin).\nIntersection: 3(10 − 2y) + 4y = 24 ⇒ 30 − 2y = 24 ⇒ y = 3, x = 4.\nNote the feasible region IS BOUNDED (triangle with vertices (0, 5), (0, 6), (4, 3)).\nCorner point values:\n• (0, 5): Z = 2500\n• (0, 6): Z = 3000\n• (4, 3): Z = 800 + 1500 = 2300.\nMinimum value Z = 2300 at (4, 3)."
          },
          {
            "id": "q22",
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "Three-Constraint Graphical LPP (Bounded)",
            "question": "Solve the following Linear Programming Problem graphically using the Corner Point Method:\nMaximize and Minimize Z = 5x + 10y\nsubject to the constraints:\nx + 2y ≤ 120\nx + y ≥ 60\nx − 2y ≥ 0\nx ≥ 0, y ≥ 0.\nClearly identify all four corner points and state all points where Z achieves its maximum and minimum.",
            "hint": "Plot all three lines: x+2y=120, x+y=60, and x=2y. Check intersection of x=2y with each line!",
            "rubric": "1.5M boundary intersections + 2M four vertices (60,0), (120,0), (60,30), (40,20) + 1.5M max (600, infinite points) & min (300 at (60,0)).",
            "modelAnswer": "Boundary lines:\n• L₁: x + 2y = 120 → (120, 0), (0, 60) [toward origin]\n• L₂: x + y = 60 → (60, 0), (0, 60) [away from origin]\n• L₃: x − 2y = 0 (y = x/2) → (0, 0), (60, 30) [below line, since (60,0) satisfies 60 ≥ 0].\nIntersections:\n• L₁ ∩ L₃: 2y + 2y = 120 ⇒ y = 30, x = 60 → C(60, 30)\n• L₂ ∩ L₃: 2y + y = 60 ⇒ y = 20, x = 40 → D(40, 20)\n• On x-axis: A(60, 0) and B(120, 0).\nBounded feasible region has vertices A(60, 0), B(120, 0), C(60, 30), D(40, 20):\n• A(60, 0): Z = 300\n• B(120, 0): Z = 600\n• C(60, 30): Z = 300 + 300 = 600\n• D(40, 20): Z = 200 + 200 = 400.\nMinimum Z = 300 at (60, 0).\nMaximum Z = 600 at ALL points on the line segment joining (120, 0) and (60, 30)."
          },
          {
            "id": "q23",
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "Unbounded Feasible Region Verification",
            "question": "Solve the following LPP graphically, paying special attention to the unbounded feasible region test:\nMinimize Z = 3x + 5y\nsubject to: x + 3y ≥ 3, x + y ≥ 2, x ≥ 0, y ≥ 0.\n(i) Find all corner points of the feasible region. (2M)\n(ii) Find the candidate minimum value m and corner point(s). (1.5M)\n(iii) Perform the open half-plane test Z < m rigorously to prove whether m is the true global minimum. (1.5M)",
            "hint": "Check whether the open half-plane 3x + 5y < 7 intersects the feasible region!",
            "rubric": "2M vertices (3,0), (3/2, 1/2), (0,2) + 1.5M m = 7 at (3/2, 1/2) + 1.5M open half-plane proof.",
            "modelAnswer": "(i) Boundary lines:\n• L₁: x + 3y = 3 → (3, 0), (0, 1)\n• L₂: x + y = 2 → (2, 0), (0, 2).\nIntersection: subtracting gives 2y = 1 ⇒ y = 1/2, x = 3/2 → (3/2, 1/2).\nThe feasible region is UNBOUNDED above and to the right, with corner points A(3, 0), B(3/2, 1/2), C(0, 2).\n\n(ii) Evaluate Z = 3x + 5y at corner points:\n• A(3, 0): Z = 9\n• B(3/2, 1/2): Z = 9/2 + 5/2 = 7\n• C(0, 2): Z = 10.\nCandidate minimum: m = 7 at (3/2, 1/2).\n\n(iii) Open half-plane test: Plot 3x + 5y < 7.\nLine 3x + 5y = 7 passes through (7/3, 0) ≈ (2.33, 0), (3/2, 1/2), and (0, 7/5) = (0, 1.4).\nNote that 7/3 < 3 (below L₁ on x-axis) and 7/5 < 2 (below L₂ on y-axis), and Z = 3x+5y = 2(x+y) + (x+3y) ≥ 2(2) + 3 = 7 for ALL feasible points!\nThus the open half-plane 3x + 5y < 7 has NO point in common with the feasible region.\nTherefore, the true minimum value is Z = 7 at (3/2, 1/2)."
          }
        ]
      },
      {
        "id": "maths-ch12-t2",
        "title": "Board Standard — Exemplar & Unbounded Cases",
        "level": 2,
        "levelLabel": "Board Standard",
        "durationMins": 75,
        "sourceTag": "Exemplar & Sample Paper 2026-27",
        "totalMarks": 40,
        "questions": [
          {
            "id": "q1",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Corner Points Count",
            "question": "The feasible region for x + y ≤ 5, x ≤ 4, y ≤ 3, x ≥ 0, y ≥ 0 has how many corner points?",
            "options": [
              "3",
              "4",
              "5",
              "6"
            ],
            "answerIndex": 2,
            "rubric": "Vertices: (0,0), (4,0), (4,1), (2,3), (0,3) ⇒ 5 corner points."
          },
          {
            "id": "q2",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Unbounded Maximum",
            "question": "For Z = x + y subject to x + y ≥ 5, x ≥ 0, y ≥ 0, the maximum value of Z:",
            "options": [
              "Is 5",
              "Is 10",
              "Is 0",
              "Does not exist"
            ],
            "answerIndex": 3,
            "rubric": "x and y can grow arbitrarily large while maintaining x + y ≥ 5."
          },
          {
            "id": "q3",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Unbounded Minimum",
            "question": "For Z = 3x + 2y subject to x + y ≥ 4, x ≥ 0, y ≥ 0, the minimum value of Z is:",
            "options": [
              "8",
              "12",
              "4",
              "Does not exist"
            ],
            "answerIndex": 0,
            "rubric": "Vertices: (4,0)→12, (0,4)→8. Open half-plane 3x+2y < 8 misses region (since 3x+2y = 2(x+y)+x ≥ 8)."
          },
          {
            "id": "q4",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Multiple Optima",
            "question": "If Z = 4x + 6y achieves its maximum value of 24 at both (6, 0) and (0, 4), then the total number of optimal solutions is:",
            "options": [
              "1",
              "2",
              "4",
              "Infinitely many"
            ],
            "answerIndex": 3,
            "rubric": "Every point on the line segment joining (6, 0) and (0, 4) yields Z = 24."
          },
          {
            "id": "q5",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Redundant Constraint",
            "question": "In the system x + y ≤ 4, x + y ≤ 8, x ≥ 0, y ≥ 0, which constraint is redundant?",
            "options": [
              "x + y ≤ 4",
              "x + y ≤ 8",
              "x ≥ 0",
              "y ≥ 0"
            ],
            "answerIndex": 1,
            "rubric": "Every point satisfying x + y ≤ 4 automatically satisfies x + y ≤ 8."
          },
          {
            "id": "q6",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Negative Objective Coefficient",
            "question": "The minimum value of Z = −50x + 20y at the vertices (0, 0), (5, 0), (3, 4), (0, 5) is:",
            "options": [
              "−250",
              "−70",
              "0",
              "100"
            ],
            "answerIndex": 0,
            "rubric": "At (5, 0): −50(5) + 0 = −250."
          },
          {
            "id": "q7",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Vertex Finding",
            "question": "The intersection of x + 2y = 10 and 2x + y = 8 is:",
            "options": [
              "(2, 4)",
              "(4, 2)",
              "(3, 2)",
              "(1, 4.5)"
            ],
            "answerIndex": 0,
            "rubric": "2(2)+4=8 and 2+2(4)=10 ✓."
          },
          {
            "id": "q8",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Infeasible Region Check",
            "question": "Which system has NO feasible solution?",
            "options": [
              "x + y ≤ 4, x ≥ 0, y ≥ 0",
              "x − y ≥ 0, x ≤ 2, y ≥ 3",
              "x + y ≥ 2, x ≤ 4, y ≤ 4",
              "x ≤ 3, y ≤ 2, x ≥ 0, y ≥ 0"
            ],
            "answerIndex": 1,
            "rubric": "y ≥ 3 and x ≤ 2 imply x − y ≤ −1, contradicting x − y ≥ 0."
          },
          {
            "id": "q9",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Isoprofit Line",
            "question": "All points on a line ax + by = k give the exact same value of the objective function Z = ax + by. This line is called an:",
            "options": [
              "Isocost / isoprofit line",
              "Boundary constraint",
              "Feasible ray",
              "Median"
            ],
            "answerIndex": 0,
            "rubric": "Level lines Z = k are called isoprofit or isocost lines."
          },
          {
            "id": "q10",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Optimal Parameter",
            "question": "If Z = px + qy (p, q > 0) attains its maximum at both (1, 3) and (3, 2), then the relation between p and q is:",
            "options": [
              "p = 2q",
              "q = 2p",
              "p = q",
              "p = 3q"
            ],
            "answerIndex": 1,
            "rubric": "p + 3q = 3p + 2q ⇒ q = 2p."
          },
          {
            "id": "q11",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Origin in Half-Plane",
            "question": "The half-plane 2x − 3y ≤ 6:",
            "options": [
              "Does not contain (0, 0)",
              "Contains (0, 0)",
              "Contains (4, 0)",
              "Passes through (0, 0)"
            ],
            "answerIndex": 1,
            "rubric": "At (0, 0): 0 ≤ 6 is true."
          },
          {
            "id": "q12",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Corner Point Evaluation",
            "question": "The maximum of Z = 3x + 2y at corner points (0, 0), (5, 0), (4, 3), (0, 6) is:",
            "options": [
              "15",
              "12",
              "18",
              "16"
            ],
            "answerIndex": 2,
            "rubric": "At (4,3): 12 + 6 = 18; (5,0): 15; (0,6): 12."
          },
          {
            "id": "q13",
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Assertion-Reason",
            "question": "Assertion (A): For maximizing Z = x + 2y over x + 2y ≤ 10, x ≥ 0, y ≥ 0, every point on the boundary line x + 2y = 10 in Q₁ is an optimal solution.\nReason (R): The objective function is a scalar multiple of the LHS of the active constraint x + 2y = 10.",
            "options": [
              "Both Assertion (A) and Reason (R) are true and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true but Reason (R) is false.",
              "Assertion (A) is false but Reason (R) is true."
            ],
            "answerIndex": 0,
            "rubric": "Both true and (R) directly explains (A)."
          },
          {
            "id": "q14",
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Assertion-Reason",
            "question": "Assertion (A): The constraint x ≥ y is satisfied by the point (2, 5).\nReason (R): A point (x₀, y₀) satisfies a linear inequality if substituting it produces a true numerical statement.",
            "options": [
              "Both Assertion (A) and Reason (R) are true and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true but Reason (R) is false.",
              "Assertion (A) is false but Reason (R) is true."
            ],
            "answerIndex": 3,
            "rubric": "2 ≥ 5 is false, so (A) is false and (R) is true."
          },
          {
            "id": "q15",
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Assertion-Reason",
            "question": "Assertion (A): The bounded feasible region of an LPP always has a finite number of corner points.\nReason (R): A bounded feasible region is formed by the intersection of finitely many closed half-planes.",
            "options": [
              "Both Assertion (A) and Reason (R) are true and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true but Reason (R) is false.",
              "Assertion (A) is false but Reason (R) is true."
            ],
            "answerIndex": 0,
            "rubric": "Both true and (R) directly explains (A)."
          },
          {
            "id": "q16",
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Parameter Condition for Multiple Optima",
            "question": "The corner points of a bounded feasible region are (0, 0), (4, 0), (2, 3), and (0, 4). Find the condition on p and q (p, q > 0) so that the maximum of Z = px + qy occurs at both (2, 3) and (0, 4).",
            "hint": "Set Z(2, 3) = Z(0, 4) and verify Z(2, 3) ≥ Z(4, 0).",
            "rubric": "1M equality 2p + 3q = 4q ⇒ q = 2p + 1M verification against other vertices.",
            "modelAnswer": "Z(2, 3) = Z(0, 4) ⇒ 2p + 3q = 4q ⇒ q = 2p.\nCheck remaining vertices with q = 2p (p > 0):\n• Z(0, 0) = 0\n• Z(4, 0) = 4p\n• Z(2, 3) = 2p + 6p = 8p\n• Z(0, 4) = 8p.\nSince 8p > 4p > 0, Z_max = 8p occurs at both (2, 3) and (0, 4) whenever q = 2p (p > 0)."
          },
          {
            "id": "q17",
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Half-Plane Region Identification",
            "question": "A corner point of a feasible region is (3, 4), formed by two lines passing through (0, 7), (3, 4) and (5, 0), (3, 4). Write the equations of the two lines and the constraint inequalities if the region contains (0, 0).",
            "hint": "Use two-point form for both lines and test (0, 0).",
            "rubric": "1M each line equation & inequality.",
            "modelAnswer": "Line 1 through (0, 7) and (3, 4): slope = −1 ⇒ x + y = 7.\nSince (0, 0) satisfies 0 + 0 ≤ 7: x + y ≤ 7.\nLine 2 through (5, 0) and (3, 4): slope = −2 ⇒ y = −2(x − 5) ⇒ 2x + y = 10.\nSince (0, 0) satisfies 0 ≤ 10: 2x + y ≤ 10."
          },
          {
            "id": "q18",
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Unbounded Non-Existence Test",
            "question": "For Z = x + 2y subject to x − y ≥ 0, x − 2y ≥ −2, x ≥ 0, y ≥ 0, show whether a maximum value of Z exists.",
            "hint": "Test points of the form (2t, t) as t → ∞.",
            "rubric": "1M verifying (2t, t) is feasible for all t ≥ 0 + 1M showing Z = 4t → ∞.",
            "modelAnswer": "Consider the ray (x, y) = (2t, t) for any t ≥ 0:\n• x − y = 2t − t = t ≥ 0 ✓\n• x − 2y = 2t − 2t = 0 ≥ −2 ✓\n• x = 2t ≥ 0, y = t ≥ 0 ✓.\nAlong this feasible ray, Z = x + 2y = 2t + 2t = 4t → +∞ as t → ∞.\nTherefore, no finite maximum value of Z exists."
          },
          {
            "id": "q19",
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Minimize Z = 3x + 2y (3 Constraints)",
            "question": "Solve graphically: Minimize Z = 3x + 2y subject to x + 2y ≥ 10, 3x + y ≥ 15, x ≥ 0, y ≥ 0.",
            "hint": "Region is unbounded; check open half-plane 3x + 2y < m!",
            "rubric": "1M corner points (0,15), (4,3), (10,0) + 1M table giving m = 18 at (4,3) + 1M open half-plane verification.",
            "modelAnswer": "Lines: x + 2y = 10 → (10,0), (0,5); 3x + y = 15 → (5,0), (0,15).\nIntersection: y = 15 − 3x ⇒ x + 30 − 6x = 10 ⇒ x = 4, y = 3.\nCorner points of unbounded region:\n• (0, 15): Z = 30\n• (4, 3): Z = 12 + 6 = 18\n• (10, 0): Z = 30.\nCandidate min m = 18 at (4, 3).\nCheck 3x + 2y < 18: Notice 3x + 2y = (4/5)(3x+y) + (3/5)(x+2y) ≥ (4/5)(15) + (3/5)(10) = 12 + 6 = 18 for all feasible points!\nThus 3x + 2y < 18 has no common point with the feasible region.\nMinimum value Z = 18 at (4, 3)."
          },
          {
            "id": "q20",
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Maximize Z = 60x + 15y",
            "question": "Solve the LPP using the corner point method:\nMaximize Z = 60x + 15y subject to x + y ≤ 50, 3x + y ≤ 90, x ≥ 0, y ≥ 0.",
            "hint": "Find intersection of x + y = 50 and 3x + y = 90.",
            "rubric": "1M four vertices + 1.5M table + 0.5M Z_max = 1800 at (30, 0).",
            "modelAnswer": "Line 1: (50, 0), (0, 50). Line 2: (30, 0), (0, 90).\nIntersection: subtracting gives 2x = 40 ⇒ x = 20, y = 30.\nCorner points of bounded region:\n• (0, 0): Z = 0\n• (30, 0): Z = 1800\n• (20, 30): Z = 1200 + 450 = 1650\n• (0, 50): Z = 750.\nMaximum value Z = 1800 at (30, 0)."
          },
          {
            "id": "q21",
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Maximize Z = 4x + y",
            "question": "Maximize Z = 4x + y subject to x + y ≤ 50, 3x + y ≤ 90, x ≥ 0, y ≥ 0. Compare your optimal vertex with Q20 and explain geometrically why it stays the same or changes.",
            "hint": "Compute Z = 4x + y at the exact same vertices.",
            "rubric": "1.5M table giving Z_max = 120 at (30, 0) + 1.5M slope comparison explanation.",
            "modelAnswer": "Corner points: (0, 0), (30, 0), (20, 30), (0, 50).\n• (0, 0): Z = 0\n• (30, 0): Z = 120\n• (20, 30): Z = 80 + 30 = 110\n• (0, 50): Z = 50.\nMaximum Z = 120 at (30, 0).\nGeometric reason: Both objectives have ratio of coefficients a/b = 4 (i.e., slope −4), steeper than both constraint lines (slopes −1 and −3), so pushing the isoprofit line outward hits the rightmost corner (30, 0) last."
          },
          {
            "id": "q22",
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "Maximize & Minimize with 3 Constraints",
            "question": "Maximize and Minimize Z = x + 2y subject to the constraints:\nx + 2y ≥ 100\n2x − y ≤ 0\n2x + y ≤ 200\nx ≥ 0, y ≥ 0.",
            "hint": "Plot all three lines: x+2y=100, y=2x, and 2x+y=200. Find their pairwise intersections.",
            "rubric": "2M four corner points (0,50), (20,40), (50,100), (0,200) + 1.5M table + 1.5M max (400) & min (100 along segment).",
            "modelAnswer": "Boundary lines:\n• L₁: x + 2y = 100 → (100, 0), (0, 50) [away from origin]\n• L₂: y = 2x → (0, 0), (50, 100) [above line, since (0, 50) gives 0−50 ≤ 0]\n• L₃: 2x + y = 200 → (100, 0), (0, 200) [toward origin].\nIntersections:\n• L₁ ∩ L₂: x + 4x = 100 ⇒ x = 20, y = 40 → B(20, 40)\n• L₂ ∩ L₃: 2x + 2x = 200 ⇒ x = 50, y = 100 → C(50, 100)\n• On y-axis: A(0, 50) and D(0, 200).\nCorner points of bounded region:\n• A(0, 50): Z = 100\n• B(20, 40): Z = 20 + 80 = 100\n• C(50, 100): Z = 50 + 200 = 250\n• D(0, 200): Z = 400.\nMaximum value Z = 400 at (0, 200).\nMinimum value Z = 100 at ALL points on the segment joining (0, 50) and (20, 40)."
          },
          {
            "id": "q23",
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "Case Study: Given Feasible Region Analysis",
            "question": "A company's feasible production plan (x, y) is already modeled by the following linear constraints (no formulation needed):\nMaximize Z = 8000x + 12000y\nsubject to: 3x + 4y ≤ 60, x + 3y ≤ 30, x ≥ 0, y ≥ 0.\n(i) Determine all corner points of the bounded feasible region. (2.5M)\n(ii) Evaluate Z at each corner point and state the optimal solution (x*, y*) and maximum Z. (1.5M)\n(iii) If the coefficient of x increases from 8000 to 9000 (while y stays 12000), does the optimal corner point change? Justify. (1M)",
            "hint": "Intersection of 3x + 4y = 60 and x + 3y = 30 gives (12, 6).",
            "rubric": "2.5M vertices (0,0), (20,0), (12,6), (0,10) + 1.5M Z_max = 168000 at (12,6) + 1M part (iii) checking slope = −3/4.",
            "modelAnswer": "(i) L₁: 3x + 4y = 60 → (20, 0), (0, 15).\nL₂: x + 3y = 30 → (30, 0), (0, 10).\nIntersection: from L₂, x = 30 − 3y. Sub into L₁:\n3(30 − 3y) + 4y = 60 ⇒ 90 − 5y = 60 ⇒ y = 6, x = 12 → (12, 6).\nBounded corner points: (0, 0), (20, 0), (12, 6), (0, 10).\n\n(ii) Evaluate Z = 8000x + 12000y:\n• (0, 0): 0\n• (20, 0): 1,60,000\n• (12, 6): 96,000 + 72,000 = 1,68,000\n• (0, 10): 1,20,000.\nOptimal solution: (12, 6) with Z_max = 1,68,000.\n\n(iii) New objective Z' = 9000x + 12000y = 3000(3x + 4y).\n• (20, 0): 1,80,000\n• (12, 6): 1,08,000 + 72,000 = 1,80,000\n• (0, 10): 1,20,000.\nNow Z' is parallel to 3x + 4y = 60, so optimal value 1,80,000 occurs along the ENTIRE segment joining (12, 6) and (20, 0)!"
          }
        ]
      },
      {
        "id": "maths-ch12-t3",
        "title": "Mastery / Tough — HOTS & Sensitivity/Unbounded Theory",
        "level": 3,
        "levelLabel": "Mastery / Tough",
        "durationMins": 90,
        "sourceTag": "HOTS & Competency 2026-27",
        "totalMarks": 40,
        "questions": [
          {
            "id": "q1",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Slope Range for Unique Optimum",
            "question": "A bounded polygon has vertices (0,0), (6,0), (4,4), (0,6). Objective Z = cx + y (c > 0) has its UNIQUE maximum at (4, 4) iff:",
            "options": [
              "1/2 < c < 2",
              "c < 1/2",
              "c > 2",
              "c = 1"
            ],
            "answerIndex": 0,
            "rubric": "Need Z(4,4) > Z(6,0) ⇒ 4c+4 > 6c ⇒ c < 2; and Z(4,4) > Z(0,6) ⇒ 4c+4 > 6 ⇒ c > 1/2."
          },
          {
            "id": "q2",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Unbounded Non-Existence",
            "question": "Maximize Z = 3x + 2y subject to x − y ≤ 1, x + y ≥ 3, x, y ≥ 0. The maximum value of Z:",
            "options": [
              "Is 9",
              "Is 6",
              "Is 12",
              "Does not exist"
            ],
            "answerIndex": 3,
            "rubric": "Points (t, t) for t ≥ 2 satisfy all constraints, and Z = 5t → ∞."
          },
          {
            "id": "q3",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Unbounded Minimum Failure",
            "question": "Minimize Z = −x + 2y subject to x ≥ 3, x + y ≥ 5, x + 2y ≥ 6, y ≥ 0. The minimum value of Z:",
            "options": [
              "Is −3",
              "Is −5",
              "Is 0",
              "Does not exist"
            ],
            "answerIndex": 3,
            "rubric": "Take (t, 0) for t ≥ 6: satisfies all constraints, and Z = −t → −∞!"
          },
          {
            "id": "q4",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Multiple Minima Condition",
            "question": "Corner points of an unbounded region are (6, 0), (3, 2), (0, 5). Minimize Z = 2x + 3y. It attains its minimum at:",
            "options": [
              "(6, 0) only",
              "(3, 2) only",
              "Segment joining (6, 0) and (3, 2)",
              "(0, 5) only"
            ],
            "answerIndex": 2,
            "rubric": "Z(6,0)=12, Z(3,2)=12, Z(0,5)=15. Both (6,0) and (3,2) give 12!"
          },
          {
            "id": "q5",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Convex Combination",
            "question": "If (2, 5) and (6, 1) are both optimal solutions to an LPP with Z* = 14, then their midpoint (4, 3) has Z equal to:",
            "options": [
              "7",
              "14",
              "28",
              "Cannot be determined"
            ],
            "answerIndex": 1,
            "rubric": "Linearity: Z((P+Q)/2) = (Z(P)+Z(Q))/2 = 14."
          },
          {
            "id": "q6",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Zero Objective Value",
            "question": "For Z = 3x − 4y over x + y ≤ 4, x, y ≥ 0, Z = 0 holds along the line:",
            "options": [
              "y = (3/4)x",
              "y = (4/3)x",
              "x + y = 0",
              "x = 0"
            ],
            "answerIndex": 0,
            "rubric": "3x − 4y = 0 ⇒ y = (3/4)x."
          },
          {
            "id": "q7",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Active Constraint",
            "question": "At the optimal point (2, 4), which constraint is ACTIVE (binding)?",
            "options": [
              "x + y ≤ 10",
              "2x + y ≤ 8",
              "x + 2y ≤ 12",
              "x ≥ 0"
            ],
            "answerIndex": 1,
            "rubric": "Check 2(2) + 4 = 8 (equality holds!)."
          },
          {
            "id": "q8",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Maximum Minus Minimum",
            "question": "For vertices (0, 0), (5, 0), (3, 4), (0, 5) and Z = 2x + 5y, (Z_max − Z_min) equals:",
            "options": [
              "26",
              "25",
              "16",
              "10"
            ],
            "answerIndex": 0,
            "rubric": "Values: 0, 10, 26, 25. Max − Min = 26 − 0 = 26."
          },
          {
            "id": "q9",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Strict Feasibility",
            "question": "How many integer points (x, y) satisfy x + y ≤ 2, x ≥ 0, y ≥ 0?",
            "options": [
              "3",
              "4",
              "5",
              "6"
            ],
            "answerIndex": 3,
            "rubric": "(0,0), (1,0), (2,0), (0,1), (1,1), (0,2) ⇒ 6 points."
          },
          {
            "id": "q10",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Parallel Boundary & Objective",
            "question": "If Z = ax + by is maximized at (1, 4) and (5, 2) simultaneously, the slope of the isoprofit line is:",
            "options": [
              "−1/2",
              "1/2",
              "−2",
              "2"
            ],
            "answerIndex": 0,
            "rubric": "Slope of segment joining (1, 4) and (5, 2) = (2 − 4)/(5 − 1) = −2/4 = −1/2."
          },
          {
            "id": "q11",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Corner Point Test",
            "question": "Given Z = 4x + 3y and minimum candidate m = 12 at (3, 0) on an unbounded region, to prove m is the TRUE minimum we check whether:",
            "options": [
              "4x + 3y ≤ 12 intersects the region",
              "4x + 3y < 12 has no point in common with the feasible region",
              "4x + 3y > 12 is empty",
              "4x + 3y = 12 passes through origin"
            ],
            "answerIndex": 1,
            "rubric": "Standard CBSE unbounded optimality criterion: open half-plane Z < m must be disjoint from feasible region."
          },
          {
            "id": "q12",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Feasible Region Shape",
            "question": "The region defined by x ≥ 0, y ≥ 0, x ≤ 4, y ≤ 3 is a:",
            "options": [
              "Triangle",
              "Rectangle of area 12",
              "Unbounded strip",
              "Pentagon"
            ],
            "answerIndex": 1,
            "rubric": "Vertices (0,0), (4,0), (4,3), (0,3) → rectangle of area 4 × 3 = 12."
          },
          {
            "id": "q13",
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Assertion-Reason",
            "question": "Assertion (A): For an unbounded feasible region, the condition that the open half-plane Z > M has no point in common with the region guarantees that M is the true maximum.\nReason (R): If no feasible point gives Z > M, then Z ≤ M for every feasible point, and since M is attained at a feasible corner point, M is the global maximum.",
            "options": [
              "Both Assertion (A) and Reason (R) are true and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true but Reason (R) is false.",
              "Assertion (A) is false but Reason (R) is true."
            ],
            "answerIndex": 0,
            "rubric": "Both true and (R) directly proves (A)."
          },
          {
            "id": "q14",
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Assertion-Reason",
            "question": "Assertion (A): If a feasible region is bounded and non-empty, then Z = ax + by has BOTH a maximum and a minimum value.\nReason (R): A continuous function on a compact (closed and bounded) non-empty set always attains its absolute maximum and minimum (Extreme Value Theorem).",
            "options": [
              "Both Assertion (A) and Reason (R) are true and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true but Reason (R) is false.",
              "Assertion (A) is false but Reason (R) is true."
            ],
            "answerIndex": 0,
            "rubric": "Both true and (R) is the fundamental mathematical reason."
          },
          {
            "id": "q15",
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Assertion-Reason",
            "question": "Assertion (A): Minimize Z = 3x + 2y subject to x + y ≥ 8, 3x + 5y ≤ 15, x, y ≥ 0 has a finite minimum value.\nReason (R): Check: 3x + 5y ≤ 15 implies x + y ≤ 5 < 8, so the feasible region is empty.",
            "options": [
              "Both Assertion (A) and Reason (R) are true and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true but Reason (R) is false.",
              "Assertion (A) is false but Reason (R) is true."
            ],
            "answerIndex": 3,
            "rubric": "Since the feasible region is empty, NO minimum exists! So (A) is false and (R) is true."
          },
          {
            "id": "q16",
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Find Parameter for Unique Optimum",
            "question": "The corner points of a bounded feasible region are O(0, 0), A(5, 0), B(3, 4), and C(0, 5). For what range of p (with p > 0) does Z = px + 2y attain its UNIQUE maximum at B(3, 4)?",
            "hint": "Enforce Z(3, 4) > Z(5, 0) and Z(3, 4) > Z(0, 5).",
            "rubric": "1M both strict inequalities + 1M interval 2/3 < p < 4.",
            "modelAnswer": "Z(3, 4) = 3p + 8; Z(5, 0) = 5p; Z(0, 5) = 10.\n1. 3p + 8 > 5p ⇒ 2p < 8 ⇒ p < 4.\n2. 3p + 8 > 10 ⇒ 3p > 2 ⇒ p > 2/3.\nAlso Z(3, 4) > 0 automatically for p > 0.\nThus 2/3 < p < 4."
          },
          {
            "id": "q17",
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Prove Infeasibility",
            "question": "Show algebraically and geometrically that the LPP Maximize Z = x + y subject to x + y ≥ 8, 3x + 5y ≤ 15, x ≥ 0, y ≥ 0 has NO feasible solution.",
            "hint": "Multiply x + y ≥ 8 by 3 and compare with 3x + 5y ≤ 15.",
            "rubric": "1M algebraic contradiction + 1M geometric interpretation (disjoint regions).",
            "modelAnswer": "For x, y ≥ 0: 3x + 5y ≥ 3x + 3y = 3(x + y).\nIf x + y ≥ 8, then 3x + 5y ≥ 24, contradicting 3x + 5y ≤ 15.\nGeometrically, the region above x + y = 8 and the triangle below 3x + 5y = 15 do not overlap (empty intersection). Hence no feasible solution exists."
          },
          {
            "id": "q18",
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Check Open Half-Plane Test",
            "question": "An unbounded feasible region lies above the corner points (0, 6), (2, 2), and (6, 0). Evaluate Z = 2x + 3y at these vertices and apply the open half-plane test to decide whether a minimum exists.",
            "hint": "Compare Z values and check if 2x + 3y < m can intersect the region.",
            "rubric": "1M candidate m = 10 at (2, 2) + 1M proving line 2x+3y=10 stays below both boundary segments.",
            "modelAnswer": "• (0, 6): Z = 18\n• (2, 2): Z = 4 + 6 = 10\n• (6, 0): Z = 12.\nCandidate min m = 10 at (2, 2).\nBoundary segment 1 (from (0,6) to (2,2)): 2x + y = 6 (slope −2).\nBoundary segment 2 (from (2,2) to (6,0)): x + 2y = 6 (slope −1/2).\nIsocost line 2x + 3y = 10 has slope −2/3, which lies strictly between −2 and −1/2!\nHence the open half-plane 2x + 3y < 10 lies completely below the feasible region. Thus Z_min = 10 at (2, 2)."
          },
          {
            "id": "q19",
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Non-Existence of Both Max & Min",
            "question": "Show that the LPP Optimize Z = x − y subject to x + y ≥ 4, x − 2y ≤ 2, −2x + y ≤ 2, x ≥ 0, y ≥ 0 has neither a finite maximum nor a finite minimum.",
            "hint": "Test points along rays in the feasible wedge as parameter t → ∞.",
            "rubric": "1.5M feasible ray giving Z → +∞ + 1.5M feasible ray giving Z → −∞.",
            "modelAnswer": "Consider two rays inside the feasible region for any t ≥ 2:\n• Ray 1: (x, y) = (2t, t).\n  Check constraints: x + y = 3t ≥ 6 ≥ 4 ✓; x − 2y = 0 ≤ 2 ✓; −2x + y = −3t ≤ 2 ✓; x, y ≥ 0 ✓.\n  Objective: Z = 2t − t = t → +∞ as t → ∞. Hence NO finite maximum exists.\n• Ray 2: (x, y) = (t, 2t).\n  Check constraints: x + y = 3t ≥ 6 ≥ 4 ✓; x − 2y = −3t ≤ 2 ✓; −2x + y = 0 ≤ 2 ✓; x, y ≥ 0 ✓.\n  Objective: Z = t − 2t = −t → −∞ as t → ∞. Hence NO finite minimum exists."
          },
          {
            "id": "q20",
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Recover Objective from Corner Points",
            "question": "The corner points of a bounded feasible region are O(0, 0), A(8, 0), B(4, 4), and C(0, 6). A linear objective function Z = ax + by attains Z(A) = 24 and Z(C) = 30.\n(i) Find a and b. (1.5M)\n(ii) Find the maximum and minimum values of Z on the region. (1.5M)",
            "hint": "Use (8, 0) and (0, 6) to solve directly for a and b.",
            "rubric": "1.5M a = 3, b = 5 + 1.5M table & Z_max = 32 at (4, 4), Z_min = 0 at (0, 0).",
            "modelAnswer": "(i) Z(8, 0) = 8a = 24 ⇒ a = 3.\nZ(0, 6) = 6b = 30 ⇒ b = 5.\nSo Z = 3x + 5y.\n(ii) Evaluate at all corner points:\n• O(0, 0): 0\n• A(8, 0): 24\n• B(4, 4): 12 + 20 = 32\n• C(0, 6): 30.\nMaximum Z = 32 at (4, 4); Minimum Z = 0 at (0, 0)."
          },
          {
            "id": "q21",
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Bounded Region with 3 Lines",
            "question": "Solve graphically: Minimize Z = 6x + 3y subject to 4x + y ≥ 80, x + 5y ≥ 115, 3x + 2y ≤ 150, x ≥ 0, y ≥ 0.",
            "hint": "Compute all three pairwise intersections of the boundary lines.",
            "rubric": "1.5M three vertices (15,20), (40,15), (2,72) + 1.5M table & Z_min = 150 at (15, 20).",
            "modelAnswer": "Intersections:\n• L₁ ∩ L₂ (4x+y=80, x+5y=115): 19y = 380 ⇒ y = 20, x = 15 → (15, 20). Check L₃: 45+40 = 85 ≤ 150 ✓.\n• L₂ ∩ L₃ (x+5y=115, 3x+2y=150): 13y = 195 ⇒ y = 15, x = 40 → (40, 15). Check L₁: 160+15 = 175 ≥ 80 ✓.\n• L₁ ∩ L₃ (4x+y=80, 3x+2y=150): 5x = 10 ⇒ x = 2, y = 72 → (2, 72). Check L₂: 2+360 = 362 ≥ 115 ✓.\nEvaluate Z = 6x + 3y:\n• (15, 20): 90 + 60 = 150\n• (40, 15): 240 + 45 = 285\n• (2, 72): 12 + 216 = 228.\nMinimum value Z = 150 at (15, 20)."
          },
          {
            "id": "q22",
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "Maximize & Minimize with Equality-Style Wedge",
            "question": "Solve graphically: Maximize and Minimize Z = 3x + 9y subject to the constraints:\nx + 3y ≤ 60\nx + y ≥ 10\nx ≤ y\nx ≥ 0, y ≥ 0.\nDetermine all four corner points, verify every constraint at each vertex, and identify all optimal solutions.",
            "hint": "Plot x+3y=60, x+y=10, and y=x. Shade carefully in Q₁.",
            "rubric": "2M four corner points (0,10), (5,5), (15,15), (0,20) + 1.5M table + 1.5M min=60 at (5,5), max=180 along segment (15,15)–(0,20).",
            "modelAnswer": "Boundary lines:\n• L₁: x + 3y = 60 → (60, 0), (0, 20) [toward origin]\n• L₂: x + y = 10 → (10, 0), (0, 10) [away from origin]\n• L₃: x = y → (0, 0), (15, 15) [above y = x, since x ≤ y].\nIntersections:\n• L₂ ∩ L₃: 2x = 10 ⇒ (5, 5) [check L₁: 20 ≤ 60 ✓]\n• L₁ ∩ L₃: 4x = 60 ⇒ (15, 15) [check L₂: 30 ≥ 10 ✓]\n• On y-axis: (0, 10) and (0, 20).\nEvaluate Z = 3x + 9y:\n• (0, 10): 90\n• (5, 5): 15 + 45 = 60\n• (15, 15): 45 + 135 = 180\n• (0, 20): 180.\nMinimum Z = 60 at (5, 5).\nMaximum Z = 180 at ALL points on the segment joining (15, 15) and (0, 20)."
          },
          {
            "id": "q23",
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "Unbounded Dual Verification Problem",
            "question": "Consider the Linear Programming Problem:\nMaximize Z = 2x + 3y\nsubject to: x + y ≥ 4, 2x + y ≤ 10, x − y ≤ 2, x ≥ 0, y ≥ 0.\n(i) Check whether the feasible region is bounded or unbounded. Justify carefully. (1.5M)\n(ii) Find ALL corner points of the feasible region. (2M)\n(iii) Find the maximum value of Z and verify optimality using the corner point / half-plane criterion. (1.5M)",
            "hint": "Check the line x = 0: y can satisfy y ≥ 4 AND y ≤ 10 simultaneously!",
            "rubric": "1.5M bounded justification + 2M four vertices (0,4), (0,10), (4,2), (3,1) + 1.5M Z_max = 30 at (0,10).",
            "modelAnswer": "(i) Along x = 0: y ≥ 4, y ≤ 10, and −y ≤ 2 ⇒ 4 ≤ y ≤ 10. From 2x + y ≤ 10 and y ≥ 0, x ≤ 5. Since 0 ≤ x ≤ 5 and 0 ≤ y ≤ 10, the feasible region is strictly BOUNDED.\n(ii) Pairwise intersections:\n• L₁: x + y = 4, L₂: 2x + y = 10, L₃: x − y = 2.\n• L₁ ∩ L₃: adding gives 2x = 6 ⇒ x = 3, y = 1 → (3, 1). Check L₂: 7 ≤ 10 ✓.\n• L₂ ∩ L₃: adding gives 3x = 12 ⇒ x = 4, y = 2 → (4, 2). Check L₁: 6 ≥ 4 ✓.\n• L₁ ∩ (x=0): (0, 4). Check L₂: 4≤10 ✓, L₃: −4≤2 ✓.\n• L₂ ∩ (x=0): (0, 10). Check L₁: 10≥4 ✓, L₃: −10≤2 ✓.\n• L₁ ∩ L₂: (6, −2) rejected (y < 0).\nCorner points: (0, 4), (3, 1), (4, 2), (0, 10).\n(iii) Evaluate Z = 2x + 3y:\n• (0, 4): 12\n• (3, 1): 9\n• (4, 2): 14\n• (0, 10): 30.\nSince region is bounded, maximum Z = 30 occurs uniquely at (0, 10)."
          }
        ]
      }
    ]
  },
  {
    "id": "maths-ch13",
    "number": 13,
    "name": "Probability",
    "unit": "Unit VI: Probability",
    "book": "NCERT Part II",
    "weightage": 8,
    "keyTopics": [
      "Conditional Probability & Properties",
      "Multiplication Theorem of Probability",
      "Independent Events",
      "Theorem of Total Probability & Bayes' Theorem"
    ],
    "deletedTopics": [
      "Variance of a random variable",
      "Bernoulli trials",
      "Binomial distribution"
    ],
    "tests": [
      {
        "id": "maths-ch13-t1",
        "title": "Foundation — Conditional, Multiplication & Independence",
        "level": 1,
        "levelLabel": "Foundation",
        "durationMins": 60,
        "sourceTag": "NCERT Direct & Core (2026-27)",
        "totalMarks": 40,
        "questions": [
          {
            "id": "q1",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Conditional Probability",
            "question": "If P(A) = 0.6, P(B) = 0.3, and P(A ∩ B) = 0.2, then P(A | B) equals:",
            "options": [
              "1/3",
              "2/3",
              "1/2",
              "3/5"
            ],
            "answerIndex": 1,
            "rubric": "P(A | B) = P(A ∩ B)/P(B) = 0.2/0.3 = 2/3."
          },
          {
            "id": "q2",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Conditional Probability",
            "question": "If P(A) = 1/2 and P(B) = 0, then P(A | B) is:",
            "options": [
              "0",
              "1/2",
              "1",
              "Not defined"
            ],
            "answerIndex": 3,
            "rubric": "Division by P(B) = 0 is undefined."
          },
          {
            "id": "q3",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Independent Events",
            "question": "If A and B are independent events with P(A) = 0.3 and P(B) = 0.4, then P(A ∩ B) equals:",
            "options": [
              "0.7",
              "0.12",
              "0.1",
              "0.34"
            ],
            "answerIndex": 1,
            "rubric": "P(A ∩ B) = P(A)P(B) = 0.3 × 0.4 = 0.12."
          },
          {
            "id": "q4",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Independent Union",
            "question": "If A and B are independent with P(A) = 0.3 and P(B) = 0.6, then P(A ∪ B) equals:",
            "options": [
              "0.9",
              "0.72",
              "0.18",
              "0.42"
            ],
            "answerIndex": 1,
            "rubric": "0.3 + 0.6 − (0.3)(0.6) = 0.9 − 0.18 = 0.72."
          },
          {
            "id": "q5",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Conditional Identity",
            "question": "If P(A | B) = 1, then which statement must be true?",
            "options": [
              "A ⊆ B",
              "B ⊆ A",
              "A ∩ B = ∅",
              "P(A) = 1"
            ],
            "answerIndex": 1,
            "rubric": "P(A ∩ B) = P(B) means B occurs inside A (up to zero-prob events)."
          },
          {
            "id": "q6",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Complement Conditional",
            "question": "If P(A | B) = 0.4, then P(A' | B) equals:",
            "options": [
              "0.4",
              "0.6",
              "0.2",
              "0.8"
            ],
            "answerIndex": 1,
            "rubric": "P(A' | B) = 1 − P(A | B) = 1 − 0.4 = 0.6."
          },
          {
            "id": "q7",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Neither A nor B",
            "question": "If A and B are independent with P(A) = 0.5 and P(B) = 0.4, then P(neither A nor B) equals:",
            "options": [
              "0.1",
              "0.2",
              "0.3",
              "0.4"
            ],
            "answerIndex": 2,
            "rubric": "P(A' ∩ B') = P(A')P(B') = (0.5)(0.6) = 0.3."
          },
          {
            "id": "q8",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Multiplication Rule",
            "question": "Two cards are drawn successively WITHOUT replacement from a pack of 52 cards. The probability that both are kings is:",
            "options": [
              "1/169",
              "1/221",
              "4/663",
              "2/52"
            ],
            "answerIndex": 1,
            "rubric": "(4/52) × (3/51) = (1/13) × (1/17) = 1/221."
          },
          {
            "id": "q9",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Dice Conditional",
            "question": "A fair die is rolled. Given that the number appearing is even, the probability that it is greater than 3 is:",
            "options": [
              "1/3",
              "2/3",
              "1/2",
              "1/6"
            ],
            "answerIndex": 1,
            "rubric": "Even set B = {2, 4, 6}; A ∩ B = {4, 6} ⇒ 2/3."
          },
          {
            "id": "q10",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Coin Tosses",
            "question": "A fair coin is tossed twice. Given that at least one head appears, the probability that both are heads is:",
            "options": [
              "1/4",
              "1/3",
              "1/2",
              "2/3"
            ],
            "answerIndex": 1,
            "rubric": "B = {HH, HT, TH}, A ∩ B = {HH} ⇒ 1/3."
          },
          {
            "id": "q11",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Independent vs Mutually Exclusive",
            "question": "If A and B are two independent events, then:",
            "options": [
              "A and B' are also independent",
              "P(A ∪ B) = P(A) + P(B)",
              "P(A | B) = P(B)",
              "A ∩ B = ∅"
            ],
            "answerIndex": 0,
            "rubric": "If A, B are independent, then (A, B'), (A', B), and (A', B') are all independent."
          },
          {
            "id": "q12",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Addition Formula",
            "question": "If P(A) = 3/5, P(B) = 1/5, and P(A ∩ B) = 1/10, then P(A ∪ B) equals:",
            "options": [
              "4/5",
              "7/10",
              "9/10",
              "3/10"
            ],
            "answerIndex": 1,
            "rubric": "3/5 + 1/5 − 1/10 = 8/10 − 1/10 = 7/10."
          },
          {
            "id": "q13",
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Assertion-Reason",
            "question": "Assertion (A): Two mutually exclusive events A and B with P(A) > 0 and P(B) > 0 can NEVER be independent.\nReason (R): For mutually exclusive events, P(A ∩ B) = 0, whereas independence requires P(A ∩ B) = P(A)P(B) > 0.",
            "options": [
              "Both Assertion (A) and Reason (R) are true and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true but Reason (R) is false.",
              "Assertion (A) is false but Reason (R) is true."
            ],
            "answerIndex": 0,
            "rubric": "Both (A) and (R) are true, and (R) directly proves (A)."
          },
          {
            "id": "q14",
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Assertion-Reason",
            "question": "Assertion (A): If A and B are independent events, then P(A | B) = P(A).\nReason (R): For any events A and B with P(B) > 0, P(A | B) = P(A ∩ B)/P(B).",
            "options": [
              "Both Assertion (A) and Reason (R) are true and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true but Reason (R) is false.",
              "Assertion (A) is false but Reason (R) is true."
            ],
            "answerIndex": 0,
            "rubric": "Substituting P(A ∩ B) = P(A)P(B) gives P(A). Both true and R explains A."
          },
          {
            "id": "q15",
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Assertion-Reason",
            "question": "Assertion (A): In Bayes' theorem, the events E₁, E₂, ..., E_n must form a partition of the sample space S.\nReason (R): A partition requires the events to be pairwise mutually exclusive, exhaustive (∪E_i = S), and of non-zero probability.",
            "options": [
              "Both Assertion (A) and Reason (R) are true and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true but Reason (R) is false.",
              "Assertion (A) is false but Reason (R) is true."
            ],
            "answerIndex": 0,
            "rubric": "Both true and (R) explains the partition definition."
          },
          {
            "id": "q16",
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Conditional Probability Calculation",
            "question": "Evaluate P(A ∪ B) if 2P(A) = P(B) = 5/13 and P(A | B) = 2/5.",
            "hint": "First find P(A ∩ B) = P(A | B) · P(B).",
            "rubric": "1M P(A ∩ B) = 2/13 + 1M P(A ∪ B) = 11/26.",
            "modelAnswer": "P(A) = 5/26, P(B) = 5/13 = 10/26.\nP(A ∩ B) = P(A | B) · P(B) = (2/5)(5/13) = 2/13 = 4/26.\nP(A ∪ B) = 5/26 + 10/26 − 4/26 = 11/26."
          },
          {
            "id": "q17",
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Independent Problem Solving",
            "question": "Probability of solving a specific problem independently by A and B are 1/2 and 1/3 respectively. If both try to solve it independently, find the probability that (i) the problem is solved, (ii) exactly one of them solves it.",
            "hint": "For (i), use 1 − P(neither solves).",
            "rubric": "1M part (i) = 2/3 + 1M part (ii) = 1/2.",
            "modelAnswer": "(i) P(solved) = 1 − P(A')P(B') = 1 − (1/2)(2/3) = 1 − 1/3 = 2/3.\n(ii) P(exactly one) = P(A)P(B') + P(A')P(B) = (1/2)(2/3) + (1/2)(1/3) = 1/3 + 1/6 = 1/2."
          },
          {
            "id": "q18",
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Drawing Balls Without Replacement",
            "question": "An urn contains 10 black and 5 white balls. Two balls are drawn from the urn one after the other without replacement. What is the probability that both drawn balls are black?",
            "hint": "Use multiplication theorem: P(B₁) · P(B₂ | B₁).",
            "rubric": "1M setup + 1M exact value 3/7.",
            "modelAnswer": "P(B₁) = 10/15 = 2/3.\nAfter 1 black ball is drawn, 9 black remain out of 14.\nP(B₂ | B₁) = 9/14.\nP(both black) = (10/15) × (9/14) = 90/210 = 3/7."
          },
          {
            "id": "q19",
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Conditional Probability (Family)",
            "question": "A couple has two children. Assuming boys and girls are equally likely, find the probability that both children are boys if it is known that:\n(i) at least one of the children is a boy, (ii) the older child is a boy.",
            "hint": "Write sample space S = {BB, BG, GB, GG} clearly.",
            "rubric": "1M sample space + 1M part (i) = 1/3 + 1M part (ii) = 1/2.",
            "modelAnswer": "Sample space S = {BB, BG, GB, GG} (4 equally likely outcomes).\nLet E = {both boys} = {BB}.\n(i) F₁ = {at least one boy} = {BB, BG, GB} ⇒ P(E | F₁) = 1/3.\n(ii) F₂ = {older child is a boy} = {BB, BG} ⇒ P(E | F₂) = 1/2."
          },
          {
            "id": "q20",
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Law of Total Probability",
            "question": "Bag I contains 3 red and 4 black balls while Bag II contains 5 red and 6 black balls. One bag is chosen at random and a ball is drawn from it. Find the probability that the ball drawn is red.",
            "hint": "Apply Total Probability Theorem: P(R) = P(B₁)P(R|B₁) + P(B₂)P(R|B₂).",
            "rubric": "1M defining events & priors + 2M calculation giving 68/154 = 34/77.",
            "modelAnswer": "Let B₁ = Bag I chosen, B₂ = Bag II chosen, R = red ball drawn.\nP(B₁) = P(B₂) = 1/2.\nP(R | B₁) = 3/7, P(R | B₂) = 5/11.\nP(R) = (1/2)(3/7) + (1/2)(5/11) = (1/2)[(33 + 35)/77] = 68/154 = 34/77."
          },
          {
            "id": "q21",
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Testing Independence",
            "question": "A fair die is thrown. Let E = 'multiple of 3', F = 'even number', and G = 'number ≤ 2'. Check independence for (i) E and F, and (ii) E and G.",
            "hint": "Compare P(E ∩ F) with P(E)P(F).",
            "rubric": "1.5M proving E, F independent + 1.5M proving E, G NOT independent.",
            "modelAnswer": "S = {1, 2, 3, 4, 5, 6}.\nE = {3, 6} ⇒ P(E) = 1/3; F = {2, 4, 6} ⇒ P(F) = 1/2; G = {1, 2} ⇒ P(G) = 1/3.\n(i) E ∩ F = {6} ⇒ P(E ∩ F) = 1/6 = (1/3)(1/2) = P(E)P(F). Hence E and F are independent.\n(ii) E ∩ G = ∅ ⇒ P(E ∩ G) = 0 ≠ (1/3)(1/3) = 1/9 = P(E)P(G). Hence E and G are NOT independent."
          },
          {
            "id": "q22",
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "Bayes' Theorem (Classic Two-Bag Problem)",
            "question": "Bag I contains 3 red and 4 black balls, and Bag II contains 5 red and 6 black balls. One ball is drawn at random from one of the bags and it is found to be red. Find the probability that it was drawn from Bag II.",
            "hint": "Use Bayes' theorem: P(B₂ | R) = [P(B₂)P(R|B₂)] / [P(B₁)P(R|B₁) + P(B₂)P(R|B₂)].",
            "rubric": "1.5M defining events & stating Bayes' theorem + 2M substitution + 1.5M exact fraction 35/68.",
            "modelAnswer": "Let E₁ = Bag I chosen, E₂ = Bag II chosen, A = red ball drawn.\nP(E₁) = P(E₂) = 1/2.\nP(A | E₁) = 3/7, P(A | E₂) = 5/11.\nBy Bayes' theorem:\nP(E₂ | A) = [P(E₂) P(A | E₂)] / [P(E₁) P(A | E₁) + P(E₂) P(A | E₂)]\n= [(1/2)(5/11)] / [(1/2)(3/7) + (1/2)(5/11)]\n= (5/11) / (68/77) = (5 × 7) / 68 = 35/68."
          },
          {
            "id": "q23",
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "Bayes' Theorem (Medical Test)",
            "question": "In a certain city, 0.1% of the population has a rare disease. A diagnostic test correctly detects the disease in 99% of infected people (sensitivity), and gives a false positive in 0.5% of healthy people.\n(i) Find the probability that a randomly selected person tests positive. (2.5M)\n(ii) Given that a person tests positive, find the probability that the person actually has the disease. (2.5M)",
            "hint": "Convert percentages carefully to decimals/fractions: 0.1% = 0.001, 0.5% = 0.005.",
            "rubric": "2.5M total probability 0.005985 + 2.5M Bayes' probability 110/665 = 22/133 (≈ 16.54%).",
            "modelAnswer": "Let D = has disease, H = healthy (D'), T = tests positive.\nP(D) = 0.001, P(H) = 0.999.\nP(T | D) = 0.99, P(T | H) = 0.005.\n(i) By Total Probability Theorem:\nP(T) = (0.001)(0.99) + (0.999)(0.005) = 0.00099 + 0.004995 = 0.005985.\n(ii) By Bayes' theorem:\nP(D | T) = 0.00099 / 0.005985 = 990 / 5985 = 198 / 1197 = 22 / 133 ≈ 0.1654 (16.54%)."
          }
        ]
      },
      {
        "id": "maths-ch13-t2",
        "title": "Board Standard — Exemplar & Bayes Applications",
        "level": 2,
        "levelLabel": "Board Standard",
        "durationMins": 75,
        "sourceTag": "Exemplar & Sample Paper 2026-27",
        "totalMarks": 40,
        "questions": [
          {
            "id": "q1",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Bayes/Conditional",
            "question": "If A and B are events such that P(A) = 1/2, P(B) = 7/12, and P(not A or not B) = 1/4, then A and B are:",
            "options": [
              "Independent",
              "Not independent",
              "Mutually exclusive",
              "Exhaustive"
            ],
            "answerIndex": 1,
            "rubric": "P(A'∪B') = P((A∩B)') = 1/4 ⇒ P(A∩B) = 3/4. P(A)P(B) = 7/24 ≠ 3/4 ⇒ NOT independent."
          },
          {
            "id": "q2",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Conditional with Union",
            "question": "If P(A) = 0.4, P(B) = 0.8, and P(B | A) = 0.6, then P(A ∪ B) equals:",
            "options": [
              "0.96",
              "0.72",
              "0.24",
              "0.88"
            ],
            "answerIndex": 0,
            "rubric": "P(A∩B) = 0.6 × 0.4 = 0.24. P(A∪B) = 0.4 + 0.8 − 0.24 = 0.96."
          },
          {
            "id": "q3",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Probability of 3 Events",
            "question": "A problem is given to 3 students whose chances of solving it are 1/2, 1/3, and 1/4. The probability that the problem is solved is:",
            "options": [
              "1/4",
              "3/4",
              "11/12",
              "1/24"
            ],
            "answerIndex": 1,
            "rubric": "1 − (1/2)(2/3)(3/4) = 1 − 1/4 = 3/4."
          },
          {
            "id": "q4",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Independent Events Value",
            "question": "If A and B are independent with P(A) = 0.3 and P(A ∪ B) = 0.58, then P(B) equals:",
            "options": [
              "0.28",
              "0.4",
              "0.5",
              "0.35"
            ],
            "answerIndex": 1,
            "rubric": "0.58 = 0.3 + p − 0.3p ⇒ 0.28 = 0.7p ⇒ p = 0.4."
          },
          {
            "id": "q5",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Conditional Dice",
            "question": "Two fair dice are thrown. Given that the sum is 8, the probability that a 3 appeared on at least one die is:",
            "options": [
              "1/5",
              "2/5",
              "3/5",
              "1/3"
            ],
            "answerIndex": 1,
            "rubric": "Sum 8: {(2,6),(3,5),(4,4),(5,3),(6,2)} (5 outcomes). Favourable: (3,5),(5,3) ⇒ 2/5."
          },
          {
            "id": "q6",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Total Probability",
            "question": "Box A has 2 red, 3 white balls; Box B has 4 red, 1 white ball. A box is picked at random and one ball drawn. P(Red) equals:",
            "options": [
              "3/5",
              "2/5",
              "1/2",
              "4/5"
            ],
            "answerIndex": 0,
            "rubric": "(1/2)(2/5) + (1/2)(4/5) = (1/2)(6/5) = 3/5."
          },
          {
            "id": "q7",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Bayes Posterior",
            "question": "In Q6 above, if the ball drawn is red, the probability it came from Box B is:",
            "options": [
              "1/3",
              "2/3",
              "1/2",
              "4/5"
            ],
            "answerIndex": 1,
            "rubric": "(4/5) / (2/5 + 4/5) = 4/6 = 2/3."
          },
          {
            "id": "q8",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Conditional Complement",
            "question": "If P(A) = 1/3, P(B) = 1/2, and A, B are independent, then P(A' | B') equals:",
            "options": [
              "1/3",
              "2/3",
              "1/2",
              "1/6"
            ],
            "answerIndex": 1,
            "rubric": "Independence ⇒ P(A' | B') = P(A') = 1 − 1/3 = 2/3."
          },
          {
            "id": "q9",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Cards Without Replacement",
            "question": "Three cards are drawn successively without replacement from a standard 52-card deck. The probability all 3 are spades is:",
            "options": [
              "(1/4)³",
              "11/850",
              "1/52",
              "13/204"
            ],
            "answerIndex": 1,
            "rubric": "(13/52)(12/51)(11/50) = (1/4)(4/17)(11/50) = 11/850."
          },
          {
            "id": "q10",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "At Least One Tail",
            "question": "A coin is tossed 3 times. Given that the first toss is heads, the probability of getting at least two heads total is:",
            "options": [
              "1/2",
              "3/4",
              "3/8",
              "1/4"
            ],
            "answerIndex": 1,
            "rubric": "Outcomes starting with H: {HHH, HHT, HTH, HTT}. At least 2 H: 3 out of 4 = 3/4."
          },
          {
            "id": "q11",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Subset Probability",
            "question": "If A ⊂ B and P(B) > 0, then P(A | B) equals:",
            "options": [
              "P(A)",
              "P(A)/P(B)",
              "P(B)/P(A)",
              "1"
            ],
            "answerIndex": 1,
            "rubric": "A ⊂ B ⇒ A ∩ B = A ⇒ P(A | B) = P(A)/P(B)."
          },
          {
            "id": "q12",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Subset Reverse Conditional",
            "question": "If A ⊂ B and P(A) > 0, then P(B | A) equals:",
            "options": [
              "P(B)",
              "P(A)/P(B)",
              "0",
              "1"
            ],
            "answerIndex": 3,
            "rubric": "A ∩ B = A ⇒ P(B | A) = P(A)/P(A) = 1."
          },
          {
            "id": "q13",
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Assertion-Reason",
            "question": "Assertion (A): If A and B are independent events with P(A) = p and P(B) = q, then P(A' ∩ B') = (1 − p)(1 − q).\nReason (R): If A and B are independent, then A' and B' are also independent.",
            "options": [
              "Both Assertion (A) and Reason (R) are true and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true but Reason (R) is false.",
              "Assertion (A) is false but Reason (R) is true."
            ],
            "answerIndex": 0,
            "rubric": "Both true and (R) directly proves (A)."
          },
          {
            "id": "q14",
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Assertion-Reason",
            "question": "Assertion (A): For any two events A and B with P(B) > 0, P(A | B) + P(A' | B) = 1.\nReason (R): A ∩ B and A' ∩ B are mutually exclusive events whose union is B.",
            "options": [
              "Both Assertion (A) and Reason (R) are true and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true but Reason (R) is false.",
              "Assertion (A) is false but Reason (R) is true."
            ],
            "answerIndex": 0,
            "rubric": "Both true and (R) directly proves (A)."
          },
          {
            "id": "q15",
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Assertion-Reason",
            "question": "Assertion (A): If a fair die is rolled twice, the event 'first roll is 6' and 'second roll is 6' are mutually exclusive.\nReason (R): Two outcomes are independent if the occurrence of one does not affect the probability of the other.",
            "options": [
              "Both Assertion (A) and Reason (R) are true and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true but Reason (R) is false.",
              "Assertion (A) is false but Reason (R) is true."
            ],
            "answerIndex": 3,
            "rubric": "They can BOTH happen: (6, 6)! So (A) is false (they are independent, NOT mutually exclusive) and (R) is true."
          },
          {
            "id": "q16",
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Conditional with De Morgan",
            "question": "If P(A) = 0.8, P(B) = 0.5, and P(B | A) = 0.4, find (i) P(A ∩ B), (ii) P(A | B), and (iii) P(A ∪ B).",
            "hint": "Start with P(A ∩ B) = P(B | A) P(A).",
            "rubric": "0.5M P(A∩B)=0.32 + 0.5M P(A|B)=0.64 + 1M P(A∪B)=0.98.",
            "modelAnswer": "(i) P(A ∩ B) = 0.4 × 0.8 = 0.32.\n(ii) P(A | B) = 0.32 / 0.5 = 0.64.\n(iii) P(A ∪ B) = 0.8 + 0.5 − 0.32 = 0.98."
          },
          {
            "id": "q17",
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Independent Events Selection",
            "question": "The probabilities of two students A and B being selected for a scholarship are 1/5 and 1/7 respectively. Assuming independent selections, find the probability that (i) none is selected, (ii) at least one is selected.",
            "hint": "Use P(A') = 4/5 and P(B') = 6/7.",
            "rubric": "1M part (i) = 24/35 + 1M part (ii) = 11/35.",
            "modelAnswer": "(i) P(none) = P(A')P(B') = (4/5)(6/7) = 24/35.\n(ii) P(at least one) = 1 − 24/35 = 11/35."
          },
          {
            "id": "q18",
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Bayes' Theorem (Two Coins)",
            "question": "One bag contains a two-headed coin and another contains a fair coin. A coin is picked at random and tossed, resulting in a head. Find the probability that it was the two-headed coin.",
            "hint": "P(H | two-headed) = 1, P(H | fair) = 1/2.",
            "rubric": "1M Bayes setup + 1M exact answer 2/3.",
            "modelAnswer": "P(E₁) = P(E₂) = 1/2.\nP(H | E₁) = 1, P(H | E₂) = 1/2.\nP(E₁ | H) = [(1/2)(1)] / [(1/2)(1) + (1/2)(1/2)] = 1 / (3/2) = 2/3."
          },
          {
            "id": "q19",
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Three-Machine Factory (Total Probability)",
            "question": "In a factory, machines A, B, and C manufacture 25%, 35%, and 40% of the total bolts respectively. Of their outputs, 5%, 4%, and 2% are defective. A bolt is drawn at random. Find the probability that it is defective.",
            "hint": "Multiply each machine's share by its defect rate and sum.",
            "rubric": "1M defining events + 2M total probability = 0.0345 (3.45%).",
            "modelAnswer": "P(A) = 0.25, P(B) = 0.35, P(C) = 0.40.\nP(D | A) = 0.05, P(D | B) = 0.04, P(D | C) = 0.02.\nP(D) = (0.25)(0.05) + (0.35)(0.04) + (0.40)(0.02)\n= 0.0125 + 0.0140 + 0.0080 = 0.0345 (= 69/2000)."
          },
          {
            "id": "q20",
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Bayes' Theorem (Card Lost)",
            "question": "A card from a pack of 52 cards is lost. From the remaining 51 cards, two cards are drawn and are found to be both diamonds. Find the probability that the lost card is a diamond.",
            "hint": "E₁ = lost card is diamond (prob 1/4); E₂ = lost card is not diamond (prob 3/4).",
            "rubric": "1M priors & conditional probs + 2M Bayes simplification to 11/50.",
            "modelAnswer": "P(E₁) = 13/52 = 1/4, P(E₂) = 39/52 = 3/4.\nIf E₁ occurs: 12 diamonds left out of 51 ⇒ P(A | E₁) = C(12,2)/C(51,2) = (12×11)/(51×50).\nIf E₂ occurs: 13 diamonds left out of 51 ⇒ P(A | E₂) = C(13,2)/C(51,2) = (13×12)/(51×50).\nBy Bayes' theorem (common denominator cancels):\nP(E₁ | A) = [1 × 12 × 11] / [1 × 12 × 11 + 3 × 13 × 12] = 11 / (11 + 39) = 11/50."
          },
          {
            "id": "q21",
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Alternate Game Winning",
            "question": "A and B throw a die alternately till one of them gets a 6 and wins the game. Find their respective probabilities of winning if A starts first.",
            "hint": "Sum the infinite geometric series: P(A) = 1/6 + (5/6)²(1/6) + (5/6)⁴(1/6) + ...",
            "rubric": "1.5M infinite GP setup + 1.5M P(A) = 6/11 and P(B) = 5/11.",
            "modelAnswer": "Let p = P(6) = 1/6, q = P(not 6) = 5/6.\nP(A wins) = p + q²p + q⁴p + ... = p / (1 − q²) = (1/6) / (1 − 25/36) = (1/6) / (11/36) = 6/11.\nP(B wins) = 1 − P(A wins) = 1 − 6/11 = 5/11."
          },
          {
            "id": "q22",
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "Bayes' Theorem (Three-Driver Insurance)",
            "question": "An insurance company insured 2000 scooter drivers, 4000 car drivers, and 6000 truck drivers. The probabilities of an accident are 0.01, 0.03, and 0.15 respectively. One of the insured persons meets with an accident.\n(i) Find the total probability of an accident for a randomly chosen insured person. (2M)\n(ii) What is the probability that the person is a scooter driver? (1.5M)\n(iii) What is the probability that the person is a truck driver? (1.5M)",
            "hint": "Total drivers = 12,000, so priors are 1/6, 1/3, and 1/2.",
            "rubric": "2M P(A) = 13/150 + 1.5M P(scooter|A) = 1/52 + 1.5M P(truck|A) = 45/52.",
            "modelAnswer": "Total drivers = 2000 + 4000 + 6000 = 12000.\nP(S) = 2000/12000 = 1/6, P(C) = 4000/12000 = 1/3, P(T) = 6000/12000 = 1/2.\nP(A | S) = 1/100, P(A | C) = 3/100, P(A | T) = 15/100.\n(i) P(A) = (1/6)(1/100) + (1/3)(3/100) + (1/2)(15/100)\n= (1/600)[1 + 6 + 45] = 52/600 = 13/150.\n(ii) P(S | A) = (1/600) / (52/600) = 1/52.\n(iii) P(T | A) = (45/600) / (52/600) = 45/52."
          },
          {
            "id": "q23",
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "Bayes' Theorem (Speaking the Truth)",
            "question": "A man is known to speak the truth 3 out of 4 times. He throws a fair die and reports that it is a six.\n(i) Using Bayes' theorem, find the probability that it is actually a six. (3M)\n(ii) Suppose instead there is a biased die with P(6) = 1/2, and the man still reports a six. Find the new probability that it is actually a six. (2M)",
            "hint": "Be careful: if he lies when it is NOT a 6, we assume he reports a 6 with probability 1 (NCERT standard assumption).",
            "rubric": "3M part (i) = 3/8 + 2M part (ii) = 3/4.",
            "modelAnswer": "Let E₁ = actually a six, E₂ = not a six, A = man reports a six.\nP(A | E₁) = 3/4 (speaks truth), P(A | E₂) = 1/4 (lies and reports 6).\n(i) Fair die: P(E₁) = 1/6, P(E₂) = 5/6.\nP(E₁ | A) = [(1/6)(3/4)] / [(1/6)(3/4) + (5/6)(1/4)] = 3 / (3 + 5) = 3/8.\n(ii) Biased die: P(E₁) = 1/2, P(E₂) = 1/2.\nP(E₁ | A) = [(1/2)(3/4)] / [(1/2)(3/4) + (1/2)(1/4)] = 3 / (3 + 1) = 3/4."
          }
        ]
      },
      {
        "id": "maths-ch13-t3",
        "title": "Mastery / Tough — HOTS & Multi-Stage Bayes",
        "level": 3,
        "levelLabel": "Mastery / Tough",
        "durationMins": 90,
        "sourceTag": "HOTS & Competency 2026-27",
        "totalMarks": 40,
        "questions": [
          {
            "id": "q1",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Bayes Ball Transfer",
            "question": "Urn A has 2 white, 3 red balls; Urn B has 4 white, 1 red. One ball is transferred from A to B, then one drawn from B. P(White from B) is:",
            "options": [
              "11/15",
              "22/30",
              "1/2",
              "7/10"
            ],
            "answerIndex": 0,
            "rubric": "(2/5)(5/6) + (3/5)(4/6) = (10 + 12)/30 = 22/30 = 11/15."
          },
          {
            "id": "q2",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Conditional with Independence",
            "question": "If A and B are independent events with P(A) = 1/3 and P(B) = 1/4, then P(A | A ∪ B) equals:",
            "options": [
              "1/3",
              "2/3",
              "1/2",
              "1/4"
            ],
            "answerIndex": 1,
            "rubric": "P(A ∪ B) = 1/3 + 1/4 − 1/12 = 6/12 = 1/2. P(A | A∪B) = (1/3)/(1/2) = 2/3."
          },
          {
            "id": "q3",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Maximum Intersection",
            "question": "If P(A) = 0.7 and P(B) = 0.8, the minimum possible value of P(A ∩ B) is:",
            "options": [
              "0.5",
              "0.56",
              "0.1",
              "0"
            ],
            "answerIndex": 0,
            "rubric": "P(A∩B) = P(A)+P(B)−P(A∪B) ≥ 0.7+0.8−1 = 0.5."
          },
          {
            "id": "q4",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Independent Condition",
            "question": "If P(A | B) = P(A | B'), then A and B are:",
            "options": [
              "Mutually exclusive",
              "Exhaustive",
              "Independent",
              "Equal"
            ],
            "answerIndex": 2,
            "rubric": "Let k = P(A|B) = P(A|B'). By total prob, P(A) = kP(B) + kP(B') = k = P(A|B) ⇒ independent!"
          },
          {
            "id": "q5",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Three-Coin Bayes",
            "question": "One of 3 coins (fair, double-headed, biased with P(H)=3/4) is picked at random and tossed. If it shows Heads, the probability it was the double-headed coin is:",
            "options": [
              "1/3",
              "4/9",
              "1/2",
              "3/7"
            ],
            "answerIndex": 1,
            "rubric": "1 / (1/2 + 1 + 3/4) = 1 / (9/4) = 4/9."
          },
          {
            "id": "q6",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Conditional Dice Sum",
            "question": "Two dice are thrown. If the two numbers appearing are different, the probability that the sum is 4 is:",
            "options": [
              "1/15",
              "1/18",
              "2/15",
              "1/12"
            ],
            "answerIndex": 0,
            "rubric": "Different numbers: 36 − 6 = 30 outcomes. Sum 4 with different numbers: {(1,3), (3,1)} = 2 ⇒ 2/30 = 1/15."
          },
          {
            "id": "q7",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Bayes Multiple Draws",
            "question": "Bag I contains 4 white and 2 black balls; Bag II contains 2 white and 4 black balls. One bag is chosen at random and two balls are drawn with replacement. If both are white, the probability that Bag I was chosen is:",
            "options": [
              "4/5",
              "2/3",
              "1/2",
              "3/4"
            ],
            "answerIndex": 0,
            "rubric": "P(WW|B1) = (4/6)² = 16/36; P(WW|B2) = (2/6)² = 4/36. Ratio = 16/(16+4) = 4/5."
          },
          {
            "id": "q8",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Conditional Complement",
            "question": "If P(A ∪ B) = 0.8 and P(A ∩ B) = 0.3, then P(A') + P(B') equals:",
            "options": [
              "0.9",
              "1.1",
              "0.5",
              "1.0"
            ],
            "answerIndex": 0,
            "rubric": "P(A)+P(B) = 0.8+0.3 = 1.1 ⇒ P(A')+P(B') = 2 − 1.1 = 0.9."
          },
          {
            "id": "q9",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Independent Events Product",
            "question": "Two events A and B satisfy P(A) = 0.5, P(B) = p, P(A ∪ B) = 0.6. For A and B to be independent, p equals:",
            "options": [
              "0.1",
              "0.2",
              "0.3",
              "0.4"
            ],
            "answerIndex": 1,
            "rubric": "0.6 = 0.5 + p − 0.5p ⇒ 0.1 = 0.5p ⇒ p = 0.2."
          },
          {
            "id": "q10",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Monty Hall / Conditional Intuition",
            "question": "A box has 3 coins: GG, GS, SS. One coin is drawn and one side is looked at; it is gold. The probability the other side is also gold is:",
            "options": [
              "1/2",
              "1/3",
              "2/3",
              "3/4"
            ],
            "answerIndex": 2,
            "rubric": "3 equally likely gold sides (2 on GG, 1 on GS) ⇒ 2/3!"
          },
          {
            "id": "q11",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Exact One Event",
            "question": "If P(A) = 1/3, P(B) = 1/2, and A, B are independent, then P(exactly one of A, B occurs) is:",
            "options": [
              "1/2",
              "1/3",
              "2/3",
              "5/6"
            ],
            "answerIndex": 0,
            "rubric": "(1/3)(1/2) + (2/3)(1/2) = 1/6 + 2/6 = 1/2."
          },
          {
            "id": "q12",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Chain Rule",
            "question": "If P(A) = 1/2, P(B | A) = 1/3, and P(C | A ∩ B) = 1/4, then P(A ∩ B ∩ C) equals:",
            "options": [
              "1/24",
              "1/12",
              "1/6",
              "1/9"
            ],
            "answerIndex": 0,
            "rubric": "Multiplication rule: (1/2)(1/3)(1/4) = 1/24."
          },
          {
            "id": "q13",
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Assertion-Reason",
            "question": "Assertion (A): If A and B are independent events with P(A) = 0.4 and P(B) = 0.5, then P(A | B) = 0.4.\nReason (R): For independent events, knowing B occurred does not change the probability of A.",
            "options": [
              "Both Assertion (A) and Reason (R) are true and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true but Reason (R) is false.",
              "Assertion (A) is false but Reason (R) is true."
            ],
            "answerIndex": 0,
            "rubric": "Both true and (R) directly explains (A)."
          },
          {
            "id": "q14",
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Assertion-Reason",
            "question": "Assertion (A): If P(A ∩ B) = 0, then A and B are always independent.\nReason (R): Two events A and B are independent iff P(A ∩ B) = P(A)P(B).",
            "options": [
              "Both Assertion (A) and Reason (R) are true and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true but Reason (R) is false.",
              "Assertion (A) is false but Reason (R) is true."
            ],
            "answerIndex": 3,
            "rubric": "If P(A)=1/2, P(B)=1/2, P(A∩B)=0 ≠ 1/4, they are NOT independent. So (A) is false and (R) is true."
          },
          {
            "id": "q15",
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Assertion-Reason",
            "question": "Assertion (A): In Bayes' theorem, the sum of all posterior probabilities P(E_i | A) over the partition {E₁, ..., E_n} is always 1.\nReason (R): Given that event A has occurred, exactly one event E_i from the partition must have occurred.",
            "options": [
              "Both Assertion (A) and Reason (R) are true and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true but Reason (R) is false.",
              "Assertion (A) is false but Reason (R) is true."
            ],
            "answerIndex": 0,
            "rubric": "Both true and (R) directly explains (A)."
          },
          {
            "id": "q16",
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Prove Independence of Complements",
            "question": "If A and B are two independent events, prove that A' and B' are also independent.",
            "hint": "Start from P(A' ∩ B') = 1 − P(A ∪ B).",
            "rubric": "1M De Morgan + 1M factoring to (1−P(A))(1−P(B)).",
            "modelAnswer": "P(A' ∩ B') = P((A ∪ B)') = 1 − P(A ∪ B)\n= 1 − [P(A) + P(B) − P(A)P(B)]\n= [1 − P(A)] − P(B)[1 − P(A)]\n= [1 − P(A)][1 − P(B)] = P(A')P(B').\nHence A' and B' are independent."
          },
          {
            "id": "q17",
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Conditional Inequality",
            "question": "If A and B are two events such that P(A) ≠ 0 and P(B | A) = 1, prove that P(A' | B') = 1 (assuming P(B') ≠ 0).",
            "hint": "P(B | A) = 1 implies P(A ∩ B') = 0!",
            "rubric": "1M showing P(A ∩ B') = 0 + 1M concluding P(A' ∩ B') = P(B').",
            "modelAnswer": "P(B | A) = 1 ⇒ P(A ∩ B) = P(A).\nSince P(A) = P(A ∩ B) + P(A ∩ B'), we get P(A ∩ B') = 0.\nNow P(B') = P(A ∩ B') + P(A' ∩ B') = 0 + P(A' ∩ B') = P(A' ∩ B').\nTherefore P(A' | B') = P(A' ∩ B') / P(B') = 1."
          },
          {
            "id": "q18",
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Ball Transfer (Total Probability)",
            "question": "A bag contains 4 red and 4 black balls; another bag contains 2 red and 6 black balls. One ball is transferred from the first bag to the second bag, and then a ball is drawn from the second bag. Find the probability that it is red.",
            "hint": "Condition on whether the transferred ball is red or black.",
            "rubric": "1M two cases + 1M answer 5/18.",
            "modelAnswer": "P(trans R) = 4/8 = 1/2, P(trans B) = 4/8 = 1/2.\n• If R transferred: Bag 2 has 3R, 6B ⇒ P(R | trans R) = 3/9.\n• If B transferred: Bag 2 has 2R, 7B ⇒ P(R | trans B) = 2/9.\nTotal P(R) = (1/2)(3/9) + (1/2)(2/9) = 5/18."
          },
          {
            "id": "q19",
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Three-Person Independent Race",
            "question": "A, B, and C shoot to hit a target independently. If their probabilities of hitting are 3/4, 2/3, and 1/2 respectively, find the probability that (i) at least two hit the target, (ii) exactly two hit the target.",
            "hint": "Enumerate the 3 two-hit cases and the 1 three-hit case.",
            "rubric": "1.5M exact-two = 11/24 + 1.5M at-least-two = 17/24.",
            "modelAnswer": "P(A)=3/4, P(B)=2/3, P(C)=1/2; P(A')=1/4, P(B')=1/3, P(C')=1/2.\n• A, B, C': (3/4)(2/3)(1/2) = 6/24\n• A, B', C: (3/4)(1/3)(1/2) = 3/24\n• A', B, C: (1/4)(2/3)(1/2) = 2/24\n• A, B, C: (3/4)(2/3)(1/2) = 6/24.\n(ii) P(exactly two) = (6 + 3 + 2)/24 = 11/24.\n(i) P(at least two) = 11/24 + 6/24 = 17/24."
          },
          {
            "id": "q20",
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Bayes' Theorem (Coin + Urn)",
            "question": "Suppose a girl throws a die. If she gets a 5 or 6, she tosses a coin 3 times and notes the number of heads. If she gets 1, 2, 3, or 4, she tosses a coin once and notes whether head or tail is obtained. If she obtained exactly one head, what is the probability that she threw 1, 2, 3, or 4 with the die?",
            "hint": "P(exactly 1 H in 3 tosses) = 3/8; P(1 H in 1 toss) = 1/2.",
            "rubric": "1M priors 1/3, 2/3 + 1M conditionals 3/8, 1/2 + 1M Bayes answer 8/11.",
            "modelAnswer": "E₁ = {5, 6} ⇒ P(E₁) = 2/6 = 1/3.\nE₂ = {1, 2, 3, 4} ⇒ P(E₂) = 4/6 = 2/3.\nA = {exactly one head}.\nP(A | E₁) = 3/8 (HTT, THT, TTH out of 8).\nP(A | E₂) = 1/2.\nBy Bayes' theorem:\nP(E₂ | A) = [(2/3)(1/2)] / [(1/3)(3/8) + (2/3)(1/2)]\n= (1/3) / (1/8 + 1/3) = (1/3) / (11/24) = 8/11."
          },
          {
            "id": "q21",
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Bayes' Theorem (Box Selection)",
            "question": "There are three coins. One is a two-headed coin, another is a biased coin that comes up heads 75% of the time, and the third is an unbiased coin. One of the three coins is chosen at random and tossed; it shows heads. What is the probability that it was the two-headed coin?",
            "hint": "Priors are 1/3 each; conditional probs are 1, 3/4, 1/2.",
            "rubric": "1M priors & conditionals + 2M Bayes calculation giving 4/9.",
            "modelAnswer": "P(E₁) = P(E₂) = P(E₃) = 1/3.\nP(H | E₁) = 1, P(H | E₂) = 3/4, P(H | E₃) = 1/2.\nP(E₁ | H) = [1] / [1 + 3/4 + 1/2] = 1 / (9/4) = 4/9."
          },
          {
            "id": "q22",
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "Reverse Transfer + Bayes' Theorem",
            "question": "Bag I contains 5 red and 4 white balls, and Bag II contains 4 red and 5 white balls. A ball is transferred from Bag I to Bag II, and then a ball is drawn from Bag II and found to be red.\n(i) Find the total probability that the ball drawn from Bag II is red. (2.5M)\n(ii) Given that the ball drawn from Bag II is red, find the probability that the transferred ball was white. (2.5M)",
            "hint": "Condition on the color of the transferred ball (T_R or T_W).",
            "rubric": "2.5M P(R) = 41/90 + 2.5M P(T_W | R) = 16/41.",
            "modelAnswer": "Let T_R = red ball transferred (prob 5/9), T_W = white ball transferred (prob 4/9).\nLet R = red ball drawn from Bag II.\n• If T_R: Bag II has 5R, 5W ⇒ P(R | T_R) = 5/10.\n• If T_W: Bag II has 4R, 6W ⇒ P(R | T_W) = 4/10.\n(i) Total Probability:\nP(R) = (5/9)(5/10) + (4/9)(4/10) = (25 + 16)/90 = 41/90.\n(ii) Bayes' theorem:\nP(T_W | R) = [(4/9)(4/10)] / [41/90] = (16/90) / (41/90) = 16/41."
          },
          {
            "id": "q23",
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "Case Study: Email Spam Filter (Bayes)",
            "question": "An email server classifies messages into Spam (S, 30% of emails), Promotions (P, 20%), and Primary (M, 50%). The keyword 'FREE' appears in 80% of Spam emails, 40% of Promotion emails, and 5% of Primary emails. An incoming email contains the word 'FREE'.\n(i) Find the probability that a randomly arriving email contains the word 'FREE'. (2M)\n(ii) Compute the probability that this email is actually Spam. (1.5M)\n(iii) Compute the probability that this email is Primary (false flag). (1.5M)",
            "hint": "Use exact decimals: 0.3×0.8 + 0.2×0.4 + 0.5×0.05.",
            "rubric": "2M P(F) = 0.345 + 1.5M P(S|F) = 48/69 = 16/23 + 1.5M P(M|F) = 5/69.",
            "modelAnswer": "P(S) = 0.3, P(P) = 0.2, P(M) = 0.5.\nP(F | S) = 0.8, P(F | P) = 0.4, P(F | M) = 0.05.\n(i) P(F) = (0.3)(0.8) + (0.2)(0.4) + (0.5)(0.05)\n= 0.24 + 0.08 + 0.025 = 0.345 (= 69/200).\n(ii) P(S | F) = 0.24 / 0.345 = 240 / 345 = 48 / 69 = 16 / 23 ≈ 69.57%.\n(iii) P(M | F) = 0.025 / 0.345 = 25 / 345 = 5 / 69 ≈ 7.25%."
          }
        ]
      }
    ]
  }
]);
