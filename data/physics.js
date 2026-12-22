window.BOARDPREP_REGISTER_SUBJECT("physics", [
  {
    "id": "phy-ch01",
    "number": 1,
    "title": "Electric Charges and Fields",
    "unit": "Unit I: Electrostatics",
    "book": "NCERT Part I",
    "weightage": 5,
    "keyTopics": [
      "Quantisation, conservation & Coulomb's law",
      "Electric field, superposition & field lines",
      "Electric dipole: field & torque in uniform field",
      "Electric flux & Gauss's law applications"
    ],
    "deletedTopics": [
      "Detailed charging by induction / gold-leaf electroscope experiments",
      "Uniformly charged solid insulating sphere field inside (only thin spherical shell retained)",
      "Communication Systems (entire old Ch 15 removed)"
    ],
    "tests": [
      {
        "id": "phy-ch01-t1",
        "title": "Foundation Test — Electric Charges and Fields",
        "level": 1,
        "levelLabel": "Foundation",
        "durationMins": 60,
        "totalMarks": 40,
        "sourceTag": "NCERT Direct & Core (2026-27)",
        "questions": [
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "SI Units",
            "question": "The SI unit of permittivity of free space (ε₀) is:",
            "options": [
              "C² N⁻¹ m⁻²",
              "N m² C⁻²",
              "N C⁻¹ m⁻²",
              "C N⁻¹ m⁻¹"
            ],
            "answerIndex": 0,
            "rubric": "1 mark for identifying C² N⁻¹ m⁻² from F = (1/4πε₀)(q₁q₂/r²).",
            "id": "phy-ch01-t1-q1"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Quantisation of Charge",
            "question": "Which of the following charge values is NOT possible on an isolated body?",
            "options": [
              "3.2 × 10⁻¹⁹ C",
              "4.8 × 10⁻¹⁹ C",
              "2.4 × 10⁻¹⁹ C",
              "8.0 × 10⁻¹⁹ C"
            ],
            "answerIndex": 2,
            "rubric": "1 mark for selecting 2.4 × 10⁻¹⁹ C, since n = q/e = 1.5 is not an integer.",
            "id": "phy-ch01-t1-q2"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Coulomb's Law",
            "question": "Two point charges separated by distance r in vacuum exert a force F on each other. If the distance is doubled and both charges are doubled, the new force is:",
            "options": [
              "F/2",
              "F",
              "2F",
              "4F"
            ],
            "answerIndex": 1,
            "rubric": "1 mark for F' = (2q₁)(2q₂)/(4πε₀(2r)²) = 4/4 × F = F.",
            "id": "phy-ch01-t1-q3"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Electric Field",
            "question": "A charge of 2 × 10⁻⁶ C experiences a force of 0.4 N in a uniform electric field. The magnitude of the electric field is:",
            "options": [
              "2 × 10⁵ N/C",
              "8 × 10⁻⁷ N/C",
              "5 × 10⁻⁶ N/C",
              "2 × 10⁶ N/C"
            ],
            "answerIndex": 0,
            "rubric": "1 mark for E = F/q = 0.4 / (2 × 10⁻⁶) = 2 × 10⁵ N/C.",
            "id": "phy-ch01-t1-q4"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Electric Field Lines",
            "question": "Which property of electrostatic field lines is strictly true?",
            "options": [
              "They form closed loops",
              "They can intersect at neutral points",
              "They never intersect each other",
              "They start on negative charges and end on positive charges"
            ],
            "answerIndex": 2,
            "rubric": "1 mark for stating field lines never intersect (otherwise two directions of E at one point).",
            "id": "phy-ch01-t1-q5"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Electric Dipole",
            "question": "The SI unit of electric dipole moment is:",
            "options": [
              "C/m",
              "C·m",
              "N/C",
              "V·m"
            ],
            "answerIndex": 1,
            "rubric": "1 mark for p = q × 2a ⇒ unit C·m.",
            "id": "phy-ch01-t1-q6"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Dipole Torque",
            "question": "An electric dipole of moment p is placed in a uniform electric field E. The torque experienced by the dipole is maximum when the angle between p and E is:",
            "options": [
              "0°",
              "45°",
              "90°",
              "180°"
            ],
            "answerIndex": 2,
            "rubric": "1 mark for τ = pE sin θ, maximum at θ = 90°.",
            "id": "phy-ch01-t1-q7"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Electric Flux",
            "question": "The SI unit of electric flux is:",
            "options": [
              "N·m²·C⁻¹",
              "N·C⁻¹·m⁻²",
              "J·C⁻¹",
              "C·m⁻²"
            ],
            "answerIndex": 0,
            "rubric": "1 mark for Φ = E·A ⇒ (N/C)(m²) = N·m²·C⁻¹ (or V·m).",
            "id": "phy-ch01-t1-q8"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Gauss's Law",
            "question": "A point charge +q is placed at the centre of a cube of side a. The total electric flux emerging from one face of the cube is:",
            "options": [
              "q/ε₀",
              "q/(4ε₀)",
              "q/(6ε₀)",
              "q/(8ε₀)"
            ],
            "answerIndex": 2,
            "rubric": "1 mark for symmetry: total flux q/ε₀ divides equally among 6 faces → q/(6ε₀).",
            "id": "phy-ch01-t1-q9"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Spherical Shell",
            "question": "The electric field at any point inside a uniformly charged thin spherical shell of radius R and charge Q is:",
            "options": [
              "Q/(4πε₀R²)",
              "Q/(4πε₀r²)",
              "Zero",
              "σ/(2ε₀)"
            ],
            "answerIndex": 2,
            "rubric": "1 mark for enclosed charge inside Gaussian sphere (r < R) being zero, hence E = 0.",
            "id": "phy-ch01-t1-q10"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Infinite Line Charge",
            "question": "The electric field at a perpendicular distance r from an infinitely long straight uniformly charged wire of linear charge density λ varies as:",
            "options": [
              "r⁻¹",
              "r⁻²",
              "r⁰",
              "r¹"
            ],
            "answerIndex": 0,
            "rubric": "1 mark for E = λ/(2πε₀r) ∝ r⁻¹.",
            "id": "phy-ch01-t1-q11"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Plane Sheet",
            "question": "An infinite plane sheet has uniform surface charge density σ. The magnitude of electric field near the sheet depends on:",
            "options": [
              "Distance r inversely",
              "Square of distance r²",
              "Is independent of distance r",
              "Cube of distance r³"
            ],
            "answerIndex": 2,
            "rubric": "1 mark for E = σ/(2ε₀), independent of perpendicular distance r.",
            "id": "phy-ch01-t1-q12"
          },
          {
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Electric Field Lines",
            "question": "Assertion (A): Two electric field lines never cross each other.\nReason (R): At the point of intersection, the electric field would have two different directions simultaneously, which is impossible.",
            "options": [
              "Both Assertion (A) and Reason (R) are true, and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true, but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true, but Reason (R) is false.",
              "Assertion (A) is false, but Reason (R) is true."
            ],
            "answerIndex": 0,
            "rubric": "1 mark: Both A and R are true, and R correctly explains A.",
            "id": "phy-ch01-t1-q13"
          },
          {
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Dipole in Uniform Field",
            "question": "Assertion (A): A net force acts on an electric dipole placed in a uniform electric field.\nReason (R): A uniform electric field exerts equal and opposite forces on the two charges +q and −q of a dipole.",
            "options": [
              "Both Assertion (A) and Reason (R) are true, and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true, but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true, but Reason (R) is false.",
              "Assertion (A) is false, but Reason (R) is true."
            ],
            "answerIndex": 3,
            "rubric": "1 mark: A is false (net force is zero) and R is true.",
            "id": "phy-ch01-t1-q14"
          },
          {
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Gauss's Law",
            "question": "Assertion (A): The total electric flux through a closed surface is independent of the shape and size of the surface.\nReason (R): According to Gauss's law, electric flux depends only on the net charge enclosed divided by ε₀.",
            "options": [
              "Both Assertion (A) and Reason (R) are true, and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true, but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true, but Reason (R) is false.",
              "Assertion (A) is false, but Reason (R) is true."
            ],
            "answerIndex": 0,
            "rubric": "1 mark: Both A and R are true, and R correctly explains A.",
            "id": "phy-ch01-t1-q15"
          },
          {
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Quantisation Numerical",
            "question": "How many electrons must be removed from a neutral metal sphere to give it a positive charge of 8.0 × 10⁻⁷ C? (e = 1.6 × 10⁻¹⁹ C)",
            "hint": "Use q = ne and solve for n = q/e.",
            "rubric": "1 mark for formula q = ne; 1 mark for correct answer n = 5 × 10¹² electrons.",
            "modelAnswer": "By quantisation of charge, q = ne.\nGiven q = 8.0 × 10⁻⁷ C and e = 1.6 × 10⁻¹⁹ C.\nn = q / e = (8.0 × 10⁻⁷) / (1.6 × 10⁻¹⁹) = 5 × 10¹² electrons.\nTherefore, 5 × 10¹² electrons must be removed.",
            "id": "phy-ch01-t1-q16"
          },
          {
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Dipole Torque Numerical",
            "question": "An electric dipole consists of charges ±4 μC separated by 2 mm. It is placed at 30° to a uniform electric field of 5 × 10⁴ N/C. Calculate the magnitude of torque acting on the dipole.",
            "hint": "First find p = q × 2a in C·m, then use τ = pE sin θ.",
            "rubric": "0.5 mark for p = 8 × 10⁻⁹ C·m; 0.5 mark for τ = pE sin θ; 1 mark for answer 2 × 10⁻⁴ N·m with unit.",
            "modelAnswer": "Given: q = 4 × 10⁻⁶ C, 2a = 2 × 10⁻³ m, E = 5 × 10⁴ N/C, θ = 30°.\nDipole moment, p = q(2a) = (4 × 10⁻⁶)(2 × 10⁻³) = 8 × 10⁻⁹ C·m.\nTorque, τ = pE sin 30° = (8 × 10⁻⁹)(5 × 10⁴)(0.5) = 2 × 10⁻⁴ N·m.",
            "id": "phy-ch01-t1-q17"
          },
          {
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Electric Flux",
            "question": "State Gauss's law in electrostatics. Write its mathematical form and state two properties of a Gaussian surface.",
            "hint": "Relate total flux to enclosed charge over ε₀.",
            "rubric": "1 mark for statement + mathematical equation ∮ E·dS = q_in/ε₀; 1 mark for two properties (closed surface, should not pass through discrete point charge).",
            "modelAnswer": "Gauss's Law: The total electric flux through any closed surface in free space is equal to 1/ε₀ times the net electric charge enclosed by the surface.\nΦ_E = ∮ E·dS = q_enclosed / ε₀.\nTwo properties of a Gaussian surface:\n1. It must be a closed three-dimensional surface.\n2. It should not pass through any discrete point charge (though it may pass through continuous charge distributions).",
            "id": "phy-ch01-t1-q18"
          },
          {
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Axial Field Derivation",
            "question": "Derive an expression for the electric field at a point on the axial line of an electric dipole of dipole moment p and length 2a at distance r from its centre (for r ≫ a).",
            "hint": "Sum the electric fields due to +q at (r − a) and −q at (r + a).",
            "rubric": "0.5 mark for diagram description/setup; 1.5 marks for algebraic combination E_+ − E_−; 1 mark for r ≫ a approximation E = 2kp/r³ along p.",
            "modelAnswer": "Consider a dipole with charges −q at A and +q at B separated by 2a, centre O, and point P on the axis at distance r from O (beyond +q).\nField due to +q: E_+ = q / [4πε₀(r − a)²] (along p).\nField due to −q: E_− = q / [4πε₀(r + a)²] (opposite to p).\nNet field E = E_+ − E_− = (q/4πε₀) [1/(r − a)² − 1/(r + a)²]\n= (q/4πε₀) [(4ra) / (r² − a²)²] = [1/(4πε₀)] · [2pr / (r² − a²)²], where p = 2aq.\nFor r ≫ a, (r² − a²)² ≈ r⁴, so:\nE_axial = (1/4πε₀) · (2p / r³), directed along the dipole moment vector p.",
            "id": "phy-ch01-t1-q19"
          },
          {
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Equatorial Field & Comparison",
            "question": "Write the expression for the electric field on the equatorial plane of a short electric dipole. State its direction relative to p, and calculate the ratio E_axial / E_equatorial at the same large distance r.",
            "hint": "Compare E_axial = 2kp/r³ and E_eq = kp/r³.",
            "rubric": "1 mark for E_eq = (1/4πε₀)(p/r³); 1 mark for direction opposite to p; 1 mark for ratio 2:1.",
            "modelAnswer": "For a short electric dipole (r ≫ a) of moment p:\nElectric field at an equatorial point at distance r is:\nE_equatorial = (1 / 4πε₀) · (p / r³).\nDirection: Opposite to the direction of dipole moment vector p (i.e., from +q to −q parallel to the axis).\nSince E_axial = (1 / 4πε₀) · (2p / r³), the ratio at the same distance r is:\nE_axial / E_equatorial = 2 : 1.",
            "id": "phy-ch01-t1-q20"
          },
          {
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Coulomb's Law Numerical",
            "question": "Two point charges +9 μC and +4 μC are fixed 30 cm apart in air. Where along the line joining them should a third charge q be placed so that it experiences zero net force?",
            "hint": "Set magnitudes of repulsive forces due to both charges equal at distance x from +9 μC.",
            "rubric": "0.5 mark for identifying location between charges; 1.5 marks for equation and algebra; 1 mark for final answer x = 18 cm from +9 μC (12 cm from +4 μC).",
            "modelAnswer": "For zero net force, the third charge q must lie between the two like charges. Let it be at distance x cm from +9 μC, so distance from +4 μC is (30 − x) cm.\nSetting force magnitudes equal:\nk(9 × 10⁻⁶)q / x² = k(4 × 10⁻⁶)q / (30 − x)²\nTaking square root of both sides:\n3 / x = 2 / (30 − x)\n90 − 3x = 2x ⇒ 5x = 90 ⇒ x = 18 cm.\nThus, the charge should be placed 18 cm from the +9 μC charge (12 cm from the +4 μC charge).",
            "id": "phy-ch01-t1-q21"
          },
          {
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "Gauss Law: Spherical Shell",
            "question": "Using Gauss's law, derive the expression for the electric field due to a uniformly charged thin spherical shell of radius R and total charge Q at a point: (i) outside the shell (r > R), and (ii) inside the shell (r < R). Plot qualitatively (describe) how E varies with distance r from the centre.",
            "hint": "Take concentric spherical Gaussian surfaces of radius r for both cases.",
            "rubric": "1 mark for Gaussian surface setup & symmetry; 1.5 marks for E_out = Q/(4πε₀r²); 1 mark for E_in = 0; 1.5 marks for E vs r graph description (zero inside, jumps to max σ/ε₀ at r = R, falls as 1/r² outside).",
            "modelAnswer": "Consider a thin spherical shell of radius R with surface charge density σ = Q/(4πR²).\n(i) Outside the shell (r > R): Draw a concentric spherical Gaussian surface of radius r. By symmetry, E is radially outward and uniform over the surface.\nΦ = ∮ E·dS = E(4πr²).\nBy Gauss's law, E(4πr²) = Q/ε₀ ⇒ E = Q / (4πε₀r²) = (σ/ε₀)(R²/r²).\nThe shell behaves as if all its charge Q is concentrated at its centre.\n(ii) Inside the shell (r < R): Draw a concentric Gaussian sphere of radius r < R. Since all charge resides on the outer surface, q_enclosed = 0.\nE(4πr²) = 0 ⇒ E = 0 everywhere inside the shell.\nGraph of E vs r:\n- For 0 ≤ r < R: E = 0 (horizontal line along r-axis).\n- At r = R: E jumps sharply to maximum value E_max = Q/(4πε₀R²) = σ/ε₀.\n- For r > R: E decreases hyperbolically as E ∝ 1/r² approaching zero as r → ∞.",
            "id": "phy-ch01-t1-q22"
          },
          {
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "Gauss Law: Infinite Line Charge",
            "question": "Using Gauss's law, derive the expression for the electric field due to an infinitely long straight uniformly charged wire of linear charge density λ. Also calculate the linear charge density if this wire produces an electric field of 9 × 10⁴ N/C at a perpendicular distance of 2 cm.",
            "hint": "Use a coaxial cylindrical Gaussian surface of radius r and length l; remember flux through flat end caps is zero.",
            "rubric": "1 mark for cylindrical Gaussian surface description; 1.5 marks for showing end-cap flux = 0 and curved flux = E(2πrl); 1 mark for E = λ/(2πε₀r); 1.5 marks for numerical λ = 10⁻⁷ C/m (0.1 μC/m).",
            "modelAnswer": "Derivation: Consider an infinitely long straight wire with uniform linear charge density λ. Draw a coaxial cylinder of radius r and length l as the Gaussian surface.\nBy symmetry, E is radially outward and depends only on r.\n- Flux through top and bottom circular caps = 0 (since E ⊥ area vector dS).\n- Flux through curved surface = E × 2πrl (since E ∥ dS).\nTotal flux Φ = E(2πrl).\nCharge enclosed q_in = λl.\nBy Gauss's law: E(2πrl) = λl / ε₀ ⇒ E = λ / (2πε₀r).\nIn vector form: E = [λ / (2πε₀r)] r̂.\n\nNumerical:\nGiven E = 9 × 10⁴ N/C, r = 2 cm = 2 × 10⁻² m.\nUsing E = (2kλ)/r with k = 9 × 10⁹ N·m²/C²:\nλ = Er / (2k) = (9 × 10⁴ × 2 × 10⁻²) / (2 × 9 × 10⁹) = 1 × 10⁻⁷ C/m = 0.1 μC/m.",
            "id": "phy-ch01-t1-q23"
          }
        ]
      },
      {
        "id": "phy-ch01-t2",
        "title": "Board Standard Test — Electric Charges and Fields",
        "level": 2,
        "levelLabel": "Board Standard",
        "durationMins": 75,
        "totalMarks": 40,
        "sourceTag": "Exemplar & Sample Paper 2026-27",
        "questions": [
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Dielectric Medium",
            "question": "Two charges exert a force of 80 N in vacuum. When immersed in a liquid of relative permittivity (dielectric constant) K = 4 at the same separation, the force becomes:",
            "options": [
              "320 N",
              "80 N",
              "20 N",
              "5 N"
            ],
            "answerIndex": 2,
            "rubric": "1 mark for F_medium = F_vacuum / K = 80 / 4 = 20 N.",
            "id": "phy-ch01-t2-q1"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Superposition",
            "question": "Three equal charges +q are placed at the three corners of an equilateral triangle of side a. The magnitude of the net electric field at the centroid of the triangle is:",
            "options": [
              "3kq/a²",
              "kq/a²",
              "√3 kq/a²",
              "Zero"
            ],
            "answerIndex": 3,
            "rubric": "1 mark for symmetry: three equal vectors at 120° to each other sum to zero.",
            "id": "phy-ch01-t2-q2"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Dipole in Non-uniform Field",
            "question": "An electric dipole placed in a non-uniform electric field generally experiences:",
            "options": [
              "Only a torque, no net force",
              "Only a net force, no torque",
              "Both a net force and a torque",
              "Neither force nor torque"
            ],
            "answerIndex": 2,
            "rubric": "1 mark: In a non-uniform field, forces on +q and −q differ, giving net force as well as torque.",
            "id": "phy-ch01-t2-q3"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Cube Flux",
            "question": "A charge Q is placed at one corner of a cube of side a. The electric flux passing through the entire cube is:",
            "options": [
              "Q/ε₀",
              "Q/(4ε₀)",
              "Q/(6ε₀)",
              "Q/(8ε₀)"
            ],
            "answerIndex": 3,
            "rubric": "1 mark: A corner charge is shared symmetrically among 8 identical cubes → Φ = Q/(8ε₀).",
            "id": "phy-ch01-t2-q4"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Parallel Sheets",
            "question": "Two large thin parallel plates have uniform surface charge densities +σ and −σ. The magnitude of electric field in the region between the plates is:",
            "options": [
              "Zero",
              "σ/(2ε₀)",
              "σ/ε₀",
              "2σ/ε₀"
            ],
            "answerIndex": 2,
            "rubric": "1 mark: E = σ/(2ε₀) + σ/(2ε₀) = σ/ε₀ between oppositely charged sheets.",
            "id": "phy-ch01-t2-q5"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Parallel Like Sheets",
            "question": "If two large parallel plates carry identical surface charge density +σ each, the electric field at a point in the region between them is:",
            "options": [
              "Zero",
              "σ/(2ε₀)",
              "σ/ε₀",
              "2σ/ε₀"
            ],
            "answerIndex": 0,
            "rubric": "1 mark: Equal and opposite contributions σ/(2ε₀) − σ/(2ε₀) = 0.",
            "id": "phy-ch01-t2-q6"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Dipole Stability",
            "question": "An electric dipole placed in a uniform electric field is in unstable equilibrium when the angle θ between p and E is:",
            "options": [
              "0°",
              "90°",
              "180°",
              "270°"
            ],
            "answerIndex": 2,
            "rubric": "1 mark: At θ = 180°, τ = 0 but potential energy U = +pE is maximum (unstable).",
            "id": "phy-ch01-t2-q7"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Flux Through Cylinder",
            "question": "A dipole of moment p is enclosed inside a closed cylindrical surface. The net electric flux leaving the cylinder is:",
            "options": [
              "2p/ε₀",
              "p/ε₀",
              "Zero",
              "−q/ε₀"
            ],
            "answerIndex": 2,
            "rubric": "1 mark: Net charge of a dipole is +q − q = 0, hence Φ = 0 by Gauss's law.",
            "id": "phy-ch01-t2-q8"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Vector Form",
            "question": "A uniform electric field is given by E = 3 × 10³ î N/C. The flux of this field through a square of side 10 cm whose plane is parallel to the y-z plane is:",
            "options": [
              "30 N·m²/C",
              "300 N·m²/C",
              "3 N·m²/C",
              "0"
            ],
            "answerIndex": 0,
            "rubric": "1 mark: Area vector A = (0.1)² î = 0.01 î m². Φ = E·A = 3000 × 0.01 = 30 N·m²/C.",
            "id": "phy-ch01-t2-q9"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Charge Sharing",
            "question": "Two identical conducting spheres A and B carry charges +10 μC and −4 μC. After touching and separating them, the charge on each sphere is:",
            "options": [
              "+7 μC",
              "+3 μC",
              "−3 μC",
              "+6 μC"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: Total charge = +6 μC; shared equally → +3 μC each.",
            "id": "phy-ch01-t2-q10"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Dimensions of ε₀",
            "question": "The dimensional formula for permittivity of free space ε₀ is:",
            "options": [
              "[M⁻¹ L⁻³ T⁴ A²]",
              "[M L³ T⁻³ A⁻¹]",
              "[M⁻¹ L⁻³ T³ A²]",
              "[M L² T⁻² A⁻²]"
            ],
            "answerIndex": 0,
            "rubric": "1 mark from ε₀ = q²/(4πFr²) = [A²T²]/([MLT⁻²][L²]) = [M⁻¹L⁻³T⁴A²].",
            "id": "phy-ch01-t2-q11"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Neutral Point",
            "question": "Two charges +q and +4q are separated by distance d. The electric field is zero at a distance from +q equal to:",
            "options": [
              "d/3",
              "d/4",
              "d/5",
              "2d/3"
            ],
            "answerIndex": 0,
            "rubric": "1 mark: kq/x² = k(4q)/(d−x)² ⇒ d − x = 2x ⇒ x = d/3.",
            "id": "phy-ch01-t2-q12"
          },
          {
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Conductor Cavity",
            "question": "Assertion (A): If a point charge is placed outside a hollow closed metallic shell, the electric field inside the cavity remains zero.\nReason (R): Free electrons in the conductor redistribute to cancel the external electric field everywhere inside the conductor.",
            "options": [
              "Both Assertion (A) and Reason (R) are true, and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true, but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true, but Reason (R) is false.",
              "Assertion (A) is false, but Reason (R) is true."
            ],
            "answerIndex": 0,
            "rubric": "1 mark: Both A and R are true, and R correctly explains A (electrostatic shielding).",
            "id": "phy-ch01-t2-q13"
          },
          {
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Gauss's Law Symmetry",
            "question": "Assertion (A): Gauss's law is applicable only to symmetrical charge distributions.\nReason (R): The law holds for any closed surface enclosing a charge, though symmetry simplifies calculating the surface integral.",
            "options": [
              "Both Assertion (A) and Reason (R) are true, and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true, but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true, but Reason (R) is false.",
              "Assertion (A) is false, but Reason (R) is true."
            ],
            "answerIndex": 3,
            "rubric": "1 mark: A is false (it is universally valid) and R is true.",
            "id": "phy-ch01-t2-q14"
          },
          {
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Dipole Field Direction",
            "question": "Assertion (A): At an axial point, the electric field of a dipole points along p, whereas at an equatorial point it points opposite to p.\nReason (R): At an axial point the nearer charge dominates, and at an equatorial point the vertical components cancel while horizontal components point from +q to −q.",
            "options": [
              "Both Assertion (A) and Reason (R) are true, and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true, but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true, but Reason (R) is false.",
              "Assertion (A) is false, but Reason (R) is true."
            ],
            "answerIndex": 0,
            "rubric": "1 mark: Both A and R are true, and R correctly explains A.",
            "id": "phy-ch01-t2-q15"
          },
          {
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Flux Through Tilted Plane",
            "question": "A uniform electric field E = 4 × 10³ î N/C passes through a flat square surface of side 20 cm whose normal makes an angle of 60° with the x-axis. Find the electric flux through the surface.",
            "hint": "Use Φ = E A cos θ, converting cm to m.",
            "rubric": "0.5 mark for A = 0.04 m²; 0.5 mark for Φ = EA cos θ; 1 mark for 80 N·m²/C.",
            "modelAnswer": "Given: E = 4 × 10³ N/C, side = 0.2 m ⇒ A = (0.2)² = 0.04 m², θ = 60°.\nΦ = E A cos θ = (4 × 10³)(0.04)(cos 60°)\n= 160 × 0.5 = 80 N·m²·C⁻¹.",
            "id": "phy-ch01-t2-q16"
          },
          {
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Electric Field Lines Sketch",
            "question": "Describe the shape of electric field lines for: (a) a single isolated positive point charge (q > 0), and (b) an electric dipole (+q and −q separated by a small distance). Give one reason why field lines are normal to a conductor surface in equilibrium.",
            "hint": "Mention radial lines for (a), curved lines from +q to −q for (b), and zero tangential component on conductor.",
            "rubric": "0.5 mark for (a), 0.5 mark for (b), 1 mark for explanation of normal field lines.",
            "modelAnswer": "(a) Single positive point charge (q > 0): Straight lines starting at the charge and extending radially outward to infinity uniformly in all directions.\n(b) Electric dipole: Curved continuous lines originating from +q and terminating on −q, symmetrical about the dipole axis.\nNormal to conductor: If E had a tangential component along a conductor's surface, free electrons would experience a force and move, violating electrostatic equilibrium.",
            "id": "phy-ch01-t2-q17"
          },
          {
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Third Sphere Charge Sharing",
            "question": "Two identical metal spheres A and B have charges +6.5 × 10⁻⁷ C each and are separated by 50 cm. A third identical uncharged sphere C is touched to A, then touched to B, and finally removed. Calculate the new electrostatic force between A and B.",
            "hint": "Track charges after each contact: A & C share equally, then B & C share equally.",
            "rubric": "0.5 mark for q_A' = q/2; 0.5 mark for q_B' = 3q/4; 1 mark for final force F' = 5.7 × 10⁻³ N.",
            "modelAnswer": "Let initial charge q = 6.5 × 10⁻⁷ C, r = 0.5 m.\nAfter touching C to A: q_A' = q/2, q_C = q/2.\nAfter touching C to B: q_B' = (q + q/2)/2 = 3q/4.\nNew force between A and B:\nF' = k q_A' q_B' / r² = (3/8) · (k q² / r²)\n= (3/8) × [9 × 10⁹ × (6.5 × 10⁻⁷)² / (0.5)²]\n= (3/8) × 1.521 × 10⁻² ≈ 5.7 × 10⁻³ N.",
            "id": "phy-ch01-t2-q18"
          },
          {
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Equatorial Field Derivation",
            "question": "Derive the expression for the electric field at a point on the equatorial plane of an electric dipole of length 2a and charges ±q at distance r from its centre.",
            "hint": "Resolve fields due to +q and −q into components parallel and perpendicular to the dipole axis.",
            "rubric": "0.5 mark for distance √(r² + a²) and geometry; 1.5 marks for resolving components and summing 2E cos θ; 1 mark for final vector form for r ≫ a.",
            "modelAnswer": "Consider a point P on the perpendicular bisector of dipole AB (length 2a) at distance r from centre O. Distance AP = BP = √(r² + a²).\nMagnitudes of fields due to +q and −q are equal:\nE_+ = E_− = q / [4πε₀(r² + a²)].\nLet angle ∠PAB = ∠PBA = θ. Components perpendicular to the axis (E sin θ) cancel each other. Components parallel to the axis (E cos θ) add up directed opposite to p:\nE_eq = 2 E_+ cos θ.\nFrom geometry, cos θ = a / √(r² + a²).\nE_eq = 2 · [q / (4πε₀(r² + a²))] · [a / √(r² + a²)]\n= (1 / 4πε₀) · [2aq / (r² + a²)^(3/2)] = (1 / 4πε₀) · [p / (r² + a²)^(3/2)].\nFor r ≫ a: E_eq = (1 / 4πε₀) · (p / r³), directed opposite to p.",
            "id": "phy-ch01-t2-q19"
          },
          {
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Gauss Law Flux Numerical",
            "question": "An electric field is given by E = (αx) î N/C, where α = 800 N/(C·m). A cube of side a = 0.1 m lies with its left face at x = a and right face at x = 2a (faces perpendicular to the x-axis). Calculate: (i) the net electric flux through the cube, and (ii) the charge enclosed within the cube.",
            "hint": "Only left (x = a) and right (x = 2a) faces contribute non-zero flux.",
            "rubric": "1 mark for Φ_L = −αa³ and Φ_R = +2αa³; 1 mark for net Φ = αa³ = 0.8 N·m²/C; 1 mark for q = ε₀Φ = 7.08 × 10⁻¹² C.",
            "modelAnswer": "For the cube of side a = 0.1 m, E acts only along +x direction.\nFlux through top, bottom, front, and back faces is zero (E ⊥ area vector).\n- At left face (x = a = 0.1 m): E_L = αa, n̂ = −î ⇒ Φ_L = −(αa)(a²) = −αa³.\n- At right face (x = 2a = 0.2 m): E_R = 2αa, n̂ = +î ⇒ Φ_R = +(2αa)(a²) = +2αa³.\n(i) Net flux Φ = Φ_R + Φ_L = 2αa³ − αa³ = αa³ = 800 × (0.1)³ = 0.8 N·m²·C⁻¹.\n(ii) Charge enclosed by Gauss's law:\nq = ε₀Φ = (8.854 × 10⁻¹²)(0.8) ≈ 7.08 × 10⁻¹² C.",
            "id": "phy-ch01-t2-q20"
          },
          {
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Torque & Period / Dipoles",
            "question": "Define electric dipole moment. An electric dipole of dipole moment 4 × 10⁻⁵ C·m is kept parallel to a uniform electric field of 10⁴ N/C. How much work is done in rotating it through 60° from this stable position? Also state the torque acting on it at 60°.",
            "hint": "Use W = pE(cos θ₁ − cos θ₂) and τ = pE sin θ.",
            "rubric": "1 mark for definition of p; 1 mark for W = pE(1 − cos 60°) = 0.2 J; 1 mark for τ = pE sin 60° = 0.346 N·m.",
            "modelAnswer": "Electric dipole moment (p) is the product of the magnitude of either charge and the separation between the two equal and opposite charges (p = q × 2a), directed from −q to +q.\nGiven: p = 4 × 10⁻⁵ C·m, E = 10⁴ N/C, θ₁ = 0°, θ₂ = 60°.\nWork done W = pE(cos 0° − cos 60°) = (4 × 10⁻⁵)(10⁴)(1 − 0.5) = 0.2 J.\nTorque at θ = 60°: τ = pE sin 60° = (4 × 10⁻⁵)(10⁴)(√3/2) = 0.2√3 ≈ 0.346 N·m.",
            "id": "phy-ch01-t2-q21"
          },
          {
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "Gauss Law: Plane Sheet & Two Sheets",
            "question": "Using Gauss's law, derive the electric field due to a uniformly charged infinite plane sheet of surface charge density σ. Hence determine the electric field in the three regions (left, between, right) for two large parallel sheets carrying charge densities +σ₁ and −σ₂ (with σ₁ > σ₂).",
            "hint": "Choose a cylindrical pillbox piercing the sheet perpendicularly.",
            "rubric": "2.5 marks for Gaussian pillbox derivation E = σ/(2ε₀); 2.5 marks for superposition in all three regions.",
            "modelAnswer": "Derivation: Consider an infinite plane sheet with uniform surface charge density σ. Take a cylindrical Gaussian pillbox of cross-sectional area A piercing the sheet perpendicularly so its two flat faces lie symmetrically on either side.\n- Curved surface: E ∥ sheet normal, so E ⊥ dS ⇒ flux = 0.\n- Flat faces: E ∥ dS on both faces ⇒ Φ = EA + EA = 2EA.\nCharge enclosed: q_in = σA.\nBy Gauss's law: 2EA = σA/ε₀ ⇒ E = σ / (2ε₀), independent of distance from the sheet.\n\nTwo parallel sheets (+σ₁ on left, −σ₂ on right, taking right as +x):\n1. Region I (left of both): E₁ = −σ₁/(2ε₀), E₂ = +σ₂/(2ε₀) ⇒ E_I = −(σ₁ − σ₂)/(2ε₀) (to the left).\n2. Region II (between sheets): E₁ = +σ₁/(2ε₀), E₂ = +σ₂/(2ε₀) ⇒ E_II = +(σ₁ + σ₂)/(2ε₀) (to the right).\n3. Region III (right of both): E₁ = +σ₁/(2ε₀), E₂ = −σ₂/(2ε₀) ⇒ E_III = +(σ₁ − σ₂)/(2ε₀) (to the right).",
            "id": "phy-ch01-t2-q22"
          },
          {
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "Superposition & Equilibrium Case",
            "question": "(a) Four point charges q_A = +2 μC, q_B = −5 μC, q_C = +2 μC, and q_D = −5 μC are placed at the four corners of a square ABCD of side 10 cm. Find the net force on a charge of +1 μC placed at the centre of the square.\n(b) Two point charges q₁ = +4 × 10⁻⁹ C and q₂ = −4 × 10⁻⁹ C are placed 10 cm apart. Calculate the electric field at the midpoint of the line joining them, and find the force experienced by a test charge of −1.5 × 10⁻⁹ C placed at this midpoint.",
            "hint": "Use symmetry for (a). For (b), both fields point in the same direction (from +q₁ toward −q₂).",
            "rubric": "2 marks for (a) showing opposite corner forces cancel → net force = 0; 2 marks for (b) E = 2kq/r² = 2.88 × 10⁴ N/C; 1 mark for F = q₀E = 4.32 × 10⁻⁵ N toward q₁.",
            "modelAnswer": "(a) Let O be the centre of square ABCD. Distance OA = OB = OC = OD = d.\n- Forces on +1 μC due to q_A (+2 μC) and q_C (+2 μC) are equal in magnitude and opposite in direction (repulsive along AC), so they cancel.\n- Forces due to q_B (−5 μC) and q_D (−5 μC) are equal in magnitude and opposite in direction (attractive along BD), so they cancel.\nTherefore, the net force on +1 μC at the centre O is zero.\n\n(b) Distance from midpoint to each charge: r = 5 cm = 0.05 m.\nField due to q₁ (+4 × 10⁻⁹ C) points away from q₁ (towards q₂).\nField due to q₂ (−4 × 10⁻⁹ C) points towards q₂ (same direction).\nNet field E = E₁ + E₂ = 2 × (k |q₁| / r²)\n= 2 × [9 × 10⁹ × 4 × 10⁻⁹ / (0.05)²] = 72 / 0.0025 = 2.88 × 10⁴ N/C (directed from q₁ to q₂).\nForce on q₀ = −1.5 × 10⁻⁹ C:\nF = q₀ E = (−1.5 × 10⁻⁹)(2.88 × 10⁴) = −4.32 × 10⁻⁵ N.\nMagnitude = 4.32 × 10⁻⁵ N, directed opposite to E (towards q₁).",
            "id": "phy-ch01-t2-q23"
          }
        ]
      },
      {
        "id": "phy-ch01-t3",
        "title": "Mastery / Tough Test — Electric Charges and Fields",
        "level": 3,
        "levelLabel": "Mastery / Tough",
        "durationMins": 90,
        "totalMarks": 40,
        "sourceTag": "HOTS & Competency 2026-27",
        "questions": [
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Electrostatic Shielding",
            "question": "A point charge +q is placed at the centre of an uncharged conducting spherical shell. If another charge Q is placed outside the shell, which statement is TRUE?",
            "options": [
              "The inner charge +q experiences a net force from Q",
              "The outer charge Q experiences zero force",
              "The outer surface charge density remains uniform",
              "The inner charge +q is completely shielded from the field of Q"
            ],
            "answerIndex": 3,
            "rubric": "1 mark: The conducting shell shields the cavity completely from external fields, so +q experiences no force from Q (whereas outer Q does feel force from induced +q on the outer surface).",
            "id": "phy-ch01-t3-q1"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Cavity Screening",
            "question": "A point charge +q is placed at the centre of an isolated uncharged conducting shell of inner radius a and outer radius b. The surface charge densities on the inner and outer surfaces respectively are:",
            "options": [
              "−q/(4πa²) and +q/(4πb²)",
              "+q/(4πa²) and −q/(4πb²)",
              "0 and +q/(4πb²)",
              "−q/(4πa²) and 0"
            ],
            "answerIndex": 0,
            "rubric": "1 mark: Induced charge −q on inner wall (4πa²) and +q on outer wall (4πb²).",
            "id": "phy-ch01-t3-q2"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Charge Distribution",
            "question": "A total charge Q is divided into two parts q and (Q − q) separated by a fixed distance r. The repulsive force between them is maximum when q/Q equals:",
            "options": [
              "1/4",
              "1/3",
              "1/2",
              "2/3"
            ],
            "answerIndex": 2,
            "rubric": "1 mark: Maximising f(q) = q(Q−q) gives df/dq = Q − 2q = 0 ⇒ q = Q/2.",
            "id": "phy-ch01-t3-q3"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Ring Maximum Field",
            "question": "The electric field along the axis of a uniformly charged thin ring of radius R is maximum at a distance x from its centre equal to:",
            "options": [
              "R",
              "R/√2",
              "R/2",
              "√2 R"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: E = kQx/(R²+x²)^(3/2); setting dE/dx = 0 yields x = R/√2.",
            "id": "phy-ch01-t3-q4"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Field & Work",
            "question": "A particle of mass m and charge −q enters the region between two parallel plates of length L with horizontal velocity v₀. If a uniform upward field E acts between the plates, the vertical deflection at the exit is:",
            "options": [
              "qEL²/(2mv₀²)",
              "qEL/(2mv₀²)",
              "qE²L²/(mv₀²)",
              "qEL²/(mv₀)"
            ],
            "answerIndex": 0,
            "rubric": "1 mark: Time t = L/v₀, acceleration a = qE/m, y = ½at² = qEL²/(2mv₀²).",
            "id": "phy-ch01-t3-q5"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Equilibrium Pendulum",
            "question": "Two small spheres each of mass m and charge q are suspended from the same point by light insulating strings of length l. At small equilibrium angle θ with the vertical, which relation holds?",
            "options": [
              "q² = 16πε₀ mgl² sin²θ tanθ",
              "q² = 4πε₀ mgl² sin²θ tanθ",
              "q² = 8πε₀ mgl² sinθ tanθ",
              "q² = 16πε₀ mgl² cos²θ tanθ"
            ],
            "answerIndex": 0,
            "rubric": "1 mark: r = 2l sinθ ⇒ F = q²/(4πε₀·4l²sin²θ) = mg tanθ ⇒ q² = 16πε₀ mgl² sin²θ tanθ.",
            "id": "phy-ch01-t3-q6"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Flux Through Hemisphere",
            "question": "A point charge q is placed at the centre of the flat circular base of a hollow open hemisphere of radius R. The electric flux passing through the curved hemispherical surface is:",
            "options": [
              "q/ε₀",
              "q/(2ε₀)",
              "q/(4ε₀)",
              "Zero"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: Close the surface with another hemisphere to form a sphere; flux through curved half is q/(2ε₀).",
            "id": "phy-ch01-t3-q7"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Square Open Flux",
            "question": "A point charge +q is placed at a height a/2 directly above the centre of a square of side a. The electric flux passing through the square is:",
            "options": [
              "q/ε₀",
              "q/(2ε₀)",
              "q/(4ε₀)",
              "q/(6ε₀)"
            ],
            "answerIndex": 3,
            "rubric": "1 mark: Treat the square as one face of a cube of side a enclosing q at its centre → q/(6ε₀).",
            "id": "phy-ch01-t3-q8"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Field Line Density",
            "question": "A field line enters a region where lines are twice as closely spaced as before. If the initial electric field was E, the field magnitude in the new region (3D) is:",
            "options": [
              "2E",
              "4E",
              "E/2",
              "√2 E"
            ],
            "answerIndex": 0,
            "rubric": "1 mark: Electric field strength is directly proportional to the density (number per unit area normal to E) of field lines → 2E.",
            "id": "phy-ch01-t3-q9"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Null Point Outside",
            "question": "Two point charges +9q and −q are placed distance d apart. Where does the net electric field vanish?",
            "options": [
              "d/3 from −q between them",
              "d/2 from −q on the side away from +9q",
              "d/4 from +9q between them",
              "3d/4 from −q away from +9q"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: Null point lies outside, nearer smaller magnitude −q: k(9q)/(d+x)² = kq/x² ⇒ d+x = 3x ⇒ x = d/2.",
            "id": "phy-ch01-t3-q10"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Shell Ratio",
            "question": "Two concentric thin spherical shells of radii R and 2R carry charges Q and 2Q respectively. The ratio of electric field magnitudes at distances 3R/2 and 3R from their common centre is:",
            "options": [
              "4 : 3",
              "3 : 4",
              "2 : 1",
              "1 : 1"
            ],
            "answerIndex": 0,
            "rubric": "1 mark: At 3R/2, q_in = Q ⇒ E₁ = kQ/(9R²/4) = 4kQ/(9R²). At 3R, q_in = 3Q ⇒ E₂ = k(3Q)/(9R²) = 3kQ/(9R²). Ratio E₁:E₂ = 4:3.",
            "id": "phy-ch01-t3-q11"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Electron vs Proton",
            "question": "An electron and a proton are released from rest in the same uniform electric field E for the same time t. The ratio of the distance covered by the electron to that by the proton is:",
            "options": [
              "1",
              "m_e / m_p",
              "m_p / m_e",
              "√(m_p / m_e)"
            ],
            "answerIndex": 2,
            "rubric": "1 mark: s = ½(eE/m)t² ∝ 1/m, so s_e/s_p = m_p/m_e.",
            "id": "phy-ch01-t3-q12"
          },
          {
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Non-zero Flux",
            "question": "Assertion (A): If the net electric flux through a closed Gaussian surface is zero, the electric field must be zero at every point on that surface.\nReason (R): Zero net flux only guarantees that the net enclosed charge is zero, not that E vanishes everywhere.",
            "options": [
              "Both Assertion (A) and Reason (R) are true, and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true, but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true, but Reason (R) is false.",
              "Assertion (A) is false, but Reason (R) is true."
            ],
            "answerIndex": 3,
            "rubric": "1 mark: A is false (e.g., dipole inside surface or external field passing straight through), R is true.",
            "id": "phy-ch01-t3-q13"
          },
          {
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Shell Inside Field",
            "question": "Assertion (A): A point charge placed inside a cavity of a neutral spherical conductor always induces a charge −q on the inner wall, even if the charge is off-centre.\nReason (R): A Gaussian surface drawn inside the conducting material encloses zero net charge since E = 0 inside a conductor.",
            "options": [
              "Both Assertion (A) and Reason (R) are true, and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true, but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true, but Reason (R) is false.",
              "Assertion (A) is false, but Reason (R) is true."
            ],
            "answerIndex": 0,
            "rubric": "1 mark: Both A and R are true, and R correctly explains A.",
            "id": "phy-ch01-t3-q14"
          },
          {
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Dipole Oscillation",
            "question": "Assertion (A): A short electric dipole released from a small angle θ in a uniform electric field executes simple harmonic motion.\nReason (R): The restoring torque τ = −pE sin θ ≈ −pE θ is directly proportional to angular displacement θ for small angles.",
            "options": [
              "Both Assertion (A) and Reason (R) are true, and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true, but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true, but Reason (R) is false.",
              "Assertion (A) is false, but Reason (R) is true."
            ],
            "answerIndex": 0,
            "rubric": "1 mark: Both A and R are true, and R correctly explains A.",
            "id": "phy-ch01-t3-q15"
          },
          {
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Charged Ring Field",
            "question": "Write the expression for the electric field at a point on the axis of a uniformly charged circular ring of radius R and charge Q at distance x from its centre. At what distance x does E attain its maximum value? (Derivation not required.)",
            "hint": "Differentiate or recall E_max occurs at x = R/√2.",
            "rubric": "1 mark for correct expression; 1 mark for x = R/√2 (both sides ±R/√2).",
            "modelAnswer": "The electric field along the axis of a uniformly charged ring of radius R and charge Q at distance x from its centre is:\nE = (1 / 4πε₀) · [Qx / (R² + x²)^(3/2)], directed along the axis away from the ring (for Q > 0).\nThe electric field attains its maximum magnitude at x = ±R / √2.",
            "id": "phy-ch01-t3-q16"
          },
          {
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Concentric Shells Field",
            "question": "A conducting sphere of radius R₁ carries charge +q and is surrounded by a concentric thin conducting shell of radius R₂ carrying charge +Q. Find the electric field at a distance r where: (i) R₁ < r < R₂, and (ii) r > R₂.",
            "hint": "Apply Gauss's law using spherical surfaces of radius r in both regions.",
            "rubric": "1 mark for E = q/(4πε₀r²) for R₁ < r < R₂; 1 mark for E = (q+Q)/(4πε₀r²) for r > R₂.",
            "modelAnswer": "Applying Gauss's law to concentric spherical Gaussian surfaces of radius r:\n(i) For R₁ < r < R₂: Enclosed charge is only +q.\nE(4πr²) = q/ε₀ ⇒ E = q / (4πε₀r²).\n(ii) For r > R₂: Enclosed charge is (q + Q).\nE(4πr²) = (q + Q)/ε₀ ⇒ E = (q + Q) / (4πε₀r²).",
            "id": "phy-ch01-t3-q17"
          },
          {
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Dipole Field Vector Analysis",
            "question": "A particle of mass m and charge −q travels horizontally with speed v between two oppositely charged horizontal plates of length L producing a vertical electric field E (upward). Show that its trajectory inside the plates is parabolic.",
            "hint": "Express x = vt and y = ½at², then eliminate t.",
            "rubric": "1 mark for equations of motion x = vt and y = ½(qE/m)t²; 1 mark for parabolic equation y = (qE/2mv²)x².",
            "modelAnswer": "Take the horizontal direction as x-axis and downward vertical direction as y-axis.\nHorizontal motion (no force): x = vt ⇒ t = x/v.\nVertical motion (downward electrostatic force F = qE, neglecting gravity): a_y = qE/m.\ny = ½ a_y t² = ½ (qE/m) (x/v)² = (qE / 2mv²) x².\nSince y ∝ x², the trajectory of the charged particle is a parabola.",
            "id": "phy-ch01-t3-q18"
          },
          {
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Conical Pendulum / Oil Drop",
            "question": "In a Millikan-type experiment, an oil drop carrying 12 excess electrons is held stationary in a uniform electric field of 2.55 × 10⁴ N/C. If the density of oil is 1.26 g/cm³, estimate the radius of the drop. (Take g = 9.81 m/s², e = 1.6 × 10⁻¹⁹ C)",
            "hint": "Equate electrostatic force neE to weight (4/3)πr³ρg.",
            "rubric": "1 mark for equilibrium equation neE = (4/3)πr³ρg; 1 mark for substitution in SI units; 1 mark for r ≈ 9.81 × 10⁻⁷ m.",
            "modelAnswer": "Given: n = 12, e = 1.6 × 10⁻¹⁹ C, E = 2.55 × 10⁴ N/C, ρ = 1.26 g/cm³ = 1260 kg/m³, g = 9.81 m/s².\nFor the drop to remain stationary, electrostatic force equals weight:\nneE = mg = (4/3) π r³ ρ g\nr³ = (3neE) / (4πρg)\n= (3 × 12 × 1.6 × 10⁻¹⁹ × 2.55 × 10⁴) / (4 × 3.1416 × 1260 × 9.81)\n= 1.4688 × 10⁻¹³ / 1.5532 × 10⁵ ≈ 9.46 × 10⁻¹⁹ m³.\nr = (9.46 × 10⁻¹⁹)^(1/3) ≈ 9.81 × 10⁻⁷ m.",
            "id": "phy-ch01-t3-q19"
          },
          {
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Two Parallel Plates + Non-Uniform Flux",
            "question": "An electric field E = (200 î) N/C for x > 0 and E = (−200 î) N/C for x < 0 passes through a right circular cylinder of length 20 cm and radius 5 cm whose centre is at the origin and axis lies along the x-axis. Find: (i) the net outward flux through each flat face, (ii) the flux through the curved side, and (iii) the net charge inside the cylinder.",
            "hint": "Note that both outward normals point along E at the flat faces, so fluxes add up!",
            "rubric": "1 mark for each flat face flux = +1.57 N·m²/C (total 3.14 N·m²/C); 1 mark for curved flux = 0; 1 mark for q = ε₀Φ = 2.78 × 10⁻¹¹ C.",
            "modelAnswer": "Area of each flat face: A = πr² = π(0.05)² ≈ 7.854 × 10⁻³ m².\n(i) Right face (x = +0.1 m): E = +200 î, dS = +A î ⇒ Φ_R = 200 × 7.854 × 10⁻³ = +1.57 N·m²/C.\nLeft face (x = −0.1 m): E = −200 î, dS = −A î ⇒ Φ_L = (−200)(−7.854 × 10⁻³) = +1.57 N·m²/C.\n(ii) Curved surface: E ⊥ dS everywhere, so Φ_curved = 0.\nTotal outward flux Φ = 1.57 + 1.57 + 0 = 3.14 N·m²/C.\n(iii) Net enclosed charge by Gauss's law:\nq = ε₀Φ = (8.854 × 10⁻¹²)(3.14) ≈ 2.78 × 10⁻¹¹ C.",
            "id": "phy-ch01-t3-q20"
          },
          {
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Dipole Oscillation Period",
            "question": "Show that a short electric dipole of dipole moment p and moment of inertia I suspended in a uniform electric field E executes simple harmonic motion when displaced by a small angle θ from its stable equilibrium position. Derive the expression for its time period T.",
            "hint": "Use τ = Iα = −pE sin θ and small angle approximation sin θ ≈ θ.",
            "rubric": "1 mark for restoring torque τ = −pE sin θ ≈ −pEθ; 1 mark for angular SHM equation α = −(pE/I)θ; 1 mark for T = 2π√(I/pE).",
            "modelAnswer": "When a dipole of moment p is rotated through a small angle θ from stable equilibrium (θ = 0°), the restoring torque is:\nτ = −pE sin θ.\nFor small angular displacements (in radians), sin θ ≈ θ, so τ = −pEθ.\nFrom rotational dynamics, τ = Iα = I(d²θ/dt²).\nTherefore: I(d²θ/dt²) = −pEθ ⇒ d²θ/dt² = −(pE / I) θ.\nThis is the standard equation of angular SHM, d²θ/dt² = −ω²θ, with ω = √(pE / I).\nHence, the time period of small oscillations is:\nT = 2π / ω = 2π √(I / pE).",
            "id": "phy-ch01-t3-q21"
          },
          {
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "Dipole Field General Point + Numerical",
            "question": "Derive the expression for the magnitude and direction of the electric field due to a short electric dipole at any general point (r, θ) with respect to the dipole centre and axis. Use it to verify the axial (θ = 0°) and equatorial (θ = 90°) cases, and find E at r = 1 m, θ = 60° for p = 2 × 10⁻⁸ C·m.",
            "hint": "Resolve p into p cos θ (axial) and p sin θ (equatorial) components at the point P.",
            "rubric": "2 marks for component resolution and E = (kp/r³)√(1 + 3cos²θ); 1 mark for tan α = ½ tan θ; 1 mark for axial/equatorial check; 1 mark for numerical E = 238.1 N/C.",
            "modelAnswer": "Resolve dipole moment p along OP (radial component p_r = p cos θ) and perpendicular to OP (transverse component p_θ = p sin θ).\nAt P(r, θ) (for r ≫ a):\n- Radial component of field (axial due to p_r): E_r = (1/4πε₀)(2p cos θ / r³).\n- Transverse component (equatorial due to p_θ): E_θ = (1/4πε₀)(p sin θ / r³).\nSince E_r ⊥ E_θ, resultant field magnitude:\nE = √(E_r² + E_θ²) = (1/4πε₀)(p/r³) √(4cos²θ + sin²θ) = (1/4πε₀)(p/r³) √(1 + 3cos²θ).\nAngle α made by E with the radial vector OP: tan α = E_θ / E_r = (1/2) tan θ.\nSpecial cases:\n- θ = 0° (axial): E = (1/4πε₀)(2p/r³), α = 0° (along p).\n- θ = 90° (equatorial): E = (1/4πε₀)(p/r³), α = 90° (opposite to p).\nNumerical (p = 2 × 10⁻⁸ C·m, r = 1 m, θ = 60°, cos 60° = 0.5):\nE = (9 × 10⁹)(2 × 10⁻⁸ / 1³) √(1 + 3 × 0.25) = 180 √1.75 ≈ 180 × 1.3229 ≈ 238.1 N/C.",
            "id": "phy-ch01-t3-q22"
          },
          {
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "Case-Based: Electrostatic Shielding & Gauss Law",
            "question": "Read carefully: A thin metallic spherical shell of inner radius a and outer radius b is initially uncharged. A point charge +q is placed at its centre O. Later, an external uniform electric field is switched on outside the shell.\n(a) Find the charge induced on the inner and outer surfaces of the shell before the external field is applied.\n(b) Calculate the electric field at distances r < a, a < r < b, and r > b before the external field is applied.\n(c) Once the external field is switched on, does the charge distribution on the inner surface change? Does the outer surface distribution change? Explain why.\n(d) Explain why staying inside a car during a lightning strike is safer than standing under a tree.",
            "hint": "Apply Gauss's law inside the conductor metal (E = 0) and electrostatic shielding principles.",
            "rubric": "1 mark for (a); 1.5 marks for (b); 1.5 marks for (c); 1 mark for (d).",
            "modelAnswer": "(a) Drawing a Gaussian sphere inside the metal (a < r < b), E = 0 ⇒ q_enclosed = 0. Thus, inner surface gets induced charge −q. By conservation of charge on the neutral shell, outer surface gets +q.\n(b) Before external field:\n- For r < a: E = q / (4πε₀r²) (radially outward).\n- For a < r < b (inside conductor metal): E = 0.\n- For r > b: q_in = +q − q + q = +q ⇒ E = q / (4πε₀r²) (radially outward).\n(c) After switching on the external field:\n- Outer surface charge distribution becomes NON-UNIFORM to cancel the external field inside the conductor.\n- Inner surface charge distribution remains UNIFORM (−q), because the conductor shields the interior cavity completely from external electrostatic fields.\n(d) A car's metallic body acts as a closed conducting shell (Faraday cage). By electrostatic shielding, the electric field inside the hollow metal body stays zero even during a lightning discharge, routing current harmlessly around the outer skin to the ground.",
            "id": "phy-ch01-t3-q23"
          }
        ]
      }
    ]
  },
  {
    "id": "phy-ch02",
    "number": 2,
    "title": "Electrostatic Potential and Capacitance",
    "unit": "Unit I: Electrostatics",
    "book": "NCERT Part I",
    "weightage": 6,
    "keyTopics": [
      "Electrostatic potential & equipotential surfaces",
      "Potential energy of charges & dipole in field",
      "Conductors, dielectrics & polarisation",
      "Parallel plate capacitor, combinations & energy stored"
    ],
    "deletedTopics": [
      "Van de Graaff generator",
      "Energy stored in capacitor detailed integral derivation (formula & numericals retained)"
    ],
    "tests": [
      {
        "id": "phy-ch02-t1",
        "title": "Foundation Test — Electrostatic Potential and Capacitance",
        "level": 1,
        "levelLabel": "Foundation",
        "durationMins": 60,
        "totalMarks": 40,
        "sourceTag": "NCERT Direct & Core (2026-27)",
        "questions": [
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "SI Unit",
            "question": "Which of the following is equivalent to 1 volt (V)?",
            "options": [
              "1 J·C",
              "1 J/C",
              "1 N/C",
              "1 C/J"
            ],
            "answerIndex": 1,
            "rubric": "1 mark for V = W/q ⇒ 1 V = 1 J/C.",
            "id": "phy-ch02-t1-q1"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Point Charge Potential",
            "question": "The electrostatic potential due to a point charge +q at a distance r in vacuum varies as:",
            "options": [
              "1/r²",
              "1/r",
              "r",
              "1/r³"
            ],
            "answerIndex": 1,
            "rubric": "1 mark for V = q/(4πε₀r) ∝ 1/r.",
            "id": "phy-ch02-t1-q2"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Equipotential Surface",
            "question": "The work done in moving a charge of 5 C between two points on an equipotential surface at potential 10 V is:",
            "options": [
              "50 J",
              "2 J",
              "0 J",
              "10 J"
            ],
            "answerIndex": 2,
            "rubric": "1 mark for W = qΔV = 5 × (10 − 10) = 0 J.",
            "id": "phy-ch02-t1-q3"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Field-Potential Relation",
            "question": "Electric field lines are always oriented relative to equipotential surfaces at an angle of:",
            "options": [
              "0°",
              "45°",
              "60°",
              "90°"
            ],
            "answerIndex": 3,
            "rubric": "1 mark: E is perpendicular (90°) to equipotential surfaces in the direction of decreasing potential.",
            "id": "phy-ch02-t1-q4"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Dipole Potential",
            "question": "The electrostatic potential at any point on the equatorial plane of an electric dipole is:",
            "options": [
              "kp/r²",
              "2kp/r²",
              "Zero",
              "kp/r³"
            ],
            "answerIndex": 2,
            "rubric": "1 mark: Distances to +q and −q are equal, so V = kq/r − kq/r = 0.",
            "id": "phy-ch02-t1-q5"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Capacitance Unit",
            "question": "The SI unit of capacitance is farad (F), which is equal to:",
            "options": [
              "1 V/C",
              "1 C/V",
              "1 J/V",
              "1 C·V"
            ],
            "answerIndex": 1,
            "rubric": "1 mark for C = Q/V ⇒ 1 F = 1 C/V.",
            "id": "phy-ch02-t1-q6"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Parallel Plate Capacitor",
            "question": "The capacitance of a parallel plate air capacitor is C. If the separation between the plates is doubled, the new capacitance becomes:",
            "options": [
              "2C",
              "4C",
              "C/2",
              "C/4"
            ],
            "answerIndex": 2,
            "rubric": "1 mark for C = ε₀A/d ⇒ doubling d halves C.",
            "id": "phy-ch02-t1-q7"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Dielectric Slab",
            "question": "Inserting a dielectric slab of constant K completely between the plates of a parallel plate capacitor changes its capacitance by a factor of:",
            "options": [
              "1/K",
              "K",
              "K²",
              "1/K²"
            ],
            "answerIndex": 1,
            "rubric": "1 mark for C' = Kε₀A/d = KC.",
            "id": "phy-ch02-t1-q8"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Series Capacitors",
            "question": "Two capacitors of 4 μF and 4 μF are connected in series. Their equivalent capacitance is:",
            "options": [
              "8 μF",
              "4 μF",
              "2 μF",
              "1 μF"
            ],
            "answerIndex": 2,
            "rubric": "1 mark for 1/C_s = 1/4 + 1/4 = 1/2 ⇒ C_s = 2 μF.",
            "id": "phy-ch02-t1-q9"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Parallel Capacitors",
            "question": "Three capacitors of 2 μF, 3 μF, and 5 μF are connected in parallel. Their equivalent capacitance is:",
            "options": [
              "10 μF",
              "1 μF",
              "30 μF",
              "0.97 μF"
            ],
            "answerIndex": 0,
            "rubric": "1 mark for C_p = 2 + 3 + 5 = 10 μF.",
            "id": "phy-ch02-t1-q10"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Energy Stored",
            "question": "A 10 μF capacitor is charged to a potential difference of 100 V. The electrostatic energy stored in it is:",
            "options": [
              "0.05 J",
              "0.5 J",
              "5 J",
              "0.005 J"
            ],
            "answerIndex": 0,
            "rubric": "1 mark for U = ½CV² = ½(10 × 10⁻⁶)(10⁴) = 0.05 J.",
            "id": "phy-ch02-t1-q11"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Conducting Shell Potential",
            "question": "If the electrostatic potential on the surface of a charged hollow conducting sphere of radius R is V, the potential at its centre is:",
            "options": [
              "Zero",
              "V/2",
              "V",
              "2V"
            ],
            "answerIndex": 2,
            "rubric": "1 mark: Inside a conducting shell E = 0, so V is constant and equals surface potential V.",
            "id": "phy-ch02-t1-q12"
          },
          {
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Equipotential Work",
            "question": "Assertion (A): No work is done by the electrostatic force in moving a test charge over an equipotential surface.\nReason (R): The potential difference between any two points on an equipotential surface is zero.",
            "options": [
              "Both Assertion (A) and Reason (R) are true, and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true, but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true, but Reason (R) is false.",
              "Assertion (A) is false, but Reason (R) is true."
            ],
            "answerIndex": 0,
            "rubric": "1 mark: Both A and R are true, and R correctly explains A.",
            "id": "phy-ch02-t1-q13"
          },
          {
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Inside Conductor",
            "question": "Assertion (A): The electrostatic potential is constant throughout the volume of a conductor in electrostatic equilibrium.\nReason (R): The electric field inside a conductor in electrostatic equilibrium is zero.",
            "options": [
              "Both Assertion (A) and Reason (R) are true, and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true, but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true, but Reason (R) is false.",
              "Assertion (A) is false, but Reason (R) is true."
            ],
            "answerIndex": 0,
            "rubric": "1 mark: Both A and R are true, and R explains A since E = −dV/dr = 0 ⇒ V = constant.",
            "id": "phy-ch02-t1-q14"
          },
          {
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Earth Potential",
            "question": "Assertion (A): The electric potential of the Earth is conventionally taken as zero.\nReason (R): Earth is a non-conductor that cannot hold any electric charge.",
            "options": [
              "Both Assertion (A) and Reason (R) are true, and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true, but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true, but Reason (R) is false.",
              "Assertion (A) is false, but Reason (R) is true."
            ],
            "answerIndex": 2,
            "rubric": "1 mark: A is true, R is false (Earth is a huge conductor).",
            "id": "phy-ch02-t1-q15"
          },
          {
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Potential Numerical",
            "question": "Calculate the electric potential at a point 9 cm away from a point charge of 4 × 10⁻⁷ C in air. Also find the work done in bringing a charge of 2 × 10⁻⁹ C from infinity to this point.",
            "hint": "Use V = kq/r and W = q₀V.",
            "rubric": "1 mark for V = 4 × 10⁴ V; 1 mark for W = 8 × 10⁻⁵ J.",
            "modelAnswer": "Given: q = 4 × 10⁻⁷ C, r = 0.09 m, q₀ = 2 × 10⁻⁹ C.\nV = (9 × 10⁹)(4 × 10⁻⁷) / 0.09 = 4 × 10⁴ V.\nWork done W = q₀ V = (2 × 10⁻⁹)(4 × 10⁴) = 8 × 10⁻⁵ J.",
            "id": "phy-ch02-t1-q16"
          },
          {
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Equipotential Properties",
            "question": "State two key properties of equipotential surfaces. Why can two equipotential surfaces never intersect each other?",
            "hint": "Recall work done and perpendicularity of E.",
            "rubric": "1 mark for two properties; 1 mark for non-intersection reason.",
            "modelAnswer": "Two properties:\n1. Work done in moving a charge between any two points on an equipotential surface is zero.\n2. Electric field lines are always perpendicular to equipotential surfaces.\nNon-intersection: If two equipotential surfaces intersected, there would be two different values of electric potential at the same point (and two directions of E), which is impossible.",
            "id": "phy-ch02-t1-q17"
          },
          {
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Capacitor Dimensions",
            "question": "A parallel plate capacitor has circular plates of radius 8 cm separated by 1 mm in air. Calculate its capacitance. (ε₀ = 8.854 × 10⁻¹² F/m)",
            "hint": "Use C = ε₀A/d with A = πr².",
            "rubric": "0.5 mark for A = π(0.08)²; 0.5 mark for formula C = ε₀A/d; 1 mark for C ≈ 1.78 × 10⁻¹⁰ F (178 pF).",
            "modelAnswer": "Given: r = 0.08 m, d = 10⁻³ m.\nA = πr² = 3.1416 × (0.08)² ≈ 0.02011 m².\nC = ε₀A / d = (8.854 × 10⁻¹² × 0.02011) / 10⁻³ ≈ 1.78 × 10⁻¹⁰ F = 178 pF.",
            "id": "phy-ch02-t1-q18"
          },
          {
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Potential Due to Point Charge",
            "question": "Derive the expression for the electrostatic potential at a point P at a distance r from a fixed positive point charge +Q located at the origin.",
            "hint": "Integrate dW = −F·dx from ∞ to r for a unit positive test charge.",
            "rubric": "0.5 mark for definition V = W/q₀; 1.5 marks for integration of −(kQ/x²)dx; 1 mark for final result V = Q/(4πε₀r).",
            "modelAnswer": "Let a unit positive test charge (+1 C) be brought slowly from infinity to point P at distance r from +Q without acceleration.\nAt an intermediate distance x from +Q, the outward electrostatic force on +1 C is F = Q/(4πε₀x²).\nSmall work done against electrostatic force for displacement dx (inward, angle 180°) is:\ndW = −F dx = −Q / (4πε₀x²) dx.\nTotal work done W = ∫_∞^r [−Q / (4πε₀x²)] dx = (Q / 4πε₀) [1/x]_∞^r = (Q / 4πε₀)(1/r − 0).\nTherefore, electrostatic potential V = Q / (4πε₀r).",
            "id": "phy-ch02-t1-q19"
          },
          {
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Series & Parallel Derivation",
            "question": "Derive the expressions for equivalent capacitance when three capacitors C₁, C₂, and C₃ are connected: (i) in series, and (ii) in parallel.",
            "hint": "In series, charge Q is same and V = V₁ + V₂ + V₃. In parallel, V is same and Q = Q₁ + Q₂ + Q₃.",
            "rubric": "1.5 marks for series derivation 1/C_s = 1/C₁ + 1/C₂ + 1/C₃; 1.5 marks for parallel derivation C_p = C₁ + C₂ + C₃.",
            "modelAnswer": "(i) Series combination: Same charge Q resides on each capacitor, while total potential difference V = V₁ + V₂ + V₃.\nSince V_i = Q/C_i, we get: Q/C_s = Q/C₁ + Q/C₂ + Q/C₃.\nDividing by Q: 1/C_s = 1/C₁ + 1/C₂ + 1/C₃.\n\n(ii) Parallel combination: Same potential difference V acts across each capacitor, while total charge Q = Q₁ + Q₂ + Q₃.\nSince Q_i = C_i V, we get: C_p V = C₁V + C₂V + C₃V.\nDividing by V: C_p = C₁ + C₂ + C₃.",
            "id": "phy-ch02-t1-q20"
          },
          {
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Potential Energy of Two/Three Charges",
            "question": "Calculate the electrostatic potential energy of a system of three point charges q₁ = +2 μC, q₂ = −3 μC, and q₃ = +4 μC placed at the vertices of an equilateral triangle of side 10 cm.",
            "hint": "Sum k q_i q_j / r for all three pairs (1-2, 2-3, 1-3).",
            "rubric": "1 mark for formula U = k(q₁q₂ + q₂q₃ + q₁q₃)/r; 1 mark for substitution; 1 mark for U = −0.9 J.",
            "modelAnswer": "Given: r = 0.1 m, q₁ = 2 × 10⁻⁶ C, q₂ = −3 × 10⁻⁶ C, q₃ = 4 × 10⁻⁶ C.\nU = (k / r) (q₁q₂ + q₂q₃ + q₁q₃)\nProducts (in 10⁻¹² C²):\nq₁q₂ = −6, q₂q₃ = −12, q₁q₃ = +8.\nSum = −6 − 12 + 8 = −10 × 10⁻¹² C².\nU = (9 × 10⁹ / 0.1)(−10 × 10⁻¹²) = −0.9 J.\n(Negative sign indicates external work is needed to separate the charges to infinity.)",
            "id": "phy-ch02-t1-q21"
          },
          {
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "Dipole Potential Derivation",
            "question": "Derive the expression for the electrostatic potential at any point at distance r from the centre of a short electric dipole of dipole moment p, where the position vector makes an angle θ with p. Hence obtain the potential on: (i) the axial line, and (ii) the equatorial line. Describe the equipotential surface for the equatorial plane.",
            "hint": "Use V = kq(1/r₁ − 1/r₂) with binomial approximation r₁ ≈ r − a cos θ, r₂ ≈ r + a cos θ.",
            "rubric": "2.5 marks for general derivation V = (1/4πε₀)(p cos θ / r²); 1 mark for axial (θ = 0°, 180°); 1 mark for equatorial (θ = 90°, V = 0); 0.5 mark for equipotential description.",
            "modelAnswer": "Consider a dipole with −q at A and +q at B, length 2a, centre O, and point P at distance r from O at angle θ with p.\nDistances to P from +q and −q are r₁ and r₂:\nV = (q/4πε₀)(1/r₁ − 1/r₂).\nBy cosine law, r₁² = r² + a² − 2ar cos θ. For r ≫ a:\nr₁ ≈ r(1 − (a/r)cos θ) and r₂ ≈ r(1 + (a/r)cos θ).\nThus r₂ − r₁ ≈ 2a cos θ and r₁r₂ ≈ r².\nV = (q/4πε₀) [(r₂ − r₁)/(r₁r₂)] = (q/4πε₀) [2a cos θ / r²] = (1/4πε₀) [p cos θ / r²].\nSpecial cases:\n(i) Axial line: For θ = 0°, V = +p/(4πε₀r²); for θ = 180°, V = −p/(4πε₀r²).\n(ii) Equatorial line: θ = 90° ⇒ cos 90° = 0 ⇒ V = 0.\nThe entire equatorial plane is a zero-potential equipotential surface, perpendicular to the dipole axis and passing through the dipole's midpoint.",
            "id": "phy-ch02-t1-q22"
          },
          {
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "Parallel Plate Capacitor & Dielectric",
            "question": "(a) Derive the expression for the capacitance of a parallel plate capacitor with air between its plates.\n(b) Write the expression when a dielectric slab of thickness t (t < d) and dielectric constant K is inserted between the plates.\n(c) A 12 pF capacitor is connected to a 50 V battery. Calculate the energy stored. If a 6 pF uncharged capacitor is then connected across it after disconnecting the battery, find the final common potential and energy lost.",
            "hint": "Use C = Q/V with E = σ/ε₀ for (a); use conservation of charge for (c).",
            "rubric": "1.5 marks for (a); 1 mark for (b); 2.5 marks for (c) (U_i = 1.5 × 10⁻⁸ J, V_common = 33.33 V, ΔU = 5 × 10⁻⁹ J).",
            "modelAnswer": "(a) Plates of area A separated by d carry ±Q (σ = Q/A). Uniform field between plates E = σ/ε₀ = Q/(ε₀A). Potential difference V = Ed = Qd/(ε₀A). Thus C = Q/V = ε₀A/d.\n(b) With dielectric slab of thickness t < d and constant K:\nV = E₀(d − t) + (E₀/K)t = (Q/ε₀A)(d − t + t/K).\nHence C = ε₀A / (d − t + t/K).\n(c) Initial energy U_i = ½CV² = ½(12 × 10⁻¹²)(50)² = 1.5 × 10⁻⁸ J.\nInitial charge Q = C₁V₁ = (12 × 10⁻¹²)(50) = 6 × 10⁻¹⁰ C.\nWhen connected to uncharged C₂ = 6 pF:\nCommon potential V_f = Q / (C₁ + C₂) = (6 × 10⁻¹⁰) / (18 × 10⁻¹²) = 33.33 V (100/3 V).\nFinal energy U_f = ½(C₁ + C₂)V_f² = ½(18 × 10⁻¹²)(100/3)² = 1.0 × 10⁻⁸ J.\nEnergy lost (as heat/spark) ΔU = U_i − U_f = 0.5 × 10⁻⁸ J = 5 × 10⁻⁹ J.",
            "id": "phy-ch02-t1-q23"
          }
        ]
      },
      {
        "id": "phy-ch02-t2",
        "title": "Board Standard Test — Electrostatic Potential and Capacitance",
        "level": 2,
        "levelLabel": "Board Standard",
        "durationMins": 75,
        "totalMarks": 40,
        "sourceTag": "Exemplar & Sample Paper 2026-27",
        "questions": [
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Null Potential Point",
            "question": "Two charges +3 × 10⁻⁸ C and −2 × 10⁻⁸ C are 15 cm apart. At what distance from the positive charge between them is the electric potential zero?",
            "options": [
              "6 cm",
              "9 cm",
              "10 cm",
              "7.5 cm"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: k(3)/x − k(2)/(15−x) = 0 ⇒ 45 − 3x = 2x ⇒ x = 9 cm.",
            "id": "phy-ch02-t2-q1"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Dipole Potential Energy",
            "question": "The potential energy of an electric dipole of moment p placed parallel (θ = 0°) to a uniform electric field E is:",
            "options": [
              "+pE",
              "−pE",
              "0",
              "−pE/2"
            ],
            "answerIndex": 1,
            "rubric": "1 mark for U = −p·E = −pE cos 0° = −pE.",
            "id": "phy-ch02-t2-q2"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Capacitor Disconnected",
            "question": "A parallel plate capacitor is charged by a battery and then disconnected. When a dielectric slab of constant K is slipped between the plates, which quantity increases?",
            "options": [
              "Charge on plates",
              "Potential difference",
              "Electric field",
              "Capacitance"
            ],
            "answerIndex": 3,
            "rubric": "1 mark: Q stays constant, C increases by K, while V, E, and U decrease by K.",
            "id": "phy-ch02-t2-q3"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Capacitor Connected",
            "question": "A parallel plate capacitor remains connected to a battery while a dielectric slab of constant K is inserted between its plates. The stored energy becomes:",
            "options": [
              "K times",
              "1/K times",
              "Unchanged",
              "K² times"
            ],
            "answerIndex": 0,
            "rubric": "1 mark: V stays constant, C becomes KC ⇒ U = ½CV² becomes K times.",
            "id": "phy-ch02-t2-q4"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Equipotential Spacing",
            "question": "For a uniform electric field E = 200 V/m along +x, the separation between two equipotential surfaces differing in potential by 10 V is:",
            "options": [
              "20 m",
              "0.5 m",
              "0.05 m",
              "2 m"
            ],
            "answerIndex": 2,
            "rubric": "1 mark for Δr = ΔV/E = 10/200 = 0.05 m (5 cm).",
            "id": "phy-ch02-t2-q5"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Polar vs Non-Polar",
            "question": "Which of the following is an example of a polar molecule?",
            "options": [
              "O₂",
              "H₂",
              "CO₂",
              "H₂O"
            ],
            "answerIndex": 3,
            "rubric": "1 mark: H₂O has a bent geometry and permanent dipole moment.",
            "id": "phy-ch02-t2-q6"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Energy Density",
            "question": "The electrostatic energy density (energy per unit volume) in a vacuum with electric field E is:",
            "options": [
              "ε₀E²",
              "½ε₀E²",
              "½ε₀²E",
              "ε₀E/2"
            ],
            "answerIndex": 1,
            "rubric": "1 mark for u = ½ε₀E².",
            "id": "phy-ch02-t2-q7"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Metal Slab",
            "question": "If a thin metal plate of thickness t = d/2 is inserted between the plates of a parallel plate air capacitor of capacitance C, the new capacitance becomes:",
            "options": [
              "C/2",
              "C",
              "2C",
              "4C"
            ],
            "answerIndex": 2,
            "rubric": "1 mark: For a metal slab K = ∞ ⇒ C' = ε₀A/(d − d/2) = 2C.",
            "id": "phy-ch02-t2-q8"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Capacitor Energy Ratio",
            "question": "Two capacitors of capacitances C₁ = 2 μF and C₂ = 4 μF are connected in series across a 120 V supply. The ratio of energies stored in C₁ to C₂ is:",
            "options": [
              "1 : 2",
              "2 : 1",
              "1 : 4",
              "1 : 1"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: Same Q in series ⇒ U = Q²/(2C) ∝ 1/C ⇒ U₁/U₂ = C₂/C₁ = 4/2 = 2:1.",
            "id": "phy-ch02-t2-q9"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Work in Closed Loop",
            "question": "The work done by an electrostatic field in moving a charge q around a closed rectangular loop is:",
            "options": [
              "qEL",
              "2qEL",
              "Zero",
              "Dependent on path length"
            ],
            "answerIndex": 2,
            "rubric": "1 mark: Electrostatic force is conservative; work in any closed path is zero.",
            "id": "phy-ch02-t2-q10"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Sphere Capacitance",
            "question": "An isolated spherical conductor of radius 9 m in air has a capacitance of:",
            "options": [
              "1 pF",
              "1 nF",
              "1 μF",
              "9 μF"
            ],
            "answerIndex": 1,
            "rubric": "1 mark for C = 4πε₀R = R/k = 9 / (9 × 10⁹) = 1 × 10⁻⁹ F = 1 nF.",
            "id": "phy-ch02-t2-q11"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Electric Field from V",
            "question": "If the electric potential is given by V(x) = 5x² + 10x − 9 V, the magnitude of electric field at x = 1 m is:",
            "options": [
              "10 V/m",
              "20 V/m",
              "−20 V/m",
              "5 V/m"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: E = −dV/dx = −(10x + 10); at x = 1, E = −20 V/m ⇒ magnitude 20 V/m.",
            "id": "phy-ch02-t2-q12"
          },
          {
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Dielectric Polarisation",
            "question": "Assertion (A): When a dielectric slab is placed inside an external electric field, the net field inside the dielectric decreases.\nReason (R): Induced surface charges on the dielectric set up an opposing internal electric field.",
            "options": [
              "Both Assertion (A) and Reason (R) are true, and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true, but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true, but Reason (R) is false.",
              "Assertion (A) is false, but Reason (R) is true."
            ],
            "answerIndex": 0,
            "rubric": "1 mark: Both A and R are true, and R correctly explains A.",
            "id": "phy-ch02-t2-q13"
          },
          {
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Capacitor Connection",
            "question": "Assertion (A): If a charged capacitor is connected to another uncharged capacitor, the total charge is conserved but total electrostatic energy decreases.\nReason (R): Some energy is dissipated as heat and electromagnetic radiation during charge redistribution.",
            "options": [
              "Both Assertion (A) and Reason (R) are true, and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true, but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true, but Reason (R) is false.",
              "Assertion (A) is false, but Reason (R) is true."
            ],
            "answerIndex": 0,
            "rubric": "1 mark: Both A and R are true, and R correctly explains A.",
            "id": "phy-ch02-t2-q14"
          },
          {
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Equipotential Geometry",
            "question": "Assertion (A): Equipotential surfaces due to an isolated point charge are concentric spheres.\nReason (R): For a point charge, potential V = kq/r is the same for all points equidistant from the charge.",
            "options": [
              "Both Assertion (A) and Reason (R) are true, and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true, but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true, but Reason (R) is false.",
              "Assertion (A) is false, but Reason (R) is true."
            ],
            "answerIndex": 0,
            "rubric": "1 mark: Both A and R are true, and R correctly explains A.",
            "id": "phy-ch02-t2-q15"
          },
          {
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Battery Kept Connected vs Disconnected",
            "question": "A parallel plate capacitor is charged to potential V using a battery. Explain what happens to: (a) charge Q, and (b) electric field E, when plate separation d is doubled while the battery remains disconnected.",
            "hint": "With battery disconnected, charge Q stays constant.",
            "rubric": "1 mark for Q unchanged; 1 mark for E unchanged (since E = σ/ε₀ = Q/ε₀A).",
            "modelAnswer": "When the battery is disconnected, the capacitor is isolated so:\n(a) Charge Q remains constant (conservation of charge).\n(b) Electric field E = σ/ε₀ = Q/(ε₀A) remains unchanged, because both Q and plate area A are unchanged. (Note: V = Ed doubles and C halves.)",
            "id": "phy-ch02-t2-q16"
          },
          {
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Dielectric Polarisation",
            "question": "Distinguish between polar and non-polar dielectrics, giving one example of each. Define dielectric strength of an insulating medium.",
            "hint": "Base distinction on permanent dipole moment; dielectric strength is max E before breakdown.",
            "rubric": "1 mark for polar vs non-polar + examples; 1 mark for dielectric strength definition + unit.",
            "modelAnswer": "Non-polar dielectrics: Centres of positive and negative charges coincide in the absence of an external field; zero permanent dipole moment (e.g., O₂, H₂, CO₂).\nPolar dielectrics: Centres of positive and negative charges are separated; possess permanent dipole moment (e.g., H₂O, HCl).\nDielectric strength: The maximum electric field a dielectric medium can withstand without undergoing electrical breakdown (becoming conducting). SI unit: V/m.",
            "id": "phy-ch02-t2-q17"
          },
          {
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Energy Stored Derivation Hint/Calc",
            "question": "Calculate the work done by an external agent to charge a 20 μF capacitor from 0 V to 500 V. Where does this work go, and what is the energy density if plate separation is 2 mm?",
            "hint": "Use W = U = ½CV² and u = ½ε₀E² with E = V/d.",
            "rubric": "1 mark for W = 2.5 J; 1 mark for E = 2.5 × 10⁵ V/m and u ≈ 0.277 J/m³.",
            "modelAnswer": "Work done W = U = ½CV² = ½(20 × 10⁻⁶)(500)² = 2.5 J.\nThis work is stored as electrostatic potential energy in the electric field between the plates.\nElectric field E = V/d = 500 / (2 × 10⁻³) = 2.5 × 10⁵ V/m.\nEnergy density u = ½ε₀E² = ½(8.854 × 10⁻¹²)(2.5 × 10⁵)² ≈ 0.277 J/m³.",
            "id": "phy-ch02-t2-q18"
          },
          {
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Network of Capacitors",
            "question": "Find the equivalent capacitance between points A and B in a network where: a 200 pF capacitor (C₄) is connected in series with a parallel-series group: C₁ (100 pF) is in parallel with a series pair of C₂ (200 pF) and C₃ (200 pF). If a 300 V supply is applied across AB, find the total charge stored and voltage across C₄.",
            "hint": "Reduce C₂-C₃ series → parallel with C₁ → series with C₄.",
            "rubric": "1 mark for C₂₃ = 100 pF and C₁₂₃ = 200 pF; 1 mark for C_eq = 100 pF; 1 mark for Q = 3 × 10⁻⁸ C and V₄ = 150 V.",
            "modelAnswer": "1. C₂ and C₃ in series: C₂₃ = (200 × 200) / (200 + 200) = 100 pF.\n2. C₂₃ in parallel with C₁ (100 pF): C₁₂₃ = 100 + 100 = 200 pF.\n3. C₁₂₃ in series with C₄ (200 pF): C_eq = (200 × 200) / (200 + 200) = 100 pF.\nTotal charge supplied by 300 V source:\nQ = C_eq × V = (100 × 10⁻¹²)(300) = 3 × 10⁻⁸ C.\nSince C₄ is in series with the supply, it carries full charge Q:\nVoltage across C₄: V₄ = Q / C₄ = (3 × 10⁻⁸) / (200 × 10⁻¹²) = 150 V.",
            "id": "phy-ch02-t2-q19"
          },
          {
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Potential Energy of Dipole Derivation",
            "question": "Derive the expression for the potential energy of an electric dipole of dipole moment p placed at an angle θ to a uniform electric field E. State the angles corresponding to: (i) minimum potential energy (stable equilibrium), and (ii) maximum potential energy (unstable equilibrium).",
            "hint": "Integrate torque τ dθ from reference angle θ₀ = 90° to θ.",
            "rubric": "2 marks for derivation U = −pE cos θ = −p·E; 1 mark for θ = 0° (U = −pE) and θ = 180° (U = +pE).",
            "modelAnswer": "Torque on dipole in uniform field E at angle θ is τ = pE sin θ.\nWork done by external agent in rotating the dipole slowly by dθ against this torque is dW = pE sin θ dθ.\nChoosing reference zero potential energy at θ₀ = 90°:\nU(θ) = ∫_(90°)^θ pE sin θ dθ = pE [−cos θ]_(90°)^θ = −pE cos θ = −p·E.\n(i) Stable equilibrium (minimum U): θ = 0° ⇒ U_min = −pE.\n(ii) Unstable equilibrium (maximum U): θ = 180° ⇒ U_max = +pE.",
            "id": "phy-ch02-t2-q20"
          },
          {
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Relation E = -dV/dr + Cube",
            "question": "Derive the relation E = −dV/dr between electric field and electrostatic potential gradient. A regular hexagon of side 10 cm has a charge of 5 μC at each of its six vertices. Calculate the electric potential at the centre of the hexagon.",
            "hint": "For hexagon, centre is equidistant (r = side = 0.1 m) from all 6 vertices.",
            "rubric": "1.5 marks for deriving E = −dV/dr; 1.5 marks for hexagon V = 6kq/r = 2.7 × 10⁶ V.",
            "modelAnswer": "Derivation: Consider two closely spaced equipotential surfaces A (potential V) and B (potential V + dV) separated by perpendicular distance dr along E.\nWork done by external agent in moving unit positive charge (+1 C) from A to B is dW = (V + dV) − V = dV.\nAlso, external force is −E, so dW = (−E) dr.\nEquating both: dV = −E dr ⇒ E = −dV / dr.\n(Negative sign indicates E points in the direction of steepest decrease of potential.)\n\nHexagon numerical: For a regular hexagon, distance from centre to each vertex equals side length r = 10 cm = 0.1 m.\nPotential is scalar, so V = 6 × (kq/r) = 6 × (9 × 10⁹ × 5 × 10⁻⁶) / 0.1 = 2.7 × 10⁶ V.",
            "id": "phy-ch02-t2-q21"
          },
          {
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "Dielectric Insertion Cases",
            "question": "A parallel plate capacitor of plate area A and separation d is charged to potential V₀ by a battery. A dielectric slab of constant K and thickness d is completely inserted between the plates. Compare the initial and final values of (i) Capacitance, (ii) Charge, (iii) Potential difference, (iv) Electric field, and (v) Stored energy, in both cases: Case A — battery remains connected; Case B — battery is disconnected before insertion.",
            "hint": "Remember V is fixed in Case A and Q is fixed in Case B.",
            "rubric": "2.5 marks for Case A (5 items × 0.5 mark); 2.5 marks for Case B (5 items × 0.5 mark).",
            "modelAnswer": "Let initial values (air) be C₀, Q₀ = C₀V₀, V₀, E₀ = V₀/d, U₀ = ½C₀V₀².\n\nCase A — Battery remains CONNECTED (V stays constant):\n(i) Capacitance: C = KC₀ (increases K times).\n(ii) Potential difference: V = V₀ (unchanged).\n(iii) Charge: Q = CV₀ = KC₀V₀ = KQ₀ (increases K times).\n(iv) Electric field: E = V₀/d = E₀ (unchanged).\n(v) Energy stored: U = ½CV₀² = KU₀ (increases K times; extra energy supplied by battery).\n\nCase B — Battery is DISCONNECTED before insertion (Q stays constant):\n(i) Capacitance: C = KC₀ (increases K times).\n(ii) Charge: Q = Q₀ (unchanged).\n(iii) Potential difference: V = Q₀/C = Q₀/(KC₀) = V₀/K (decreases by factor K).\n(iv) Electric field: E = V/d = E₀/K (decreases by factor K).\n(v) Energy stored: U = Q₀²/(2C) = U₀/K (decreases by factor K; lost energy spent pulling slab inside).",
            "id": "phy-ch02-t2-q22"
          },
          {
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "Work Done & System of Charges",
            "question": "(a) Two point charges +7 μC and −2 μC are located at (−9 cm, 0, 0) and (+9 cm, 0, 0) respectively. Calculate the electrostatic potential energy of this system.\n(b) How much external work is required to separate these two charges infinitely far apart?\n(c) If this two-charge system is placed in an external electric field E = A/r² (where A = 9 × 10⁵ N·m²/C and r is distance from origin), calculate the total electrostatic energy of the configuration.",
            "hint": "For (c), add the potential energy of each charge in the external field qV(r) where V(r) = A/r.",
            "rubric": "1 mark for (a) U₁₂ = −0.7 J; 1 mark for (b) W = +0.7 J; 3 marks for (c) V(r) = A/r, U_ext = q₁A/r₁ + q₂A/r₂ = 70 − 20 = 50 J, U_total = 49.3 J.",
            "modelAnswer": "(a) Separation r₁₂ = 9 − (−9) = 18 cm = 0.18 m.\nU₁₂ = k q₁q₂ / r₁₂ = (9 × 10⁹)(7 × 10⁻⁶)(−2 × 10⁻⁶) / 0.18 = −0.126 / 0.18 = −0.7 J.\n\n(b) At infinite separation, U_∞ = 0.\nWork required W = U_∞ − U₁₂ = 0 − (−0.7) = +0.7 J.\n\n(c) Given E = A/r² radially outward ⇒ potential due to external field V(r) = ∫_r^∞ (A/r²) dr = A/r.\nBoth charges are at r = 0.09 m from origin.\nPotential at each position: V = A/r = (9 × 10⁵) / 0.09 = 10⁷ V.\nInteraction energy with external field:\nU_ext = q₁V + q₂V = (7 − 2) × 10⁻⁶ × 10⁷ = 50 J.\nTotal electrostatic energy of configuration:\nU_total = U_ext + U₁₂ = 50 + (−0.7) = 49.3 J.",
            "id": "phy-ch02-t2-q23"
          }
        ]
      },
      {
        "id": "phy-ch02-t3",
        "title": "Mastery / Tough Test — Electrostatic Potential and Capacitance",
        "level": 3,
        "levelLabel": "Mastery / Tough",
        "durationMins": 90,
        "totalMarks": 40,
        "sourceTag": "HOTS & Competency 2026-27",
        "questions": [
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Spherical Droplets",
            "question": "64 identical small spherical droplets each charged to a potential V coalesce to form a single large spherical drop. The potential of the large drop is:",
            "options": [
              "4V",
              "8V",
              "16V",
              "64V"
            ],
            "answerIndex": 2,
            "rubric": "1 mark: R = n^(1/3) r = 4r, Q = 64q ⇒ V' = k(64q)/(4r) = 16V.",
            "id": "phy-ch02-t3-q1"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Energy of Droplets",
            "question": "In the above situation (64 identical drops of radius r and energy u each coalescing into one drop), the electrostatic energy of the single large drop is:",
            "options": [
              "64 u",
              "256 u",
              "1024 u",
              "512 u"
            ],
            "answerIndex": 2,
            "rubric": "1 mark: U = Q²/(8πε₀R) ∝ n²/n^(1/3) = n^(5/3) = 64^(5/3) = 4⁵ = 1024 u.",
            "id": "phy-ch02-t3-q2"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Two Dielectrics Side-by-Side",
            "question": "A parallel plate capacitor of area A and separation d is filled half-and-half side-by-side (each area A/2, thickness d) with dielectrics K₁ and K₂. Its effective capacitance is:",
            "options": [
              "(ε₀A/d) · (K₁K₂)/(K₁+K₂)",
              "(ε₀A/2d) · (K₁ + K₂)",
              "(ε₀A/d) · (K₁ + K₂)",
              "(2ε₀A/d) · (K₁K₂)/(K₁+K₂)"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: Two capacitors in parallel ⇒ C = ε₀(A/2)K₁/d + ε₀(A/2)K₂/d = (ε₀A/2d)(K₁ + K₂).",
            "id": "phy-ch02-t3-q3"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Two Dielectrics Stacked",
            "question": "If the same two dielectrics K₁ and K₂ fill the gap as stacked layers (each area A, thickness d/2), the effective capacitance is:",
            "options": [
              "(ε₀A/d) · [2K₁K₂ / (K₁ + K₂)]",
              "(ε₀A/2d) · (K₁ + K₂)",
              "(ε₀A/d) · (K₁ + K₂)",
              "(ε₀A/d) · [K₁K₂ / (K₁ + K₂)]"
            ],
            "answerIndex": 0,
            "rubric": "1 mark: Two capacitors in series: C₁ = 2K₁ε₀A/d, C₂ = 2K₂ε₀A/d ⇒ C_eq = (ε₀A/d)[2K₁K₂/(K₁+K₂)].",
            "id": "phy-ch02-t3-q4"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Concentric Shells V",
            "question": "Two concentric conducting spherical shells of radii r and R (r < R) carry charges +q and +Q respectively. The potential difference V(r) − V(R) between them is:",
            "options": [
              "kQ(1/r − 1/R)",
              "kq(1/r − 1/R)",
              "k(q+Q)(1/r − 1/R)",
              "Zero"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: Outer shell contributes equal potential kQ/R to both! Difference depends solely on inner charge q: kq(1/r − 1/R).",
            "id": "phy-ch02-t3-q5"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Concentric Charge Flow",
            "question": "When the inner shell (+q) and outer shell (+Q) in the above configuration are connected by a conducting wire, the charge on the inner shell becomes:",
            "options": [
              "q",
              "(q+Q)/2",
              "Zero",
              "−Q"
            ],
            "answerIndex": 2,
            "rubric": "1 mark: Charge flows completely from inner to outer shell to make V(r) = V(R) ⇒ q_inner = 0.",
            "id": "phy-ch02-t3-q6"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Wheatstone Capacitor",
            "question": "In a balanced Wheatstone bridge of five capacitors with C₁ = 4 μF, C₂ = 6 μF (top series branch), C₃ = 8 μF, C₄ = 12 μF (bottom series branch), and bridge capacitor C₅ = 10 μF across the midpoints, the equivalent capacitance between input terminals is:",
            "options": [
              "7.2 μF",
              "4.8 μF",
              "14.8 μF",
              "17.2 μF"
            ],
            "answerIndex": 0,
            "rubric": "1 mark: Balance check C₁/C₂ = C₃/C₄ = 2/3 ⇒ C₅ ignored. C₁₂ = 24/10 = 2.4 μF, C₃₄ = 96/20 = 4.8 μF ⇒ C_eq = 2.4 + 4.8 = 7.2 μF.",
            "id": "phy-ch02-t3-q7"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Energy Loss Ratio",
            "question": "A capacitor C charged to V is connected to an identical uncharged capacitor C. The fraction of initial energy lost as heat is:",
            "options": [
              "1/4",
              "1/2",
              "3/4",
              "0"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: U_i = ½CV², U_f = ½(2C)(V/2)² = ¼CV² ⇒ fraction lost = ½.",
            "id": "phy-ch02-t3-q8"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "3D Potential Gradient",
            "question": "If V(x, y, z) = 6x − 8xy − 8y + 6yz volts, the electric field vector E at point (1, 1, 1) m is:",
            "options": [
              "2î + 10ĵ − 6k̂ V/m",
              "−2î − 10ĵ + 6k̂ V/m",
              "−2î + 10ĵ − 6k̂ V/m",
              "2î − 10ĵ + 6k̂ V/m"
            ],
            "answerIndex": 0,
            "rubric": "1 mark: E_x = −(6−8y) = +2, E_y = −(−8x−8+6z) = +10, E_z = −6y = −6 ⇒ 2î + 10ĵ − 6k̂.",
            "id": "phy-ch02-t3-q9"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Zero Potential Region",
            "question": "A region has uniform electric field E = 0 everywhere inside a volume. Then within that region:",
            "options": [
              "V must be zero",
              "V must be constant (not necessarily zero)",
              "V must increase linearly",
              "No charge can exist on its boundary"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: E = −∇V = 0 implies V = constant, which can be non-zero.",
            "id": "phy-ch02-t3-q10"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Energy Stored with Source",
            "question": "When a capacitor C is charged from 0 to V by a constant-voltage battery V, the ratio of energy stored in the capacitor to total work done by the battery is:",
            "options": [
              "1 : 1",
              "1 : 2",
              "2 : 1",
              "1 : 4"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: Work by battery W_b = QV = CV²; stored energy U = ½CV² ⇒ ratio 1:2 (other half lost as heat).",
            "id": "phy-ch02-t3-q11"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Variable Plate Area",
            "question": "Two plates of a capacitor are charged to +q₁ and +q₂ respectively (q₁ ≠ q₂). If its capacitance is C, the potential difference between the plates is:",
            "options": [
              "(q₁ + q₂)/(2C)",
              "|q₁ − q₂|/(2C)",
              "|q₁ − q₂|/C",
              "(q₁ + q₂)/C"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: Only opposite-facing charge ±(q₁−q₂)/2 sets up internal field ⇒ V = |q₁ − q₂|/(2C).",
            "id": "phy-ch02-t3-q12"
          },
          {
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Spherical Conductor Shield",
            "question": "Assertion (A): A solid metal sphere and a hollow metal sphere of the same radius can hold the same maximum charge in air before breakdown.\nReason (R): At electrostatic equilibrium, all charge on both spheres resides solely on the outer surface and produces the same surface electric field.",
            "options": [
              "Both Assertion (A) and Reason (R) are true, and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true, but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true, but Reason (R) is false.",
              "Assertion (A) is false, but Reason (R) is true."
            ],
            "answerIndex": 0,
            "rubric": "1 mark: Both A and R are true, and R correctly explains A.",
            "id": "phy-ch02-t3-q13"
          },
          {
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Heat Dissipation in Charging",
            "question": "Assertion (A): When a capacitor is charged through a resistor by a DC battery of emf V, exactly 50% of the energy drawn from the battery is dissipated as heat regardless of resistance R.\nReason (R): The total work done by the battery is CV², while final energy stored is ½CV², independent of R.",
            "options": [
              "Both Assertion (A) and Reason (R) are true, and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true, but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true, but Reason (R) is false.",
              "Assertion (A) is false, but Reason (R) is true."
            ],
            "answerIndex": 0,
            "rubric": "1 mark: Both A and R are true, and R correctly explains A.",
            "id": "phy-ch02-t3-q14"
          },
          {
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Equipotential Crossing Field",
            "question": "Assertion (A): Equipotential surfaces are always closer together in regions where the electric field is weaker.\nReason (R): The electric field magnitude is inversely proportional to the spacing between equipotential surfaces differing by the same ΔV.",
            "options": [
              "Both Assertion (A) and Reason (R) are true, and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true, but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true, but Reason (R) is false.",
              "Assertion (A) is false, but Reason (R) is true."
            ],
            "answerIndex": 3,
            "rubric": "1 mark: A is false (closer where E is stronger), R is true (E = ΔV/Δr).",
            "id": "phy-ch02-t3-q15"
          },
          {
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Capacitor Slab + Energy Change",
            "question": "A parallel plate capacitor of capacitance 20 μF is charged to 100 V and then disconnected. A dielectric slab of K = 4 is slowly inserted to fill the gap completely. Calculate the change in stored electrostatic energy.",
            "hint": "Compare U_i = ½C₀V₀² and U_f = U_i/K.",
            "rubric": "1 mark for U_i = 0.1 J and U_f = 0.025 J; 1 mark for ΔU = −0.075 J (decrease).",
            "modelAnswer": "Initial energy U_i = ½C₀V₀² = ½(20 × 10⁻⁶)(100)² = 0.1 J.\nWith battery disconnected, Q remains constant while C becomes KC₀ = 4C₀.\nFinal energy U_f = Q²/(2KC₀) = U_i / K = 0.1 / 4 = 0.025 J.\nChange in energy ΔU = U_f − U_i = 0.025 − 0.1 = −0.075 J (decrease of 0.075 J).",
            "id": "phy-ch02-t3-q16"
          },
          {
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Dielectric Force / Work",
            "question": "Explain briefly why a dielectric slab is pulled into the gap of a charged parallel plate capacitor (disconnected from the battery) when partially placed at its edge.",
            "hint": "Use the principle that electrostatic potential energy decreases as the slab enters.",
            "rubric": "1 mark for energy decreasing with insertion; 1 mark for fringing field/force toward lower potential energy.",
            "modelAnswer": "When a dielectric slab is partially inserted into an isolated charged capacitor, the capacitance increases and the electrostatic potential energy U = Q²/(2C) decreases.\nBy mechanics, a system experiences a force F = −dU/dx in the direction that reduces its potential energy (caused physically by the non-uniform fringing field attracting induced dipole charges). Hence the slab is pulled into the gap.",
            "id": "phy-ch02-t3-q17"
          },
          {
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Cube Corner Potential",
            "question": "A cube of side b has a charge q at each of its eight vertices. Find the electrostatic potential and electric field at the centre of the cube.",
            "hint": "Centre-to-vertex distance is half the body diagonal = (√3/2)b.",
            "rubric": "1 mark for r = √3 b / 2 and V = 4q/(√3 πε₀b); 1 mark for E = 0 by symmetry.",
            "modelAnswer": "Length of body diagonal of cube = √3 b. Distance from centre to each vertex: r = (√3 b) / 2.\nPotential (scalar) adds for all 8 vertices:\nV = 8 × [q / (4πε₀r)] = 8q / [4πε₀ (√3 b / 2)] = 4q / (√3 πε₀ b).\nElectric field (vector) at the centre is ZERO because opposite pairs of vertex charges cancel each other out symmetrically.",
            "id": "phy-ch02-t3-q18"
          },
          {
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Two Spheres Connected by Wire",
            "question": "Two insulated conducting spheres of radii r₁ = 10 cm and r₂ = 30 cm carry charges +4 μC and +4 μC respectively. They are connected by a long thin conducting wire. Find: (i) the final charge on each sphere, and (ii) the ratio of surface charge densities σ₁/σ₂ after equilibrium.",
            "hint": "Equal potentials: kq₁'/r₁ = kq₂'/r₂ and q₁' + q₂' = 8 μC.",
            "rubric": "1 mark for potential equality equation; 1 mark for q₁' = 2 μC and q₂' = 6 μC; 1 mark for σ₁/σ₂ = r₂/r₁ = 3:1.",
            "modelAnswer": "When connected by a wire, charges redistribute until potentials are equal:\nkq₁' / r₁ = kq₂' / r₂ ⇒ q₁' / q₂' = r₁ / r₂ = 10 / 30 = 1/3.\nBy conservation of charge: q₁' + q₂' = 4 + 4 = 8 μC.\n(i) Therefore: q₁' = (1/4) × 8 = 2 μC, and q₂' = (3/4) × 8 = 6 μC.\n(ii) Surface charge density σ = q/(4πr²):\nσ₁ / σ₂ = (q₁'/r₁²) / (q₂'/r₂²) = (r₁/r₂)(r₂/r₁)² = r₂ / r₁ = 30 / 10 = 3 : 1.",
            "id": "phy-ch02-t3-q19"
          },
          {
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Equilibrium & Charge Flow",
            "question": "In a Wheatstone bridge of capacitors: top branch has C₁ = 3 μF and C₂ = 6 μF; bottom branch has C₃ = 4 μF and C₄ = 8 μF; bridge capacitor C₅ = 10 μF connects the midpoints. A 24 V DC source is applied across the bridge ends. Justify why no charge sits on C₅ and calculate the equivalent capacitance and potential difference across each capacitor.",
            "hint": "Check bridge balance condition C₁/C₂ = C₃/C₄.",
            "rubric": "1 mark for balance check (1/2 = 1/2) ⇒ V across C₅ = 0; 1 mark for C_eq = 14/3 ≈ 4.67 μF; 1 mark for V₁ = V₃ = 16 V, V₂ = V₄ = 8 V.",
            "modelAnswer": "Ratio test: C₁/C₂ = 3/6 = 1/2 and C₃/C₄ = 4/8 = 1/2. Since C₁/C₂ = C₃/C₄, the bridge is balanced.\nThus the midpoints are at the same potential, so potential difference across C₅ is zero and no charge resides on C₅.\nRemove C₅:\n- Top series branch: C₁₂ = (3 × 6)/(3 + 6) = 2 μF.\n- Bottom series branch: C₃₄ = (4 × 8)/(4 + 8) = 8/3 ≈ 2.67 μF.\nEquivalent capacitance: C_eq = 2 + 8/3 = 14/3 ≈ 4.67 μF.\nIn top branch (series, same Q): V₁/V₂ = C₂/C₁ = 2/1 and V₁ + V₂ = 24 V ⇒ V₁ = 16 V, V₂ = 8 V.\nSimilarly, V₃ = 16 V, V₄ = 8 V.",
            "id": "phy-ch02-t3-q20"
          },
          {
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Layered Dielectric Calculation",
            "question": "A parallel plate capacitor has plate area A = 200 cm² and separation d = 4 mm. A dielectric slab of constant K = 4 and thickness t = 2 mm is inserted parallel to the plates. Calculate: (i) capacitance with air only, (ii) capacitance with the slab inserted, and (iii) ratio of electric fields inside air gap to inside dielectric slab.",
            "hint": "Use C = ε₀A / (d − t + t/K) and E_dielectric = E_air / K.",
            "rubric": "1 mark for C₀ = 44.27 pF; 1 mark for C = 70.83 pF; 1 mark for E_air / E_dielectric = K = 4:1.",
            "modelAnswer": "Given: A = 200 × 10⁻⁴ = 0.02 m², d = 4 × 10⁻³ m, t = 2 × 10⁻³ m, K = 4.\n(i) Air capacitance: C₀ = ε₀A / d = (8.854 × 10⁻¹² × 0.02) / (4 × 10⁻³) = 44.27 pF.\n(ii) With dielectric slab:\nEffective air thickness d_eff = d − t + t/K = 4 − 2 + 2/4 = 2.5 mm = 2.5 × 10⁻³ m.\nC = ε₀A / d_eff = (8.854 × 10⁻¹² × 0.02) / (2.5 × 10⁻³) = 70.83 pF.\n(iii) Ratio of electric fields:\nSince E_dielectric = E_air / K, the ratio E_air / E_dielectric = K = 4 : 1.",
            "id": "phy-ch02-t3-q21"
          },
          {
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "Two-Capacitor Energy Loss + Proof",
            "question": "A capacitor of capacitance C₁ charged to potential V₁ is connected in parallel to another capacitor of capacitance C₂ charged to potential V₂ (like plates connected together). Derive expressions for:\n(i) the common potential V,\n(ii) the loss of electrostatic energy ΔU, showing it is always positive (non-negative) when V₁ ≠ V₂.\nAlso compute the heat dissipated if C₁ = 4 μF at 200 V is connected to C₂ = 2 μF at 100 V.",
            "hint": "Use charge conservation Q₁ + Q₂ = (C₁ + C₂)V and simplify U_i − U_f algebraically.",
            "rubric": "1 mark for common potential V; 2.5 marks for proving ΔU = ½[C₁C₂/(C₁+C₂)](V₁−V₂)² ≥ 0; 1.5 marks for numerical ΔU = 6.67 × 10⁻³ J.",
            "modelAnswer": "(i) Before connection: Q_total = C₁V₁ + C₂V₂.\nAfter connection: Same potential V across both ⇒ (C₁ + C₂)V = C₁V₁ + C₂V₂.\nCommon potential: V = (C₁V₁ + C₂V₂) / (C₁ + C₂).\n\n(ii) Initial energy U_i = ½C₁V₁² + ½C₂V₂².\nFinal energy U_f = ½(C₁ + C₂)V² = (C₁V₁ + C₂V₂)² / [2(C₁ + C₂)].\nEnergy loss ΔU = U_i − U_f\n= [(C₁ + C₂)(C₁V₁² + C₂V₂²) − (C₁V₁ + C₂V₂)²] / [2(C₁ + C₂)]\n= [C₁C₂V₁² + C₁C₂V₂² − 2C₁C₂V₁V₂] / [2(C₁ + C₂)]\n= [C₁C₂ / 2(C₁ + C₂)] (V₁ − V₂)².\nSince C₁, C₂ > 0 and (V₁ − V₂)² ≥ 0, ΔU > 0 whenever V₁ ≠ V₂ (energy always lost as heat/spark).\n\nNumerical (C₁ = 4 μF, V₁ = 200 V, C₂ = 2 μF, V₂ = 100 V):\nΔU = [(4×2×10⁻¹²) / (2 × 6×10⁻⁶)] × (200 − 100)²\n= (2/3 × 10⁻⁶) × 10⁴ ≈ 6.67 × 10⁻³ J.",
            "id": "phy-ch02-t3-q22"
          },
          {
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "Complex Infinite/Composite Case Study",
            "question": "Two concentric thin spherical metal shells of radii R₁ and R₂ (R₁ < R₂) are given charges Q₁ and Q₂ respectively.\n(a) Derive expressions for the electrostatic potential on the inner shell V₁ and on the outer shell V₂.\n(b) Show that the potential difference V₁ − V₂ depends only on Q₁ and is independent of Q₂.\n(c) Deduce the capacitance of a spherical capacitor when the outer shell is earthed.\n(d) Calculate the capacitance of a spherical capacitor with R₁ = 12 cm and R₂ = 13 cm filled with a dielectric liquid of K = 32.",
            "hint": "Remember V inside a shell of radius R₂ is constant and equals kQ₂/R₂.",
            "rubric": "1.5 marks for V₁ and V₂; 1 mark for V₁ − V₂ proof; 1 mark for C = 4πε₀R₁R₂/(R₂−R₁); 1.5 marks for numerical C = 5.55 × 10⁻⁹ F (5.55 nF).",
            "modelAnswer": "(a) Potential on inner shell (due to itself + outer shell):\nV₁ = (1/4πε₀)(Q₁/R₁ + Q₂/R₂).\nPotential on outer shell (due to inner + itself):\nV₂ = (1/4πε₀)(Q₁/R₂ + Q₂/R₂).\n\n(b) Subtracting V₂ from V₁:\nV₁ − V₂ = (Q₁ / 4πε₀)(1/R₁ − 1/R₂).\nThe term Q₂/R₂ cancels identically, proving V₁ − V₂ is independent of Q₂.\n\n(c) When the outer shell is earthed, V₂ = 0 (induced outer charge Q₂ = −Q₁).\nThen V = V₁ = (Q₁ / 4πε₀)(R₂ − R₁)/(R₁R₂).\nCapacitance C = Q₁ / V = 4πε₀ R₁R₂ / (R₂ − R₁).\n\n(d) Filled with dielectric K = 32 (R₁ = 0.12 m, R₂ = 0.13 m):\nC = 4πε₀ K R₁R₂ / (R₂ − R₁)\n= [32 × 0.12 × 0.13] / [9 × 10⁹ × 0.01]\n= 0.4992 / (9 × 10⁷) ≈ 5.55 × 10⁻⁹ F = 5.55 nF.",
            "id": "phy-ch02-t3-q23"
          }
        ]
      }
    ]
  },
  {
    "id": "phy-ch03",
    "number": 3,
    "title": "Current Electricity",
    "unit": "Unit II: Current Electricity",
    "book": "NCERT Part I",
    "weightage": 5,
    "keyTopics": [
      "Electric current, drift velocity & mobility",
      "Ohm's law, resistivity & temperature dependence",
      "Cells: emf, internal resistance & combinations",
      "Kirchhoff's rules & balanced Wheatstone bridge"
    ],
    "deletedTopics": [
      "Carbon resistors and colour code",
      "Potentiometer (comparison of emf & internal resistance)",
      "Meter bridge (slide wire bridge)",
      "Series/parallel resistor derivation section (trimmed from rationalized text)"
    ],
    "tests": [
      {
        "id": "phy-ch03-t1",
        "title": "Foundation Test — Current Electricity",
        "level": 1,
        "levelLabel": "Foundation",
        "durationMins": 60,
        "totalMarks": 40,
        "sourceTag": "NCERT Direct & Core (2026-27)",
        "questions": [
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "SI Unit of Conductivity",
            "question": "The SI unit of electrical conductivity (σ) is:",
            "options": [
              "Ω·m",
              "Ω⁻¹·m⁻¹ (S/m)",
              "Ω/m",
              "m/Ω"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: σ = 1/ρ ⇒ SI unit is Ω⁻¹·m⁻¹ or S/m.",
            "id": "phy-ch03-t1-q1"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Drift Velocity",
            "question": "The relation between electric current I and drift velocity v_d in a conductor of cross-sectional area A with free electron number density n is:",
            "options": [
              "I = neA/v_d",
              "I = neAv_d",
              "I = nA/(ev_d)",
              "I = eAv_d/n"
            ],
            "answerIndex": 1,
            "rubric": "1 mark for standard drift current relation I = neAv_d.",
            "id": "phy-ch03-t1-q2"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Mobility Unit",
            "question": "The SI unit of charge carrier mobility (μ = v_d / E) is:",
            "options": [
              "m² V⁻¹ s⁻¹",
              "V m⁻¹ s⁻¹",
              "m V⁻¹ s",
              "m² V s⁻¹"
            ],
            "answerIndex": 0,
            "rubric": "1 mark: μ = (m/s)/(V/m) = m² V⁻¹ s⁻¹.",
            "id": "phy-ch03-t1-q3"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Ohmic Conductor",
            "question": "Which of the following obeys Ohm's law over a wide range of applied voltages?",
            "options": [
              "p-n junction diode",
              "Metallic wire at constant temperature",
              "Gas discharge tube",
              "Semiconductor thermistor"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: Metallic conductors at constant temperature exhibit linear V-I characteristics.",
            "id": "phy-ch03-t1-q4"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Resistivity Dependence",
            "question": "The resistivity of a given metallic wire depends on:",
            "options": [
              "Its length only",
              "Its cross-sectional area only",
              "Nature of material and temperature",
              "Its shape and mass"
            ],
            "answerIndex": 2,
            "rubric": "1 mark: Resistivity is an intrinsic property depending only on material and temperature.",
            "id": "phy-ch03-t1-q5"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Temperature Coefficient",
            "question": "For semiconductors like silicon and germanium, as temperature increases, resistivity:",
            "options": [
              "Increases linearly",
              "Increases exponentially",
              "Decreases",
              "Remains constant"
            ],
            "answerIndex": 2,
            "rubric": "1 mark: In semiconductors, α is negative; number density n rises rapidly with T, lowering ρ.",
            "id": "phy-ch03-t1-q6"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Cell EMF vs Terminal V",
            "question": "When a cell of emf E and internal resistance r delivers current I to an external resistor, its terminal potential difference V is:",
            "options": [
              "V = E + Ir",
              "V = E − Ir",
              "V = Ir − E",
              "V = E/Ir"
            ],
            "answerIndex": 1,
            "rubric": "1 mark for discharging cell V = E − Ir.",
            "id": "phy-ch03-t1-q7"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Open Circuit EMF",
            "question": "The terminal potential difference across a cell equals its emf when:",
            "options": [
              "It is short-circuited",
              "Current drawn from it is zero",
              "External resistance equals r",
              "Current drawn is maximum"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: V = E − Ir = E when I = 0 (open circuit).",
            "id": "phy-ch03-t1-q8"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Kirchhoff's Junction Rule",
            "question": "Kirchhoff's first rule (Junction rule) is a direct consequence of the law of conservation of:",
            "options": [
              "Energy",
              "Linear momentum",
              "Electric charge",
              "Mass"
            ],
            "answerIndex": 2,
            "rubric": "1 mark: Charge cannot accumulate at a junction in steady state.",
            "id": "phy-ch03-t1-q9"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Kirchhoff's Loop Rule",
            "question": "Kirchhoff's second rule (Loop rule) is based on the law of conservation of:",
            "options": [
              "Charge",
              "Energy",
              "Current",
              "Power"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: Net change in potential (energy per unit charge) around any closed loop is zero.",
            "id": "phy-ch03-t1-q10"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Wheatstone Bridge",
            "question": "A Wheatstone bridge with resistances P, Q, R, S in cyclic order is balanced when:",
            "options": [
              "P/Q = S/R",
              "P/Q = R/S",
              "P + Q = R + S",
              "PQ = RS"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: Zero galvanometer current occurs when P/Q = R/S.",
            "id": "phy-ch03-t1-q11"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Electrical Power",
            "question": "Two bulbs rated 220 V, 100 W and 220 V, 50 W are compared. Which bulb has the higher filament resistance?",
            "options": [
              "100 W bulb",
              "50 W bulb",
              "Both have equal resistance",
              "Cannot be determined"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: R = V²/P ⇒ lower power rating gives higher resistance (50 W bulb).",
            "id": "phy-ch03-t1-q12"
          },
          {
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Drift Velocity",
            "question": "Assertion (A): Although electrons drift very slowly (about mm/s), an electric bulb glows almost instantaneously when switched on.\nReason (R): The electric field propagates through the wire at nearly the speed of light, setting electrons everywhere in motion simultaneously.",
            "options": [
              "Both Assertion (A) and Reason (R) are true, and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true, but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true, but Reason (R) is false.",
              "Assertion (A) is false, but Reason (R) is true."
            ],
            "answerIndex": 0,
            "rubric": "1 mark: Both A and R are true, and R correctly explains A.",
            "id": "phy-ch03-t1-q13"
          },
          {
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Temperature & Resistance",
            "question": "Assertion (A): Nichrome is commonly used for standard resistance coils and heating elements.\nReason (R): Nichrome has high resistivity and a very small temperature coefficient of resistance.",
            "options": [
              "Both Assertion (A) and Reason (R) are true, and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true, but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true, but Reason (R) is false.",
              "Assertion (A) is false, but Reason (R) is true."
            ],
            "answerIndex": 0,
            "rubric": "1 mark: Both A and R are true, and R correctly explains A.",
            "id": "phy-ch03-t1-q14"
          },
          {
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Internal Resistance",
            "question": "Assertion (A): When a cell is being charged by an external charger, its terminal voltage V is less than its emf E.\nReason (R): During charging, current enters the positive terminal, so V = E + Ir.",
            "options": [
              "Both Assertion (A) and Reason (R) are true, and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true, but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true, but Reason (R) is false.",
              "Assertion (A) is false, but Reason (R) is true."
            ],
            "answerIndex": 3,
            "rubric": "1 mark: A is false (V > E during charging), R is true.",
            "id": "phy-ch03-t1-q15"
          },
          {
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Drift Velocity Numerical",
            "question": "A copper wire of cross-sectional area 1.0 × 10⁻⁷ m² carries a current of 1.5 A. Assuming free electron density n = 9 × 10²⁸ m⁻³, calculate the drift speed of conduction electrons. (e = 1.6 × 10⁻¹⁹ C)",
            "hint": "Use v_d = I / (neA).",
            "rubric": "1 mark for formula v_d = I/(neA); 1 mark for correct answer ≈ 1.04 × 10⁻³ m/s (1.04 mm/s).",
            "modelAnswer": "Given: I = 1.5 A, n = 9 × 10²⁸ m⁻³, e = 1.6 × 10⁻¹⁹ C, A = 1.0 × 10⁻⁷ m².\nv_d = I / (neA) = 1.5 / (9 × 10²⁸ × 1.6 × 10⁻¹⁹ × 1.0 × 10⁻⁷)\n= 1.5 / 1440 ≈ 1.04 × 10⁻³ m/s = 1.04 mm/s.",
            "id": "phy-ch03-t1-q16"
          },
          {
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Cell EMF Numerical",
            "question": "A battery of emf 10 V and internal resistance 3 Ω is connected to an external resistor R. If the current in the circuit is 0.5 A, calculate: (i) the resistance R, and (ii) the terminal voltage of the battery.",
            "hint": "Use I = E/(R + r) and V = IR (or V = E − Ir).",
            "rubric": "1 mark for R = 17 Ω; 1 mark for V = 8.5 V.",
            "modelAnswer": "Given: E = 10 V, r = 3 Ω, I = 0.5 A.\n(i) I = E / (R + r) ⇒ 0.5 = 10 / (R + 3) ⇒ R + 3 = 20 ⇒ R = 17 Ω.\n(ii) Terminal voltage V = E − Ir = 10 − (0.5 × 3) = 8.5 V.",
            "id": "phy-ch03-t1-q17"
          },
          {
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Wire Stretching",
            "question": "A cylindrical metallic wire of resistance 8 Ω is stretched uniformly so that its length becomes doubled. Calculate its new resistance, assuming volume and resistivity stay unchanged.",
            "hint": "Volume V = Al stays constant, so A becomes A/2 when l becomes 2l.",
            "rubric": "1 mark for showing R' = n²R; 1 mark for R' = 32 Ω.",
            "modelAnswer": "When length doubles (l' = 2l), constant volume (A'l' = Al) implies A' = A/2.\nNew resistance R' = ρ l'/A' = ρ (2l)/(A/2) = 4 (ρl/A) = 4R.\nGiven R = 8 Ω ⇒ R' = 4 × 8 = 32 Ω.",
            "id": "phy-ch03-t1-q18"
          },
          {
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Drift Velocity & Ohm's Law",
            "question": "Derive the relation between current density J, conductivity σ, and electric field E (vector form of Ohm's law: J = σE) starting from the drift velocity expression v_d = −(eE/m)τ.",
            "hint": "Substitute v_d into J = I/A = n e |v_d|.",
            "rubric": "1 mark for v_d = (eE/m)τ magnitude; 1 mark for J = (ne²τ/m)E; 1 mark for identifying σ = ne²τ/m and ρ = m/(ne²τ).",
            "modelAnswer": "In a metallic conductor subjected to electric field E, each free electron experiences force F = −eE and acceleration a = −eE/m.\nAverage drift velocity with relaxation time τ: v_d = −(eE/m)τ.\nCurrent I = −neA v_d (minus sign cancels with v_d direction).\nCurrent density J = I/A = ne |v_d| = ne · (eEτ/m) = (ne²τ / m) E.\nIn vector form (since J and E are parallel): J = σE,\nwhere conductivity σ = ne²τ / m and resistivity ρ = 1/σ = m / (ne²τ).",
            "id": "phy-ch03-t1-q19"
          },
          {
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Temperature Dependence",
            "question": "Explain how resistivity varies with temperature for: (i) metals (like copper), (ii) alloys (like manganin/nichrome), and (iii) semiconductors (like silicon), using ρ = m/(ne²τ). Write the linear temperature relation for resistivity.",
            "hint": "Focus on which factor dominates: relaxation time τ in metals, carrier density n in semiconductors.",
            "rubric": "1 mark for metals (τ decreases ⇒ ρ increases); 1 mark for alloys (high ρ, very low α); 1 mark for semiconductors (n increases exponentially ⇒ ρ decreases) + formula.",
            "modelAnswer": "From ρ = m / (ne²τ):\n(i) Metals: Free electron density n is roughly constant with temperature, while increased thermal agitation causes more frequent collisions so relaxation time τ decreases. Hence resistivity ρ increases approximately linearly: ρ_T = ρ₀[1 + α(T − T₀)].\n(ii) Alloys (manganin, constantan, nichrome): Have high resistivity and very small temperature coefficient α, so ρ changes very little with temperature.\n(iii) Semiconductors (Si, Ge): Although τ decreases slightly with T, the carrier density n increases exponentially with temperature. Thus ρ decreases rapidly as temperature rises (negative α).",
            "id": "phy-ch03-t1-q20"
          },
          {
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Balanced Wheatstone Bridge",
            "question": "State Kirchhoff's rules and use them to derive the balance condition P/Q = R/S of a Wheatstone bridge.",
            "hint": "Apply KVL to the two loops ABDA and BCDB with I_g = 0.",
            "rubric": "1 mark for Kirchhoff's two rules; 2 marks for loop equations setting I_g = 0 and deriving P/Q = R/S.",
            "modelAnswer": "Kirchhoff's Rules:\n1. Junction Rule: Algebraic sum of currents meeting at a junction is zero (ΣI = 0).\n2. Loop Rule: Algebraic sum of changes in potential around any closed loop is zero (ΣΔV = 0).\n\nBridge Derivation: Let resistors P (AB), Q (BC), R (AD), S (DC) form the bridge with galvanometer G between B and D carrying current I_g.\nAt balance, I_g = 0, so I_AB = I_BC = I₁ and I_AD = I_DC = I₂.\n- Applying KVL to loop ABDA: −I₁P + I₂R = 0 ⇒ I₁P = I₂R ...(1)\n- Applying KVL to loop BCDB: −I₁Q + I₂S = 0 ⇒ I₁Q = I₂S ...(2)\nDividing equation (1) by (2): P/Q = R/S.",
            "id": "phy-ch03-t1-q21"
          },
          {
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "Cells in Series and Parallel",
            "question": "Derive expressions for the equivalent emf (E_eq) and equivalent internal resistance (r_eq) for two cells of emfs E₁, E₂ and internal resistances r₁, r₂ connected: (a) in series (same polarity aiding each other), and (b) in parallel (like terminals connected together). Also state the condition for maximum current from n identical cells connected in series across load R.",
            "hint": "For parallel, express I = I₁ + I₂ in terms of terminal voltage V.",
            "rubric": "2 marks for series derivation; 2.5 marks for parallel derivation E_eq = (E₁r₂ + E₂r₁)/(r₁+r₂), r_eq = r₁r₂/(r₁+r₂); 0.5 mark for series condition (R ≫ nr).",
            "modelAnswer": "(a) Series combination (A—cell1—B—cell2—C, same current I):\nV_AB = E₁ − Ir₁ and V_BC = E₂ − Ir₂.\nTotal terminal voltage V_AC = V_AB + V_BC = (E₁ + E₂) − I(r₁ + r₂).\nComparing with V_AC = E_eq − Ir_eq:\nE_eq = E₁ + E₂ and r_eq = r₁ + r₂.\n\n(b) Parallel combination (same terminal voltage V, total current I = I₁ + I₂):\nV = E₁ − I₁r₁ ⇒ I₁ = (E₁ − V)/r₁.\nV = E₂ − I₂r₂ ⇒ I₂ = (E₂ − V)/r₂.\nI = I₁ + I₂ = (E₁/r₁ + E₂/r₂) − V(1/r₁ + 1/r₂).\nSolving for V:\nV = [(E₁r₂ + E₂r₁)/(r₁ + r₂)] − I [r₁r₂/(r₁ + r₂)].\nComparing with V = E_eq − Ir_eq:\nE_eq = (E₁r₂ + E₂r₁)/(r₁ + r₂) and r_eq = r₁r₂/(r₁ + r₂).\n\nFor n identical cells in series: I = nE/(R + nr). This is maximum (larger than single cell) when external resistance R ≫ nr (so I ≈ nE/R).",
            "id": "phy-ch03-t1-q22"
          },
          {
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "Kirchhoff Loop Numerical",
            "question": "Consider a two-loop circuit with three parallel branches connecting node A (top) to node B (bottom):\n- Left branch: 6 V battery (+ on top) in series with 2 Ω resistor.\n- Middle branch: 4 V battery (+ on top) in series with 4 Ω resistor.\n- Right branch: pure 6 Ω load resistor.\nUsing Kirchhoff's rules, find: (i) the current in each of the three branches, and (ii) the potential difference V_A − V_B across the 6 Ω load resistor.",
            "hint": "Let I₁ flow up out of 6 V battery, I₂ flow up out of 4 V battery, and I₃ = I₁ + I₂ flow down through the 6 Ω resistor.",
            "rubric": "1 mark for KCL I₃ = I₁ + I₂; 2 marks for two correct KVL equations; 1.5 marks for exact currents I₁ = 9/11 A, I₂ = −1/11 A (charging), I₃ = 8/11 A; 0.5 mark for V_AB = 48/11 V ≈ 4.36 V.",
            "modelAnswer": "Let I₁ leave + terminal of 6 V upward, I₂ leave + terminal of 4 V upward, and I₃ = I₁ + I₂ flow downward through the 6 Ω resistor.\nLoop 1 (left + right): 6 − 2I₁ − 6I₃ = 0 ⇒ 6 − 2I₁ − 6(I₁ + I₂) = 0 ⇒ 8I₁ + 6I₂ = 6 ⇒ 4I₁ + 3I₂ = 3 ...(1)\nLoop 2 (middle + right): 4 − 4I₂ − 6I₃ = 0 ⇒ 4 − 4I₂ − 6(I₁ + I₂) = 0 ⇒ 6I₁ + 10I₂ = 4 ⇒ 3I₁ + 5I₂ = 2 ...(2)\nMultiply (1) by 3 and (2) by 4:\n12I₁ + 9I₂ = 9\n12I₁ + 20I₂ = 8\nSubtract: 11I₂ = −1 ⇒ I₂ = −1/11 A ≈ −0.091 A (flows DOWN into + terminal of 4 V battery; it is being charged!).\nSubstitute in (1): 4I₁ = 3 + 3/11 = 36/11 ⇒ I₁ = 9/11 A ≈ +0.818 A (discharging).\nI₃ = I₁ + I₂ = 8/11 A ≈ +0.727 A (down through 6 Ω).\n(ii) Potential difference across 6 Ω load: V_A − V_B = I₃ × 6 = 48/11 V ≈ 4.36 V.",
            "id": "phy-ch03-t1-q23"
          }
        ]
      },
      {
        "id": "phy-ch03-t2",
        "title": "Board Standard Test — Current Electricity",
        "level": 2,
        "levelLabel": "Board Standard",
        "durationMins": 75,
        "totalMarks": 40,
        "sourceTag": "Exemplar & Sample Paper 2026-27",
        "questions": [
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Relaxation Time",
            "question": "When the temperature of a metallic conductor increases, the average relaxation time τ of free electrons:",
            "options": [
              "Increases",
              "Decreases",
              "Remains unchanged",
              "Becomes zero immediately"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: Faster thermal motion causes more frequent collisions, reducing τ.",
            "id": "phy-ch03-t2-q1"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Current Density Vector",
            "question": "If electric field E increases in a wire while temperature stays constant, the ratio J/E:",
            "options": [
              "Increases",
              "Decreases",
              "Remains constant (equals σ)",
              "Becomes zero"
            ],
            "answerIndex": 2,
            "rubric": "1 mark: J/E = σ (conductivity), constant at constant temperature.",
            "id": "phy-ch03-t2-q2"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Temperature Resistance",
            "question": "A silver wire has resistance 2.1 Ω at 27.5°C and 2.7 Ω at 100°C. Its temperature coefficient of resistance α is approximately:",
            "options": [
              "0.0039 °C⁻¹",
              "0.0012 °C⁻¹",
              "0.039 °C⁻¹",
              "0.0085 °C⁻¹"
            ],
            "answerIndex": 0,
            "rubric": "1 mark: α = (R₂ − R₁)/[R₁(T₂ − T₁)] = 0.6/(2.1 × 72.5) ≈ 0.00394 °C⁻¹.",
            "id": "phy-ch03-t2-q3"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "V-I Graph Slope",
            "question": "The V-I graph of a conductor is plotted at two temperatures T₁ and T₂ (with V on vertical axis, I on horizontal axis). If the line for T₁ is steeper than T₂, then:",
            "options": [
              "T₁ > T₂ (for a metal)",
              "T₁ < T₂ (for a metal)",
              "T₁ = T₂",
              "Resistance is smaller at T₁"
            ],
            "answerIndex": 0,
            "rubric": "1 mark: Slope V/I = R; steeper slope means higher resistance, so T₁ > T₂ for a metal.",
            "id": "phy-ch03-t2-q4"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Opposing Cells",
            "question": "Two cells of emfs 6 V (r = 1 Ω) and 4 V (r = 2 Ω) are connected in series with opposing polarities. Their effective emf and internal resistance are:",
            "options": [
              "10 V, 3 Ω",
              "2 V, 3 Ω",
              "2 V, 1 Ω",
              "10 V, 1 Ω"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: E_eq = 6 − 4 = 2 V; internal resistances always add: r_eq = 1 + 2 = 3 Ω.",
            "id": "phy-ch03-t2-q5"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Power Transfer",
            "question": "A cell of emf E and internal resistance r delivers maximum power to an external load resistor R when:",
            "options": [
              "R = 0",
              "R = r/2",
              "R = r",
              "R = 2r"
            ],
            "answerIndex": 2,
            "rubric": "1 mark: dP/dR = 0 for P = E²R/(R+r)² gives R = r.",
            "id": "phy-ch03-t2-q6"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Parallel Bulbs",
            "question": "Two bulbs rated 220 V, 60 W and 220 V, 100 W are connected in series across a 220 V supply. Which bulb glows brighter?",
            "options": [
              "100 W bulb",
              "60 W bulb",
              "Both equally bright",
              "Neither glows"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: In series, I is same; P = I²R. The 60 W bulb has higher R, so it dissipates more power and glows brighter.",
            "id": "phy-ch03-t2-q7"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Wheatstone Sensitivity",
            "question": "A Wheatstone bridge is most sensitive when all four arm resistances are:",
            "options": [
              "Very different from each other",
              "Equal or of the same order of magnitude",
              "Infinite",
              "Zero"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: Equal arm resistances maximize sensitivity of the balanced bridge.",
            "id": "phy-ch03-t2-q8"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Current Conservation",
            "question": "If a steady current flows through a metallic conductor of non-uniform cross-section, which quantity remains constant along the wire?",
            "options": [
              "Drift velocity",
              "Current density",
              "Electric field",
              "Electric current"
            ],
            "answerIndex": 3,
            "rubric": "1 mark: I stays constant; v_d, J, and E vary inversely with cross-sectional area A.",
            "id": "phy-ch03-t2-q9"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Non-ohmic Device",
            "question": "Which device exhibits a region of negative differential resistance (current decreases as voltage increases)?",
            "options": [
              "Copper wire",
              "GaAs (Gallium Arsenide)",
              "Nichrome coil",
              "Silver rod"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: GaAs shows negative resistance region in NCERT V-I characteristic graph.",
            "id": "phy-ch03-t2-q10"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Short Circuit",
            "question": "The maximum current that can be drawn from a cell of emf 1.5 V and internal resistance 0.5 Ω is:",
            "options": [
              "0.75 A",
              "1.5 A",
              "3.0 A",
              "0.33 A"
            ],
            "answerIndex": 2,
            "rubric": "1 mark: I_max = E/r = 1.5/0.5 = 3.0 A (when R = 0).",
            "id": "phy-ch03-t2-q11"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Cell Charging V",
            "question": "A storage battery of emf 8 V and internal resistance 0.5 Ω is charged by a 120 V DC supply using a series resistor of 15.5 Ω. The terminal voltage of the battery during charging is:",
            "options": [
              "4.5 V",
              "8.0 V",
              "11.5 V",
              "12.0 V"
            ],
            "answerIndex": 2,
            "rubric": "1 mark: I = (120 − 8)/(15.5 + 0.5) = 112/16 = 7 A. Terminal V = E + Ir = 8 + 7(0.5) = 11.5 V.",
            "id": "phy-ch03-t2-q12"
          },
          {
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Non-Uniform Wire",
            "question": "Assertion (A): When steady current flows through a tapering metallic wire from its thicker end to its thinner end, the drift velocity of electrons increases.\nReason (R): For constant current I = neAv_d, drift velocity is inversely proportional to cross-sectional area A.",
            "options": [
              "Both Assertion (A) and Reason (R) are true, and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true, but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true, but Reason (R) is false.",
              "Assertion (A) is false, but Reason (R) is true."
            ],
            "answerIndex": 0,
            "rubric": "1 mark: Both A and R are true, and R correctly explains A.",
            "id": "phy-ch03-t2-q13"
          },
          {
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Resistivity vs Resistance",
            "question": "Assertion (A): Doubling the length of a wire without stretching doubles its resistance and doubles its resistivity.\nReason (R): Resistivity depends only on the material and temperature, not on the dimensions of the wire.",
            "options": [
              "Both Assertion (A) and Reason (R) are true, and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true, but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true, but Reason (R) is false.",
              "Assertion (A) is false, but Reason (R) is true."
            ],
            "answerIndex": 3,
            "rubric": "1 mark: A is false (resistivity stays constant), R is true.",
            "id": "phy-ch03-t2-q14"
          },
          {
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Max Power",
            "question": "Assertion (A): At maximum power transfer (R = r), the efficiency of power transfer from a cell to the load resistor is 100%.\nReason (R): When R = r, half of the total power generated by the cell is dissipated inside its internal resistance.",
            "options": [
              "Both Assertion (A) and Reason (R) are true, and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true, but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true, but Reason (R) is false.",
              "Assertion (A) is false, but Reason (R) is true."
            ],
            "answerIndex": 3,
            "rubric": "1 mark: A is false (efficiency is 50%), R is true.",
            "id": "phy-ch03-t2-q15"
          },
          {
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Non-Uniform Wire Comparison",
            "question": "A steady current flows through a metallic conductor whose cross-sectional area decreases gradually from end A to end B (A_A > A_B). Compare at ends A and B: (i) current I, (ii) current density J, (iii) drift speed v_d, and (iv) electric field E.",
            "hint": "Use I = constant, J = I/A, v_d = J/(ne), E = ρJ.",
            "rubric": "0.5 mark for each of the four comparisons.",
            "modelAnswer": "Since A_A > A_B:\n(i) Current I: I_A = I_B (constant along the conductor).\n(ii) Current density J = I/A: J_A < J_B.\n(iii) Drift speed v_d = I/(neA): v_dA < v_dB.\n(iv) Electric field E = ρJ: E_A < E_B.",
            "id": "phy-ch03-t2-q16"
          },
          {
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Battery Terminal Voltage Graph",
            "question": "A plot of terminal potential difference V (y-axis) versus current I (x-axis) drawn from a cell is a straight line with y-intercept 2.0 V and x-intercept 4.0 A. Find: (i) the emf E of the cell, and (ii) the internal resistance r of the cell.",
            "hint": "Match V = E − Ir to straight-line equation y = c + mx.",
            "rubric": "1 mark for E = 2.0 V (y-intercept); 1 mark for r = E/I_short = 0.5 Ω.",
            "modelAnswer": "Equation for a discharging cell: V = E − Ir.\n(i) At I = 0 (y-intercept), V = E ⇒ emf E = 2.0 V.\n(ii) At V = 0 (x-intercept, short circuit I = 4.0 A): 0 = 2.0 − (4.0)r ⇒ r = 2.0 / 4.0 = 0.5 Ω.",
            "id": "phy-ch03-t2-q17"
          },
          {
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Cell Combination Comparison",
            "question": "Two identical cells each of emf 1.5 V and internal resistance 0.5 Ω are connected to a 1 Ω external resistor. Calculate the current through the resistor when the cells are connected in (i) series, and (ii) parallel.",
            "hint": "Apply I = nE/(R + nr) for series and I = E/(R + r/n) for parallel.",
            "rubric": "1 mark for I_series = 1.5 A; 1 mark for I_parallel = 1.2 A.",
            "modelAnswer": "Given: E = 1.5 V, r = 0.5 Ω, R = 1 Ω, n = 2.\n(i) Series: I_s = 2E / (R + 2r) = 3.0 / (1 + 1) = 1.5 A.\n(ii) Parallel: E_eq = 1.5 V, r_eq = 0.5/2 = 0.25 Ω.\nI_p = 1.5 / (1 + 0.25) = 1.5 / 1.25 = 1.2 A.",
            "id": "phy-ch03-t2-q18"
          },
          {
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Temperature Coefficient Numerical",
            "question": "At 27°C, the resistance of a heating element made of nichrome is 100 Ω. When connected to a 230 V supply, the current settles to a steady value of 2.0 A. If the temperature coefficient of resistance of nichrome is 1.7 × 10⁻⁴ °C⁻¹, find the steady temperature of the heating element.",
            "hint": "Find hot resistance R_T = V/I = 115 Ω, then use R_T = R₀[1 + α(T − T₀)].",
            "rubric": "1 mark for R_T = 115 Ω; 1 mark for formula substitution; 1 mark for T ≈ 909.4°C.",
            "modelAnswer": "Given: T₁ = 27°C, R₁ = 100 Ω, α = 1.7 × 10⁻⁴ °C⁻¹.\nSteady resistance R₂ = V / I = 230 / 2.0 = 115 Ω.\nUsing R₂ − R₁ = R₁ α (T₂ − T₁):\n115 − 100 = 100 × (1.7 × 10⁻⁴) × (T₂ − 27)\n15 = 0.017 × (T₂ − 27)\nT₂ − 27 = 15 / 0.017 ≈ 882.4°C\nT₂ ≈ 882.4 + 27 = 909.4°C.",
            "id": "phy-ch03-t2-q19"
          },
          {
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Power & Bulb Transmission",
            "question": "Two identical heaters each rated 1000 W, 220 V are connected across a 220 V supply: (i) in parallel, and (ii) in series. Find the total power consumed in each case and explain the physical reason for the ratio.",
            "hint": "First find resistance of one heater R = V²/P = 48.4 Ω.",
            "rubric": "1 mark for R = 48.4 Ω; 1 mark for P_parallel = 2000 W; 1 mark for P_series = 500 W (ratio 4:1).",
            "modelAnswer": "Resistance of each heater: R = V²/P = (220)² / 1000 = 48.4 Ω.\n(i) Parallel connection across 220 V: Each heater gets full 220 V.\nP_parallel = 1000 + 1000 = 2000 W. (Equivalently, R_p = R/2 ⇒ P_p = 2V²/R = 2P.)\n(ii) Series connection across 220 V: Equivalent resistance R_s = 2R = 96.8 Ω.\nP_series = V² / (2R) = (220)² / 96.8 = 500 W.\nRatio P_parallel : P_series = 2000 : 500 = 4 : 1, because voltage across each drops to half in series (power ∝ V²).",
            "id": "phy-ch03-t2-q20"
          },
          {
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Cell Internal Resistance & Terminal V",
            "question": "A cell gives a current of 0.5 A when connected to a 4 Ω resistor, and a current of 0.25 A when connected to a 10 Ω resistor. Find the emf E and internal resistance r of the cell. Also calculate the power delivered to the 4 Ω resistor.",
            "hint": "Form two equations E = I₁(R₁ + r) and E = I₂(R₂ + r).",
            "rubric": "1 mark for simultaneous equations; 1 mark for r = 2 Ω and E = 3 V; 1 mark for P = I₁²R₁ = 1 W.",
            "modelAnswer": "From E = I(R + r):\nEquation (1): E = 0.5(4 + r) = 2 + 0.5r\nEquation (2): E = 0.25(10 + r) = 2.5 + 0.25r\nEquating (1) and (2):\n2 + 0.5r = 2.5 + 0.25r ⇒ 0.25r = 0.5 ⇒ r = 2 Ω.\nSubstitute in (1): E = 0.5(4 + 2) = 3 V.\nPower delivered to 4 Ω resistor:\nP = I₁² R₁ = (0.5)² × 4 = 1 W.",
            "id": "phy-ch03-t2-q21"
          },
          {
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "Wheatstone Cube / Unbalanced Bridge",
            "question": "Consider a Wheatstone bridge ABCD with arms AB = 10 Ω, BC = 5 Ω, AD = 5 Ω, DC = 10 Ω, and a galvanometer of resistance 15 Ω connected between B and D. A 10 V battery of negligible internal resistance is connected across A and C.\n(a) Show that this bridge is NOT balanced.\n(b) Set up Kirchhoff's equations and calculate the current flowing through the galvanometer (from B to D).",
            "hint": "Let total current be I, branch AB carry I₁, branch AD carry (I − I₁), galvanometer carry I_g from B to D.",
            "rubric": "1 mark for showing P/Q ≠ R/S; 2 marks for three correct KVL equations; 2 marks for exact current I_g = −2/13 A (magnitude 0.154 A from D to B).",
            "modelAnswer": "Let us verify exact values:\n(a) AB/BC = 10/5 = 2, while AD/DC = 5/10 = 0.5. Since 2 ≠ 0.5, the bridge is unbalanced.\n(b) Assign currents: I₁ in AB, I₂ in AD, I_g from B to D. Then BC carries (I₁ − I_g), DC carries (I₂ + I_g).\n- Loop ABDA: 10I₁ + 15I_g − 5I₂ = 0 ⇒ 2I₁ + 3I_g − I₂ = 0 ⇒ I₂ = 2I₁ + 3I_g ...(1)\n- Loop BCDB: 5(I₁ − I_g) − 10(I₂ + I_g) − 15I_g = 0 ⇒ 5I₁ − 10I₂ − 30I_g = 0 ⇒ I₁ − 2I₂ − 6I_g = 0 ...(2)\nSubstitute (1) into (2): I₁ − 2(2I₁ + 3I_g) − 6I_g = 0 ⇒ −3I₁ − 12I_g = 0 ⇒ I₁ = −4I_g ...(3)\nThen from (1): I₂ = 2(−4I_g) + 3I_g = −5I_g ...(4)\n- Outer loop ABCA (with 10 V source): 10I₁ + 5(I₁ − I_g) = 10 ⇒ 15I₁ − 5I_g = 10 ⇒ 3I₁ − I_g = 2 ...(5)\nSubstitute (3) into (5): 3(−4I_g) − I_g = 2 ⇒ −13I_g = 2 ⇒ I_g = −2/13 A ≈ −0.154 A.\nNegative sign shows actual galvanometer current flows from D to B with magnitude 2/13 A (≈ 0.154 A). (Check: I₁ = 8/13 A, I₂ = 10/13 A, BC = 10/13 A, DC = 8/13 A ⇒ 10×8/13 + 5×10/13 = 130/13 = 10 V! Exact match!)",
            "id": "phy-ch03-t2-q22"
          },
          {
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "Drift Velocity & Microscopic Ohm's Law",
            "question": "(a) Define drift velocity and relaxation time. Derive the relation between drift velocity and applied electric field.\n(b) Calculate the average time between successive collisions (relaxation time τ) for free electrons in copper, given resistivity ρ = 1.7 × 10⁻⁸ Ω·m, number density n = 8.5 × 10²⁸ m⁻³, electron mass m = 9.1 × 10⁻³¹ kg, and e = 1.6 × 10⁻¹⁹ C.\n(c) Using the result of (b), find the mobility μ of free electrons in copper.",
            "hint": "Use τ = m / (ne²ρ) and μ = eτ / m = 1 / (neρ).",
            "rubric": "2 marks for definitions & v_d derivation; 2 marks for τ ≈ 2.46 × 10⁻¹⁴ s; 1 mark for μ ≈ 4.32 × 10⁻³ m² V⁻¹ s⁻¹.",
            "modelAnswer": "(a) Drift velocity (v_d): The average uniform velocity acquired by free electrons in a conductor in the direction opposite to an applied electric field.\nRelaxation time (τ): The average time interval between two successive collisions of a free electron with fixed positive ions in the lattice.\nDerivation: Under field E, acceleration a = −eE/m. Immediately after a collision, average thermal velocity is zero. In time τ, drift velocity gained is:\nv_d = 0 + aτ = −(eE / m) τ.\n\n(b) From ρ = m / (ne²τ):\nτ = m / (ne²ρ) = (9.1 × 10⁻³¹) / [8.5 × 10²⁸ × (1.6 × 10⁻¹⁹)² × 1.7 × 10⁻⁸]\n= (9.1 × 10⁻³¹) / (3.6992 × 10⁻¹⁷) ≈ 2.46 × 10⁻¹⁴ s.\n\n(c) Mobility μ = |v_d| / E = eτ / m:\nμ = (1.6 × 10⁻¹⁹ × 2.46 × 10⁻¹⁴) / (9.1 × 10⁻³¹) ≈ 4.32 × 10⁻³ m² V⁻¹ s⁻¹.",
            "id": "phy-ch03-t2-q23"
          }
        ]
      },
      {
        "id": "phy-ch03-t3",
        "title": "Mastery / Tough Test — Current Electricity",
        "level": 3,
        "levelLabel": "Mastery / Tough",
        "durationMins": 90,
        "totalMarks": 40,
        "sourceTag": "HOTS & Competency 2026-27",
        "questions": [
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Thermal Speed vs Drift Speed",
            "question": "For copper at room temperature, the order of magnitude ratio of thermal speed to drift speed of conduction electrons (typical current) is approximately:",
            "options": [
              "10⁻¹",
              "10²",
              "10⁵",
              "10⁸"
            ],
            "answerIndex": 3,
            "rubric": "1 mark: Thermal speed ~10⁵ m/s, drift speed ~10⁻³ m/s ⇒ ratio ~10⁸.",
            "id": "phy-ch03-t3-q1"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Zero Internal Voltage",
            "question": "Two identical cells each of emf E and internal resistance r are connected in series with a variable resistor R. If one cell is shorted out by accident, the terminal voltage across the shorted cell is:",
            "options": [
              "E",
              "E/2",
              "Zero",
              "−E"
            ],
            "answerIndex": 2,
            "rubric": "1 mark: A zero-resistance short forces terminal potential difference V = 0 (since E = Ir).",
            "id": "phy-ch03-t3-q2"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Parallel Cells Condition",
            "question": "Two cells (E₁, r₁) and (E₂, r₂) connected in parallel send current through an external load R. If E₁ = E₂ = E, then the effective emf is:",
            "options": [
              "2E",
              "E/2",
              "E",
              "E(r₁+r₂)/r₁r₂"
            ],
            "answerIndex": 2,
            "rubric": "1 mark: E_eq = (Er₂ + Er₁)/(r₁ + r₂) = E.",
            "id": "phy-ch03-t3-q3"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Kirchhoff Symmetry Cube",
            "question": "Twelve identical resistors, each of resistance 1 Ω, are connected to form the edges of a cube. The equivalent resistance across two diagonally opposite corners of the cube is:",
            "options": [
              "5/6 Ω",
              "7/12 Ω",
              "3/4 Ω",
              "1 Ω"
            ],
            "answerIndex": 0,
            "rubric": "1 mark: Classic symmetry result: R_eq = (1/3 + 1/6 + 1/3)R = 5R/6 = 5/6 Ω.",
            "id": "phy-ch03-t3-q4"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Maximum Power Formula",
            "question": "The maximum power that a cell of emf E and internal resistance r can deliver to any external resistor is:",
            "options": [
              "E²/r",
              "E²/(2r)",
              "E²/(4r)",
              "2E²/r"
            ],
            "answerIndex": 2,
            "rubric": "1 mark: At R = r, I = E/(2r) ⇒ P_max = I²r = E²/(4r).",
            "id": "phy-ch03-t3-q5"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Wire Cut & Parallel",
            "question": "A uniform wire of resistance R is cut into n equal pieces, and all n pieces are connected in parallel. The equivalent resistance of the combination is:",
            "options": [
              "R/n",
              "R/n²",
              "nR",
              "R/(2n)"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: Each piece has R/n; n in parallel gives (R/n)/n = R/n².",
            "id": "phy-ch03-t3-q6"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Ohmic Limitation",
            "question": "Which statement is TRUE regarding the limitations of Ohm's law?",
            "options": [
              "V is never proportional to I in metals",
              "For a diode, reversing the sign of V produces a different magnitude of I",
              "Thyristors always obey Ohm's law",
              "Resistance can never be negative in any device"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: Diodes show asymmetric (non-ohmic) I-V curve in forward vs reverse bias.",
            "id": "phy-ch03-t3-q7"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Mixed Grouping Cells",
            "question": "N identical cells (each E, r) are arranged in m parallel rows of n cells in series (mn = N). Current through load R is maximum when:",
            "options": [
              "R = nr/m",
              "R = mr/n",
              "R = N r",
              "R = r"
            ],
            "answerIndex": 0,
            "rubric": "1 mark: Effective internal resistance equals load: r_eq = nr/m = R.",
            "id": "phy-ch03-t3-q8"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Constant Current Heating",
            "question": "If the current passing through a fixed resistor increases by 100%, the heat generated in the resistor in the same time increases by:",
            "options": [
              "100%",
              "200%",
              "300%",
              "400%"
            ],
            "answerIndex": 2,
            "rubric": "1 mark: I' = 2I ⇒ H' = 4H ⇒ % increase = (4H − H)/H × 100 = 300%.",
            "id": "phy-ch03-t3-q9"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Potential Divider",
            "question": "A battery of 12 V (negligible r) drives 2 Ω and 4 Ω resistors in series. A voltmeter of resistance 4 Ω is connected across the 4 Ω resistor. The voltmeter reads:",
            "options": [
              "8.0 V",
              "6.0 V",
              "4.0 V",
              "9.0 V"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: Parallel pair (4 Ω ∥ 4 Ω) = 2 Ω. Total R = 2 + 2 = 4 Ω ⇒ voltage splits equally: 6.0 V.",
            "id": "phy-ch03-t3-q10"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Temperature Coefficient of Series",
            "question": "Two resistors R₁ (temp coeff α₁) and R₂ (temp coeff α₂) are connected in series. The effective temperature coefficient α_s of the combination is:",
            "options": [
              "(α₁ + α₂)/2",
              "(R₁α₁ + R₂α₂)/(R₁ + R₂)",
              "(R₁α₂ + R₂α₁)/(R₁ + R₂)",
              "α₁α₂/(α₁ + α₂)"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: ΔR = R₁α₁ΔT + R₂α₂ΔT = (R₁ + R₂)α_sΔT ⇒ α_s = (R₁α₁ + R₂α₂)/(R₁ + R₂).",
            "id": "phy-ch03-t3-q11"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Resistivity Graph",
            "question": "A graph of resistivity ρ versus temperature T starts near zero (very small finite value) and rises slowly (curved initially, then linear) for:",
            "options": [
              "Nichrome",
              "Copper",
              "Silicon",
              "Carbon"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: Pure metals like copper have very low residual ρ at low T, rising sharply/linearly at higher T.",
            "id": "phy-ch03-t3-q12"
          },
          {
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Superimposing Resistors",
            "question": "Assertion (A): Connecting an ammeter in parallel across a load resistor damages the ammeter or shorts the load.\nReason (R): An ideal ammeter has very low (ideally zero) resistance, so huge current flows through it when connected in parallel.",
            "options": [
              "Both Assertion (A) and Reason (R) are true, and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true, but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true, but Reason (R) is false.",
              "Assertion (A) is false, but Reason (R) is true."
            ],
            "answerIndex": 0,
            "rubric": "1 mark: Both A and R are true, and R correctly explains A.",
            "id": "phy-ch03-t3-q13"
          },
          {
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Drift Velocity & Electric Field",
            "question": "Assertion (A): Doubling the potential difference across a wire of length l doubles the drift velocity of electrons (at constant T).\nReason (R): Drift velocity is directly proportional to electric field E = V/l at constant temperature.",
            "options": [
              "Both Assertion (A) and Reason (R) are true, and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true, but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true, but Reason (R) is false.",
              "Assertion (A) is false, but Reason (R) is true."
            ],
            "answerIndex": 0,
            "rubric": "1 mark: Both A and R are true, and R correctly explains A.",
            "id": "phy-ch03-t3-q14"
          },
          {
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Voltmeter Reading",
            "question": "Assertion (A): A practical voltmeter always reads slightly less than the true potential difference across a resistor in an active circuit.\nReason (R): A practical voltmeter draws a small current because its resistance is finite rather than infinite.",
            "options": [
              "Both Assertion (A) and Reason (R) are true, and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true, but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true, but Reason (R) is false.",
              "Assertion (A) is false, but Reason (R) is true."
            ],
            "answerIndex": 0,
            "rubric": "1 mark: Both A and R are true, and R correctly explains A.",
            "id": "phy-ch03-t3-q15"
          },
          {
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Mixed Grouping Numerical",
            "question": "How should 12 identical cells (each emf 2 V, internal resistance 0.5 Ω) be arranged in rows and columns to draw maximum current through an external resistor of 1.5 Ω? Find that maximum current.",
            "hint": "Match total internal resistance nr/m = R with mn = 12.",
            "rubric": "1 mark for n = 6 cells/row, m = 2 parallel rows; 1 mark for I_max = 4 A.",
            "modelAnswer": "Given: N = mn = 12, E = 2 V, r = 0.5 Ω, R = 1.5 Ω.\nFor maximum current: nr/m = R ⇒ n(0.5)/m = 1.5 ⇒ n = 3m.\nSince mn = 12: m(3m) = 12 ⇒ m² = 4 ⇒ m = 2 parallel rows, and n = 6 cells in series per row.\nMaximum current: I_max = nE / (R + nr/m) = (6 × 2) / (1.5 + 1.5) = 12 / 3 = 4 A.",
            "id": "phy-ch03-t3-q16"
          },
          {
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Zero Temp Coefficient",
            "question": "Find the ratio of lengths of an iron wire (ρ₁ = 1.0 × 10⁻⁷ Ω·m, α₁ = 5 × 10⁻³ °C⁻¹) and a carbon wire (ρ₂ = 3.5 × 10⁻⁵ Ω·m, α₂ = −0.5 × 10⁻³ °C⁻¹) of equal cross-sectional area so that their series combination has resistance independent of temperature.",
            "hint": "Set R₁α₁ + R₂α₂ = 0 ⇒ (ρ₁l₁)α₁ + (ρ₂l₂)α₂ = 0.",
            "rubric": "1 mark for R₁/R₂ = −α₂/α₁ = 1/10; 1 mark for l₁/l₂ = 35:1.",
            "modelAnswer": "For resistance R_s = R₁ + R₂ to be independent of temperature:\nΔR_s = (R₁α₁ + R₂α₂)ΔT = 0 ⇒ R₁α₁ = −R₂α₂.\nR₁/R₂ = −α₂/α₁ = −(−0.5 × 10⁻³)/(5 × 10⁻³) = 1/10.\nSince area A is equal, R₁/R₂ = (ρ₁l₁)/(ρ₂l₂) = 1/10.\nl₁/l₂ = ρ₂ / (10ρ₁) = (3.5 × 10⁻⁵) / (10 × 1.0 × 10⁻⁷) = 35 : 1.",
            "id": "phy-ch03-t3-q17"
          },
          {
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Power Loss in Transmission",
            "question": "A small town demands 800 kW of electric power at 220 V, located 15 km away from a power plant. The twin-wire transmission line has total resistance 15 Ω (0.5 Ω/km × 30 km). Calculate the line power loss (I²R) if transmitted at 4000 V instead of 40,000 V, and state why high voltage transmission is preferred.",
            "hint": "Find I = P/V for both voltages and compute I²R_line.",
            "rubric": "1 mark for loss at 4000 V = 600 kW; 1 mark for loss at 40,000 V = 6 kW + explanation.",
            "modelAnswer": "Total resistance of two wires: R = 2 × 15 × 0.5 = 15 Ω.\nAt V₁ = 4000 V: I₁ = (800 × 10³) / 4000 = 200 A.\nLoss P₁ = I₁² R = (200)² × 15 = 600,000 W = 600 kW.\nAt V₂ = 40,000 V: I₂ = (800 × 10³) / 40,000 = 20 A.\nLoss P₂ = I₂² R = (20)² × 15 = 6,000 W = 6 kW.\nHigh voltage drastically lowers current (I = P/V), cutting ohmic heating losses (I²R) by a factor of 100.",
            "id": "phy-ch03-t3-q18"
          },
          {
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Maximum Power Transfer Proof",
            "question": "Prove mathematically using calculus that a cell of emf E and internal resistance r delivers maximum power to an external load resistor R when R = r. Also compute the maximum power and efficiency at that condition.",
            "hint": "Differentiate P(R) = E²R/(R + r)² with respect to R and set dP/dR = 0.",
            "rubric": "1.5 marks for calculus proof R = r; 1 mark for P_max = E²/(4r); 0.5 mark for efficiency η = 50%.",
            "modelAnswer": "Current in circuit: I = E / (R + r).\nPower delivered to load R: P = I²R = E²R / (R + r)².\nFor maximum power, dP/dR = 0:\ndP/dR = E² [(R + r)² − 2R(R + r)] / (R + r)⁴ = E² (r − R) / (R + r)³ = 0.\n⇒ r − R = 0 ⇒ R = r.\n(Second derivative check confirms a maximum at R = r.)\nMaximum power: P_max = E²r / (2r)² = E² / (4r).\nEfficiency η = P_load / P_total = R / (R + r) = r / (2r) = 50%.",
            "id": "phy-ch03-t3-q19"
          },
          {
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Cell Polarity Reversed in Series",
            "question": "A row of 4 cells each of emf 1.5 V and internal resistance 0.5 Ω is connected in series, but one cell is mistakenly connected with reversed polarity. This battery drives current through an external resistor of 4 Ω. Calculate: (i) the current in the circuit, (ii) terminal potential difference across each properly connected cell, and (iii) terminal potential difference across the reversed cell.",
            "hint": "Three cells aid (4.5 V) and one opposes (1.5 V); internal resistances add (2 Ω).",
            "rubric": "1 mark for E_eq = 3 V, r_eq = 2 Ω, I = 0.5 A; 1 mark for V_good = 1.25 V; 1 mark for V_reversed = 1.75 V.",
            "modelAnswer": "Net emf: E_eq = 3(1.5) − 1.5 = 3.0 V.\nTotal internal resistance: r_eq = 4 × 0.5 = 2.0 Ω (always adds).\n(i) Circuit current: I = E_eq / (R + r_eq) = 3.0 / (4.0 + 2.0) = 0.5 A.\n(ii) Properly connected cell (discharging): V = E − Ir = 1.5 − (0.5)(0.5) = 1.25 V.\n(iii) Reversed cell (being charged): V = E + Ir = 1.5 + (0.5)(0.5) = 1.75 V.",
            "id": "phy-ch03-t3-q20"
          },
          {
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Resistor Cube Symmetry",
            "question": "Twelve equal wires each of resistance r form a skeleton cube. Using Kirchhoff's laws and symmetry, derive the equivalent resistance between two diagonally opposite corners A and G of the cube.",
            "hint": "Inject current 6I at A; it splits equally into 3 edges (2I each), then into 6 edges (I each), and recombines as 3 edges (2I each) at G.",
            "rubric": "1 mark for symmetric current division (2I, I, 2I); 1 mark for loop voltage drop along one path A→B→C→G; 1 mark for R_eq = 5r/6.",
            "modelAnswer": "Let total current 6I enter corner A and leave diagonally opposite corner G.\nBy three-fold symmetry around AG:\n- At A, 6I divides equally into 3 edges → current 2I in each.\n- At each adjacent corner (e.g., B), 2I splits equally into 2 edges → current I in each.\n- At each corner adjacent to G (e.g., C), two edges carrying I combine → current 2I flows into G.\nTake any path from A to G (e.g., A→B→C→G):\nTotal potential difference V_AG = (2I)r + (I)r + (2I)r = 5Ir.\nEquivalent resistance R_eq = V_AG / (6I) = 5Ir / (6I) = 5r / 6.",
            "id": "phy-ch03-t3-q21"
          },
          {
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "Complex Kirchhoff Network (NCERT)",
            "question": "Consider a Wheatstone-type network in a square ABCD with arms AB = 10 Ω, AD = 5 Ω, BC = 5 Ω, DC = 10 Ω, and diagonal BD = 5 Ω. A 10 V battery (negligible internal resistance) is connected across A and C with a 10 Ω resistor in series with the battery.\nUsing Kirchhoff's rules, find the currents in every branch and the total current drawn from the battery.",
            "hint": "Use symmetry: AB = DC = 10 Ω and AD = BC = 5 Ω, so I_AB = I_DC = I₁ and I_AD = I_BC = I₂, with I₃ flowing from D to B.",
            "rubric": "1 mark for symmetry setup (I_AB = I_DC = I₁, I_AD = I_BC = I₂); 2 marks for loop equations; 1.5 marks for exact currents I_DB = 2/17 A, I_AB = I_DC = 4/17 A, I_AD = I_BC = 6/17 A, I = 10/17 A; 0.5 mark for verification.",
            "modelAnswer": "Let total current I enter node A and split into I₁ (AB) and I₂ (AD). Since AB = DC = 10 Ω and AD = BC = 5 Ω, by symmetry I_DC = I₁ and I_BC = I₂.\nLet current I₃ flow through diagonal BD from D to B. At junction B: I_BC = I₁ + I₃; at junction D: I_DC = I₂ − I₃.\n- Loop ABDA: 10I₁ − 5I₃ − 5I₂ = 0 ⇒ I₂ = 2I₁ − I₃ ...(1)\n- Loop BCDB: 5(I₁ + I₃) − 10(I₂ − I₃) + 5I₃ = 0 ⇒ I₁ − 2I₂ + 4I₃ = 0 ...(2)\nSubstituting (1) into (2):\nI₁ − 2(2I₁ − I₃) + 4I₃ = 0 ⇒ −3I₁ + 6I₃ = 0 ⇒ I₁ = 2I₃.\nFrom (1): I₂ = 4I₃ − I₃ = 3I₃.\nTotal current entering A: I = I₁ + I₂ = 5I₃.\nOuter battery loop (10 V source, 10 Ω series resistor, AB, BC):\n10(5I₃) + 10(2I₃) + 5(3I₃) = 10 ⇒ 85I₃ = 10 ⇒ I₃ = 2/17 A.\nFinal branch currents:\n- I_DB = 2/17 A (from D to B)\n- I_AB = I_DC = 4/17 A\n- I_AD = I_BC = 6/17 A\n- Total battery current I = 10/17 A ≈ 0.588 A.",
            "id": "phy-ch03-t3-q22"
          },
          {
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "Case-Based: Practical Cell Characteristics",
            "question": "Read carefully: A group of students tests a freshly manufactured AA battery by connecting it across a variable resistor R and recording terminal voltage V and circuit current I:\n- At R = 10 Ω, V = 1.40 V, I = 0.14 A\n- At R = 2 Ω, V = 1.20 V, I = 0.60 A\n- At R = 1 Ω, V = 1.00 V, I = 1.00 A\n- At R = 0.5 Ω, V = 0.75 V, I = 1.50 A\n(a) Explain why the terminal voltage drops steadily as external resistance R decreases.\n(b) From the readings at I = 0.60 A and I = 1.00 A, calculate the internal resistance r and emf E of the cell.\n(c) Using these values, predict the terminal voltage when R = 0.25 Ω.\n(d) State the maximum power this cell can deliver to any external resistor and the value of R at which this occurs.",
            "hint": "Use V = E − Ir for two data points to extract r and E.",
            "rubric": "1 mark for (a); 2 marks for (b) r = 0.5 Ω, E = 1.5 V; 1 mark for (c) V = 0.5 V; 1 mark for (d) P_max = 1.125 W at R = 0.5 Ω.",
            "modelAnswer": "(a) As external resistance R decreases, current I drawn from the cell increases. Consequently, the internal voltage drop (Ir) inside the cell increases, reducing the terminal potential difference V = E − Ir.\n\n(b) Using V = E − Ir:\nAt I = 0.60 A: 1.20 = E − 0.60r ...(1)\nAt I = 1.00 A: 1.00 = E − 1.00r ...(2)\nSubtracting (2) from (1):\n0.20 = 0.40r ⇒ r = 0.5 Ω.\nSubstituting r = 0.5 Ω into (2):\nE = 1.00 + 0.50 = 1.50 V.\n\n(c) At R = 0.25 Ω:\nI = E / (R + r) = 1.50 / (0.25 + 0.50) = 2.0 A.\nTerminal voltage V = IR = 2.0 × 0.25 = 0.50 V.\n\n(d) Maximum power is delivered when load resistance equals internal resistance: R = r = 0.50 Ω.\nP_max = E² / (4r) = (1.50)² / (4 × 0.50) = 2.25 / 2.0 = 1.125 W.",
            "id": "phy-ch03-t3-q23"
          }
        ]
      }
    ]
  },
  {
    "id": "phy-ch04",
    "number": 4,
    "title": "Moving Charges and Magnetism",
    "unit": "Unit III: Magnetic Effects",
    "book": "NCERT Part I",
    "weightage": 5,
    "keyTopics": [
      "Lorentz force & charge motion in uniform magnetic field",
      "Biot-Savart law & circular current loop",
      "Ampere's circuital law: straight wire & solenoid",
      "Force between parallel currents & moving coil galvanometer"
    ],
    "deletedTopics": [
      "Cyclotron (entire section deleted)",
      "Toroid (removed from rationalized NCERT Ch 4)",
      "Velocity selector quantitative crossed E & B section (trimmed)"
    ],
    "tests": [
      {
        "id": "phy-ch04-t1",
        "title": "Foundation Test — Moving Charges and Magnetism",
        "level": 1,
        "levelLabel": "Foundation",
        "durationMins": 60,
        "totalMarks": 40,
        "sourceTag": "NCERT Direct & Core (2026-27)",
        "questions": [
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "SI Unit of B",
            "question": "The SI unit of magnetic field strength (B) is tesla (T), which is equivalent to:",
            "options": [
              "N A⁻¹ m⁻¹",
              "N A m⁻¹",
              "N A⁻¹ m",
              "J A⁻¹ m⁻¹"
            ],
            "answerIndex": 0,
            "rubric": "1 mark: From F = BIL ⇒ B = F/(IL) ⇒ N A⁻¹ m⁻¹.",
            "id": "phy-ch04-t1-q1"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Lorentz Force",
            "question": "A charge q moves with velocity v in a uniform magnetic field B. The magnetic force F on the charge is:",
            "options": [
              "q(v · B)",
              "q(v × B)",
              "q(B × v)",
              "q v B cos θ"
            ],
            "answerIndex": 1,
            "rubric": "1 mark for vector Lorentz magnetic force F = q(v × B).",
            "id": "phy-ch04-t1-q2"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Work Done by B",
            "question": "The work done by a steady uniform magnetic field on a moving charged particle is always:",
            "options": [
              "qvB",
              "½mv²",
              "Zero",
              "qvB sin θ"
            ],
            "answerIndex": 2,
            "rubric": "1 mark: F is always perpendicular to v, so power F·v = 0 and work done is zero.",
            "id": "phy-ch04-t1-q3"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Circular Path",
            "question": "A charged particle enters a uniform magnetic field perpendicularly with speed v. Its path will be a:",
            "options": [
              "Straight line",
              "Parabola",
              "Circle",
              "Ellipse"
            ],
            "answerIndex": 2,
            "rubric": "1 mark: Constant perpendicular magnetic force acts as centripetal force → circle.",
            "id": "phy-ch04-t1-q4"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Biot-Savart Law",
            "question": "According to Biot-Savart law, the magnetic field dB due to a current element I dl at distance r varies with distance as:",
            "options": [
              "1/r",
              "1/r²",
              "1/r³",
              "r"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: dB = (μ₀/4π)(I dl sin θ / r²) ∝ 1/r².",
            "id": "phy-ch04-t1-q5"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Centre of Loop",
            "question": "The magnetic field at the centre of a circular coil of radius R carrying current I with N turns is:",
            "options": [
              "μ₀NI / (2R)",
              "μ₀NI / (2πR)",
              "μ₀I / (4πR)",
              "μ₀NI R"
            ],
            "answerIndex": 0,
            "rubric": "1 mark for B = μ₀NI/(2R).",
            "id": "phy-ch04-t1-q6"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Long Straight Wire",
            "question": "The magnetic field at a perpendicular distance r from a very long straight wire carrying current I is:",
            "options": [
              "μ₀I / (2r)",
              "μ₀I / (2πr)",
              "μ₀I / (4πr)",
              "μ₀I / r²"
            ],
            "answerIndex": 1,
            "rubric": "1 mark for B = μ₀I/(2πr).",
            "id": "phy-ch04-t1-q7"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Solenoid Field",
            "question": "Inside a long straight solenoid of n turns per unit length carrying current I, the magnetic field is approximately:",
            "options": [
              "μ₀nI",
              "μ₀nI/2",
              "μ₀nI/(2π)",
              "μ₀I/n"
            ],
            "answerIndex": 0,
            "rubric": "1 mark for B = μ₀nI inside an ideal long solenoid.",
            "id": "phy-ch04-t1-q8"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Parallel Wires",
            "question": "Two long parallel conductors carrying steady currents in the SAME direction:",
            "options": [
              "Repel each other",
              "Attract each other",
              "Exert no force on each other",
              "Rotate perpendicular to each other"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: Same-direction currents attract; opposite-direction currents repel.",
            "id": "phy-ch04-t1-q9"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Torque on Loop",
            "question": "A rectangular current loop of area A, N turns, and current I placed in a uniform magnetic field B experiences maximum torque when the normal to the loop makes an angle θ with B equal to:",
            "options": [
              "0°",
              "45°",
              "90°",
              "180°"
            ],
            "answerIndex": 2,
            "rubric": "1 mark: τ = NIAB sin θ, maximum when θ = 90° (plane of loop parallel to B).",
            "id": "phy-ch04-t1-q10"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Galvanometer to Ammeter",
            "question": "To convert a moving coil galvanometer into an ammeter, we connect:",
            "options": [
              "A high resistance in series",
              "A low resistance (shunt) in parallel",
              "A high resistance in parallel",
              "A low resistance in series"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: Low shunt resistance S in parallel bypasses excess current and lowers meter resistance.",
            "id": "phy-ch04-t1-q11"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Galvanometer to Voltmeter",
            "question": "To convert a moving coil galvanometer into a voltmeter, we connect:",
            "options": [
              "A low resistance in parallel",
              "A high resistance in series",
              "A low resistance in series",
              "A capacitor in parallel"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: High series resistance R limits current and increases meter resistance.",
            "id": "phy-ch04-t1-q12"
          },
          {
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Magnetic Force & Speed",
            "question": "Assertion (A): A uniform magnetic field cannot change the kinetic energy of a moving charged particle.\nReason (R): The magnetic Lorentz force always acts perpendicular to the velocity vector of the particle.",
            "options": [
              "Both Assertion (A) and Reason (R) are true, and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true, but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true, but Reason (R) is false.",
              "Assertion (A) is false, but Reason (R) is true."
            ],
            "answerIndex": 0,
            "rubric": "1 mark: Both A and R are true, and R correctly explains A.",
            "id": "phy-ch04-t1-q13"
          },
          {
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Parallel Currents",
            "question": "Assertion (A): Two parallel wires carrying currents in opposite directions attract each other.\nReason (R): The magnetic force per unit length between parallel wires is F/L = μ₀I₁I₂/(2πd).",
            "options": [
              "Both Assertion (A) and Reason (R) are true, and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true, but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true, but Reason (R) is false.",
              "Assertion (A) is false, but Reason (R) is true."
            ],
            "answerIndex": 3,
            "rubric": "1 mark: A is false (opposite currents repel), R is true.",
            "id": "phy-ch04-t1-q14"
          },
          {
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Radial Magnetic Field",
            "question": "Assertion (A): A radial magnetic field is used in a moving coil galvanometer.\nReason (R): A radial field keeps the plane of the coil always parallel to the field lines, making θ = 90° and scale linear.",
            "options": [
              "Both Assertion (A) and Reason (R) are true, and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true, but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true, but Reason (R) is false.",
              "Assertion (A) is false, but Reason (R) is true."
            ],
            "answerIndex": 0,
            "rubric": "1 mark: Both A and R are true, and R correctly explains A.",
            "id": "phy-ch04-t1-q15"
          },
          {
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Parallel Wires Force Numerical",
            "question": "Two long parallel straight wires 4.0 cm apart carry currents of 8.0 A and 5.0 A in the same direction. Calculate the magnitude and nature of the force on a 10 cm section of either wire. (μ₀ = 4π × 10⁻⁷ T·m/A)",
            "hint": "Use F = [μ₀I₁I₂ / (2πd)] × L.",
            "rubric": "1 mark for formula and substitution; 1 mark for F = 2 × 10⁻⁵ N (attractive).",
            "modelAnswer": "Given: I₁ = 8 A, I₂ = 5 A, d = 0.04 m, L = 0.10 m.\nF = (μ₀ I₁ I₂ L) / (2πd)\n= (2 × 10⁻⁷ × 8 × 5 × 0.10) / 0.04\n= (8 × 10⁻⁷) / 0.04 = 2 × 10⁻⁵ N.\nSince currents flow in the same direction, the force is attractive.",
            "id": "phy-ch04-t1-q16"
          },
          {
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Circular Coil Field",
            "question": "A closely wound circular coil of 100 turns and mean radius 8.0 cm carries a current of 0.40 A. Calculate the magnetic field at the centre of the coil.",
            "hint": "Use B = μ₀NI / (2R).",
            "rubric": "1 mark for formula and SI conversion; 1 mark for B ≈ 3.14 × 10⁻⁴ T.",
            "modelAnswer": "Given: N = 100, R = 0.08 m, I = 0.40 A, μ₀ = 4π × 10⁻⁷ T·m/A.\nB = μ₀ N I / (2R) = (4π × 10⁻⁷ × 100 × 0.40) / (2 × 0.08)\n= (5.0265 × 10⁻⁵) / 0.16 ≈ 3.14 × 10⁻⁴ T.",
            "id": "phy-ch04-t1-q17"
          },
          {
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Galvanometer Sensitivity",
            "question": "Define current sensitivity and voltage sensitivity of a moving coil galvanometer. Write the mathematical relation between them.",
            "hint": "Recall I_s = θ/I = NBA/k and V_s = θ/V = I_s/R.",
            "rubric": "1 mark for both definitions & formulas; 1 mark for relation V_s = I_s / R.",
            "modelAnswer": "Current sensitivity (I_s): Deflection produced per unit current flowing through the galvanometer.\nI_s = θ / I = NBA / k (unit: rad/A or div/A).\nVoltage sensitivity (V_s): Deflection produced per unit potential difference applied across the galvanometer.\nV_s = θ / V = NBA / (kR) (unit: rad/V or div/V).\nRelation: V_s = I_s / R, where R is the resistance of the galvanometer coil.",
            "id": "phy-ch04-t1-q18"
          },
          {
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Ampere's Law: Long Straight Wire",
            "question": "State Ampere's circuital law. Use it to derive the expression for the magnetic field at a perpendicular distance r from an infinitely long straight wire carrying a steady current I.",
            "hint": "Choose a concentric circular Amperian loop of radius r around the wire.",
            "rubric": "1 mark for statement & formula ∮ B·dl = μ₀I; 1.5 marks for Amperian loop derivation; 0.5 mark for B = μ₀I/(2πr).",
            "modelAnswer": "Ampere's Circuital Law: The line integral of the magnetic field B around any closed path (Amperian loop) in vacuum equals μ₀ times the total current I threading through the surface bounded by that loop.\n∮ B · dl = μ₀ I.\n\nDerivation for long straight wire: Consider a circular Amperian loop of radius r concentric with the wire carrying current I.\nBy symmetry, B has constant magnitude along the circle and is directed tangentially (parallel to dl).\n∮ B · dl = ∮ B dl cos 0° = B (2πr).\nEnclosed current = I.\nBy Ampere's law: B (2πr) = μ₀ I ⇒ B = μ₀ I / (2πr).",
            "id": "phy-ch04-t1-q19"
          },
          {
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Conversion Numerical",
            "question": "A galvanometer coil has resistance 15 Ω and shows full-scale deflection for a current of 4 mA. Show how to convert it into: (i) an ammeter of range 0 to 6 A, and (ii) a voltmeter of range 0 to 18 V.",
            "hint": "Use S = I_g G / (I − I_g) for ammeter, and R = V/I_g − G for voltmeter.",
            "rubric": "1.5 marks for ammeter shunt S ≈ 0.01 Ω in parallel; 1.5 marks for voltmeter series R = 4485 Ω in series.",
            "modelAnswer": "Given: G = 15 Ω, I_g = 4 mA = 4 × 10⁻³ A.\n(i) Ammeter (range I = 6 A): Connect a low shunt resistance S in parallel.\nS = (I_g G) / (I − I_g) = (4 × 10⁻³ × 15) / (6 − 0.004) = 0.06 / 5.996 ≈ 0.010 Ω (10 mΩ) in parallel.\n(ii) Voltmeter (range V = 18 V): Connect a high resistance R in series.\nR = (V / I_g) − G = (18 / 0.004) − 15 = 4500 − 15 = 4485 Ω in series.",
            "id": "phy-ch04-t1-q20"
          },
          {
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Definition of Ampere",
            "question": "Derive the expression for the force per unit length between two infinitely long straight parallel wires carrying currents I₁ and I₂ separated by distance d. Hence define the SI unit 'ampere'.",
            "hint": "Find B₁ due to wire 1 at wire 2, then apply F₂ = I₂ L B₁.",
            "rubric": "2 marks for deriving F/L = μ₀I₁I₂/(2πd); 1 mark for standard SI definition of 1 ampere.",
            "modelAnswer": "Consider two infinitely long parallel wires 1 and 2 separated by distance d carrying currents I₁ and I₂.\nMagnetic field produced by wire 1 at the position of wire 2:\nB₁ = μ₀ I₁ / (2πd) (perpendicular to wire 2).\nForce exerted on length L of wire 2:\nF₂ = I₂ L B₁ sin 90° = μ₀ I₁ I₂ L / (2πd).\nTherefore, force per unit length:\nF / L = μ₀ I₁ I₂ / (2πd).\nBy Newton's third law, wire 1 experiences an equal and opposite force.\nDefinition of 1 Ampere: One ampere is that steady current which, if maintained in each of two infinitely long, straight, parallel conductors of negligible circular cross-section placed 1 metre apart in vacuum, produces between them a force of 2 × 10⁻⁷ N per metre of length.",
            "id": "phy-ch04-t1-q21"
          },
          {
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "Biot-Savart: Axial Field of Circular Loop",
            "question": "State Biot-Savart law in vector form. Using it, derive the expression for the magnetic field at a point on the axis of a circular current-carrying loop of radius R and current I at distance x from its centre. Deduce the field at the centre of the loop (x = 0) and describe the shape of the magnetic field lines.",
            "hint": "Resolve dB into axial (dB_x = dB cos φ) and perpendicular components; perpendicular components cancel by symmetry.",
            "rubric": "1 mark for Biot-Savart vector form; 2.5 marks for axial derivation B = μ₀IR²/[2(R²+x²)^(3/2)]; 0.5 mark for x = 0 case; 1 mark for field line pattern.",
            "modelAnswer": "Biot-Savart Law (vector form): dB = (μ₀ / 4π) · [I (dl × r) / r³].\n\nDerivation: Consider a circular loop of radius R in the y-z plane carrying current I, centre at origin O, and point P on the x-axis at distance x.\nDistance from a small element dl at top of loop to P is r = √(R² + x²). Since dl ⊥ r, θ = 90°:\ndB = (μ₀ / 4π) · [I dl / (R² + x²)].\nResolve dB into:\n- Component perpendicular to x-axis (dB sin φ): cancelled by diametrically opposite element.\n- Component along x-axis (dB cos φ): adds up for all elements.\nFrom geometry, cos φ = R / √(R² + x²).\nB = ∫ dB cos φ = (μ₀ / 4π) · [I R / (R² + x²)^(3/2)] ∫ dl.\nSince ∫ dl = 2πR (circumference of loop):\nB_axis = μ₀ I R² / [2 (R² + x²)^(3/2)], directed along the axis (right-hand thumb rule).\nAt the centre (x = 0): B_centre = μ₀ I / (2R).\nField lines: Straight and perpendicular to the plane at the centre, curving smoothly into closed loops encircling the wire of the coil.",
            "id": "phy-ch04-t1-q22"
          },
          {
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "Moving Coil Galvanometer",
            "question": "Explain the principle, construction, and working of a moving coil galvanometer. Derive the expression for current sensitivity and explain: (i) why a soft iron core is placed inside the coil, and (ii) why increasing current sensitivity does not necessarily increase voltage sensitivity.",
            "hint": "Equate deflecting torque NIAB to restoring spring torque kθ.",
            "rubric": "1 mark for principle; 1.5 marks for construction/working (radial field); 1 mark for derivation I = (k/NBA)θ & I_s; 1.5 marks for (i) soft iron core and (ii) I_s vs V_s.",
            "modelAnswer": "Principle: A current-carrying coil suspended in a uniform magnetic field experiences a torque τ = NIAB sin θ.\nConstruction: A rectangular coil of N turns wound on a light metallic frame is suspended between concave cylindrical pole pieces of a permanent magnet enclosing a cylindrical soft iron core. A spiral spring provides restoring torque kθ.\nWorking: The concave poles and soft iron core create a radial magnetic field so the coil's plane always stays parallel to B (θ = 90°). Thus deflecting torque τ = NIAB.\nIn equilibrium, deflecting torque = restoring torque:\nNIAB = kθ ⇒ θ = (NBA / k) I.\nSince θ ∝ I, the scale is linear.\nCurrent sensitivity: I_s = θ / I = NBA / k.\n(i) Soft iron core: Increases magnetic field strength (concentrates field lines due to high permeability) and helps make the field radial.\n(ii) I_s vs V_s: If number of turns N is doubled to double I_s, the length of wire (and hence coil resistance R) roughly doubles too. Therefore, voltage sensitivity V_s = I_s / R = (2I_s) / (2R) remains practically unchanged.",
            "id": "phy-ch04-t1-q23"
          }
        ]
      },
      {
        "id": "phy-ch04-t2",
        "title": "Board Standard Test — Moving Charges and Magnetism",
        "level": 2,
        "levelLabel": "Board Standard",
        "durationMins": 75,
        "totalMarks": 40,
        "sourceTag": "Exemplar & Sample Paper 2026-27",
        "questions": [
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Radius of Circular Path",
            "question": "A proton and an alpha particle enter a uniform magnetic field perpendicularly with the SAME kinetic energy. The ratio of radii of their circular paths (r_p / r_α) is:",
            "options": [
              "1 : 1",
              "1 : 2",
              "2 : 1",
              "1 : √2"
            ],
            "answerIndex": 0,
            "rubric": "1 mark: r = √(2mK)/(qB). For α, m_α = 4m_p, q_α = 2q_p ⇒ √4 / 2 = 1 ⇒ ratio 1:1.",
            "id": "phy-ch04-t2-q1"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Same Momentum Radius",
            "question": "A proton and an alpha particle with the SAME linear momentum enter a uniform magnetic field perpendicularly. The ratio r_p / r_α is:",
            "options": [
              "1 : 1",
              "2 : 1",
              "1 : 2",
              "4 : 1"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: r = p/(qB) ∝ 1/q ⇒ r_p/r_α = q_α/q_p = 2:1.",
            "id": "phy-ch04-t2-q2"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Time Period in Magnetic Field",
            "question": "The time period of revolution of a charged particle of mass m and charge q moving perpendicular to a uniform magnetic field B is:",
            "options": [
              "Independent of speed v",
              "Proportional to v",
              "Inversely proportional to v",
              "Proportional to v²"
            ],
            "answerIndex": 0,
            "rubric": "1 mark: T = 2πm/(qB), independent of speed v and radius r.",
            "id": "phy-ch04-t2-q3"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Helical Path",
            "question": "When a charged particle enters a uniform magnetic field at an angle θ (0° < θ < 90°) to B, its trajectory is a:",
            "options": [
              "Circle",
              "Parabola",
              "Helix",
              "Straight line"
            ],
            "answerIndex": 2,
            "rubric": "1 mark: v_⊥ produces circular motion while v_∥ produces uniform drift → helical path.",
            "id": "phy-ch04-t2-q4"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Solenoid Edge Field",
            "question": "The magnetic field at one open end (on the axis) of a very long current-carrying solenoid is approximately:",
            "options": [
              "μ₀nI",
              "½μ₀nI",
              "2μ₀nI",
              "Zero"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: At the end of a long solenoid, B_end = ½μ₀nI.",
            "id": "phy-ch04-t2-q5"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Current Sensitivity Trick",
            "question": "If the number of turns in a moving coil galvanometer is doubled (keeping B, A, k unchanged), its voltage sensitivity (assuming wire gauge unchanged so R doubles):",
            "options": [
              "Doubles",
              "Halves",
              "Remains unchanged",
              "Quadruples"
            ],
            "answerIndex": 2,
            "rubric": "1 mark: V_s = NBA/(kR); both N and R double, leaving V_s unchanged.",
            "id": "phy-ch04-t2-q6"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Square Coil Force",
            "question": "A current-carrying closed loop of ANY shape placed in a uniform magnetic field experiences a net magnetic force equal to:",
            "options": [
              "I L B",
              "2 I L B",
              "Zero",
              "I A B"
            ],
            "answerIndex": 2,
            "rubric": "1 mark: Closed vector sum ∮ dl = 0 ⇒ F_net = I(∮ dl × B) = 0.",
            "id": "phy-ch04-t2-q7"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Wire Bent into Arc",
            "question": "A straight wire of length L carrying current I is bent into a semicircular arc. The magnetic field at the centre of the semicircle is (in terms of radius R):",
            "options": [
              "μ₀I / (2R)",
              "μ₀I / (4R)",
              "μ₀I / (4πR)",
              "μ₀I / R"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: Full circle = μ₀I/(2R); semicircle = half = μ₀I/(4R).",
            "id": "phy-ch04-t2-q8"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Two Parallel Wires Null",
            "question": "Two long parallel wires carry currents I and 2I in the same direction separated by distance d. Where between them is the net magnetic field zero?",
            "options": [
              "d/2 from wire I",
              "d/3 from wire I",
              "d/3 from wire 2I",
              "d/4 from wire I"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: I/x = 2I/(d−x) ⇒ d − x = 2x ⇒ x = d/3 from wire I.",
            "id": "phy-ch04-t2-q9"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Ideal Ammeter/Voltmeter",
            "question": "The resistances of an ideal ammeter and an ideal voltmeter are respectively:",
            "options": [
              "Infinite and zero",
              "Zero and infinite",
              "Both zero",
              "Both infinite"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: Ideal ammeter = 0 Ω (no drop), ideal voltmeter = ∞ Ω (draws no current).",
            "id": "phy-ch04-t2-q10"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Dipole Moment of Coil",
            "question": "A circular coil of 20 turns, radius 10 cm, carries a current of 3.0 A. The magnitude of its magnetic dipole moment is (approx.):",
            "options": [
              "1.88 A·m²",
              "0.188 A·m²",
              "18.8 A·m²",
              "0.6 A·m²"
            ],
            "answerIndex": 0,
            "rubric": "1 mark: M = NIA = 20 × 3 × π(0.1)² = 0.6π ≈ 1.88 A·m².",
            "id": "phy-ch04-t2-q11"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Torque Direction",
            "question": "A square loop of side 10 cm carrying 2 A lies in the x-y plane with B = 0.5 î T. The magnitude of torque on the loop is:",
            "options": [
              "0.01 N·m",
              "0.1 N·m",
              "0.02 N·m",
              "0"
            ],
            "answerIndex": 0,
            "rubric": "1 mark: Area vector A = 0.01 k̂ m² ⊥ B = 0.5 î ⇒ τ = IAB sin 90° = 2 × 0.01 × 0.5 = 0.01 N·m.",
            "id": "phy-ch04-t2-q12"
          },
          {
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Solenoid Field Uniformity",
            "question": "Assertion (A): The magnetic field inside a very long solenoid is nearly uniform and outside it is nearly zero.\nReason (R): At large distances, magnetic fields due to adjacent turns cancel each other outside while reinforcing inside.",
            "options": [
              "Both Assertion (A) and Reason (R) are true, and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true, but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true, but Reason (R) is false.",
              "Assertion (A) is false, but Reason (R) is true."
            ],
            "answerIndex": 0,
            "rubric": "1 mark: Both A and R are true, and R correctly explains A.",
            "id": "phy-ch04-t2-q13"
          },
          {
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Ammeter Resistance",
            "question": "Assertion (A): The resistance of an ammeter is always less than the resistance of the galvanometer coil from which it is made.\nReason (R): An ammeter is formed by connecting a low shunt resistance in parallel with the galvanometer coil.",
            "options": [
              "Both Assertion (A) and Reason (R) are true, and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true, but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true, but Reason (R) is false.",
              "Assertion (A) is false, but Reason (R) is true."
            ],
            "answerIndex": 0,
            "rubric": "1 mark: Both A and R are true, and R correctly explains A.",
            "id": "phy-ch04-t2-q14"
          },
          {
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Right-Hand Rule",
            "question": "Assertion (A): A neutron moving perpendicular to a uniform magnetic field moves in a circular path.\nReason (R): Only charged particles experience a magnetic Lorentz force F = q(v × B).",
            "options": [
              "Both Assertion (A) and Reason (R) are true, and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true, but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true, but Reason (R) is false.",
              "Assertion (A) is false, but Reason (R) is true."
            ],
            "answerIndex": 3,
            "rubric": "1 mark: A is false (neutron has q = 0, goes straight), R is true.",
            "id": "phy-ch04-t2-q15"
          },
          {
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Pitch of Helix Numerical",
            "question": "An electron moves with speed 2 × 10⁶ m/s at an angle of 60° to a uniform magnetic field of 0.1 T. Calculate the radius and pitch of its helical path. (m_e = 9.1 × 10⁻³¹ kg, e = 1.6 × 10⁻¹⁹ C)",
            "hint": "Use v_⊥ = v sin 60°, v_∥ = v cos 60°, r = mv_⊥/(eB), and pitch p = v_∥ × T.",
            "rubric": "1 mark for r ≈ 9.85 × 10⁻⁵ m; 1 mark for p ≈ 3.57 × 10⁻⁴ m.",
            "modelAnswer": "Given: v = 2 × 10⁶ m/s, θ = 60°, B = 0.1 T.\nv_⊥ = v sin 60° = 1.732 × 10⁶ m/s; v_∥ = v cos 60° = 1.0 × 10⁶ m/s.\nRadius: r = m v_⊥ / (eB) = (9.1 × 10⁻³¹ × 1.732 × 10⁶) / (1.6 × 10⁻¹⁹ × 0.1) ≈ 9.85 × 10⁻⁵ m.\nTime period: T = 2πm / (eB) = (2π × 9.1 × 10⁻³¹) / (1.6 × 10⁻²⁰) ≈ 3.574 × 10⁻¹⁰ s.\nPitch: p = v_∥ T = (1.0 × 10⁶)(3.574 × 10⁻¹⁰) ≈ 3.57 × 10⁻⁴ m.",
            "id": "phy-ch04-t2-q16"
          },
          {
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Straight Wire & Point Charge",
            "question": "A long straight wire carries a current of 35 A. Find the magnitude of the magnetic field at a point 20 cm perpendicular to the wire. If an electron moves parallel to the wire at this distance with speed 10⁶ m/s, find the magnetic force on it.",
            "hint": "First find B = μ₀I/(2πr), then F = evB sin 90°.",
            "rubric": "1 mark for B = 3.5 × 10⁻⁵ T; 1 mark for F = 5.6 × 10⁻¹⁸ N.",
            "modelAnswer": "B = μ₀I / (2πr) = (2 × 10⁻⁷ × 35) / 0.20 = 3.5 × 10⁻⁵ T.\nSince B is circularly tangential and perpendicular to the wire, angle between v and B is 90°.\nF = e v B sin 90° = (1.6 × 10⁻¹⁹)(10⁶)(3.5 × 10⁻⁵) = 5.6 × 10⁻¹⁸ N.",
            "id": "phy-ch04-t2-q17"
          },
          {
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Ammeter Series Effect",
            "question": "A galvanometer of resistance 50 Ω shows full-scale deflection for 10 mA. If it is converted into an ammeter of range 0–5 A, calculate the net effective resistance of the converted ammeter.",
            "hint": "Find shunt S = I_g G/(I − I_g), then compute parallel combination GS/(G + S).",
            "rubric": "1 mark for S ≈ 0.1002 Ω; 1 mark for R_ammeter ≈ 0.10 Ω.",
            "modelAnswer": "Shunt resistance S = (I_g G) / (I − I_g) = (0.01 × 50) / (5 − 0.01) = 0.5 / 4.99 ≈ 0.1002 Ω.\nEffective resistance of ammeter R_A = (G × S) / (G + S) = I_g G / I = 0.5 / 5 = 0.10 Ω.",
            "id": "phy-ch04-t2-q18"
          },
          {
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Ampere's Law: Long Solenoid",
            "question": "Using Ampere's circuital law, derive the expression for the magnetic field inside a long straight air-cored solenoid having n turns per unit length carrying current I. Draw/describe the rectangular Amperian loop used.",
            "hint": "Apply ∮ B·dl = μ₀I_enc around rectangle ABCD (one side inside, one far outside).",
            "rubric": "1 mark for Amperian loop description; 1.5 marks for showing 3 sides give zero contribution; 0.5 mark for B = μ₀nI.",
            "modelAnswer": "Consider a rectangular Amperian loop ABCD of length l with side AB inside and parallel to the solenoid axis, side CD far outside (where B ≈ 0), and sides BC, DA perpendicular to the axis.\n- Along AB: B is uniform and parallel to dl ⇒ ∫_A^B B·dl = Bl.\n- Along BC and DA: B ⊥ dl inside, B = 0 outside ⇒ integrals = 0.\n- Along CD: Outside a long solenoid B ≈ 0 ⇒ integral = 0.\nTotal line integral: ∮ B·dl = Bl.\nTotal turns enclosed = nl, so total enclosed current I_enc = nlI.\nBy Ampere's law: Bl = μ₀nlI ⇒ B = μ₀nI.",
            "id": "phy-ch04-t2-q19"
          },
          {
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Torque on Rectangular Loop",
            "question": "Derive the expression for the torque acting on a rectangular current-carrying loop of dimensions l × b, carrying current I, placed in a uniform magnetic field B such that the normal to the plane of the loop makes an angle θ with B.",
            "hint": "Calculate forces on all four sides; top/bottom cancel, left/right form a couple with lever arm b sin θ.",
            "rubric": "1 mark for forces on 4 sides showing net force = 0; 1.5 marks for torque couple τ = IAB sin θ; 0.5 mark for vector form τ = m × B.",
            "modelAnswer": "Consider rectangular loop PQRS (length PQ = RS = l, breadth QR = SP = b) in uniform field B. Let normal n̂ make angle θ with B.\n- Forces on arms QR and SP are equal in magnitude, opposite, and collinear → cancel each other.\n- Forces on arms PQ and RS (vertical, ⊥ B) are equal and opposite: F₁ = F₂ = IlB, forming a couple.\nPerpendicular distance (moment arm) between their lines of action is b sin θ.\nMagnitude of torque: τ = F × (b sin θ) = IlB(b sin θ) = I(lb)B sin θ = IAB sin θ.\nFor a coil of N turns: τ = NIAB sin θ.\nIn vector form, defining magnetic moment m = NIA n̂: τ = m × B.",
            "id": "phy-ch04-t2-q20"
          },
          {
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Rectangular Loop Near Straight Wire",
            "question": "A rectangular wire loop of length 25 cm and breadth 10 cm carrying current I₂ = 15 A lies in the same plane as a very long straight wire carrying current I₁ = 25 A. The nearer long side (25 cm) is 2.0 cm away from the wire, with current I₂ in that nearer side flowing in the same direction as I₁. Calculate the magnitude and direction of the net force on the loop.",
            "hint": "Forces on the two short sides cancel; subtract the repulsive force on the far side from the attractive force on the near side.",
            "rubric": "1 mark for F_near = 9.375 × 10⁻⁴ N (attractive); 1 mark for F_far = 1.563 × 10⁻⁴ N (repulsive); 1 mark for F_net ≈ 7.81 × 10⁻⁴ N toward the straight wire.",
            "modelAnswer": "Given: I₁ = 25 A, I₂ = 15 A, L = 0.25 m, d₁ = 0.02 m, d₂ = 0.02 + 0.10 = 0.12 m.\nForces on the two 10 cm perpendicular sides are equal and opposite, cancelling out.\n1. Near side (same current direction → attractive):\nF₁ = (μ₀I₁I₂L) / (2πd₁) = (2 × 10⁻⁷ × 25 × 15 × 0.25) / 0.02 = 9.375 × 10⁻⁴ N.\n2. Far side (opposite current direction → repulsive):\nF₂ = (μ₀I₁I₂L) / (2πd₂) = (2 × 10⁻⁷ × 25 × 15 × 0.25) / 0.12 = 1.5625 × 10⁻⁴ N.\nNet force on loop: F_net = F₁ − F₂ = 7.8125 × 10⁻⁴ N ≈ 7.81 × 10⁻⁴ N, directed towards the straight wire.",
            "id": "phy-ch04-t2-q21"
          },
          {
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "Thick Wire Ampere's Law + Graph",
            "question": "Consider a very long straight cylindrical conductor of radius R carrying a steady current I distributed uniformly over its cross-section. Using Ampere's circuital law, derive the magnetic field at a distance r from the axis for: (i) r < R (inside the wire), and (ii) r > R (outside the wire). Describe the variation of B with r, and find the ratio of B at r = R/2 to B at r = 2R.",
            "hint": "For r < R, enclosed current is proportional to cross-sectional area: I_enc = I(πr²/πR²).",
            "rubric": "1.5 marks for inside derivation B = μ₀Ir/(2πR²); 1.5 marks for outside derivation B = μ₀I/(2πr); 1 mark for graph description; 1 mark for ratio = 1:1.",
            "modelAnswer": "(i) Inside the wire (r < R): Take a concentric circular Amperian loop of radius r.\nCurrent density J = I / (πR²). Current enclosed = J(πr²) = I (r² / R²).\nBy Ampere's law: B(2πr) = μ₀ I (r² / R²) ⇒ B_in = μ₀ I r / (2πR²).\nThus B ∝ r (increases linearly from 0 at axis to max at surface r = R).\n\n(ii) Outside the wire (r > R): Entire current I is enclosed.\nB(2πr) = μ₀ I ⇒ B_out = μ₀ I / (2πr).\nThus B ∝ 1/r (decreases hyperbolically outside the wire).\n\nGraph of B vs r: Straight line from origin (0, 0) rising to peak B_max = μ₀I/(2πR) at r = R, then falling smoothly as 1/r for r > R.\n\nRatio check:\nAt r = R/2: B₁ = μ₀I(R/2)/(2πR²) = μ₀I/(4πR).\nAt r = 2R: B₂ = μ₀I/(2π·2R) = μ₀I/(4πR).\nRatio B₁ / B₂ = 1 : 1.",
            "id": "phy-ch04-t2-q22"
          },
          {
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "Two Concentric Perpendicular Coils + Helmholtz Idea",
            "question": "(a) Two identical circular coils X and Y, each of radius 10 cm and 50 turns, are arranged concentrically with their planes perpendicular to each other. Coil X carries 3 A and Coil Y carries 4 A. Find the magnitude and direction of the net magnetic field at their common centre.\n(b) A solenoid of length 0.5 m has radius 1 cm and is made up of 500 turns. It carries a current of 5 A. What is the magnitude of the magnetic field inside the solenoid? What happens if a soft iron rod is inserted inside it?",
            "hint": "For (a), B_X ⊥ B_Y so B_net = √(B_X² + B_Y²). For (b), use B = μ₀(N/L)I.",
            "rubric": "2.5 marks for (a) B_X = 9.42 × 10⁻⁴ T, B_Y = 1.257 × 10⁻³ T, B_net = 1.57 × 10⁻³ T at tan⁻¹(4/3) ≈ 53.1°; 2.5 marks for (b) B = 6.28 × 10⁻³ T + soft iron effect.",
            "modelAnswer": "(a) Radius R = 0.10 m, N = 50.\nField due to Coil X: B_X = μ₀ N I_X / (2R) = (4π × 10⁻⁷ × 50 × 3) / 0.20 = 3π × 10⁻⁴ ≈ 9.42 × 10⁻⁴ T.\nField due to Coil Y: B_Y = μ₀ N I_Y / (2R) = (4π × 10⁻⁷ × 50 × 4) / 0.20 = 4π × 10⁻⁴ ≈ 1.257 × 10⁻³ T.\nSince their planes are perpendicular, B_X ⊥ B_Y:\nB_net = √(B_X² + B_Y²) = 5π × 10⁻⁴ ≈ 1.57 × 10⁻³ T.\nAngle θ with B_X: tan θ = B_Y / B_X = 4/3 ⇒ θ ≈ 53.1°.\n\n(b) Solenoid: n = N/L = 500 / 0.5 = 1000 turns/m (note L ≫ radius, so long solenoid formula applies).\nB = μ₀ n I = (4π × 10⁻⁷)(1000)(5) = 2π × 10⁻³ ≈ 6.28 × 10⁻³ T.\nIf a soft iron rod is inserted, because of its high relative permeability μ_r, the magnetic field inside increases enormously (B = μ_r μ₀ n I).",
            "id": "phy-ch04-t2-q23"
          }
        ]
      },
      {
        "id": "phy-ch04-t3",
        "title": "Mastery / Tough Test — Moving Charges and Magnetism",
        "level": 3,
        "levelLabel": "Mastery / Tough",
        "durationMins": 90,
        "totalMarks": 40,
        "sourceTag": "HOTS & Competency 2026-27",
        "questions": [
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Wire Bent into Polygon",
            "question": "A uniform wire carrying current I is bent into a circular loop of radius R (field B₀ at centre). If the same wire is bent into a circular loop of 2 turns of radius R/2, the magnetic field at the centre becomes:",
            "options": [
              "2B₀",
              "4B₀",
              "B₀/2",
              "8B₀"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: B ∝ N/R. New N = 2, new R = R/2 ⇒ B' = 2/(1/2) B₀ = 4B₀.",
            "id": "phy-ch04-t3-q1"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Current Division in Ring",
            "question": "A current I enters a uniform circular conducting ring at point A and leaves at point B such that arc AB subtends 90° at the centre O. The net magnetic field at the centre O is:",
            "options": [
              "μ₀I/(4R)",
              "μ₀I/(8R)",
              "Zero",
              "μ₀I/(2R)"
            ],
            "answerIndex": 2,
            "rubric": "1 mark: Lengths are in ratio 1:3 ⇒ currents split in ratio 3:1 ⇒ I₁θ₁ = I₂θ₂ ⇒ opposing fields cancel identically!",
            "id": "phy-ch04-t3-q2"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Regular Square Loop Centre",
            "question": "A square loop of side a carries current I. The magnitude of the magnetic field at its centre is:",
            "options": [
              "2√2 μ₀I / (πa)",
              "√2 μ₀I / (πa)",
              "μ₀I / (2πa)",
              "4μ₀I / (πa)"
            ],
            "answerIndex": 0,
            "rubric": "1 mark: Each side at d = a/2 gives (μ₀I/4πd)(sin45°+sin45°) = √2μ₀I/(2πa); ×4 sides = 2√2μ₀I/(πa).",
            "id": "phy-ch04-t3-q3"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Three Parallel Wires",
            "question": "Three long parallel wires lie in one plane separated by equal distance d, each carrying current I in the same direction. The net magnetic force on the middle wire is:",
            "options": [
              "Zero",
              "μ₀I²/(2πd)",
              "μ₀I²/(πd)",
              "2μ₀I²/(πd)"
            ],
            "answerIndex": 0,
            "rubric": "1 mark: Outer wires attract the middle wire equally in opposite directions → net force = 0.",
            "id": "phy-ch04-t3-q4"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Equilibrium Floating Wire",
            "question": "A wire of linear mass density λ carrying current I₁ lies horizontally above a fixed long wire carrying current I₂ in the opposite direction at height h. In equilibrium:",
            "options": [
              "μ₀I₁I₂/(2πh) = λg",
              "μ₀I₁I₂/(πh) = λg",
              "μ₀I₁I₂/(4πh) = λg",
              "I₁I₂ = λgh"
            ],
            "answerIndex": 0,
            "rubric": "1 mark: Opposite currents repel upward, balancing weight per unit length λg.",
            "id": "phy-ch04-t3-q5"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Two Accelerations",
            "question": "An electron is accelerated through a potential difference V and enters a uniform magnetic field B perpendicular to its velocity. The radius of its circular path is proportional to:",
            "options": [
              "V",
              "√V",
              "1/V",
              "1/√V"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: r = √(2m·eV)/(eB) = (1/B)√(2mV/e) ∝ √V.",
            "id": "phy-ch04-t3-q6"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Deflection in B",
            "question": "A proton moving with momentum p enters perpendicularly into a uniform magnetic field B of finite width d < r (where r = p/eB). The angle θ by which its velocity deflects upon exiting is given by:",
            "options": [
              "sin θ = d/r",
              "cos θ = d/r",
              "tan θ = d/r",
              "sin θ = r/d"
            ],
            "answerIndex": 0,
            "rubric": "1 mark: From circular arc geometry of width d, sin θ = d/r = eBd/p.",
            "id": "phy-ch04-t3-q7"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Ammeter Shunt Scaling",
            "question": "If the shunt resistance S of an ammeter is made half of its previous value (where S ≪ G), the new maximum range of the ammeter becomes approximately:",
            "options": [
              "Half",
              "Double",
              "Four times",
              "Unchanged"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: I = I_g(1 + G/S) ≈ I_g G/S; halving S roughly doubles range I.",
            "id": "phy-ch04-t3-q8"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Square vs Circle Moment",
            "question": "A wire of length L carries current I. If it is bent into (i) a circle and (ii) a square of 1 turn each, the ratio of their magnetic dipole moments (m_circle / m_square) is:",
            "options": [
              "4 / π",
              "π / 4",
              "2 / π",
              "1"
            ],
            "answerIndex": 0,
            "rubric": "1 mark: A_circle = L²/(4π), A_square = L²/16 ⇒ A_c/A_s = 16/(4π) = 4/π.",
            "id": "phy-ch04-t3-q9"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Current Element Force",
            "question": "A straight wire segment of length l carries current I along +x in a non-uniform magnetic field. What is the force on a closed wire loop placed in a UNIFORM magnetic field?",
            "options": [
              "Always zero",
              "Always ILB",
              "Depends on loop orientation",
              "Infinite"
            ],
            "answerIndex": 0,
            "rubric": "1 mark: F_net = I(∮ dl × B) = 0 in any uniform field.",
            "id": "phy-ch04-t3-q10"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Hollow Cylinder Ampere",
            "question": "A long hollow cylindrical pipe of radius R carries current I uniformly distributed on its curved surface. The magnetic field inside the pipe (r < R) is:",
            "options": [
              "μ₀I/(2πR)",
              "μ₀Ir/(2πR²)",
              "Zero",
              "μ₀I/(2πr)"
            ],
            "answerIndex": 2,
            "rubric": "1 mark: Amperian loop inside encloses zero current → B = 0.",
            "id": "phy-ch04-t3-q11"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Helical Path Period",
            "question": "Two identical protons enter a uniform magnetic field B with equal speed v: proton 1 at 90° to B and proton 2 at 30° to B. The ratio of their time periods T₁/T₂ is:",
            "options": [
              "1 : 1",
              "1 : 2",
              "2 : 1",
              "√3 : 1"
            ],
            "answerIndex": 0,
            "rubric": "1 mark: T = 2πm/(qB) is independent of both speed v and angle θ!",
            "id": "phy-ch04-t3-q12"
          },
          {
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Zero Field Inside Pipe",
            "question": "Assertion (A): The magnetic field inside the hollow space of a long current-carrying cylindrical tube is zero.\nReason (R): By Ampere's circuital law, a circular loop inside the hollow region encloses zero net current.",
            "options": [
              "Both Assertion (A) and Reason (R) are true, and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true, but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true, but Reason (R) is false.",
              "Assertion (A) is false, but Reason (R) is true."
            ],
            "answerIndex": 0,
            "rubric": "1 mark: Both A and R are true, and R correctly explains A.",
            "id": "phy-ch04-t3-q13"
          },
          {
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Magnetic Moment of Rotating Charge",
            "question": "Assertion (A): A particle of charge q and mass m rotating in a circle of radius r with speed v has a magnetic moment proportional to its angular momentum L.\nReason (R): Its gyromagnetic ratio m_mag / L equals q / (2m), independent of radius r and speed v.",
            "options": [
              "Both Assertion (A) and Reason (R) are true, and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true, but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true, but Reason (R) is false.",
              "Assertion (A) is false, but Reason (R) is true."
            ],
            "answerIndex": 0,
            "rubric": "1 mark: Both A and R are true, and R correctly explains A.",
            "id": "phy-ch04-t3-q14"
          },
          {
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Current Carrying Loop Force",
            "question": "Assertion (A): A current-carrying circular loop placed in a uniform magnetic field experiences zero net force and always zero net torque.\nReason (R): The net force is zero, but a torque τ = m × B acts whenever the loop's normal is not parallel or antiparallel to B.",
            "options": [
              "Both Assertion (A) and Reason (R) are true, and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true, but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true, but Reason (R) is false.",
              "Assertion (A) is false, but Reason (R) is true."
            ],
            "answerIndex": 3,
            "rubric": "1 mark: A is false (torque is non-zero in general), R is true.",
            "id": "phy-ch04-t3-q15"
          },
          {
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Gyromagnetic Ratio Proof",
            "question": "An electron of charge −e and mass m revolves in a circular orbit of radius r with speed v. Derive the relation between its orbital magnetic dipole moment μ_l and angular momentum L.",
            "hint": "Write I = e/T = ev/(2πr) and μ_l = I × πr².",
            "rubric": "1 mark for μ_l = evr/2; 1 mark for vector ratio μ_l = −(e/2m)L.",
            "modelAnswer": "Current due to revolving electron: I = e / T = e / (2πr/v) = ev / (2πr).\nMagnetic dipole moment magnitude: μ_l = I · A = [ev / (2πr)] (πr²) = evr / 2.\nOrbital angular momentum magnitude: L = mvr ⇒ vr = L / m.\nSubstituting: μ_l = (e / 2m) L.\nIn vector form (negative charge makes μ_l opposite to L): μ_l = −(e / 2m) L.",
            "id": "phy-ch04-t3-q16"
          },
          {
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Current Distribution Ring",
            "question": "A current I enters a uniform metallic circular ring of radius R at one end of a diameter and exits at the diametrically opposite end. Find the magnetic field at the centre of the ring, justifying your answer using Biot-Savart law.",
            "hint": "Equal resistance paths split I into I/2 each, producing opposing fields.",
            "rubric": "1 mark for equal splitting I/2; 1 mark for opposite directions giving B_net = 0.",
            "modelAnswer": "The two semicircular halves have equal length and equal resistance, so current splits equally: I/2 in the upper half (clockwise) and I/2 in the lower half (anticlockwise).\nMagnitude from each semicircle at the centre: B₁ = B₂ = μ₀(I/2) / (4R) = μ₀I / (8R).\nBy the right-hand rule, B₁ points into the plane and B₂ points out of the plane.\nHence net magnetic field at centre: B_net = B₁ − B₂ = 0.",
            "id": "phy-ch04-t3-q17"
          },
          {
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Deflection vs Angle",
            "question": "A moving coil galvanometer has 100 turns, coil area 2 × 10⁻³ m², magnetic field 0.2 T, and spring constant 10⁻⁴ N·m/rad. Find the current required for a deflection of 30° (π/6 rad), and its current sensitivity.",
            "hint": "Use NIAB = kθ and I_s = NBA/k.",
            "rubric": "1 mark for I ≈ 1.31 mA; 1 mark for I_s = 400 rad/A.",
            "modelAnswer": "Given: N = 100, A = 2 × 10⁻³ m², B = 0.2 T, k = 10⁻⁴ N·m/rad, θ = π/6 ≈ 0.5236 rad.\nCurrent sensitivity: I_s = NBA / k = (100 × 0.2 × 2 × 10⁻³) / 10⁻⁴ = 0.04 / 10⁻⁴ = 400 rad/A.\nCurrent for θ = 30°: I = θ / I_s = 0.5236 / 400 ≈ 1.31 × 10⁻³ A = 1.31 mA.",
            "id": "phy-ch04-t3-q18"
          },
          {
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Finite Straight Wire Field",
            "question": "Write the expression for the magnetic field at a point at perpendicular distance d from a straight wire segment carrying current I whose ends subtend angles θ₁ and θ₂ from the perpendicular. Use it to find the magnetic field at the centre of a square loop of side a carrying current I.",
            "hint": "Recall B = (μ₀I / 4πd)(sin θ₁ + sin θ₂); for a square d = a/2 and θ₁ = θ₂ = 45°.",
            "rubric": "1 mark for finite wire expression; 2 marks for applying to 4 sides of square giving B = 2√2 μ₀I / (πa).",
            "modelAnswer": "For a straight segment carrying current I at perpendicular distance d:\nB = (μ₀ I / 4πd) (sin θ₁ + sin θ₂).\nFor a square of side a, centre O is at perpendicular distance d = a/2 from each side.\nEach side subtends 90° at O, so θ₁ = θ₂ = 45° (sin 45° = 1/√2).\nField due to one side:\nB₁ = [μ₀I / (4π · a/2)] (1/√2 + 1/√2) = (μ₀I / 2πa) · √2.\nBy the right-hand thumb rule, all 4 sides produce fields in the same direction (into/out of plane):\nB_net = 4 B₁ = 2√2 μ₀I / (πa).",
            "id": "phy-ch04-t3-q19"
          },
          {
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Double Loop Ratio (Axial)",
            "question": "At what distance x along the axis of a circular current loop of radius R does the magnetic field drop to 1/8th of its value at the centre of the loop?",
            "hint": "Set R³ / (R² + x²)^(3/2) = 1/8 and solve for x.",
            "rubric": "1 mark for setting ratio equation; 1 mark for cube root step; 1 mark for x = √3 R.",
            "modelAnswer": "B_axis = μ₀IR² / [2(R² + x²)^(3/2)] and B_centre = μ₀I / (2R).\nRatio: B_axis / B_centre = R³ / (R² + x²)^(3/2) = 1/8.\nTaking cube root of both sides:\nR / √(R² + x²) = 1/2.\nSquaring: R² / (R² + x²) = 1/4 ⇒ R² + x² = 4R² ⇒ x² = 3R².\nTherefore, x = ±√3 R.",
            "id": "phy-ch04-t3-q20"
          },
          {
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Voltmeter Conversion Error",
            "question": "A galvanometer of resistance 100 Ω gives full-scale deflection at 1 mA. It is converted into a voltmeter of range 0–10 V. When used to measure the voltage across a 10 kΩ resistor connected in series with another 10 kΩ resistor across a 20 V ideal battery, what reading does this voltmeter show?",
            "hint": "First find R_v = V/I_g = 10 kΩ; note it sits in parallel with the 10 kΩ resistor!",
            "rubric": "1 mark for R_v = 10 kΩ; 1 mark for parallel equivalent R_p = 5 kΩ; 1 mark for V_reading = 6.67 V (true value 10 V).",
            "modelAnswer": "Total voltmeter resistance: R_v = V_max / I_g = 10 / 0.001 = 10,000 Ω = 10 kΩ (series resistance added = 9,900 Ω).\n(Without the voltmeter, true voltage across each 10 kΩ resistor is 10 V.)\nWith the voltmeter in parallel across one 10 kΩ resistor:\nEffective parallel resistance R_p = (10 × 10) / (10 + 10) = 5 kΩ.\nTotal circuit resistance = 10 + 5 = 15 kΩ.\nCircuit current I = 20 / 15,000 = 1.333 × 10⁻³ A.\nVoltmeter reading = I × R_p = (20/15) × 5 = 20/3 ≈ 6.67 V.",
            "id": "phy-ch04-t3-q21"
          },
          {
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "Two-Loop Parallel Wire Balancing",
            "question": "(a) A horizontal straight wire of length 0.20 m and mass 10 g rests on two vertical rails carrying a steady current of 10 A. Find the minimum magnetic field magnitude (and its direction relative to the wire) required to lift the wire off the rails just overcoming gravity. (g = 9.8 m/s²)\n(b) A square loop of side 12 cm carrying current 4.0 A hangs vertically from a spring balance with its bottom horizontal side inside a uniform horizontal magnetic field B = 0.50 T perpendicular to the plane of the loop. Calculate the change in spring balance reading when the current is reversed.",
            "hint": "For (a), BIL = mg (minimum B when θ = 90°). For (b), net magnetic force reverses from +IBL to −IBL, giving change 2IBL.",
            "rubric": "2.5 marks for (a) B = 0.049 T horizontal perpendicular to wire; 2.5 marks for (b) ΔF = 2IBL = 0.48 N (equivalent to ~49 g change).",
            "modelAnswer": "(a) Given: L = 0.20 m, m = 0.01 kg, I = 10 A, g = 9.8 m/s².\nFor minimum magnetic field, B must be horizontal and perpendicular to the wire (θ = 90°), directed such that upward magnetic force ILB balances weight mg (Fleming's left-hand rule).\nI L B = mg ⇒ B = mg / (IL) = (0.01 × 9.8) / (10 × 0.20) = 0.098 / 2.0 = 0.049 T.\n\n(b) Side length L = 0.12 m, I = 4.0 A, B = 0.50 T.\nThe two vertical sides experience equal and opposite horizontal forces that cancel. Only the bottom horizontal side inside B feels vertical force F = I L B.\nMagnitude: F = 4.0 × 0.12 × 0.50 = 0.24 N.\nWhen current is reversed, force switches direction (e.g., from +0.24 N downward to −0.24 N upward).\nTotal change in spring balance reading: ΔF = 2F = 2 × 0.24 = 0.48 N (or Δm = 0.48/9.8 ≈ 49.0 g).",
            "id": "phy-ch04-t3-q22"
          },
          {
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "Case-Based: Particle Spectrometer & Circular Motion",
            "question": "Read carefully: In a mass spectrometer experiment, singly charged positive ions (q = +1.6 × 10⁻¹⁹ C) of two isotopes of neon, Ne-20 (mass 20 u) and Ne-22 (mass 22 u), are accelerated from rest through a potential difference V = 2000 V. They then enter perpendicularly into a uniform magnetic field B = 0.20 T inside a vacuum chamber, where they describe semicircles before striking a photographic plate. (Take 1 u = 1.66 × 10⁻²⁷ kg)\n(a) Derive the expression for the radius r of a semicircular path in terms of m, q, V, and B.\n(b) Calculate the radius of the path of Ne-20 ions.\n(c) Calculate the separation between the spots where Ne-20 and Ne-22 strike the detector plate.\n(d) State whether the kinetic energy of the ions changes while moving inside the magnetic field region, giving a brief reason.",
            "hint": "Remember the strike distance from the entry slit equals diameter 2r!",
            "rubric": "1.5 marks for (a) r = (1/B)√(2mV/q); 1.5 marks for (b) r₂₀ ≈ 0.144 m; 1.5 marks for (c) Δd = 2(r₂₂ − r₂₀) ≈ 0.0141 m (1.41 cm); 0.5 mark for (d).",
            "modelAnswer": "(a) Accelerating potential gives kinetic energy: ½mv² = qV ⇒ v = √(2qV / m).\nIn uniform magnetic field, qvB = mv² / r ⇒ r = mv / (qB).\nSubstituting v: r = (1 / B) √(2mV / q).\n\n(b) For Ne-20: m₂₀ = 20 × 1.66 × 10⁻²⁷ = 3.32 × 10⁻²⁶ kg, q = 1.6 × 10⁻¹⁹ C, V = 2000 V, B = 0.20 T.\nr₂₀ = (1 / 0.20) √[(2 × 3.32 × 10⁻²⁶ × 2000) / (1.6 × 10⁻¹⁹)]\n= 5 × √(8.3 × 10⁻⁴) = 5 × 0.02881 ≈ 0.1440 m (14.4 cm).\n\n(c) Since r ∝ √m:\nr₂₂ = r₂₀ × √(22 / 20) = 0.1440 × √1.1 ≈ 0.1440 × 1.0488 ≈ 0.1511 m.\nIons strike at distance equal to the diameter 2r from the entry slit.\nSeparation Δd = 2(r₂₂ − r₂₀) = 2(0.1511 − 0.1440) ≈ 0.0141 m = 1.41 cm.\n\n(d) Kinetic energy does NOT change because the magnetic Lorentz force is always perpendicular to velocity, so it does zero work on the ions.",
            "id": "phy-ch04-t3-q23"
          }
        ]
      }
    ]
  },
  {
    "id": "phy-ch05",
    "number": 5,
    "title": "Magnetism and Matter",
    "unit": "Unit III: Magnetic Effects",
    "book": "NCERT Part I",
    "weightage": 4,
    "keyTopics": [
      "Bar magnet as equivalent solenoid & dipole in field",
      "Gauss's law for magnetism",
      "Magnetisation, magnetic intensity & susceptibility (B, H, M, χ, μ_r)",
      "Diamagnetic, paramagnetic & ferromagnetic materials"
    ],
    "deletedTopics": [
      "Earth's magnetism (declination, angle of dip, horizontal component)",
      "Hysteresis loop (retentivity, coercivity)",
      "Permanent magnets and electromagnets detailed section",
      "Quantitative derivations for axial/equatorial fields of bar magnet (qualitative retained)"
    ],
    "tests": [
      {
        "id": "phy-ch05-t1",
        "title": "Foundation Test — Magnetism and Matter",
        "level": 1,
        "levelLabel": "Foundation",
        "durationMins": 60,
        "totalMarks": 40,
        "sourceTag": "NCERT Direct & Core (2026-27)",
        "questions": [
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Magnetic Monopole",
            "question": "Gauss's law for magnetism states that the net magnetic flux through any closed surface is always:",
            "options": [
              "μ₀I",
              "q_m / μ₀",
              "Zero",
              "Dependent on shape"
            ],
            "answerIndex": 2,
            "rubric": "1 mark: ∮ B·dS = 0, reflecting non-existence of magnetic monopoles.",
            "id": "phy-ch05-t1-q1"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Magnetic Dipole Moment",
            "question": "The SI unit of magnetic dipole moment (m) is:",
            "options": [
              "A·m",
              "A·m² (or J/T)",
              "T/m",
              "N·m·T"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: m = NIA ⇒ A·m² (also J/T from τ = mB sin θ).",
            "id": "phy-ch05-t1-q2"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Magnetic Intensity Unit",
            "question": "The SI unit of magnetic intensity (H) and magnetisation (M) is:",
            "options": [
              "Tesla (T)",
              "A/m",
              "Weber (Wb)",
              "Henry (H)"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: Both H and M have SI unit A/m.",
            "id": "phy-ch05-t1-q3"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "B, H, M Relation",
            "question": "Inside a magnetic material, the correct relation between magnetic field B, magnetic intensity H, and magnetisation M is:",
            "options": [
              "B = μ₀(H + M)",
              "B = μ₀(H − M)",
              "B = H + μ₀M",
              "H = μ₀(B + M)"
            ],
            "answerIndex": 0,
            "rubric": "1 mark: Fundamental relation B = μ₀(H + M).",
            "id": "phy-ch05-t1-q4"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Susceptibility Unit",
            "question": "Magnetic susceptibility (χ = M/H) is a:",
            "options": [
              "Vector with unit A/m",
              "Dimensionless scalar quantity",
              "Scalar with unit T",
              "Scalar with unit H/m"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: Ratio of M and H (both in A/m) → dimensionless.",
            "id": "phy-ch05-t1-q5"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Diamagnetic Material",
            "question": "Which of the following is a diamagnetic substance?",
            "options": [
              "Aluminium",
              "Iron",
              "Bismuth",
              "Cobalt"
            ],
            "answerIndex": 2,
            "rubric": "1 mark: Bismuth (like Cu, Au, water, diamond) is diamagnetic.",
            "id": "phy-ch05-t1-q6"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Paramagnetic Susceptibility",
            "question": "For a paramagnetic material, the magnetic susceptibility χ is:",
            "options": [
              "Small and negative",
              "Small and positive",
              "Very large and positive",
              "Zero"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: Paramagnetic substances have small positive χ.",
            "id": "phy-ch05-t1-q7"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Ferromagnetic Example",
            "question": "Which of the following is a ferromagnetic material?",
            "options": [
              "Copper",
              "Sodium",
              "Nickel",
              "Silver"
            ],
            "answerIndex": 2,
            "rubric": "1 mark: Iron, cobalt, and nickel are classic ferromagnetic materials.",
            "id": "phy-ch05-t1-q8"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Relative Permeability",
            "question": "The relation between relative permeability μ_r and magnetic susceptibility χ is:",
            "options": [
              "μ_r = 1 − χ",
              "μ_r = 1 + χ",
              "μ_r = χ − 1",
              "μ_r = 1 / χ"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: B = μ₀(1 + χ)H = μ₀μ_r H ⇒ μ_r = 1 + χ.",
            "id": "phy-ch05-t1-q9"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Diamagnetic in Non-uniform B",
            "question": "A diamagnetic sample placed in a non-uniform magnetic field tends to move from:",
            "options": [
              "Weaker to stronger field",
              "Stronger to weaker field",
              "Does not move",
              "Rotates continuously"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: Diamagnets are weakly repelled by magnetic fields.",
            "id": "phy-ch05-t1-q10"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Superconductor",
            "question": "A superconductor behaves as a perfect diamagnet. Its magnetic susceptibility χ is:",
            "options": [
              "0",
              "+1",
              "−1",
              "∞"
            ],
            "answerIndex": 2,
            "rubric": "1 mark: Inside a superconductor B = 0 ⇒ μ_r = 0 ⇒ χ = μ_r − 1 = −1 (Meissner effect).",
            "id": "phy-ch05-t1-q11"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Magnetic Field Lines",
            "question": "Which statement distinguishes magnetic field lines from electrostatic field lines?",
            "options": [
              "Magnetic field lines can intersect",
              "Magnetic field lines always form closed continuous loops",
              "Magnetic field lines never pass through vacuum",
              "Magnetic field lines start on south pole and end on north pole"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: Magnetic field lines form closed loops without start or end points.",
            "id": "phy-ch05-t1-q12"
          },
          {
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "No Magnetic Monopoles",
            "question": "Assertion (A): The net magnetic flux through any closed Gaussian surface is always zero.\nReason (R): Isolated magnetic monopoles do not exist; magnetic poles always occur in north-south pairs.",
            "options": [
              "Both Assertion (A) and Reason (R) are true, and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true, but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true, but Reason (R) is false.",
              "Assertion (A) is false, but Reason (R) is true."
            ],
            "answerIndex": 0,
            "rubric": "1 mark: Both A and R are true, and R correctly explains A.",
            "id": "phy-ch05-t1-q13"
          },
          {
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Paramagnetic Temperature",
            "question": "Assertion (A): The magnetisation of a paramagnetic material increases when it is cooled to a lower temperature.\nReason (R): Lower temperature reduces thermal agitation, allowing atomic dipoles to align more readily with the applied field.",
            "options": [
              "Both Assertion (A) and Reason (R) are true, and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true, but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true, but Reason (R) is false.",
              "Assertion (A) is false, but Reason (R) is true."
            ],
            "answerIndex": 0,
            "rubric": "1 mark: Both A and R are true, and R correctly explains A (Curie's law).",
            "id": "phy-ch05-t1-q14"
          },
          {
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Diamagnetism Temperature",
            "question": "Assertion (A): The susceptibility of a diamagnetic material depends strongly on temperature.\nReason (R): Diamagnetism arises from orbital motion of paired electrons induced by the external field, independent of thermal agitation.",
            "options": [
              "Both Assertion (A) and Reason (R) are true, and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true, but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true, but Reason (R) is false.",
              "Assertion (A) is false, but Reason (R) is true."
            ],
            "answerIndex": 3,
            "rubric": "1 mark: A is false (diamagnetic χ is nearly temperature-independent), R is true.",
            "id": "phy-ch05-t1-q15"
          },
          {
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Bar Magnet Torque Numerical",
            "question": "A bar magnet of magnetic moment 1.5 J/T lies aligned with a uniform magnetic field of 0.22 T. Calculate the amount of work required by an external agent to turn the magnet so that its magnetic moment is: (i) normal to the field, and (ii) opposite to the field.",
            "hint": "Use W = mB(cos θ₁ − cos θ₂) with θ₁ = 0°.",
            "rubric": "1 mark for W_90 = 0.33 J; 1 mark for W_180 = 0.66 J.",
            "modelAnswer": "Given: m = 1.5 J/T, B = 0.22 T, θ₁ = 0°.\n(i) Normal to field (θ₂ = 90°):\nW₁ = mB(cos 0° − cos 90°) = 1.5 × 0.22 × (1 − 0) = 0.33 J.\n(ii) Opposite to field (θ₂ = 180°):\nW₂ = mB(cos 0° − cos 180°) = 1.5 × 0.22 × (1 − (−1)) = 0.66 J.",
            "id": "phy-ch05-t1-q16"
          },
          {
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Solenoid Magnetic Moment",
            "question": "A closely wound solenoid of 800 turns and cross-sectional area 2.5 × 10⁻⁴ m² carries a current of 3.0 A. Explain how this solenoid acts like a bar magnet, and calculate its associated magnetic moment.",
            "hint": "Use m = NIA; mention right-hand rule for N and S poles.",
            "rubric": "1 mark for equivalence explanation; 1 mark for m = 0.60 J/T (A·m²).",
            "modelAnswer": "When current flows through a solenoid, one face acts as a north pole and the opposite face as a south pole, producing closed magnetic field lines identical to those of a bar magnet of the same shape.\nMagnetic moment: m = N I A = 800 × 3.0 × (2.5 × 10⁻⁴) = 0.60 J/T (or A·m²).",
            "id": "phy-ch05-t1-q17"
          },
          {
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Gauss Law Comparison",
            "question": "Compare Gauss's law in electrostatics with Gauss's law in magnetism mathematically and state what physical fact the difference signifies.",
            "hint": "Write both integral forms side by side.",
            "rubric": "1 mark for both formulas ∮ E·dS = q/ε₀ and ∮ B·dS = 0; 1 mark for physical significance (isolated charges exist, magnetic monopoles do not).",
            "modelAnswer": "Gauss's Law in Electrostatics: ∮ E · dS = q_enclosed / ε₀.\nGauss's Law in Magnetism: ∮ B · dS = 0.\nPhysical significance: In electrostatics, isolated positive or negative point charges (monopoles) exist. In magnetism, isolated north or south poles do not exist—poles always appear in equal and opposite pairs.",
            "id": "phy-ch05-t1-q18"
          },
          {
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Dia, Para, Ferro Comparison",
            "question": "Distinguish between diamagnetic, paramagnetic, and ferromagnetic materials in tabular/structured form based on: (i) magnetic susceptibility χ, (ii) relative permeability μ_r, and (iii) behaviour in a non-uniform magnetic field. Give one example of each.",
            "hint": "Compare signs/magnitudes of χ, μ_r vs 1, and movement toward/away from strong field.",
            "rubric": "1 mark for each material class covering all criteria + example.",
            "modelAnswer": "1. Diamagnetic (e.g., Bismuth, Copper, Water):\n- Susceptibility χ: Small and negative (−1 ≤ χ < 0).\n- Relative permeability μ_r: Slightly less than 1 (0 ≤ μ_r < 1).\n- In non-uniform B: Weakly repelled; moves from stronger to weaker field.\n\n2. Paramagnetic (e.g., Aluminium, Sodium, Oxygen):\n- Susceptibility χ: Small and positive (0 < χ ≪ 1).\n- Relative permeability μ_r: Slightly greater than 1 (μ_r > 1).\n- In non-uniform B: Weakly attracted; moves from weaker to stronger field.\n\n3. Ferromagnetic (e.g., Iron, Cobalt, Nickel):\n- Susceptibility χ: Very large and positive (χ ≫ 1, hundreds to thousands).\n- Relative permeability μ_r: Very large (μ_r ≫ 1).\n- In non-uniform B: Strongly attracted; moves strongly from weaker to stronger field.",
            "id": "phy-ch05-t1-q19"
          },
          {
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Magnetic Intensity & B Numerical",
            "question": "A solenoid has a core of a material with relative permeability 400. The windings of the solenoid are insulated from the core and carry a current of 2 A. If the number of turns is 1000 per metre, calculate: (i) H, (ii) B, and (iii) magnetisation M.",
            "hint": "Use H = nI, B = μ_r μ₀ H, and M = (μ_r − 1)H.",
            "rubric": "1 mark for H = 2000 A/m; 1 mark for B ≈ 1.005 T; 1 mark for M = 7.98 × 10⁵ A/m.",
            "modelAnswer": "Given: μ_r = 400, n = 1000 m⁻¹, I = 2 A.\n(i) Magnetic intensity: H = nI = 1000 × 2 = 2 × 10³ A/m.\n(ii) Magnetic field: B = μ_r μ₀ H = 400 × (4π × 10⁻⁷) × 2000 ≈ 1.005 T (≈ 1.0 T).\n(iii) From B = μ₀(H + M) ⇒ M = (B/μ₀) − H = (μ_r − 1)H:\nM = (400 − 1) × 2000 = 399 × 2000 = 7.98 × 10⁵ A/m.",
            "id": "phy-ch05-t1-q20"
          },
          {
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Field Lines Properties",
            "question": "List any three properties of magnetic field lines. Describe qualitatively the behaviour of magnetic field lines when (a) a diamagnetic bar and (b) a paramagnetic bar are placed in a uniform external magnetic field.",
            "hint": "Remember diamagnets expel field lines; paramagnets slightly concentrate them.",
            "rubric": "1.5 marks for three properties; 1.5 marks for expulsion vs concentration of field lines.",
            "modelAnswer": "Three properties of magnetic field lines:\n1. They form continuous closed loops without beginning or ending.\n2. The tangent to a field line at any point gives the direction of net magnetic field B.\n3. They never intersect each other (otherwise B would have two directions at one point).\n\nBehaviour in uniform magnetic field:\n(a) Diamagnetic bar: Field lines are repelled/expelled slightly outward from the material (field inside decreases slightly).\n(b) Paramagnetic bar: Field lines are gently pulled/concentrated into the material (field inside increases slightly).",
            "id": "phy-ch05-t1-q21"
          },
          {
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "Magnetic Dipole & Bar Magnet Equivalent",
            "question": "(a) Explain qualitatively why a current-carrying solenoid is equivalent to a bar magnet. How would you determine the north and south poles of a current-carrying solenoid using the right-hand rule?\n(b) Write the expressions for torque and potential energy of a magnetic dipole of moment m in a uniform magnetic field B. Identify the positions of stable and unstable equilibrium.\n(c) A short bar magnet placed with its axis at 30° with a uniform external magnetic field of 0.25 T experiences a torque of magnitude 4.5 × 10⁻² J. What is the magnitude of the magnetic moment of the magnet?",
            "hint": "Match τ = mB sin θ and U = −mB cos θ directly with electric dipole analogues.",
            "rubric": "1.5 marks for (a); 2 marks for (b) expressions & equilibria; 1.5 marks for (c) m = 0.36 J/T.",
            "modelAnswer": "(a) A solenoid consists of N circular loops carrying current I in the same sense. All loops produce parallel axial magnetic fields that add up inside and curve around outside to form closed loops, matching a bar magnet's field pattern. If cut in half, each half still has both a north and south pole. Looking at a face, if current flows anticlockwise it behaves as a North pole; clockwise behaves as a South pole (right-hand thumb rule: curling fingers along current points thumb toward North).\n(b) Torque: τ = m × B (magnitude τ = mB sin θ).\nPotential energy: U = −m · B = −mB cos θ.\n- Stable equilibrium: θ = 0° (τ = 0, U_min = −mB).\n- Unstable equilibrium: θ = 180° (τ = 0, U_max = +mB).\n(c) Given: θ = 30°, B = 0.25 T, τ = 4.5 × 10⁻² N·m (or J).\nm = τ / (B sin 30°) = (4.5 × 10⁻²) / (0.25 × 0.5) = 0.045 / 0.125 = 0.36 J/T.",
            "id": "phy-ch05-t1-q22"
          },
          {
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "Magnetic Materials Classification + Temperature",
            "question": "Explain the microscopic origin and temperature dependence of: (a) diamagnetism, (b) paramagnetism, and (c) ferromagnetism. State Curie's law for paramagnetic materials and describe what happens to a ferromagnetic material above its Curie temperature T_c.",
            "hint": "Mention paired electrons (dia), permanent atomic dipoles (para), and domains (ferro).",
            "rubric": "1 mark for dia; 1.5 marks for para + Curie's law; 1.5 marks for ferro + domains; 1 mark for Curie temperature T_c.",
            "modelAnswer": "(a) Diamagnetism: Occurs in materials whose atoms have no permanent net magnetic dipole moment (all electron spins paired). An external field induces small opposing orbital dipole moments (Lenz's law). Because this is purely an orbital induction effect, diamagnetism is practically independent of temperature.\n\n(b) Paramagnetism: Atoms possess permanent magnetic dipole moments randomly oriented due to thermal agitation. An external field partially aligns them along the field. Lowering temperature reduces randomness and enhances alignment.\nCurie's Law: Magnetisation M = C B₀ / T, or susceptibility χ = C / T (inversely proportional to absolute temperature T).\n\n(c) Ferromagnetism: Atoms possess strong permanent dipole moments that align spontaneously in macroscopic regions called domains (size ~1 mm). In an external field, domains aligned with the field grow and rotate, creating huge magnetisation.\nAbove the Curie temperature T_c, thermal energy overcomes domain alignment, and a ferromagnetic material transforms into a paramagnetic material (susceptibility drops sharply following Curie-Weiss law: χ = C / (T − T_c)).",
            "id": "phy-ch05-t1-q23"
          }
        ]
      },
      {
        "id": "phy-ch05-t2",
        "title": "Board Standard Test — Magnetism and Matter",
        "level": 2,
        "levelLabel": "Board Standard",
        "durationMins": 75,
        "totalMarks": 40,
        "sourceTag": "Exemplar & Sample Paper 2026-27",
        "questions": [
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Cut Bar Magnet",
            "question": "A bar magnet of magnetic moment M is cut into two equal halves parallel to its length (longitudinally). The magnetic moment of each piece is:",
            "options": [
              "M",
              "M/2",
              "M/4",
              "2M"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: Pole strength halves while length stays same ⇒ M' = (m/2) × 2l = M/2.",
            "id": "phy-ch05-t2-q1"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Transverse Cut",
            "question": "If the same bar magnet of magnetic moment M is cut into two equal halves perpendicular to its length (transversely), the magnetic moment of each piece is:",
            "options": [
              "M",
              "M/2",
              "M/4",
              "2M"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: Length halves while pole strength stays same ⇒ M' = m × l = M/2.",
            "id": "phy-ch05-t2-q2"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Meissner Effect",
            "question": "A material whose magnetic permeability is μ = 0 behaves as:",
            "options": [
              "Strongly ferromagnetic",
              "Paramagnetic",
              "Perfectly diamagnetic",
              "Non-magnetic insulator"
            ],
            "answerIndex": 2,
            "rubric": "1 mark: μ_r = 0 ⇒ χ = −1 (perfect diamagnet / superconductor).",
            "id": "phy-ch05-t2-q3"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Curie Temperature",
            "question": "Above the Curie temperature, a ferromagnetic material becomes:",
            "options": [
              "Diamagnetic",
              "Paramagnetic",
              "Superconducting",
              "Permanently magnetised"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: Domain ordering breaks down due to thermal agitation → paramagnetic.",
            "id": "phy-ch05-t2-q4"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Work to Rotate Dipole",
            "question": "A magnetic dipole of moment m is rotated from stable equilibrium (θ = 0°) to unstable equilibrium (θ = 180°) in a uniform magnetic field B. The work done is:",
            "options": [
              "0",
              "mB",
              "2mB",
              "−2mB"
            ],
            "answerIndex": 2,
            "rubric": "1 mark: W = U_180 − U_0 = (+mB) − (−mB) = 2mB.",
            "id": "phy-ch05-t2-q5"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Unit of Pole Strength",
            "question": "If magnetic dipole moment m = q_m × 2l, the SI unit of magnetic pole strength (q_m) is:",
            "options": [
              "A·m",
              "A/m",
              "A·m²",
              "T·m"
            ],
            "answerIndex": 0,
            "rubric": "1 mark: q_m = m/(2l) = (A·m²)/m = A·m.",
            "id": "phy-ch05-t2-q6"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Ratio B/μ₀H",
            "question": "The dimensionless ratio B / (μ₀H) inside a magnetic medium equals:",
            "options": [
              "χ",
              "1 + χ (i.e., μ_r)",
              "χ − 1",
              "M/H"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: B = μ₀μ_r H = μ₀(1 + χ)H ⇒ B/(μ₀H) = μ_r = 1 + χ.",
            "id": "phy-ch05-t2-q7"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Susceptibility Graph",
            "question": "For a paramagnetic material, a graph of susceptibility χ versus inverse absolute temperature (1/T) is a:",
            "options": [
              "Horizontal straight line",
              "Straight line passing through origin with positive slope",
              "Parabola",
              "Straight line with negative slope"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: Curie's law χ = C/T ⇒ linear graph through origin with slope C.",
            "id": "phy-ch05-t2-q8"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Diamagnetic Liquid",
            "question": "When a diamagnetic liquid is placed in a U-tube and one limb is kept between strong magnet poles, the liquid level in that limb:",
            "options": [
              "Rises",
              "Falls (depresses)",
              "Remains unchanged",
              "Freezes"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: Diamagnetic liquid is repelled from the strong magnetic field region.",
            "id": "phy-ch05-t2-q9"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Permeability of Vacuum",
            "question": "What is the relative permeability μ_r of vacuum?",
            "options": [
              "0",
              "1",
              "−1",
              "4π × 10⁻⁷"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: μ_r = μ/μ₀ = 1 in vacuum (χ = 0).",
            "id": "phy-ch05-t2-q10"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Magnetic Shielding",
            "question": "Which material is most effective for magnetic shielding of sensitive instruments?",
            "options": [
              "Copper",
              "Soft iron",
              "Aluminium",
              "Plastic"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: Soft iron (very high μ_r) diverts external magnetic field lines through its walls away from the interior.",
            "id": "phy-ch05-t2-q11"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Equilibrium Energy",
            "question": "The potential energy of a magnetic dipole of moment 2 A·m² in a magnetic field of 0.5 T when perpendicular to B is:",
            "options": [
              "+1 J",
              "−1 J",
              "0 J",
              "0.5 J"
            ],
            "answerIndex": 2,
            "rubric": "1 mark: U = −mB cos 90° = 0 J.",
            "id": "phy-ch05-t2-q12"
          },
          {
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Superconductor Expulsion",
            "question": "Assertion (A): A superconductor placed in an external magnetic field completely expels magnetic field lines from its interior.\nReason (R): The magnetic susceptibility of a superconductor is χ = −1.",
            "options": [
              "Both Assertion (A) and Reason (R) are true, and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true, but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true, but Reason (R) is false.",
              "Assertion (A) is false, but Reason (R) is true."
            ],
            "answerIndex": 0,
            "rubric": "1 mark: Both A and R are true, and R correctly explains A (Meissner effect).",
            "id": "phy-ch05-t2-q13"
          },
          {
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Paramagnetic Susceptibility Sign",
            "question": "Assertion (A): For any material with relative permeability μ_r = 0.99998, the material is paramagnetic.\nReason (R): For paramagnetic materials, susceptibility χ is positive so μ_r > 1.",
            "options": [
              "Both Assertion (A) and Reason (R) are true, and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true, but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true, but Reason (R) is false.",
              "Assertion (A) is false, but Reason (R) is true."
            ],
            "answerIndex": 3,
            "rubric": "1 mark: A is false (μ_r < 1 means χ < 0, diamagnetic), R is true.",
            "id": "phy-ch05-t2-q14"
          },
          {
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Domain Alignment",
            "question": "Assertion (A): In an unmagnetised piece of iron, all atomic magnetic dipoles are randomly oriented inside every single atom.\nReason (R): Atomic dipoles inside a single magnetic domain are aligned parallel to each other, but different domains point in random directions.",
            "options": [
              "Both Assertion (A) and Reason (R) are true, and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true, but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true, but Reason (R) is false.",
              "Assertion (A) is false, but Reason (R) is true."
            ],
            "answerIndex": 3,
            "rubric": "1 mark: A is false (aligned inside each domain), R is true.",
            "id": "phy-ch05-t2-q15"
          },
          {
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Susceptibility & Permeability",
            "question": "The magnetic susceptibility of a material is −2.6 × 10⁻⁵. Identify the type of magnetic material and calculate its relative permeability μ_r and absolute permeability μ.",
            "hint": "Negative small χ indicates diamagnetic; use μ_r = 1 + χ and μ = μ₀μ_r.",
            "rubric": "0.5 mark for identifying diamagnetic; 0.5 mark for μ_r = 0.999974; 1 mark for μ ≈ 1.2566 × 10⁻⁶ T·m/A.",
            "modelAnswer": "Since χ = −2.6 × 10⁻⁵ is small and negative, the material is diamagnetic.\nRelative permeability: μ_r = 1 + χ = 1 − 0.000026 = 0.999974.\nAbsolute permeability: μ = μ₀ μ_r = (4π × 10⁻⁷)(0.999974) ≈ 1.2566 × 10⁻⁶ T·m/A.",
            "id": "phy-ch05-t2-q16"
          },
          {
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Dipole Potential Energy",
            "question": "A magnetic needle of magnetic moment 0.4 J/T is placed at 60° with a uniform magnetic field of 0.1 T. Calculate: (i) the torque acting on it, and (ii) its potential energy in this orientation.",
            "hint": "Use τ = mB sin θ and U = −mB cos θ.",
            "rubric": "1 mark for τ ≈ 0.0346 N·m; 1 mark for U = −0.02 J.",
            "modelAnswer": "Given: m = 0.4 J/T, B = 0.1 T, θ = 60°.\n(i) Torque: τ = mB sin 60° = (0.4)(0.1)(√3/2) = 0.02√3 ≈ 0.0346 N·m.\n(ii) Potential energy: U = −mB cos 60° = −(0.4)(0.1)(0.5) = −0.02 J.",
            "id": "phy-ch05-t2-q17"
          },
          {
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Soft Iron vs Aluminium",
            "question": "Suppose a bar of substance X shows susceptibility χ = 0.00002 and a bar of substance Y shows susceptibility χ = −0.00001. Identify X and Y. What happens to the susceptibility of each when temperature is increased?",
            "hint": "Positive small χ = paramagnetic; negative small χ = diamagnetic.",
            "rubric": "1 mark for identifying X (paramagnetic) and Y (diamagnetic); 1 mark for temperature dependence of each.",
            "modelAnswer": "Substance X (χ = +2 × 10⁻⁵): Paramagnetic. As temperature increases, χ decreases inversely with absolute temperature (Curie's law: χ ∝ 1/T).\nSubstance Y (χ = −1 × 10⁻⁵): Diamagnetic. As temperature increases, χ remains practically independent of temperature.",
            "id": "phy-ch05-t2-q18"
          },
          {
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Magnetising Coil Numerical",
            "question": "A magnetising field H = 1600 A/m produces a magnetic flux of 2.4 × 10⁻⁵ Wb in a bar of iron of cross-sectional area 0.2 cm². Calculate: (i) magnetic field B inside the bar, (ii) absolute permeability μ, and (iii) magnetic susceptibility χ of the iron bar.",
            "hint": "Use B = Φ/A, μ = B/H, and χ = (μ/μ₀) − 1.",
            "rubric": "1 mark for B = 1.2 T; 1 mark for μ = 7.5 × 10⁻⁴ T·m/A; 1 mark for χ ≈ 595.8.",
            "modelAnswer": "Given: H = 1600 A/m, Φ = 2.4 × 10⁻⁵ Wb, A = 0.2 cm² = 0.2 × 10⁻⁴ m².\n(i) B = Φ / A = (2.4 × 10⁻⁵) / (2 × 10⁻⁵) = 1.2 T.\n(ii) μ = B / H = 1.2 / 1600 = 7.5 × 10⁻⁴ T·m/A.\n(iii) μ_r = μ / μ₀ = (7.5 × 10⁻⁴) / (4π × 10⁻⁷) ≈ 596.8.\nχ = μ_r − 1 = 596.8 − 1 = 595.8.",
            "id": "phy-ch05-t2-q19"
          },
          {
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Curie Law Numerical",
            "question": "A sample of a paramagnetic salt contains 2.0 × 10²⁴ atomic dipoles each of dipole moment 1.5 × 10⁻²³ J/T. The sample is placed under a homogeneous magnetic field of 0.64 T and cooled to 4.2 K. The degree of magnetic saturation achieved is equal to 15%. What is the total dipole moment of the sample for a magnetic field of 0.98 T and a temperature of 2.8 K? (Assume Curie's law holds.)",
            "hint": "Apply M ∝ B/T (linear Curie regime).",
            "rubric": "1 mark for maximum moment M_max = 30 J/T; 1 mark for M₁ = 4.5 J/T; 1 mark for M₂ ≈ 10.34 J/T.",
            "modelAnswer": "Maximum possible dipole moment (100% alignment):\nM_max = N × μ = (2.0 × 10²⁴)(1.5 × 10⁻²³) = 30 J/T.\nAt B₁ = 0.64 T, T₁ = 4.2 K (15% saturation):\nM₁ = 0.15 × 30 = 4.5 J/T.\nBy Curie's law, M ∝ B / T:\nM₂ / M₁ = (B₂ / T₂) / (B₁ / T₁) = (0.98 / 2.8) × (4.2 / 0.64)\n= 0.35 × 6.5625 ≈ 2.297.\nM₂ = 4.5 × 2.297 ≈ 10.34 J/T.",
            "id": "phy-ch05-t2-q20"
          },
          {
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Qualitative Dipole Field & Stability",
            "question": "Explain qualitatively why a freely suspended bar magnet aligns itself along the local magnetic field direction. Write the analogous expressions connecting electrostatics (electric dipole) and magnetostatics (magnetic dipole) for: (i) dipole moment, (ii) torque, and (iii) potential energy.",
            "hint": "State restoring torque drives system to minimum potential energy θ = 0°.",
            "rubric": "1 mark for qualitative alignment explanation; 2 marks for clean analogy table (p↔m, E↔B, τ, U).",
            "modelAnswer": "When slightly displaced from the field direction by angle θ, a bar magnet experiences a restoring torque τ = −mB sin θ acting to bring it back to θ = 0°, where potential energy U = −mB is minimum (stable equilibrium).\n\nElectrostatic ↔ Magnetostatic Analogy:\n(i) Dipole moment: p = q(2a) ↔ m = NIA (or q_m·2l).\n(ii) Field constant: 1/ε₀ ↔ μ₀.\n(iii) Torque in uniform field: τ = p × E ↔ τ = m × B.\n(iv) Potential energy: U = −p · E ↔ U = −m · B.",
            "id": "phy-ch05-t2-q21"
          },
          {
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "Solenoid Core Comparison + Case Study",
            "question": "Read carefully: Two identical long solenoids A and B (each 500 turns/m, carrying 2 A) are placed on a laboratory bench. Solenoid A is air-cored. Solenoid B has a core made of a ferromagnetic rod of relative permeability μ_r = 1000.\n(a) Calculate the magnetic intensity H inside both solenoids A and B.\n(b) Calculate the magnetic field B inside solenoid A and inside solenoid B.\n(c) Calculate the magnetisation M of the core in solenoid B.\n(d) Explain why the field inside solenoid B is vastly larger than in A, and state what happens to H if the current stays constant.",
            "hint": "Note H depends ONLY on free conduction current (nI), not on the core material!",
            "rubric": "1 mark for (a) H = 1000 A/m for both; 1.5 marks for (b) B_A = 1.257 × 10⁻³ T, B_B = 1.257 T; 1 mark for (c) M = 9.99 × 10⁵ A/m; 1.5 marks for (d).",
            "modelAnswer": "(a) Magnetic intensity H depends only on free current in windings:\nH_A = H_B = nI = 500 × 2 = 1000 A/m.\n\n(b) Inside air-cored solenoid A (μ_r ≈ 1):\nB_A = μ₀ H = (4π × 10⁻⁷)(1000) = 4π × 10⁻⁴ ≈ 1.257 × 10⁻³ T.\nInside ferromagnetic-cored solenoid B (μ_r = 1000):\nB_B = μ_r μ₀ H = 1000 × (1.257 × 10⁻³) ≈ 1.257 T.\n\n(c) Magnetisation of core B:\nM = (μ_r − 1) H = (1000 − 1) × 1000 = 9.99 × 10⁵ A/m.\n\n(d) Inside solenoid B, the magnetising field H aligns magnetic domains in the ferromagnetic core, creating an enormous internal magnetisation M. The total field B = μ₀(H + M) combines both free-current contribution and atomic bound-current contribution, making B roughly 1000 times larger while H remains completely unchanged.",
            "id": "phy-ch05-t2-q22"
          },
          {
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "Gauss Law + Field Line Diagrams",
            "question": "(a) Explain why isolated magnetic poles cannot exist by referring to the atomic origin of magnetism (current loops) and Gauss's law for magnetism.\n(b) A solenoid of radius 2 cm and length 1 m has 2000 turns and carries a current of 1.5 A. Compare the magnetic field inside it with the field produced at a point 2 cm away from a straight wire carrying 1.5 A.\n(c) A circular coil of 16 turns and radius 10 cm carrying current 0.75 A rests with its plane normal to an external field of magnitude 5.0 × 10⁻² T. It is free to turn about an axis in its plane perpendicular to the field. Calculate the work needed to rotate it by 90° from its stable equilibrium position.",
            "hint": "Compare μ₀nI vs μ₀I/(2πr) for (b), and W = mB(1 − cos 90°) = NIAB for (c).",
            "rubric": "1.5 marks for (a); 2 marks for (b) B_sol = 3.77 × 10⁻³ T vs B_wire = 1.5 × 10⁻⁵ T (ratio ≈ 251); 1.5 marks for (c) W = 1.88 × 10⁻² J.",
            "modelAnswer": "(a) Every magnetic dipole originates from a microscopic circulating electric current loop (orbital/spin motion of electrons). Any closed surface slicing through a magnet cuts closed field lines entering and leaving in equal numbers, so net flux ∮ B·dS = 0. Cutting a magnet produces two smaller magnets, each still carrying a north and south pole.\n\n(b) Solenoid: n = 2000/1 = 2000 m⁻¹, I = 1.5 A.\nB_sol = μ₀ n I = (4π × 10⁻⁷)(2000)(1.5) = 1.2π × 10⁻³ ≈ 3.77 × 10⁻³ T.\nStraight wire (r = 0.02 m): B_wire = μ₀I / (2πr) = (2 × 10⁻⁷ × 1.5) / 0.02 = 1.5 × 10⁻⁵ T.\nRatio B_sol / B_wire = (3.77 × 10⁻³) / (1.5 × 10⁻⁵) ≈ 251.3.\n\n(c) Magnetic moment m = NIA = 16 × 0.75 × π(0.10)² = 0.12π ≈ 0.377 J/T.\nWork to rotate from θ = 0° to 90°:\nW = mB(cos 0° − cos 90°) = 0.377 × 5.0 × 10⁻² × 1 ≈ 1.885 × 10⁻² J.",
            "id": "phy-ch05-t2-q23"
          }
        ]
      },
      {
        "id": "phy-ch05-t3",
        "title": "Mastery / Tough Test — Magnetism and Matter",
        "level": 3,
        "levelLabel": "Mastery / Tough",
        "durationMins": 90,
        "totalMarks": 40,
        "sourceTag": "HOTS & Competency 2026-27",
        "questions": [
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Negative χ Range",
            "question": "For a non-superconducting diamagnetic substance, the magnetic susceptibility χ typically lies in the range:",
            "options": [
              "10⁻⁹ to 10⁻⁵ (negative)",
              "10⁻⁵ to 10⁻³ (positive)",
              "10² to 10⁵ (positive)",
              "−1 exactly"
            ],
            "answerIndex": 0,
            "rubric": "1 mark: Ordinary diamagnets have very small negative χ (~ −10⁻⁵ to −10⁻⁹).",
            "id": "phy-ch05-t3-q1"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Permeability Relation",
            "question": "If χ = 199 for a specimen placed in a magnetising field H = 100 A/m, the total magnetic field B inside it is:",
            "options": [
              "2 × 10⁻² T",
              "2.51 × 10⁻² T",
              "1.26 × 10⁻² T",
              "2.51 × 10⁻¹ T"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: μ_r = 1 + 199 = 200 ⇒ B = 200 × 4π × 10⁻⁷ × 100 = 8π × 10⁻³ ≈ 2.51 × 10⁻² T.",
            "id": "phy-ch05-t3-q2"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Intensity of Magnetisation",
            "question": "A bar magnet of volume 10⁻⁵ m³ has magnetic dipole moment 0.8 A·m². Its intensity of magnetisation M is:",
            "options": [
              "8 × 10⁻⁶ A/m",
              "8 × 10⁴ A/m",
              "8 × 10⁵ A/m",
              "1.25 × 10⁻⁵ A/m"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: M = m / V = 0.8 / 10⁻⁵ = 8 × 10⁴ A/m.",
            "id": "phy-ch05-t3-q3"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Crossed Bar Magnets",
            "question": "Two identical short bar magnets each of magnetic moment M are placed mutually perpendicular at a common point (forming a '+' or 'L' shape). Their resultant magnetic moment is:",
            "options": [
              "2M",
              "√2 M",
              "M",
              "0"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: M_net = √(M² + M²) = √2 M.",
            "id": "phy-ch05-t3-q4"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Two Identical Dipole Angle",
            "question": "If two identical bar magnets of dipole moment M are inclined at 60° to each other (both N-poles pointing away from vertex), the resultant magnetic moment is:",
            "options": [
              "M",
              "√2 M",
              "√3 M",
              "2M"
            ],
            "answerIndex": 2,
            "rubric": "1 mark: M_net = √(M² + M² + 2M² cos 60°) = √(3M²) = √3 M.",
            "id": "phy-ch05-t3-q5"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Energy Difference",
            "question": "A magnetic dipole of moment m is placed in a uniform magnetic field B. The difference between its maximum potential energy and minimum potential energy is:",
            "options": [
              "mB",
              "2mB",
              "mB/2",
              "0"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: U_max − U_min = (+mB) − (−mB) = 2mB.",
            "id": "phy-ch05-t3-q6"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Magnetisation Field Inside",
            "question": "Inside a uniformly magnetised bar of material, the ratio of magnetisation M to magnetic intensity H equals:",
            "options": [
              "μ_r",
              "μ_r − 1",
              "μ_r + 1",
              "1/μ_r"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: χ = M/H = μ_r − 1.",
            "id": "phy-ch05-t3-q7"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Diamagnetic Sphere",
            "question": "A diamagnetic sphere of very small negative susceptibility χ is suspended freely in a strong UNIFORM magnetic field. It experiences:",
            "options": [
              "A strong translational force",
              "A weak torque aligning it along B",
              "Zero net force and zero torque",
              "Rapid spinning"
            ],
            "answerIndex": 2,
            "rubric": "1 mark: A sphere is isotropic and the field is uniform (no gradient), so F = 0 and τ = 0.",
            "id": "phy-ch05-t3-q8"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Surface Flux of Half Sphere",
            "question": "A closed surface encloses the entire North half of a bar magnet while the South pole lies outside it. The net magnetic flux through this closed surface is:",
            "options": [
              "Positive",
              "Negative",
              "Zero",
              "Dependent on pole strength"
            ],
            "answerIndex": 2,
            "rubric": "1 mark: By Gauss's law for magnetism, net flux through ANY closed surface is always zero! (Equal flux returns inside the magnet body!)",
            "id": "phy-ch05-t3-q9"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Curie Temperature Order",
            "question": "At what temperature does iron lose its ferromagnetic property (approx. Curie temperature)?",
            "options": [
              "273 K",
              "373 K",
              "1043 K",
              "3000 K"
            ],
            "answerIndex": 2,
            "rubric": "1 mark: Curie temperature of iron is ~1043 K (~770°C) — NCERT table value.",
            "id": "phy-ch05-t3-q10"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Paramagnetic Cooling",
            "question": "A paramagnetic sample shows magnetisation M = 8 A/m in a field B = 0.6 T at temperature 4 K. If placed in field 0.2 T at temperature 16 K, its magnetisation becomes:",
            "options": [
              "2/3 A/m",
              "4/3 A/m",
              "8/3 A/m",
              "1 A/m"
            ],
            "answerIndex": 0,
            "rubric": "1 mark: M₂ = 8 × (0.2/0.6) × (4/16) = 8 × (1/3) × (1/4) = 2/3 A/m.",
            "id": "phy-ch05-t3-q11"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Force on Dipole",
            "question": "A short magnetic dipole experiences a net translational force ONLY when placed in:",
            "options": [
              "A uniform magnetic field",
              "A non-uniform magnetic field",
              "Zero magnetic field",
              "A uniform field at 90°"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: Non-uniform field exerts unequal forces on the two poles → net translational force.",
            "id": "phy-ch05-t3-q12"
          },
          {
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Flux Through Magnet Slice",
            "question": "Assertion (A): A closed imaginary surface enclosing only the north pole of a bar magnet has positive outward magnetic flux.\nReason (R): Magnetic field lines exist only outside the bar magnet and never pass inside it.",
            "options": [
              "Both Assertion (A) and Reason (R) are true, and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true, but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true, but Reason (R) is false.",
              "Both Assertion (A) and Reason (R) are false."
            ],
            "answerIndex": 3,
            "rubric": "1 mark: Both A and R are false! (Field lines continue inside from S to N, so net flux is zero.) — use both_false_opt!",
            "id": "phy-ch05-t3-q13"
          },
          {
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Magnetisation Saturation",
            "question": "Assertion (A): Curie's law M = CB₀/T fails at very low temperatures and very high magnetic fields.\nReason (R): When almost all atomic dipoles are aligned with the field, magnetisation approaches a finite saturation limit.",
            "options": [
              "Both Assertion (A) and Reason (R) are true, and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true, but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true, but Reason (R) is false.",
              "Assertion (A) is false, but Reason (R) is true."
            ],
            "answerIndex": 0,
            "rubric": "1 mark: Both A and R are true, and R correctly explains A.",
            "id": "phy-ch05-t3-q14"
          },
          {
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Susceptibility & Permeability",
            "question": "Assertion (A): If a substance has relative permeability μ_r = 1500, its magnetisation M is 1499 times the magnetising intensity H.\nReason (R): M = χH and μ_r = 1 + χ ⇒ χ = μ_r − 1.",
            "options": [
              "Both Assertion (A) and Reason (R) are true, and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true, but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true, but Reason (R) is false.",
              "Assertion (A) is false, but Reason (R) is true."
            ],
            "answerIndex": 0,
            "rubric": "1 mark: Both A and R are true, and R correctly explains A.",
            "id": "phy-ch05-t3-q15"
          },
          {
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Magnetic Moment Ratio of Cut Pieces",
            "question": "A thin bar magnet of length 2l, cross-sectional area A, and magnetic moment M is cut into 4 identical pieces by one longitudinal cut and one transverse cut. What is the pole strength and magnetic moment of each piece?",
            "hint": "Longitudinal cut halves pole strength; transverse cut halves length.",
            "rubric": "1 mark for pole strength q_m/2; 1 mark for magnetic moment M/4.",
            "modelAnswer": "Initial moment: M = q_m × (2l).\nOne longitudinal cut halves the cross-sectional area, so pole strength becomes q_m' = q_m / 2.\nOne transverse cut halves the length, so length becomes l' = l.\nMagnetic moment of each of the 4 pieces:\nM' = q_m' × l' = (q_m / 2) × l = M / 4.",
            "id": "phy-ch05-t3-q16"
          },
          {
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Bound Surface Current / Solenoid",
            "question": "A long air-cored solenoid of 1000 turns/m carries current 1 A. When a rod is slipped inside, the magnetic field becomes 0.5 T. Calculate the equivalent extra solenoid current that would be needed (in air) to produce the same 0.5 T field without the rod.",
            "hint": "Compare μ₀nI_eff = B = 0.5 T.",
            "rubric": "1 mark for I_eff = B/(μ₀n); 1 mark for I_eff ≈ 398 A (extra current ≈ 397 A).",
            "modelAnswer": "Required total effective current: I_eff = B / (μ₀ n) = 0.5 / (4π × 10⁻⁷ × 1000) ≈ 397.9 A ≈ 398 A.\nSince the winding already carries 1 A, the extra equivalent magnetising current contributed by the core (I_M) is:\nI_M = 398 − 1 = 397 A.",
            "id": "phy-ch05-t3-q17"
          },
          {
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Curie-Weiss Check",
            "question": "For a ferromagnetic material above its Curie temperature T_c, susceptibility obeys χ = C / (T − T_c). If a sample has T_c = 1000 K and χ = 0.04 at 1200 K, find its susceptibility at 1500 K.",
            "hint": "Take ratio χ₂/χ₁ = (T₁ − T_c) / (T₂ − T_c).",
            "rubric": "1 mark for setting up ratio; 1 mark for χ₂ = 0.016.",
            "modelAnswer": "Using χ = C / (T − T_c):\nχ₁(T₁ − T_c) = χ₂(T₂ − T_c)\n0.04 × (1200 − 1000) = χ₂ × (1500 − 1000)\n0.04 × 200 = χ₂ × 500\nχ₂ = 8 / 500 = 0.016.",
            "id": "phy-ch05-t3-q18"
          },
          {
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Magnetic Dipole Oscillation",
            "question": "A compass needle of magnetic moment m = 60 A·m² and moment of inertia I = 1.2 × 10⁻⁵ kg·m² oscillates in a uniform magnetic field B. If it makes 10 complete oscillations in 6.28 s, derive/use the time period formula to calculate the magnitude of the magnetic field B.",
            "hint": "Use T = 2π√(I / mB) with T = 6.28/10 = 0.628 s.",
            "rubric": "1 mark for T = 0.628 s (≈ π/5 s); 1 mark for formula T = 2π√(I/mB); 1 mark for B = 2 × 10⁻⁵ T.",
            "modelAnswer": "Time period T = total time / number of oscillations = 6.28 / 10 = 0.628 s ≈ 2π / 10 s.\nFor small oscillations in uniform magnetic field B:\nτ = −mB sin θ ≈ −mBθ = I(d²θ/dt²) ⇒ T = 2π √(I / mB).\nSquaring: T² = 4π² I / (mB) ⇒ B = 4π² I / (m T²).\nSince T ≈ 0.2π s, T² ≈ 0.04π² s².\nB = (4π² × 1.2 × 10⁻⁵) / (60 × 0.04π²) = (1.2 × 10⁻⁵) / 0.6 = 2.0 × 10⁻⁵ T.",
            "id": "phy-ch05-t3-q19"
          },
          {
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Rowland Ring / Solenoid Core Numerical",
            "question": "A thin cylindrical iron rod of cross-section 1 cm² is placed inside a long solenoid of 800 turns/m carrying 1.5 A. The magnetic flux through the iron rod is 7.54 × 10⁻⁵ Wb. Calculate: (i) magnetic field B in the iron, (ii) magnetic intensity H, (iii) relative permeability μ_r, and (iv) magnetisation M.",
            "hint": "Compute B = Φ/A, H = nI, μ_r = B/(μ₀H), and M = (μ_r − 1)H.",
            "rubric": "0.5 mark for B = 0.754 T; 0.5 mark for H = 1200 A/m; 1 mark for μ_r ≈ 500; 1 mark for M ≈ 5.99 × 10⁵ A/m.",
            "modelAnswer": "Given: A = 10⁻⁴ m², Φ = 7.54 × 10⁻⁵ Wb, n = 800 m⁻¹, I = 1.5 A.\n(i) B = Φ / A = (7.54 × 10⁻⁵) / 10⁻⁴ = 0.754 T.\n(ii) H = nI = 800 × 1.5 = 1200 A/m.\n(iii) μ_r = B / (μ₀H) = 0.754 / (4π × 10⁻⁷ × 1200) = 0.754 / (1.508 × 10⁻³) ≈ 500.\n(iv) M = (μ_r − 1)H = (500 − 1) × 1200 = 499 × 1200 ≈ 5.99 × 10⁵ A/m.",
            "id": "phy-ch05-t3-q20"
          },
          {
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Conceptual Energy & Bar Magnet Work",
            "question": "A bar magnet of magnetic moment 5.0 A·m² is held with its axis perpendicular to a uniform magnetic field of 0.40 T. How much work is required to turn it slowly so that: (i) it becomes parallel to the field (0°), and (ii) it becomes antiparallel to the field (180°)? Interpret the physical meaning of the negative work in case (i).",
            "hint": "W = U_final − U_initial = mB(cos θ_i − cos θ_f).",
            "rubric": "1 mark for (i) W = −2.0 J; 1 mark for (ii) W = +2.0 J; 1 mark for physical interpretation.",
            "modelAnswer": "Given: m = 5.0 A·m², B = 0.40 T, initial angle θ_i = 90° (U_i = 0).\n(i) To parallel (θ_f = 0°):\nW₁ = mB(cos 90° − cos 0°) = (5.0)(0.40)(0 − 1) = −2.0 J.\nMeaning: Negative work indicates the magnetic field itself does 2.0 J of positive work aligning the magnet spontaneously towards minimum potential energy.\n(ii) To antiparallel (θ_f = 180°):\nW₂ = mB(cos 90° − cos 180°) = (5.0)(0.40)(0 − (−1)) = +2.0 J.\nMeaning: External agent must supply +2.0 J against the field torque.",
            "id": "phy-ch05-t3-q21"
          },
          {
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "Two-Bar Magnet / Oscillation Case",
            "question": "Two bar magnets A and B of equal magnetic moments m = 2.0 J/T and equal moments of inertia I = 4.0 × 10⁻⁵ kg·m² are joined together at their centres to form a rigid cross (magnet axes perpendicular to each other) and suspended in a uniform horizontal magnetic field B = 0.04 T.\n(a) Find the magnitude of the resultant magnetic dipole moment of the cross.\n(b) What angle does each magnet make with the field B in stable equilibrium?\n(c) Calculate the total moment of inertia of the cross about the suspension axis.\n(d) Derive the time period of small oscillations of this cross in the field B and compute its numerical value.",
            "hint": "M_net = √2 m, I_net = 2I, and equilibrium aligns M_net along B (45° to each magnet).",
            "rubric": "1 mark for (a) M_net = 2√2 J/T; 1 mark for (b) 45°; 1 mark for (c) I_net = 8 × 10⁻⁵ kg·m²; 2 marks for (d) T ≈ 0.167 s.",
            "modelAnswer": "(a) Resultant magnetic moment (mutually perpendicular vectors):\nM_net = √(m² + m²) = √2 m = 2√2 ≈ 2.828 J/T.\n\n(b) In stable equilibrium, M_net aligns parallel to B. Since M_net bisects the 90° angle between magnets A and B, each magnet makes an angle of 45° with B.\n\n(c) Moments of inertia are scalar and additive about the same vertical axis:\nI_net = I + I = 2 × (4.0 × 10⁻⁵) = 8.0 × 10⁻⁵ kg·m².\n\n(d) For small deflection θ from equilibrium, restoring torque τ = −M_net B sin θ ≈ −M_net B θ = I_net (d²θ/dt²).\nThus time period: T = 2π √(I_net / (M_net B)).\nSubstituting values:\nT = 2π √[(8.0 × 10⁻⁵) / (2.828 × 0.04)]\n= 2π √[(8.0 × 10⁻⁵) / 0.11314] = 2π √(7.071 × 10⁻⁴)\n= 2π × 0.02659 ≈ 0.167 s.",
            "id": "phy-ch05-t3-q22"
          },
          {
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "Comprehensive Synthesis: B, H, M, μ_r, χ",
            "question": "Read carefully: A materials science lab tests three cylindrical rods P, Q, and R by inserting each into a long air-cored solenoid (n = 2000 turns/m, I = 0.5 A) and measuring the total magnetic field B inside each rod:\n- Rod P: B = 1.2564 × 10⁻³ T\n- Rod Q: B = 1.2570 × 10⁻³ T\n- Rod R: B = 0.6283 T\n(Take μ₀ = 4π × 10⁻⁷ ≈ 1.2566 × 10⁻⁶ T·m/A)\n(a) Calculate the magnetic intensity H inside the solenoid.\n(b) Calculate the air-cored magnetic field B₀.\n(c) Classify each rod P, Q, and R as diamagnetic, paramagnetic, or ferromagnetic with clear justification.\n(d) Calculate the relative permeability μ_r and magnetic susceptibility χ of Rod R.\n(e) Explain why Rod R would be preferred over Rod P for constructing the core of a transformer or moving coil galvanometer.",
            "hint": "First find H = nI = 1000 A/m and B₀ = 1.2566 × 10⁻³ T, then compare each rod's B against B₀!",
            "rubric": "1 mark for (a) H = 1000 A/m; 0.5 mark for (b) B₀ = 1.2566 × 10⁻³ T; 1.5 marks for (c) P=dia, Q=para, R=ferro; 1 mark for (d) μ_r ≈ 500, χ ≈ 499; 1 mark for (e).",
            "modelAnswer": "(a) Magnetic intensity: H = nI = 2000 × 0.5 = 1000 A/m.\n(b) Air-cored field: B₀ = μ₀H = (1.2566 × 10⁻⁶)(1000) = 1.2566 × 10⁻³ T.\n(c) Comparing against B₀ = 1.2566 × 10⁻³ T:\n- Rod P (B < B₀ slightly): Diamagnetic (μ_r < 1, small negative χ).\n- Rod Q (B > B₀ slightly): Paramagnetic (μ_r > 1, small positive χ).\n- Rod R (B ≫ B₀, ~500 times larger): Ferromagnetic (μ_r ≫ 1, very large positive χ).\n(d) For Rod R:\nμ_r = B / B₀ = 0.6283 / (1.2566 × 10⁻³) = 500.\nχ = μ_r − 1 = 500 − 1 = 499.\n(e) Rod R concentrates magnetic flux lines immensely (500-fold gain), ensuring strong magnetic coupling in transformers and a strong uniform radial magnetic field in moving coil galvanometers.",
            "id": "phy-ch05-t3-q23"
          }
        ]
      }
    ]
  },
  {
    "id": "phy-ch06",
    "number": 6,
    "title": "Electromagnetic Induction",
    "unit": "Unit IV: EMI & AC",
    "book": "NCERT Part I",
    "weightage": 4,
    "keyTopics": [
      "Magnetic flux, Faraday's laws & Lenz's law",
      "Motional emf (e = Blv)",
      "Self-induction, mutual induction & magnetic energy (½LI²)",
      "AC generator: principle, construction & working"
    ],
    "deletedTopics": [
      "Eddy currents and their applications (magnetic braking, induction furnace, deadbeat galvanometer)",
      "Detailed quantitative power/force energy balance section of motional emf"
    ],
    "tests": [
      {
        "id": "phy-ch06-t1",
        "title": "Foundation Test — Electromagnetic Induction",
        "level": 1,
        "levelLabel": "Foundation",
        "durationMins": 60,
        "totalMarks": 40,
        "sourceTag": "NCERT Direct & Core (2026-27)",
        "questions": [
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "SI Unit of Flux",
            "question": "The SI unit of magnetic flux (Φ_B) is:",
            "options": [
              "Tesla (T)",
              "Weber (Wb)",
              "Henry (H)",
              "Gauss (G)"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: 1 Wb = 1 T·m².",
            "id": "phy-ch06-t1-q1"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Faraday's Law",
            "question": "The magnitude of induced emf in a coil of N turns linked with changing magnetic flux Φ is given by:",
            "options": [
              "N (ΔΦ/Δt)",
              "ΔΦ/(NΔt)",
              "N Φ Δt",
              "Φ/N"
            ],
            "answerIndex": 0,
            "rubric": "1 mark: |e| = N |dΦ/dt|.",
            "id": "phy-ch06-t1-q2"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Lenz's Law",
            "question": "Lenz's law is a direct consequence of the law of conservation of:",
            "options": [
              "Charge",
              "Momentum",
              "Energy",
              "Angular momentum"
            ],
            "answerIndex": 2,
            "rubric": "1 mark: Mechanical work must be done against the opposing induced force to generate electrical energy.",
            "id": "phy-ch06-t1-q3"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Motional EMF",
            "question": "A straight conductor of length l moves perpendicular to its length with speed v perpendicular to a uniform magnetic field B. The induced emf across its ends is:",
            "options": [
              "Blv",
              "Bl/v",
              "Bv/l",
              "½Blv²"
            ],
            "answerIndex": 0,
            "rubric": "1 mark: Motional emf e = Blv.",
            "id": "phy-ch06-t1-q4"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Self-Inductance Unit",
            "question": "The SI unit of self-inductance and mutual inductance is:",
            "options": [
              "Weber",
              "Tesla",
              "Henry (H)",
              "Farad (F)"
            ],
            "answerIndex": 2,
            "rubric": "1 mark: 1 H = 1 Wb/A = 1 V·s/A.",
            "id": "phy-ch06-t1-q5"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Self-Inductance Solenoid",
            "question": "The self-inductance L of a long solenoid of length l, area A, and N total turns (in air) is:",
            "options": [
              "μ₀N²A / l",
              "μ₀NA / l",
              "μ₀N²l / A",
              "μ₀NAl"
            ],
            "answerIndex": 0,
            "rubric": "1 mark: L = μ₀n²Al = μ₀N²A/l.",
            "id": "phy-ch06-t1-q6"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Energy in Inductor",
            "question": "The magnetic energy stored in an inductor of inductance L carrying a steady current I is:",
            "options": [
              "LI²",
              "½LI²",
              "½LI",
              "L²I/2"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: U = ½LI².",
            "id": "phy-ch06-t1-q7"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "AC Generator Principle",
            "question": "An AC generator works on the principle of:",
            "options": [
              "Mutual induction",
              "Electromagnetic induction",
              "Electrostatic shielding",
              "Heating effect of current"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: Mechanical rotation changes magnetic flux linkage → Faraday's law.",
            "id": "phy-ch06-t1-q8"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Zero Flux Condition",
            "question": "A flat coil of area A is placed in a uniform magnetic field B. The magnetic flux through the coil is zero when its plane is:",
            "options": [
              "Perpendicular to B",
              "Parallel to B",
              "At 45° to B",
              "At 60° to B"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: Plane parallel to B ⇒ normal n̂ ⊥ B ⇒ θ = 90° ⇒ Φ = BA cos 90° = 0.",
            "id": "phy-ch06-t1-q9"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Doubling Turns of Solenoid",
            "question": "If the number of turns in a solenoid of fixed length l and area A is doubled, its self-inductance becomes:",
            "options": [
              "Double",
              "Half",
              "Four times",
              "Eight times"
            ],
            "answerIndex": 2,
            "rubric": "1 mark: L ∝ N² ⇒ doubling N quadruples L.",
            "id": "phy-ch06-t1-q10"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Mutual Inductance",
            "question": "Two coaxial solenoids have mutual inductance M. If the current in the primary changes at 5 A/s and induces an emf of 10 V in the secondary, then M is:",
            "options": [
              "50 H",
              "2 H",
              "0.5 H",
              "5 H"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: M = |e| / (dI/dt) = 10 / 5 = 2 H.",
            "id": "phy-ch06-t1-q11"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Peak EMF Generator",
            "question": "The peak emf induced in an AC generator coil of N turns, area A, rotating with angular speed ω in uniform magnetic field B is:",
            "options": [
              "NBA/ω",
              "NBAω",
              "Nω/(BA)",
              "½NBAω"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: e = NBAω sin ωt ⇒ peak emf e₀ = NBAω.",
            "id": "phy-ch06-t1-q12"
          },
          {
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Lenz's Law Opposes Cause",
            "question": "Assertion (A): When the north pole of a bar magnet is pushed toward a closed conducting coil, the face of the coil facing the magnet behaves as a north pole.\nReason (R): According to Lenz's law, induced current always opposes the change in magnetic flux that produces it.",
            "options": [
              "Both Assertion (A) and Reason (R) are true, and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true, but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true, but Reason (R) is false.",
              "Assertion (A) is false, but Reason (R) is true."
            ],
            "answerIndex": 0,
            "rubric": "1 mark: Both A and R are true, and R correctly explains A.",
            "id": "phy-ch06-t1-q13"
          },
          {
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Back EMF",
            "question": "Assertion (A): Self-inductance is often called 'electrical inertia'.\nReason (R): Self-induced emf opposes any change (growth or decay) in the electric current flowing through a coil.",
            "options": [
              "Both Assertion (A) and Reason (R) are true, and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true, but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true, but Reason (R) is false.",
              "Assertion (A) is false, but Reason (R) is true."
            ],
            "answerIndex": 0,
            "rubric": "1 mark: Both A and R are true, and R correctly explains A.",
            "id": "phy-ch06-t1-q14"
          },
          {
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Static Magnet & Coil",
            "question": "Assertion (A): A strong stationary bar magnet placed inside a stationary closed coil induces a steady DC current in the coil.\nReason (R): An emf is induced in a coil only when the magnetic flux linked with it changes with time.",
            "options": [
              "Both Assertion (A) and Reason (R) are true, and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true, but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true, but Reason (R) is false.",
              "Assertion (A) is false, but Reason (R) is true."
            ],
            "answerIndex": 3,
            "rubric": "1 mark: A is false (no flux change ⇒ zero emf), R is true.",
            "id": "phy-ch06-t1-q15"
          },
          {
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Faraday Numerical",
            "question": "The magnetic flux linked with a closed coil of 50 turns changes from 2.0 × 10⁻³ Wb to 0.5 × 10⁻³ Wb in 0.05 s. Calculate the magnitude of the induced emf in the coil.",
            "hint": "Use |e| = N |ΔΦ/Δt|.",
            "rubric": "1 mark for formula & substitution; 1 mark for e = 1.5 V.",
            "modelAnswer": "Given: N = 50, ΔΦ = (0.5 − 2.0) × 10⁻³ = −1.5 × 10⁻³ Wb, Δt = 0.05 s.\n|e| = N |ΔΦ / Δt| = 50 × (1.5 × 10⁻³ / 0.05) = 50 × 0.03 = 1.5 V.",
            "id": "phy-ch06-t1-q16"
          },
          {
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Inductor Energy Numerical",
            "question": "Calculate the energy stored in an inductor of self-inductance 2.0 H when a steady current of 4.0 A flows through it. What average emf is induced if this current drops uniformly to zero in 0.1 s?",
            "hint": "Use U = ½LI² and |e| = L |ΔI/Δt|.",
            "rubric": "1 mark for U = 16 J; 1 mark for |e| = 80 V.",
            "modelAnswer": "Given: L = 2.0 H, I = 4.0 A, Δt = 0.1 s.\nEnergy stored: U = ½ L I² = ½ (2.0) (4.0)² = 16 J.\nAverage induced emf: |e| = L |ΔI / Δt| = 2.0 × (4.0 / 0.1) = 80 V.",
            "id": "phy-ch06-t1-q17"
          },
          {
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Motional EMF Numerical",
            "question": "A metallic wing of an aeroplane with wingspan 30 m flies horizontally at 200 m/s in a region where the vertical component of magnetic field is 4.0 × 10⁻⁵ T. Calculate the emf induced across the wingtips.",
            "hint": "Use e = Blv.",
            "rubric": "1 mark for formula e = Blv; 1 mark for e = 0.24 V.",
            "modelAnswer": "Given: B = 4.0 × 10⁻⁵ T, l = 30 m, v = 200 m/s.\nInduced emf: e = B l v = (4.0 × 10⁻⁵)(30)(200) = 0.24 V.",
            "id": "phy-ch06-t1-q18"
          },
          {
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Lenz Law & Energy Conservation",
            "question": "State Lenz's law. Explain clearly how Lenz's law conforms to the principle of conservation of energy using the example of pushing a bar magnet into a closed coil.",
            "hint": "Show that if induced polarity attracted the magnet instead, energy would be created from nothing.",
            "rubric": "1 mark for statement; 2 marks for energy conservation argument (repulsive force requires mechanical work converted to Joule heat).",
            "modelAnswer": "Lenz's Law: The polarity of induced emf is such that it tends to produce a current which opposes the change in magnetic flux that produced it.\n\nConservation of Energy: When the north pole of a bar magnet is pushed toward a closed coil, Lenz's law makes the nearer face a north pole, repelling the magnet. An external agent must do mechanical work against this repulsive force to keep moving the magnet. This mechanical work is converted into electrical energy (Joule heat I²Rt in the coil).\nConversely, if the nearer face were a south pole, the magnet would accelerate inward by itself, producing both kinetic energy and electrical energy with zero external work—violating conservation of energy.",
            "id": "phy-ch06-t1-q19"
          },
          {
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Self-Inductance of Long Solenoid",
            "question": "Define self-inductance of a coil. Derive the expression for the self-inductance of a long straight solenoid of length l, cross-sectional area A, and total turns N filled with a medium of relative permeability μ_r.",
            "hint": "Find total flux NΦ = N(μ_r μ₀ n I)A, then divide by I.",
            "rubric": "1 mark for definition (Φ = LI); 2 marks for derivation L = μ_r μ₀ N² A / l.",
            "modelAnswer": "Self-inductance (L) of a coil is numerically equal to the magnetic flux linked with it when unit current flows through it (NΦ = LI). SI unit: henry (H).\n\nDerivation: Consider a long solenoid of length l, cross-section A, N total turns (n = N/l) carrying current I with core permeability μ = μ_r μ₀.\nMagnetic field inside: B = μ₀ μ_r n I = μ₀ μ_r (N/l) I.\nFlux linked with each turn: Φ = B A = μ₀ μ_r (N/l) I A.\nTotal flux linkage for N turns: NΦ = μ₀ μ_r (N² A / l) I.\nComparing with NΦ = L I:\nL = μ₀ μ_r N² A / l = μ₀ μ_r n² A l.",
            "id": "phy-ch06-t1-q20"
          },
          {
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Motional EMF Derivation",
            "question": "A straight conducting rod PQ of length l slides with uniform velocity v perpendicular to a uniform magnetic field B on a U-shaped conducting rail. Using Faraday's law, derive the expression for the motional emf induced in the rod. State Fleming's right-hand rule for finding its direction.",
            "hint": "Let area swept in time dt be l(v dt) so Φ = Blx.",
            "rubric": "2 marks for deriving e = Blv from e = −dΦ/dt; 1 mark for Fleming's right-hand rule.",
            "modelAnswer": "Let rod PQ be at distance x from the closed end of the U-shaped rail. Area enclosed by the loop = l x.\nMagnetic flux through the loop: Φ_B = B A = B l x.\nAs PQ moves inward/outward with speed v = −dx/dt (or +dx/dt), flux changes with time.\nBy Faraday's law: e = −dΦ_B / dt = −d(Blx) / dt = −Bl (dx/dt).\nSince |dx/dt| = v, the magnitude of motional emf is:\ne = B l v.\n\nFleming's Right-Hand Rule: Stretch the thumb, forefinger, and middle finger of the right hand mutually perpendicular. If forefinger points along magnetic field B and thumb along motion v of the conductor, the middle finger points in the direction of induced current.",
            "id": "phy-ch06-t1-q21"
          },
          {
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "AC Generator Derivation & Working",
            "question": "With a clear schematic description, explain the principle, construction, and working of an AC generator. Derive the expression for the instantaneous emf induced in the rotating armature coil (e = e₀ sin ωt), and state the values of ωt where emf is maximum and zero.",
            "hint": "Start with Φ = NBA cos(ωt) and differentiate with respect to t.",
            "rubric": "1 mark for principle; 1.5 marks for construction (armature, poles, slip rings, brushes); 2 marks for derivation e = NBAω sin ωt; 0.5 mark for max/zero angles.",
            "modelAnswer": "Principle: Electromagnetic induction (Faraday's law) — rotating a coil in a uniform magnetic field periodically changes the magnetic flux linkage, inducing an alternating emf.\n\nConstruction:\n1. Armature coil (PQRS): Multi-turn rectangular copper coil wound on a soft iron core.\n2. Field magnet: Concave poles producing a strong uniform magnetic field B.\n3. Slip rings (S₁, S₂): Two circular brass rings rotating rigidly with the coil ends.\n4. Carbon brushes (B₁, B₂): Stationary contacts pressing lightly against the slip rings to feed external load.\n\nWorking & Derivation: Suppose coil of N turns and area A rotates with constant angular velocity ω. At time t, let the normal to the coil make angle θ = ωt with B.\nFlux linkage: Φ(t) = N B A cos(ωt).\nBy Faraday's law: e = −dΦ/dt = −d/dt [NBA cos(ωt)] = NBAω sin(ωt).\nSetting peak emf e₀ = NBAω:\ne = e₀ sin(ωt).\n- e = 0 when ωt = 0°, 180°, 360° (plane of coil perpendicular to B).\n- e = ±e₀ (maximum) when ωt = 90°, 270° (plane of coil parallel to B).",
            "id": "phy-ch06-t1-q22"
          },
          {
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "Mutual Inductance of Coaxial Solenoids",
            "question": "Define mutual inductance between two coils. Derive the expression for the mutual inductance of two long coaxial solenoids S₁ (outer, length l, radius r₁, turns N₁) and S₂ (inner, length l, radius r₂ < r₁, turns N₂). Show that M₁₂ = M₂₁ = M. Also calculate M if l = 1 m, r₂ = 2 cm, N₁ = 500, and N₂ = 400.",
            "hint": "Find flux in inner solenoid S₂ due to current I₁ in outer solenoid S₁: Φ₂ = (μ₀n₁I₁)(πr₂²)N₂.",
            "rubric": "1 mark for definition; 2.5 marks for derivation M = μ₀N₁N₂A₂/l and reciprocity M₁₂ = M₂₁; 1.5 marks for numerical M ≈ 3.16 × 10⁻⁴ H.",
            "modelAnswer": "Mutual inductance (M): Numerically equal to the magnetic flux linked with one coil when unit current flows through the neighbouring coil (N₂Φ₂ = M I₁). SI unit: henry (H).\n\nDerivation: Let current I₁ flow in outer solenoid S₁ (turns per unit length n₁ = N₁/l). Magnetic field inside S₁: B₁ = μ₀ n₁ I₁.\nThis field links with the entire cross-section A₂ = πr₂² of the inner solenoid S₂ (since r₂ < r₁).\nFlux linkage in S₂: N₂Φ₂ = N₂ (B₁ A₂) = N₂ (μ₀ n₁ I₁) A₂ = (μ₀ N₁ N₂ A₂ / l) I₁.\nTherefore: M₂₁ = μ₀ N₁ N₂ A₂ / l = μ₀ n₁ n₂ A₂ l.\nBy the same procedure, current I₂ in S₂ produces field only inside area A₂, so flux linkage with outer S₁ also uses area A₂: M₁₂ = μ₀ n₁ n₂ A₂ l. Hence M₁₂ = M₂₁ = M.\n\nNumerical (l = 1 m, r₂ = 0.02 m, N₁ = 500, N₂ = 400):\nA₂ = π(0.02)² = 1.2566 × 10⁻³ m².\nM = (4π × 10⁻⁷ × 500 × 400 × 1.2566 × 10⁻³) / 1 ≈ 3.16 × 10⁻⁴ H.",
            "id": "phy-ch06-t1-q23"
          }
        ]
      },
      {
        "id": "phy-ch06-t2",
        "title": "Board Standard Test — Electromagnetic Induction",
        "level": 2,
        "levelLabel": "Board Standard",
        "durationMins": 75,
        "totalMarks": 40,
        "sourceTag": "Exemplar & Sample Paper 2026-27",
        "questions": [
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Direction of Induced Current",
            "question": "A metallic ring is dropped vertically downward onto the north pole of a bar magnet held vertically on a table. Looking from ABOVE the ring, the induced current in the ring is:",
            "options": [
              "Clockwise",
              "Anticlockwise",
              "Zero",
              "Alternating"
            ],
            "answerIndex": 0,
            "rubric": "1 mark: Bottom face of ring must be a North pole to repel the approaching N-pole (anticlockwise from below), so looking from ABOVE the top face is a South pole → CLOCKWISE.",
            "id": "phy-ch06-t2-q1"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Falling Magnet Acceleration",
            "question": "A bar magnet is dropped freely through a long closed vertical copper pipe. Its acceleration while falling inside the pipe is:",
            "options": [
              "Greater than g",
              "Equal to g",
              "Less than g",
              "Always zero immediately"
            ],
            "answerIndex": 2,
            "rubric": "1 mark: Induced current opposes downward motion (Lenz's law) ⇒ net acceleration a < g.",
            "id": "phy-ch06-t2-q2"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Rotating Rod EMF",
            "question": "A conducting rod of length L rotates in a uniform magnetic field B about one of its ends with constant angular velocity ω (plane perpendicular to B). The emf induced between its centre and its far end is:",
            "options": [
              "½BωL²",
              "⅛BωL²",
              "⅜BωL²",
              "¼BωL²"
            ],
            "answerIndex": 2,
            "rubric": "1 mark: ∫_(L/2)^L Bωr dr = ½Bω(L² − L²/4) = ⅜BωL².",
            "id": "phy-ch06-t2-q3"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Flux Through Coil",
            "question": "A square loop of side 10 cm lies in the x-y plane. A uniform magnetic field B = 0.5 k̂ T switches off uniformly to 0 in 0.2 s. The induced emf magnitude is:",
            "options": [
              "0.025 V",
              "0.25 V",
              "2.5 V",
              "0.0025 V"
            ],
            "answerIndex": 0,
            "rubric": "1 mark: Φ_i = 0.5 × (0.1)² = 0.005 Wb; |e| = 0.005 / 0.2 = 0.025 V.",
            "id": "phy-ch06-t2-q4"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Inductance Series",
            "question": "Two inductors L₁ and L₂ placed far apart (no mutual coupling) are connected in series. Their equivalent inductance is:",
            "options": [
              "L₁L₂/(L₁+L₂)",
              "L₁ + L₂",
              "√(L₁L₂)",
              "|L₁ − L₂|"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: In series without mutual coupling, L_eq = L₁ + L₂.",
            "id": "phy-ch06-t2-q5"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Energy Density B",
            "question": "The magnetic energy density stored inside a region of vacuum containing magnetic field B is:",
            "options": [
              "B² / μ₀",
              "B² / (2μ₀)",
              "½ μ₀ B²",
              "μ₀ B²"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: u_B = B² / (2μ₀).",
            "id": "phy-ch06-t2-q6"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Flux Linkage & Charge",
            "question": "If the magnetic flux through a closed loop of resistance R changes by ΔΦ, the total induced charge q flowing through the loop is:",
            "options": [
              "ΔΦ / R",
              "ΔΦ · R",
              "ΔΦ / (R Δt)",
              "R / ΔΦ"
            ],
            "answerIndex": 0,
            "rubric": "1 mark: I = (1/R)(dΦ/dt) ⇒ q = ∫I dt = ΔΦ / R (independent of time taken!).",
            "id": "phy-ch06-t2-q7"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Mutual Coupling",
            "question": "Maximum mutual inductance between two coils of self-inductances L₁ and L₂ (ideal coupling k = 1) is:",
            "options": [
              "L₁ + L₂",
              "√(L₁L₂)",
              "L₁L₂",
              "(L₁+L₂)/2"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: M = k√(L₁L₂); max when k = 1.",
            "id": "phy-ch06-t2-q8"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Dimensions of Inductance",
            "question": "The dimensional formula of self-inductance (L) is:",
            "options": [
              "[M L² T⁻² A⁻²]",
              "[M L² T⁻³ A⁻¹]",
              "[M L T⁻² A⁻²]",
              "[M L² T⁻² A⁻¹]"
            ],
            "answerIndex": 0,
            "rubric": "1 mark: U = ½LI² ⇒ [L] = [ML²T⁻²]/[A²] = [ML²T⁻²A⁻²].",
            "id": "phy-ch06-t2-q9"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Slip Rings Function",
            "question": "In an AC generator, the purpose of slip rings is to:",
            "options": [
              "Convert AC to DC",
              "Maintain continuous electrical contact without tangling wires",
              "Increase magnetic field",
              "Step up voltage"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: Slip rings rotate with the coil while stationary brushes tap alternating emf cleanly.",
            "id": "phy-ch06-t2-q10"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Time Varying Current",
            "question": "Current in a 2 H inductor varies as I(t) = 4t² + 2t A. The magnitude of induced emf at t = 1 s is:",
            "options": [
              "10 V",
              "16 V",
              "20 V",
              "12 V"
            ],
            "answerIndex": 2,
            "rubric": "1 mark: dI/dt = 8t + 2; at t = 1 s, dI/dt = 10 A/s ⇒ |e| = 2 × 10 = 20 V.",
            "id": "phy-ch06-t2-q11"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Orientation for Zero Flux",
            "question": "A plane circular coil of radius 5 cm is placed with its normal at 60° to a magnetic field of 0.2 T. The magnetic flux through the coil is:",
            "options": [
              "7.85 × 10⁻⁴ Wb",
              "1.57 × 10⁻³ Wb",
              "1.36 × 10⁻³ Wb",
              "0"
            ],
            "answerIndex": 0,
            "rubric": "1 mark: Φ = B(πr²)cos 60° = 0.2 × π(0.05)² × 0.5 = 2.5π × 10⁻⁴ ≈ 7.85 × 10⁻⁴ Wb.",
            "id": "phy-ch06-t2-q12"
          },
          {
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Induced Charge Independence",
            "question": "Assertion (A): The total charge induced in a closed coil when magnetic flux changes from Φ₁ to Φ₂ is independent of how fast the change occurs.\nReason (R): Induced charge q = ΔΦ / R depends only on the net change in flux and total circuit resistance.",
            "options": [
              "Both Assertion (A) and Reason (R) are true, and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true, but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true, but Reason (R) is false.",
              "Assertion (A) is false, but Reason (R) is true."
            ],
            "answerIndex": 0,
            "rubric": "1 mark: Both A and R are true, and R correctly explains A.",
            "id": "phy-ch06-t2-q13"
          },
          {
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Magnetic Energy in Air Core",
            "question": "Assertion (A): When an iron rod is inserted into a solenoid carrying a fixed current I, the magnetic energy stored in it decreases.\nReason (R): Inserting an iron core increases self-inductance L, and magnetic energy U = ½LI² increases.",
            "options": [
              "Both Assertion (A) and Reason (R) are true, and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true, but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true, but Reason (R) is false.",
              "Assertion (A) is false, but Reason (R) is true."
            ],
            "answerIndex": 3,
            "rubric": "1 mark: A is false (energy increases), R is true.",
            "id": "phy-ch06-t2-q14"
          },
          {
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Rotating Loop in Uniform Field",
            "question": "Assertion (A): A closed coil translating linearly (without rotating) inside a large uniform magnetic field has zero induced current.\nReason (R): Pure translation in a uniform magnetic field causes no change in magnetic flux through the coil.",
            "options": [
              "Both Assertion (A) and Reason (R) are true, and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true, but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true, but Reason (R) is false.",
              "Assertion (A) is false, but Reason (R) is true."
            ],
            "answerIndex": 0,
            "rubric": "1 mark: Both A and R are true, and R correctly explains A.",
            "id": "phy-ch06-t2-q15"
          },
          {
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Induced Charge Numerical",
            "question": "A circular coil of 100 turns, radius 10 cm, and total resistance 5 Ω is placed with its plane perpendicular to a uniform magnetic field of 0.4 T. The coil is quickly rotated through 180° in 0.1 s. Calculate the magnitude of total induced charge flowing through the coil.",
            "hint": "Note ΔΦ = 2NBA when flipped by 180°; use q = NΔΦ / R.",
            "rubric": "1 mark for total flux change 2NBA; 1 mark for q = 0.503 C.",
            "modelAnswer": "Area A = πr² = π(0.10)² = 0.03142 m².\nInitial flux linkage: +NBA. After 180° flip: −NBA.\nTotal change in flux linkage: |Δ(NΦ)| = 2NBA = 2 × 100 × 0.4 × 0.03142 = 2.513 Wb.\nTotal induced charge: q = |Δ(NΦ)| / R = 2.513 / 5 ≈ 0.503 C.",
            "id": "phy-ch06-t2-q16"
          },
          {
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Time Varying Flux",
            "question": "The magnetic flux passing through a single loop varies with time as Φ(t) = (5t² + 3t + 2) mWb. Find the magnitude of induced emf at t = 2 s, and the current if loop resistance is 5 Ω.",
            "hint": "Differentiate Φ(t) with respect to t; convert mWb to Wb.",
            "rubric": "1 mark for |e| = 23 mV (0.023 V); 1 mark for I = 4.6 mA.",
            "modelAnswer": "e = −dΦ/dt = −(10t + 3) mV.\nAt t = 2 s: |e| = 10(2) + 3 = 23 mV = 0.023 V.\nCurrent I = |e| / R = 23 mV / 5 Ω = 4.6 mA.",
            "id": "phy-ch06-t2-q17"
          },
          {
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Two Solenoids Self & Mutual",
            "question": "Two coils have mutual inductance M = 1.5 H. If current in the first coil changes from 0 to 20 A in 0.5 s, what is the change of flux linkage with the second coil? What average emf is induced in it?",
            "hint": "Use Δ(N₂Φ₂) = MΔI₁ and |e₂| = Δ(N₂Φ₂) / Δt.",
            "rubric": "1 mark for Δ(N₂Φ₂) = 30 Wb; 1 mark for |e₂| = 60 V.",
            "modelAnswer": "Change in flux linkage: Δ(N₂Φ₂) = M ΔI₁ = 1.5 × (20 − 0) = 30 Wb.\nAverage induced emf: |e₂| = Δ(N₂Φ₂) / Δt = 30 / 0.5 = 60 V.",
            "id": "phy-ch06-t2-q18"
          },
          {
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Rotating Rod in Magnetic Field",
            "question": "A metallic rod of length L rotates with constant angular velocity ω in a uniform magnetic field B perpendicular to the plane of rotation, pivoted at one end O. Derive the expression for the emf induced between its two ends O and P. Find the emf if L = 1.0 m, B = 0.4 × 10⁻⁴ T, and it makes 120 rpm.",
            "hint": "Integrate de = Bωr dr from r = 0 to r = L.",
            "rubric": "2 marks for deriving e = ½BωL²; 1 mark for ω = 4π rad/s and e ≈ 2.51 × 10⁻⁴ V.",
            "modelAnswer": "Consider an infinitesimal element dr at distance r from pivot O. Its linear speed is v = ωr.\nMotional emf across element dr: de = B v dr = B ω r dr.\nIntegrating from r = 0 to r = L:\ne = ∫₀^L B ω r dr = B ω [r² / 2]₀^L = ½ B ω L².\n\nNumerical: Frequency f = 120 rpm = 120/60 = 2 rps.\nω = 2πf = 4π rad/s.\ne = ½ (0.4 × 10⁻⁴) (4π) (1.0)² = 8π × 10⁻⁵ ≈ 2.51 × 10⁻⁴ V.",
            "id": "phy-ch06-t2-q19"
          },
          {
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Solenoid Back EMF & Energy",
            "question": "A solenoid of length 0.5 m, radius 2 cm, and 500 turns is wound in air. (i) Calculate its self-inductance L. (ii) If current grows to 4 A, calculate the magnetic energy stored in it and the magnetic energy density inside the solenoid.",
            "hint": "Use L = μ₀N²A/l, U = ½LI², and u = U/(Al).",
            "rubric": "1 mark for L ≈ 7.90 × 10⁻⁴ H; 1 mark for U ≈ 6.32 × 10⁻³ J; 1 mark for u ≈ 10.05 J/m³.",
            "modelAnswer": "Area A = π(0.02)² = 1.2566 × 10⁻³ m².\n(i) Self-inductance: L = μ₀ N² A / l = (4π × 10⁻⁷ × 500² × 1.2566 × 10⁻³) / 0.5 ≈ 7.90 × 10⁻⁴ H (0.79 mH).\n(ii) Stored energy: U = ½ L I² = ½ (7.90 × 10⁻⁴)(16) ≈ 6.32 × 10⁻³ J.\nVolume V = A l = 1.2566 × 10⁻³ × 0.5 = 6.283 × 10⁻⁴ m³.\nEnergy density: u = U / V = (6.32 × 10⁻³) / (6.283 × 10⁻⁴) ≈ 10.05 J/m³.",
            "id": "phy-ch06-t2-q20"
          },
          {
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Lenz Polarity Check (3 Cases)",
            "question": "Predict the direction of induced current in the following three situations using Lenz's law:\n(i) A south pole of a bar magnet is pulled away from a closed circular coil facing you.\n(ii) A steady current in a straight wire lies below a closed rectangular loop; the current in the wire is steadily decreased.\n(iii) A closed circular metal loop expands radially outward in a uniform magnetic field pointing INTO the plane of the page.",
            "hint": "In each case, identify whether flux increases/decreases and which current opposes that change.",
            "rubric": "1 mark for each correct direction with brief justification.",
            "modelAnswer": "(i) Pulling S-pole away decreases flux into the coil. To oppose this, the facing side becomes a south pole (attracting the magnet back) ⇒ induced current is CLOCKWISE.\n(ii) Steady current rightward below loop creates flux OUT of the page inside the loop (right-hand rule). Decreasing current reduces outward flux. Loop induces current to add outward flux ⇒ ANTICLOCKWISE.\n(iii) Expanding loop increases inward flux (B×A rises). To oppose, loop generates outward flux ⇒ ANTICLOCKWISE.",
            "id": "phy-ch06-t2-q21"
          },
          {
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "AC Generator Numerical + Design",
            "question": "(a) Draw/describe the graph of induced emf e vs angle ωt (from 0° to 360°) for an AC generator and explain why the coil's plane is parallel to B at peak emf.\n(b) A circular coil of radius 8.0 cm and 20 turns rotates about its vertical diameter at an angular speed of 50 rad/s in a uniform horizontal magnetic field of magnitude 3.0 × 10⁻² T. Calculate:\n(i) maximum emf induced in the coil,\n(ii) average emf over one complete cycle,\n(iii) maximum current if the coil forms a closed loop of resistance 10 Ω,\n(iv) average power dissipated as Joule heat.",
            "hint": "Use e₀ = NBAω, I₀ = e₀/R, and P_avg = ½ e₀ I₀.",
            "rubric": "1.5 marks for (a) waveform & explanation; 1 mark for (b)(i) e₀ ≈ 0.603 V; 0.5 mark for (ii) 0; 1 mark for (iii) I₀ ≈ 0.0603 A; 1 mark for (iv) P_avg ≈ 0.0182 W.",
            "modelAnswer": "(a) Waveform is a sine curve starting at 0 (ωt=0°), peaking at +e₀ (90°), crossing 0 (180°), peaking at −e₀ (270°), returning to 0 (360°). When the coil plane is parallel to B (ωt=90°, 270°), Φ = 0 momentarily, but its rate of change |dΦ/dt| = NBAω sin(ωt) is maximum because arms cut field lines perpendicularly.\n\n(b) Given: r = 0.08 m, N = 20, ω = 50 rad/s, B = 3.0 × 10⁻² T, R = 10 Ω.\nArea A = πr² = π(0.08)² = 0.02011 m².\n(i) Maximum emf: e₀ = N B A ω = 20 × 0.03 × 0.02011 × 50 ≈ 0.603 V.\n(ii) Average emf over one full cycle = 0 V (positive and negative half-cycles cancel).\n(iii) Maximum current: I₀ = e₀ / R = 0.603 / 10 ≈ 0.0603 A (60.3 mA).\n(iv) Average power dissipated: P_avg = ½ e₀ I₀ = ½ (0.603)(0.0603) ≈ 0.0182 W (18.2 mW).",
            "id": "phy-ch06-t2-q22"
          },
          {
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "Rectangular Loop Leaving Field",
            "question": "A rectangular wire loop of width b = 0.5 m, resistance R = 2 Ω, is pulled out of a uniform magnetic field B = 0.4 T (pointing into the page) with constant speed v = 5 m/s perpendicular to the field boundary.\n(a) Calculate the magnitude and direction of induced emf and current while the loop is partly inside the field.\n(b) Calculate the external pulling force needed to maintain constant velocity.\n(c) Calculate the mechanical power supplied by the external agent and compare it with the Joule heating rate I²R in the loop.",
            "hint": "Show explicitly that P_mech = Fv equals P_elec = I²R.",
            "rubric": "1.5 marks for (a) e = 1.0 V, I = 0.5 A clockwise; 1.5 marks for (b) F = 0.1 N; 2 marks for (c) P_mech = P_elec = 0.5 W.",
            "modelAnswer": "(a) While leaving the field, only the trailing side of length b = 0.5 m cuts field lines.\nInduced emf: e = B b v = 0.4 × 0.5 × 5 = 1.0 V.\nInduced current: I = e / R = 1.0 / 2 = 0.5 A.\nDirection: Inward flux is decreasing, so induced current produces inward flux ⇒ CLOCKWISE (Lenz's law).\n\n(b) Magnetic force opposing motion on the trailing arm:\nF = I b B = 0.5 × 0.5 × 0.4 = 0.1 N (opposite to velocity).\nTo maintain constant velocity, external pulling force F_ext = 0.1 N.\n\n(c) Mechanical power supplied: P_mech = F_ext × v = 0.1 × 5 = 0.5 W.\nJoule heating rate: P_elec = I² R = (0.5)² × 2 = 0.5 W.\nThus P_mech = P_elec exactly, confirming conservation of energy.",
            "id": "phy-ch06-t2-q23"
          }
        ]
      },
      {
        "id": "phy-ch06-t3",
        "title": "Mastery / Tough Test — Electromagnetic Induction",
        "level": 3,
        "levelLabel": "Mastery / Tough",
        "durationMins": 90,
        "totalMarks": 40,
        "sourceTag": "HOTS & Competency 2026-27",
        "questions": [
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Faraday + Conservation",
            "question": "A metallic rod falls freely under gravity along the East-West direction at a place where the Earth's horizontal magnetic field acts South-to-North. The emf induced across the rod:",
            "options": [
              "Is zero",
              "Increases linearly with time",
              "Remains constant",
              "Decreases with time"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: v = gt ⇒ e = B_H L v = B_H L g t (increases linearly with t).",
            "id": "phy-ch06-t3-q1"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Zero EMF Falling Rod",
            "question": "If the same metallic rod falls vertically along the North-South direction (parallel to B_H), the emf induced between its ends is:",
            "options": [
              "B_H L g t",
              "Maximum",
              "Zero",
              "Constant non-zero"
            ],
            "answerIndex": 2,
            "rubric": "1 mark: The rod length is parallel to B_H, so it does not cut horizontal field lines ⇒ e = 0.",
            "id": "phy-ch06-t3-q2"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Wheel Spokes EMF",
            "question": "A metallic wheel with 10 spokes each of length 0.5 m rotates at 120 rpm in a plane normal to B = 0.4 × 10⁻⁴ T. The induced emf between the axle and the rim is:",
            "options": [
              "6.28 × 10⁻⁵ V",
              "6.28 × 10⁻⁴ V",
              "3.14 × 10⁻⁵ V",
              "Zero"
            ],
            "answerIndex": 0,
            "rubric": "1 mark: All 10 spokes are in parallel! Emf equals that of one spoke: ½BωL² = ½(0.4×10⁻⁴)(4π)(0.25) = 2π×10⁻⁵ ≈ 6.28 × 10⁻⁵ V.",
            "id": "phy-ch06-t3-q3"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Flux Graph Peak",
            "question": "A coil's magnetic flux varies sinusoidally as Φ = Φ₀ cos(ωt). The magnitude of induced emf is maximum when:",
            "options": [
              "Φ = ±Φ₀",
              "Φ = 0",
              "Φ = Φ₀/√2",
              "ωt = 45°"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: e = Φ₀ω sin(ωt) peaks when ωt = 90°, 270°, where cos(ωt) = 0 ⇒ Φ = 0.",
            "id": "phy-ch06-t3-q4"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Two Concentric Coils M",
            "question": "Two concentric coplanar circular coils have radii r and R (r ≪ R). Their mutual inductance M is proportional to:",
            "options": [
              "r² / R",
              "R² / r",
              "r / R",
              "R / r"
            ],
            "answerIndex": 0,
            "rubric": "1 mark: B_outer = μ₀I/(2R); Φ_inner = B_outer(πr²) ⇒ M = μ₀πr²/(2R) ∝ r²/R.",
            "id": "phy-ch06-t3-q5"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "L/R Units",
            "question": "The physical quantity L / R (where L is inductance and R is resistance) has the dimensions of:",
            "options": [
              "Current",
              "Frequency",
              "Time",
              "Energy"
            ],
            "answerIndex": 2,
            "rubric": "1 mark: L = e/(dI/dt) ⇒ [L]/[R] = [V·s/A]/[V/A] = [T] (time constant).",
            "id": "phy-ch06-t3-q6"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Square Inside Bigger Loop",
            "question": "A small square loop of side l is placed at the centre of a large concentric coplanar square loop of side L (l ≪ L). Their mutual inductance varies as:",
            "options": [
              "l / L",
              "l² / L",
              "L² / l",
              "l / L²"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: B at centre ∝ I/L, area of small loop = l² ⇒ M ∝ l²/L.",
            "id": "phy-ch06-t3-q7"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Growth of Energy",
            "question": "The current in an inductor of inductance 5 H increases uniformly from 0 to 4 A in 2 s. The instantaneous rate at which energy is being stored at t = 1 s is:",
            "options": [
              "10 W",
              "20 W",
              "40 W",
              "5 W"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: At t = 1 s, I = 2 A, dI/dt = 2 A/s ⇒ P = d(½LI²)/dt = LI(dI/dt) = 5 × 2 × 2 = 20 W.",
            "id": "phy-ch06-t3-q8"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Solenoid Mutual Coupling",
            "question": "If the outer solenoid of a coaxial pair doubles its length while keeping its total turns N₁ constant (inner solenoid N₂, area A₂ unchanged inside), the mutual inductance M:",
            "options": [
              "Doubles",
              "Halves",
              "Quadruples",
              "Remains unchanged"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: M = μ₀N₁N₂A₂/l₁ ⇒ doubling l₁ halves M.",
            "id": "phy-ch06-t3-q9"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Self-Inductance Volume",
            "question": "Show how L depends on geometry: Two air-cored solenoids have equal length and turns, but solenoid B has double the diameter of solenoid A. The ratio L_B / L_A is:",
            "options": [
              "2 : 1",
              "4 : 1",
              "1 : 2",
              "1 : 4"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: L = μ₀N²A/l ∝ d² ⇒ ratio = 4:1.",
            "id": "phy-ch06-t3-q10"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Flux Through Moving Loop",
            "question": "A small circular wire loop moves parallel to an infinitely long wire carrying a steady current I, maintaining a constant distance d. The induced current in the loop is:",
            "options": [
              "Clockwise",
              "Anticlockwise",
              "Zero",
              "Alternating"
            ],
            "answerIndex": 2,
            "rubric": "1 mark: Moving parallel maintains constant B and constant flux → ΔΦ/dt = 0 → zero current.",
            "id": "phy-ch06-t3-q11"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Energy in Solenoid Field",
            "question": "A solenoid of volume V carries steady current producing uniform internal field B. If the field is doubled to 2B, total magnetic energy stored becomes:",
            "options": [
              "2 times",
              "4 times",
              "Half",
              "8 times"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: u = B²/(2μ₀) ∝ B² ⇒ 4 times.",
            "id": "phy-ch06-t3-q12"
          },
          {
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Spokes in Parallel",
            "question": "Assertion (A): Adding more radial metallic spokes to a rotating bicycle wheel in a uniform magnetic field increases the emf measured between its axle and rim.\nReason (R): All spokes connect the same two terminals (axle and rim) in parallel, so emf remains equal to that of a single spoke.",
            "options": [
              "Both Assertion (A) and Reason (R) are true, and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true, but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true, but Reason (R) is false.",
              "Assertion (A) is false, but Reason (R) is true."
            ],
            "answerIndex": 3,
            "rubric": "1 mark: A is false (emf stays ½BωL²), R is true.",
            "id": "phy-ch06-t3-q13"
          },
          {
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Non-inductive Winding",
            "question": "Assertion (A): Resistance coils in standard resistance boxes are doubly wound (wire folded back on itself).\nReason (R): Doubly wound coils have opposing currents side by side, cancelling their self-inductance.",
            "options": [
              "Both Assertion (A) and Reason (R) are true, and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true, but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true, but Reason (R) is false.",
              "Assertion (A) is false, but Reason (R) is true."
            ],
            "answerIndex": 0,
            "rubric": "1 mark: Both A and R are true, and R correctly explains A.",
            "id": "phy-ch06-t3-q14"
          },
          {
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Induced Electric Field",
            "question": "Assertion (A): The electric field induced by a changing magnetic flux is non-conservative in nature.\nReason (R): The line integral ∮ E · dl around a closed loop equals −dΦ_B/dt, which is non-zero.",
            "options": [
              "Both Assertion (A) and Reason (R) are true, and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true, but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true, but Reason (R) is false.",
              "Assertion (A) is false, but Reason (R) is true."
            ],
            "answerIndex": 0,
            "rubric": "1 mark: Both A and R are true, and R correctly explains A.",
            "id": "phy-ch06-t3-q15"
          },
          {
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Concentric Coplanar Coils M",
            "question": "Two concentric circular coils, one of small radius r₁ and the other of large radius r₂ (r₁ ≪ r₂), are placed coaxially in the same plane. Derive the expression for their mutual inductance M.",
            "hint": "Compute B₂ at the centre due to I₂ in the outer coil, then Φ₁ = B₂(πr₁²).",
            "rubric": "1 mark for B₂ = μ₀I₂/(2r₂); 1 mark for M = μ₀πr₁²/(2r₂).",
            "modelAnswer": "Let current I₂ flow in the outer coil of radius r₂.\nMagnetic field at its centre: B₂ = μ₀ I₂ / (2r₂).\nSince r₁ ≪ r₂, B₂ is nearly uniform over the inner coil area A₁ = πr₁².\nMagnetic flux linked with inner coil: Φ₁ = B₂ A₁ = μ₀ π r₁² I₂ / (2r₂).\nMutual inductance: M = Φ₁ / I₂ = μ₀ π r₁² / (2r₂).",
            "id": "phy-ch06-t3-q16"
          },
          {
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Energy Stored in Inductor Derivation",
            "question": "Derive the expression U = ½LI² for the magnetic energy stored in an inductor of self-inductance L when current increases from 0 to I.",
            "hint": "Integrate dW = |e| I dt = (L dI/dt) I dt = L I dI from 0 to I.",
            "rubric": "1 mark for dW = LI dI; 1 mark for integration yielding U = ½LI².",
            "modelAnswer": "When current changes in an inductor L, back emf opposes it: |e| = L (dI/dt).\nRate of work done against back emf: dW/dt = |e| I = L I (dI/dt).\nSo small work done: dW = L I dI.\nTotal work done in building current from 0 to I:\nW = ∫₀^I L I dI = ½ L I².\nThis work is stored as magnetic potential energy: U = ½ L I².",
            "id": "phy-ch06-t3-q17"
          },
          {
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Non-Inductive Coil & Mutual Sign",
            "question": "Explain briefly why two coils placed perpendicular to each other have almost zero mutual inductance, even if they are very close. How does this principle help in minimizing unwanted crosstalk in circuits?",
            "hint": "Flux Φ = BA cos θ = 0 when θ = 90°.",
            "rubric": "1 mark for cos 90° = 0 flux linkage; 1 mark for circuit orientation benefit.",
            "modelAnswer": "Magnetic field produced by coil 1 passes parallel to the plane of coil 2 when their axes are perpendicular (normal makes 90° with B₁). Hence flux linkage Φ₂ = B₁ A₂ cos 90° = 0, giving M = 0. Orienting neighbouring inductive components perpendicularly in compact circuits suppresses unwanted electromagnetic pickup and crosstalk.",
            "id": "phy-ch06-t3-q18"
          },
          {
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Rectangular Loop Near Varying Wire",
            "question": "A long straight wire carries a current I(t) = 2 + 5t A. A square conducting loop of side a = 10 cm lies in the same plane as the wire, with its nearer edge at distance d = 10 cm from the wire. Find the magnitude of the induced emf in the loop using integration.",
            "hint": "Use dΦ = [μ₀I/(2πx)] a dx integrated from x = d to x = d + a.",
            "rubric": "1.5 marks for Φ = (μ₀aI/2π) ln[(d+a)/d]; 1.5 marks for |e| = 6.93 × 10⁻⁸ V.",
            "modelAnswer": "At distance x from the wire, B = μ₀I / (2πx). Flux through strip of width dx and length a:\ndΦ = B a dx = [μ₀ a I / (2π)] (dx / x).\nIntegrating from x = d (0.1 m) to x = d + a (0.2 m):\nΦ = [μ₀ a I / (2π)] ln[(d + a) / d] = [μ₀ a I / (2π)] ln(2).\nDifferentiating with respect to t:\n|e| = |dΦ / dt| = [μ₀ a / (2π)] ln(2) · (dI / dt).\nGiven dI/dt = 5 A/s, a = 0.1 m, ln 2 ≈ 0.6931:\n|e| = (2 × 10⁻⁷ × 0.1 × 0.6931 × 5) = 6.93 × 10⁻⁸ V.",
            "id": "phy-ch06-t3-q19"
          },
          {
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Energy Density Proof",
            "question": "Starting from the self-inductance of a long solenoid (L = μ₀n²Al) and its stored energy (U = ½LI²), derive the expression for magnetic energy density u_B = B² / (2μ₀). Verify that its SI unit is J/m³.",
            "hint": "Substitute I = B/(μ₀n) into U = ½(μ₀n²Al)I² and divide by volume Al.",
            "rubric": "2 marks for algebraic derivation u_B = B²/(2μ₀); 1 mark for unit check.",
            "modelAnswer": "For a long solenoid of volume V = Al:\nField B = μ₀ n I ⇒ I = B / (μ₀ n).\nSelf-inductance: L = μ₀ n² A l.\nStored energy: U = ½ L I² = ½ (μ₀ n² A l) [B² / (μ₀² n²)] = [B² / (2μ₀)] (A l).\nEnergy density (energy per unit volume): u_B = U / (Al) = B² / (2μ₀).\nUnit check: [T²] / [T·m/A] = [T·A/m] = [(N/(A·m))·A/m] = N/m² = N·m/m³ = J/m³.",
            "id": "phy-ch06-t3-q20"
          },
          {
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Sliding Rail Terminal Velocity",
            "question": "A conducting bar of mass m, length l, and resistance R slides freely without friction down two parallel vertical rails under gravity in a uniform horizontal magnetic field B perpendicular to the rails. Derive the expression for the terminal velocity v_T acquired by the bar.",
            "hint": "At terminal velocity, upward magnetic force BIL equals weight mg, with I = Blv_T / R.",
            "rubric": "1 mark for I = Blv/R; 1 mark for force balance mg = B²l²v_T/R; 1 mark for v_T = mgR / (B²l²).",
            "modelAnswer": "As the bar falls at speed v, motional emf e = B l v induces current:\nI = e / R = B l v / R.\nThe magnetic field exerts an upward retarding force on the bar:\nF_mag = I l B = B² l² v / R.\nAcceleration decreases as speed rises until F_mag = mg (terminal velocity v_T):\nB² l² v_T / R = mg ⇒ v_T = mgR / (B² l²).",
            "id": "phy-ch06-t3-q21"
          },
          {
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "Comprehensive Loop + Energy Problem",
            "question": "A square loop of side 12 cm with its sides parallel to the x and y axes is moved with a velocity of 8 cm/s in the positive x-direction in an environment containing a magnetic field in the positive z-direction. The field is neither uniform in space nor constant in time: it has a gradient of 10⁻³ T/cm along the negative x-direction (increases by 10⁻³ T/cm moving toward −x) and decreases in time at the rate of 10⁻³ T/s.\n(a) Determine the contribution to the induced emf due to the spatial gradient (motion through non-uniform B).\n(b) Determine the contribution due to the explicit time variation ∂B/∂t.\n(c) Calculate the total magnitude of induced emf and current if the loop resistance is 4.5 mΩ.\n(d) Find the direction of induced current (viewed looking down from +z).",
            "hint": "Both contributions ADD UP because moving toward +x reduces B AND time variation also reduces B!",
            "rubric": "1.5 marks for (a) 1.152 × 10⁻⁴ V; 1.5 marks for (b) 1.44 × 10⁻⁵ V; 1 mark for (c) e = 1.296 × 10⁻⁴ V, I = 28.8 mA; 1 mark for (d) anticlockwise.",
            "modelAnswer": "Side a = 12 cm = 0.12 m ⇒ Area A = (0.12)² = 0.0144 m².\nVelocity v = 8 cm/s = 0.08 m/s (+x).\nSpatial gradient: dB/dx = −10⁻³ T/cm = −0.1 T/m.\n(a) Rate of flux change due to motion:\n(dΦ/dt)_space = A · v · |dB/dx| = 0.0144 × 0.08 × 0.1 = 1.152 × 10⁻⁴ V.\n(b) Rate of flux change due to explicit time decrease (|∂B/∂t| = 10⁻³ T/s):\n(dΦ/dt)_time = A · |∂B/∂t| = 0.0144 × 10⁻³ = 0.144 × 10⁻⁴ V.\n(c) Both effects REDUCE the +z flux through the loop, so they reinforce each other:\nTotal induced emf |e| = (1.152 + 0.144) × 10⁻⁴ = 1.296 × 10⁻⁴ V.\nInduced current: I = e / R = (1.296 × 10⁻⁴) / (4.5 × 10⁻³) = 2.88 × 10⁻² A = 28.8 mA.\n(d) Since outward (+z) flux is decreasing, induced current must generate +z flux to oppose the decrease ⇒ ANTICLOCKWISE when viewed from +z.",
            "id": "phy-ch06-t3-q22"
          },
          {
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "Case-Based: Electromagnetic Induction & EVs",
            "question": "Read carefully: Modern electric trains and bikes use regenerative braking, where the drive motor temporarily acts as a generator during deceleration. Consider a simplified model: a 50-turn coil of area 0.04 m² and total circuit resistance 8 Ω rotates in a uniform magnetic field of 0.5 T. When braking begins, the coil's angular speed is ω = 40 rad/s.\n(a) State the physical law explaining why converting the motor to a generator produces a braking torque.\n(b) Calculate the instantaneous peak emf generated at ω = 40 rad/s.\n(c) Calculate the peak current delivered to the charging circuit (modelled as pure 8 Ω load).\n(d) Calculate the maximum instantaneous retarding power converted from kinetic energy to electrical energy.\n(e) Explain why the braking torque decreases naturally as the vehicle slows down to near-zero speed.",
            "hint": "Apply Lenz's law, e₀ = NBAω, I₀ = e₀/R, and P = e₀²/R.",
            "rubric": "1 mark for (a); 1 mark for (b) e₀ = 40 V; 1 mark for (c) I₀ = 5 A; 1 mark for (d) P_max = 200 W; 1 mark for (e).",
            "modelAnswer": "(a) Lenz's law (combined with Faraday's law): Induced current flows in a direction that produces a magnetic torque opposing the rotation causing it, slowing down the wheels.\n\n(b) Peak emf: e₀ = N B A ω = 50 × 0.5 × 0.04 × 40 = 40 V.\n\n(c) Peak current: I₀ = e₀ / R = 40 / 8 = 5.0 A.\n\n(d) Maximum instantaneous electrical power (equals mechanical braking power):\nP_max = e₀ I₀ = 40 × 5.0 = 200 W.\n\n(e) Induced emf e₀ ∝ ω and induced current I₀ ∝ ω. Braking torque τ ∝ I₀ ∝ ω. As the vehicle slows down (ω → 0), both induced current and retarding torque vanish smoothly (hence mechanical friction brakes are still required to hold the vehicle completely stationary).",
            "id": "phy-ch06-t3-q23"
          }
        ]
      }
    ]
  },
  {
    "id": "phy-ch07",
    "number": 7,
    "title": "Alternating Current",
    "unit": "Unit IV: EMI & AC",
    "book": "NCERT Part I",
    "weightage": 5,
    "keyTopics": [
      "Peak & RMS values of AC voltage and current",
      "Reactance (X_L, X_C), impedance (Z) & phasor diagrams",
      "Series LCR circuit & resonance condition",
      "Power in AC circuits, power factor & transformers"
    ],
    "deletedTopics": [
      "LC oscillations (qualitative & quantitative)",
      "Quality factor (Q-factor) and sharpness of resonance / bandwidth",
      "Detailed proof of average power integration (standard results retained)"
    ],
    "tests": [
      {
        "id": "phy-ch07-t1",
        "title": "Foundation Test — Alternating Current",
        "level": 1,
        "levelLabel": "Foundation",
        "durationMins": 60,
        "totalMarks": 40,
        "sourceTag": "NCERT Direct & Core (2026-27)",
        "questions": [
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "RMS vs Peak",
            "question": "If the peak value of an alternating current is I₀, its root mean square (rms) value is:",
            "options": [
              "I₀ / 2",
              "I₀ / √2",
              "√2 I₀",
              "2I₀ / π"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: I_rms = I₀ / √2 ≈ 0.707 I₀.",
            "id": "phy-ch07-t1-q1"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Indian Household AC",
            "question": "The domestic AC mains supply in India is rated at 220 V, 50 Hz. Its peak voltage V₀ is approximately:",
            "options": [
              "220 V",
              "311 V",
              "156 V",
              "440 V"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: V₀ = √2 V_rms = 1.414 × 220 ≈ 311 V.",
            "id": "phy-ch07-t1-q2"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Pure Resistor Phase",
            "question": "In a purely resistive AC circuit, the phase difference between voltage and current is:",
            "options": [
              "0°",
              "90° (π/2)",
              "180° (π)",
              "45°"
            ],
            "answerIndex": 0,
            "rubric": "1 mark: Current and voltage are in phase in a pure resistor.",
            "id": "phy-ch07-t1-q3"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Pure Inductor Phase",
            "question": "In a purely inductive AC circuit, the current:",
            "options": [
              "Leads voltage by 90°",
              "Lags voltage by 90°",
              "Is in phase with voltage",
              "Lags voltage by 45°"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: In a pure inductor, current lags applied voltage by π/2 (90°).",
            "id": "phy-ch07-t1-q4"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Pure Capacitor Phase",
            "question": "In a purely capacitive AC circuit, the current:",
            "options": [
              "Leads voltage by 90°",
              "Lags voltage by 90°",
              "Is in phase with voltage",
              "Leads voltage by 180°"
            ],
            "answerIndex": 0,
            "rubric": "1 mark: In a pure capacitor, current leads applied voltage by π/2 (90°).",
            "id": "phy-ch07-t1-q5"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Inductive Reactance",
            "question": "The inductive reactance X_L of an inductor L connected to an AC source of angular frequency ω is:",
            "options": [
              "ω / L",
              "ωL",
              "1 / (ωL)",
              "ω²L"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: X_L = ωL = 2πfL.",
            "id": "phy-ch07-t1-q6"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Capacitive Reactance",
            "question": "For a direct current (DC, f = 0), the capacitive reactance X_C of a capacitor is:",
            "options": [
              "Zero",
              "Infinite",
              "ωC",
              "1 Ω"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: X_C = 1/(2πfC) → ∞ as f → 0 (capacitor blocks steady DC).",
            "id": "phy-ch07-t1-q7"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Resonance Condition",
            "question": "At resonance in a series LCR circuit, the impedance Z is equal to:",
            "options": [
              "R + X_L",
              "√(R² + X_L²)",
              "R (minimum)",
              "Zero"
            ],
            "answerIndex": 2,
            "rubric": "1 mark: At resonance X_L = X_C, so Z = √(R² + 0) = R (minimum impedance).",
            "id": "phy-ch07-t1-q8"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Resonant Frequency",
            "question": "The resonant angular frequency ω₀ of a series LCR circuit is:",
            "options": [
              "√(LC)",
              "1 / √(LC)",
              "2π√(LC)",
              "L / C"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: X_L = X_C ⇒ ω₀L = 1/(ω₀C) ⇒ ω₀ = 1/√(LC).",
            "id": "phy-ch07-t1-q9"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Power Factor",
            "question": "The power factor (cos φ) of a purely inductive or purely capacitive AC circuit is:",
            "options": [
              "1",
              "0.5",
              "0",
              "√2"
            ],
            "answerIndex": 2,
            "rubric": "1 mark: Phase angle φ = ±90° ⇒ cos 90° = 0 (wattless current).",
            "id": "phy-ch07-t1-q10"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Transformer Principle",
            "question": "A transformer operates on the principle of:",
            "options": [
              "Self-induction",
              "Mutual induction",
              "Coulomb's law",
              "Photoelectric effect"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: Changing flux in primary links with secondary coil via mutual induction.",
            "id": "phy-ch07-t1-q11"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Step-Up Transformer",
            "question": "In an ideal step-up transformer, compared to the primary coil, the secondary coil has:",
            "options": [
              "More turns, higher voltage, higher current",
              "More turns, higher voltage, lower current",
              "Fewer turns, higher voltage, lower current",
              "More turns, lower voltage, higher current"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: V_s/V_p = N_s/N_p = I_p/I_s ⇒ higher V means lower I (energy conservation).",
            "id": "phy-ch07-t1-q12"
          },
          {
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "AC vs DC Heating",
            "question": "Assertion (A): An alternating current of 5 A (rms) produces the same heating effect in a resistor as a direct current of 5 A.\nReason (R): The rms value of an AC is defined as the steady DC current that produces the same average heat in a given resistor in the same time.",
            "options": [
              "Both Assertion (A) and Reason (R) are true, and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true, but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true, but Reason (R) is false.",
              "Assertion (A) is false, but Reason (R) is true."
            ],
            "answerIndex": 0,
            "rubric": "1 mark: Both A and R are true, and R correctly explains A.",
            "id": "phy-ch07-t1-q13"
          },
          {
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Transformer on DC",
            "question": "Assertion (A): A transformer cannot be used to step up or step down a steady DC voltage.\nReason (R): Steady DC produces a constant magnetic flux, so dΦ/dt = 0 and no emf is induced in the secondary coil.",
            "options": [
              "Both Assertion (A) and Reason (R) are true, and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true, but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true, but Reason (R) is false.",
              "Assertion (A) is false, but Reason (R) is true."
            ],
            "answerIndex": 0,
            "rubric": "1 mark: Both A and R are true, and R correctly explains A.",
            "id": "phy-ch07-t1-q14"
          },
          {
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Pure Inductor Power",
            "question": "Assertion (A): A choke coil (pure inductor) consumes maximum average power from an AC source.\nReason (R): In a pure inductor, the phase difference between voltage and current is 90°, so cos φ = 0.",
            "options": [
              "Both Assertion (A) and Reason (R) are true, and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true, but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true, but Reason (R) is false.",
              "Assertion (A) is false, but Reason (R) is true."
            ],
            "answerIndex": 3,
            "rubric": "1 mark: A is false (average power = 0), R is true.",
            "id": "phy-ch07-t1-q15"
          },
          {
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Reactance Numerical",
            "question": "Calculate the inductive reactance of a 0.5 H inductor and the capacitive reactance of a 10 μF capacitor when connected across a 50 Hz AC supply.",
            "hint": "Use X_L = 2πfL and X_C = 1/(2πfC).",
            "rubric": "1 mark for X_L ≈ 157.1 Ω; 1 mark for X_C ≈ 318.3 Ω.",
            "modelAnswer": "Given: f = 50 Hz, L = 0.5 H, C = 10 × 10⁻⁶ F.\nω = 2πf = 100π ≈ 314.16 rad/s.\nInductive reactance: X_L = ωL = 314.16 × 0.5 ≈ 157.1 Ω.\nCapacitive reactance: X_C = 1 / (ωC) = 1 / (314.16 × 10⁻⁵) ≈ 318.3 Ω.",
            "id": "phy-ch07-t1-q16"
          },
          {
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "RMS & Peak Numerical",
            "question": "A light bulb is rated at 100 W for a 220 V AC supply. Find: (i) the resistance of the bulb, and (ii) the rms current and peak current flowing through it.",
            "hint": "Use R = V_rms²/P, I_rms = P/V_rms, I₀ = √2 I_rms.",
            "rubric": "1 mark for R = 484 Ω; 1 mark for I_rms ≈ 0.455 A and I₀ ≈ 0.643 A.",
            "modelAnswer": "Given: P = 100 W, V_rms = 220 V.\n(i) Resistance: R = V_rms² / P = (220)² / 100 = 484 Ω.\n(ii) RMS current: I_rms = P / V_rms = 100 / 220 ≈ 0.455 A.\nPeak current: I₀ = √2 I_rms = 1.414 × 0.455 ≈ 0.643 A.",
            "id": "phy-ch07-t1-q17"
          },
          {
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Transformer Ratio Numerical",
            "question": "An ideal transformer has 200 turns in its primary coil and 1000 turns in its secondary coil. If the primary is connected to a 220 V AC supply and draws 5 A, find: (i) the secondary voltage, and (ii) the secondary current.",
            "hint": "Use V_s/V_p = N_s/N_p and V_p I_p = V_s I_s.",
            "rubric": "1 mark for V_s = 1100 V; 1 mark for I_s = 1 A.",
            "modelAnswer": "Given: N_p = 200, N_s = 1000, V_p = 220 V, I_p = 5 A.\n(i) V_s = V_p × (N_s / N_p) = 220 × (1000 / 200) = 1100 V.\n(ii) Ideal transformer (P_out = P_in): I_s = I_p × (N_p / N_s) = 5 × (200 / 1000) = 1.0 A.",
            "id": "phy-ch07-t1-q18"
          },
          {
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Pure Inductor AC Analysis",
            "question": "Show mathematically that in a purely inductive AC circuit supplied by V = V₀ sin ωt, the current lags the applied voltage by π/2 rad (90°). Write the expression for inductive reactance and show why average power consumed over a full cycle is zero.",
            "hint": "Use V = L dI/dt and integrate with respect to t.",
            "rubric": "1.5 marks for integration yielding I = I₀ sin(ωt − π/2); 0.5 mark for X_L = ωL; 1 mark for P_avg = 0.",
            "modelAnswer": "Applied voltage: V = V₀ sin(ωt).\nBy Kirchhoff's loop rule for pure inductor L: V − L(dI/dt) = 0 ⇒ dI = (V₀/L) sin(ωt) dt.\nIntegrating both sides:\nI = −(V₀ / ωL) cos(ωt) = I₀ sin(ωt − π/2),\nwhere peak current I₀ = V₀ / (ωL) and inductive reactance X_L = ωL.\nThus current lags voltage by π/2 (90°).\nAverage power over one cycle: P_avg = V_rms I_rms cos φ = V_rms I_rms cos 90° = 0 (wattless current).",
            "id": "phy-ch07-t1-q19"
          },
          {
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Pure Capacitor AC Analysis",
            "question": "Show mathematically that when an AC voltage V = V₀ sin ωt is applied across a pure capacitor C, the current leads the applied voltage by π/2 rad (90°). Sketch/describe the variation of X_C with frequency f.",
            "hint": "Use q = CV and differentiate I = dq/dt.",
            "rubric": "2 marks for deriving I = I₀ sin(ωt + π/2) with X_C = 1/(ωC); 1 mark for hyperbolic variation of X_C vs f.",
            "modelAnswer": "Charge on capacitor at instant t: q = C V = C V₀ sin(ωt).\nCurrent I = dq/dt = ω C V₀ cos(ωt) = I₀ sin(ωt + π/2),\nwhere peak current I₀ = V₀ / [1/(ωC)] and capacitive reactance X_C = 1 / (ωC) = 1 / (2πfC).\nThus current leads applied voltage by π/2 (90°).\nVariation with frequency: X_C ∝ 1/f is a rectangular hyperbola — infinite at f = 0 (blocks DC) and drops toward zero at very high frequencies (easily passes AC).",
            "id": "phy-ch07-t1-q20"
          },
          {
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Resonant Frequency Numerical",
            "question": "A series LCR circuit has R = 20 Ω, L = 1.5 H, and C = 35 μF. It is connected to a variable-frequency 200 V AC supply. Calculate: (i) the resonant frequency f₀, (ii) the impedance at resonance, and (iii) the maximum rms current at resonance.",
            "hint": "Use f₀ = 1/[2π√(LC)], Z = R, and I_rms = V_rms / R.",
            "rubric": "1.5 marks for f₀ ≈ 21.97 Hz (ω₀ ≈ 138 rad/s); 0.5 mark for Z = 20 Ω; 1 mark for I_rms = 10 A.",
            "modelAnswer": "Given: R = 20 Ω, L = 1.5 H, C = 35 × 10⁻⁶ F, V_rms = 200 V.\n(i) ω₀ = 1 / √(LC) = 1 / √(1.5 × 35 × 10⁻⁶) = 1 / √(5.25 × 10⁻⁵) ≈ 138.0 rad/s.\nResonant frequency f₀ = ω₀ / (2π) = 138.0 / (2π) ≈ 21.97 Hz.\n(ii) At resonance, X_L = X_C ⇒ Z = R = 20 Ω.\n(iii) Maximum rms current: I_rms = V_rms / R = 200 / 20 = 10 A.",
            "id": "phy-ch07-t1-q21"
          },
          {
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "Series LCR Phasor Derivation",
            "question": "Using a phasor diagram, derive expressions for: (i) the total impedance Z, and (ii) the phase angle φ between voltage and current, for a series LCR circuit connected to an AC source V = V₀ sin ωt. State the three cases (X_L > X_C, X_C > X_L, X_L = X_C) and the condition for electrical resonance.",
            "hint": "Plot V_R along I, V_L at +90°, V_C at −90°; combine vectorially using Pythagoras.",
            "rubric": "1 mark for phasor diagram description; 2 marks for Z = √[R² + (X_L − X_C)²]; 1 mark for tan φ = (X_L − X_C)/R; 1 mark for three cases & resonance.",
            "modelAnswer": "Let current be reference phasor I = I₀ sin(ωt).\nPhasors for voltages across elements:\n- V_R = I₀R (in phase with I, along +x axis).\n- V_L = I₀X_L (leads I by 90°, along +y axis).\n- V_C = I₀X_C (lags I by 90°, along −y axis).\nNet reactive voltage along y-axis is (V_L − V_C) (assuming V_L > V_C).\nResultant supply voltage amplitude (Pythagoras theorem):\nV₀ = √[V_R² + (V_L − V_C)²] = I₀ √[R² + (X_L − X_C)²].\n(i) Impedance Z = V₀ / I₀ = √[R² + (X_L − X_C)²].\n(ii) Phase angle φ by which voltage leads current:\ntan φ = (V_L − V_C) / V_R = (X_L − X_C) / R.\nThree cases:\n1. X_L > X_C: φ > 0 (voltage leads current, inductive circuit).\n2. X_C > X_L: φ < 0 (current leads voltage, capacitive circuit).\n3. X_L = X_C (Resonance): φ = 0, Z = R (minimum), current is maximum, and ω₀ = 1/√(LC).",
            "id": "phy-ch07-t1-q22"
          },
          {
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "Transformer: Working, Ratios & Losses",
            "question": "Explain the principle, construction, and working of a step-up transformer. Derive the transformation ratio formula V_s / V_p = N_s / N_p = I_p / I_s (for an ideal transformer). List and briefly explain any FOUR major sources of energy loss in practical transformers and how each is minimized.",
            "hint": "Use Faraday's law on primary and secondary sharing common magnetic flux φ.",
            "rubric": "1 mark for principle & construction; 1.5 marks for ratio derivation; 2.5 marks for 4 energy losses + minimization methods.",
            "modelAnswer": "Principle: Mutual induction between two insulated coils wound on a common laminated soft iron core.\nConstruction: Primary coil (N_p turns) and secondary coil (N_s turns, with N_s > N_p for step-up) wound on a closed laminated soft iron core.\nWorking & Derivation: Alternating voltage V_p across primary drives alternating flux φ through the core. Assuming zero flux leakage:\n- Primary induced emf: e_p = −N_p (dφ/dt) ≈ −V_p (negligible resistance).\n- Secondary induced emf: e_s = −N_s (dφ/dt) = V_s (open circuit).\nDividing: V_s / V_p = N_s / N_p = k (turns ratio).\nFor an ideal transformer (100% efficiency), P_out = P_in ⇒ V_s I_s = V_p I_p ⇒ I_p / I_s = V_s / V_p = N_s / N_p.\n\nFour energy losses & remedies:\n1. Copper loss (I²R heating in windings): Minimized by using thick copper wire of low resistance.\n2. Flux leakage (some flux fails to link secondary): Minimized by winding primary and secondary tightly on the same core (shell-type).\n3. Iron/Core loss (circulating currents in bulk core): Minimized by using a laminated core with thin insulated iron sheets.\n4. Hysteresis loss (repeated magnetisation/demagnetisation energy): Minimized by using soft iron core material with a narrow magnetic loop.",
            "id": "phy-ch07-t1-q23"
          }
        ]
      },
      {
        "id": "phy-ch07-t2",
        "title": "Board Standard Test — Alternating Current",
        "level": 2,
        "levelLabel": "Board Standard",
        "durationMins": 75,
        "totalMarks": 40,
        "sourceTag": "Exemplar & Sample Paper 2026-27",
        "questions": [
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Average Value Full Cycle",
            "question": "The average value of a sinusoidal alternating current I = I₀ sin ωt over one complete cycle is:",
            "options": [
              "I₀ / √2",
              "2I₀ / π",
              "Zero",
              "I₀ / 2"
            ],
            "answerIndex": 2,
            "rubric": "1 mark: Positive and negative half-cycles cancel → average over full cycle is 0.",
            "id": "phy-ch07-t2-q1"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Half Cycle Average",
            "question": "The average value of I = I₀ sin ωt over one positive half-cycle (0 to T/2) is:",
            "options": [
              "2I₀ / π",
              "I₀ / π",
              "I₀ / √2",
              "I₀ / 2"
            ],
            "answerIndex": 0,
            "rubric": "1 mark: I_avg(half) = 2I₀/π ≈ 0.637 I₀.",
            "id": "phy-ch07-t2-q2"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Inductive Reactance Freq",
            "question": "When the frequency of an AC source is doubled, the inductive reactance X_L and capacitive reactance X_C change respectively to:",
            "options": [
              "2X_L and X_C/2",
              "X_L/2 and 2X_C",
              "2X_L and 2X_C",
              "X_L/2 and X_C/2"
            ],
            "answerIndex": 0,
            "rubric": "1 mark: X_L ∝ f (doubles) and X_C ∝ 1/f (halves).",
            "id": "phy-ch07-t2-q3"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "RL Circuit Impedance",
            "question": "A 30 Ω resistor and an inductor of reactance 40 Ω are connected in series to an AC source. The total impedance is:",
            "options": [
              "70 Ω",
              "50 Ω",
              "10 Ω",
              "35 Ω"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: Z = √(30² + 40²) = 50 Ω.",
            "id": "phy-ch07-t2-q4"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "RL Phase Angle",
            "question": "In the series RL circuit above (R = 30 Ω, X_L = 40 Ω), the power factor cos φ is:",
            "options": [
              "0.6",
              "0.8",
              "0.75",
              "1.0"
            ],
            "answerIndex": 0,
            "rubric": "1 mark: cos φ = R / Z = 30 / 50 = 0.6.",
            "id": "phy-ch07-t2-q5"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Voltage at Resonance",
            "question": "In a series LCR circuit at resonance, if R = 10 Ω, X_L = 100 Ω, X_C = 100 Ω, and supply voltage V = 100 V, the voltage across the capacitor V_C is:",
            "options": [
              "100 V",
              "10 V",
              "1000 V",
              "0 V"
            ],
            "answerIndex": 2,
            "rubric": "1 mark: I = V/R = 10 A ⇒ V_C = I X_C = 10 × 100 = 1000 V (voltage magnification!).",
            "id": "phy-ch07-t2-q6"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Transformer Efficiency",
            "question": "A transformer connected to 220 V draws 2 A from the mains and outputs 1100 V at 0.36 A. Its efficiency is:",
            "options": [
              "80%",
              "90%",
              "95%",
              "100%"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: P_in = 440 W, P_out = 396 W ⇒ η = 396/440 × 100 = 90%.",
            "id": "phy-ch07-t2-q7"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Wattless Current",
            "question": "The component of AC current that consumes zero average power in an AC circuit with phase angle φ is:",
            "options": [
              "I_rms cos φ",
              "I_rms sin φ",
              "I_rms tan φ",
              "I_rms"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: I_rms sin φ is perpendicular to voltage phasor (wattless component).",
            "id": "phy-ch07-t2-q8"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Capacitor Peak Current",
            "question": "A 50 Hz, 200 V AC source is connected across a resistor and capacitor in series. If the current is 2 A and resistor voltage is 120 V, the voltage across the capacitor is:",
            "options": [
              "80 V",
              "160 V",
              "200 V",
              "100 V"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: V_C = √(V² − V_R²) = √(200² − 120²) = √(25600) = 160 V.",
            "id": "phy-ch07-t2-q9"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Capacitive Power",
            "question": "A 60 μF capacitor is connected to a 110 V, 60 Hz AC supply. The net average power absorbed by the ideal capacitor over one complete cycle is:",
            "options": [
              "110 W",
              "6.6 W",
              "0 W",
              "66 W"
            ],
            "answerIndex": 2,
            "rubric": "1 mark: Ideal capacitor has φ = −90° ⇒ cos φ = 0 ⇒ P_avg = 0 W.",
            "id": "phy-ch07-t2-q10"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Resonant Shift",
            "question": "If the inductance L of a series LCR circuit is increased 4 times and capacitance C is kept constant, the resonant frequency f₀ becomes:",
            "options": [
              "4f₀",
              "2f₀",
              "f₀/2",
              "f₀/4"
            ],
            "answerIndex": 2,
            "rubric": "1 mark: f₀ ∝ 1/√L ⇒ 1/√4 = 1/2 ⇒ f₀/2.",
            "id": "phy-ch07-t2-q11"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Long Distance Transmission",
            "question": "In long-distance AC power transmission, step-up transformers are used at power stations primarily to:",
            "options": [
              "Increase current and decrease voltage",
              "Decrease current to minimize I²R heat loss",
              "Change frequency to 50 Hz",
              "Convert AC to DC"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: Higher V lowers I = P/V, slashing line losses P_loss = I²R.",
            "id": "phy-ch07-t2-q12"
          },
          {
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Voltage Greater Than Source",
            "question": "Assertion (A): In a series LCR circuit, the rms voltage across the inductor or capacitor can exceed the total rms supply voltage.\nReason (R): Voltages V_L and V_C are 180° out of phase and cancel each other, so V = √[V_R² + (V_L − V_C)²].",
            "options": [
              "Both Assertion (A) and Reason (R) are true, and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true, but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true, but Reason (R) is false.",
              "Assertion (A) is false, but Reason (R) is true."
            ],
            "answerIndex": 0,
            "rubric": "1 mark: Both A and R are true, and R correctly explains A.",
            "id": "phy-ch07-t2-q13"
          },
          {
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Impedance Graph Minimum",
            "question": "Assertion (A): In a series LCR circuit, the current amplitude is maximum when the source frequency equals the resonant frequency f₀.\nReason (R): At resonance, X_L = X_C, so the impedance Z attains its maximum value.",
            "options": [
              "Both Assertion (A) and Reason (R) are true, and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true, but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true, but Reason (R) is false.",
              "Assertion (A) is false, but Reason (R) is true."
            ],
            "answerIndex": 2,
            "rubric": "1 mark: A is true, R is false (Z attains its MINIMUM value R).",
            "id": "phy-ch07-t2-q14"
          },
          {
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Capacitor Passes AC",
            "question": "Assertion (A): A capacitor blocks steady direct current (DC) but allows alternating current (AC) to pass through it.\nReason (R): Capacitive reactance X_C = 1/(2πfC) is infinite for f = 0 (DC) and finite for f > 0 (AC).",
            "options": [
              "Both Assertion (A) and Reason (R) are true, and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true, but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true, but Reason (R) is false.",
              "Assertion (A) is false, but Reason (R) is true."
            ],
            "answerIndex": 0,
            "rubric": "1 mark: Both A and R are true, and R correctly explains A.",
            "id": "phy-ch07-t2-q15"
          },
          {
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "LCR Phase & Power Numerical",
            "question": "An AC circuit has V = 200 sin(314t) V and I = 10 sin(314t − π/3) A. Calculate: (i) the power factor, and (ii) the average power consumed in the circuit.",
            "hint": "Identify V₀ = 200 V, I₀ = 10 A, φ = π/3 (60°); use P_avg = ½V₀I₀ cos φ.",
            "rubric": "1 mark for cos 60° = 0.5; 1 mark for P_avg = 500 W.",
            "modelAnswer": "Given: V₀ = 200 V, I₀ = 10 A, phase lag φ = π/3 = 60°.\n(i) Power factor = cos 60° = 0.5.\n(ii) Average power: P_avg = V_rms I_rms cos φ = ½ V₀ I₀ cos φ\n= ½ (200)(10)(0.5) = 500 W.",
            "id": "phy-ch07-t2-q16"
          },
          {
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "RMS Derivation Formula/Explanation",
            "question": "A sinusoidal voltage is given by V = V₀ sin(ωt). Define its rms value and state the relation between V_rms and V₀. Why are ordinary AC voltmeters and ammeters calibrated to read rms values rather than peak values?",
            "hint": "Relate rms to DC equivalence for average Joule heating.",
            "rubric": "1 mark for definition + V_rms = V₀/√2; 1 mark for heating effect explanation.",
            "modelAnswer": "The rms (root mean square) value of an AC voltage is the steady DC voltage that produces the same average heat in a given resistor over a complete cycle.\nRelation: V_rms = V₀ / √2 ≈ 0.707 V₀.\nMeters read rms values because average value of AC over a full cycle is zero, whereas Joule heating (P ∝ I² or V²) depends directly on the mean square value.",
            "id": "phy-ch07-t2-q17"
          },
          {
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Power Factor Significance",
            "question": "What is meant by 'power factor' of an AC circuit? Why is a low power factor undesirable for electricity supply companies transmitting power over long lines?",
            "hint": "Use P = V_rms I_rms cos φ ⇒ I_rms = P / (V_rms cos φ).",
            "rubric": "1 mark for definition cos φ = R/Z; 1 mark for explaining higher current & higher I²R loss for low cos φ.",
            "modelAnswer": "Power factor is the cosine of the phase angle φ between AC voltage and current: cos φ = R / Z (ratio of true power to apparent power).\nFor delivering a fixed true power P at supply voltage V_rms, current drawn is I_rms = P / (V_rms cos φ). If power factor cos φ is low, much larger current must be supplied, causing excessive I²R heating losses in transmission cables.",
            "id": "phy-ch07-t2-q18"
          },
          {
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Series RC Circuit Numerical",
            "question": "A 100 Ω resistor and a 100/π μF capacitor are connected in series across a 220 V, 50 Hz AC supply. Calculate: (i) capacitive reactance X_C, (ii) impedance Z, and (iii) current flowing in the circuit and phase angle between current and voltage.",
            "hint": "Note ω = 2π(50) = 100π rad/s cancels nicely with C = (100/π) × 10⁻⁶ F!",
            "rubric": "1 mark for X_C = 100 Ω; 1 mark for Z = 100√2 ≈ 141.4 Ω; 1 mark for I ≈ 1.56 A and φ = 45° (current leads).",
            "modelAnswer": "Given: R = 100 Ω, C = (100/π) × 10⁻⁶ F, f = 50 Hz, V_rms = 220 V.\nω = 2πf = 100π rad/s.\n(i) X_C = 1 / (ωC) = 1 / [100π × (100/π) × 10⁻⁶] = 1 / 10⁻² = 100 Ω.\n(ii) Z = √(R² + X_C²) = √(100² + 100²) = 100√2 ≈ 141.4 Ω.\n(iii) I_rms = V_rms / Z = 220 / (100√2) ≈ 1.556 A.\ntan φ = X_C / R = 100 / 100 = 1 ⇒ φ = 45° (current leads supply voltage by 45°).",
            "id": "phy-ch07-t2-q19"
          },
          {
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "RMS Derivation Integration",
            "question": "Derive the relation I_rms = I₀ / √2 for a sinusoidal alternating current I = I₀ sin(ωt) over one complete time period T.",
            "hint": "Compute mean of I² using sin²(ωt) = (1 − cos 2ωt)/2.",
            "rubric": "1 mark for integral setup I_rms² = (1/T)∫₀^T I₀² sin²(ωt) dt; 1.5 marks for trigonometric integration; 0.5 mark for final I_rms = I₀/√2.",
            "modelAnswer": "I_rms² = (1 / T) ∫₀^T I² dt = (I₀² / T) ∫₀^T sin²(ωt) dt.\nUsing identity sin²(ωt) = [1 − cos(2ωt)] / 2:\nI_rms² = [I₀² / (2T)] ∫₀^T [1 − cos(2ωt)] dt\n= [I₀² / (2T)] [t − sin(2ωt)/(2ω)]₀^T.\nSince ωT = 2π, sin(4π) − sin(0) = 0:\nI_rms² = [I₀² / (2T)] (T − 0) = I₀² / 2.\nTaking square root: I_rms = I₀ / √2.",
            "id": "phy-ch07-t2-q20"
          },
          {
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Finding Inductance of Choke / Bulb",
            "question": "A 60 V, 10 W electric lamp is to be operated on a 100 V, 50 Hz AC mains supply. Calculate the inductance L of the pure choke coil that must be connected in series with the lamp so that it operates at its rated current and voltage.",
            "hint": "Find rated current I = P/V_R and lamp resistance R = V_R/I; then V² = V_R² + V_L² gives V_L = 80 V.",
            "rubric": "1 mark for I = 1/6 A; 1 mark for V_L = 80 V and X_L = 480 Ω; 1 mark for L ≈ 1.53 H.",
            "modelAnswer": "Rated current of lamp: I = P / V_R = 10 / 60 = 1/6 A.\nSupply voltage V = 100 V, voltage across lamp V_R = 60 V.\nSince lamp is purely resistive and choke purely inductive (90° phase difference):\nV² = V_R² + V_L² ⇒ V_L = √(100² − 60²) = 80 V.\nInductive reactance: X_L = V_L / I = 80 / (1/6) = 480 Ω.\nSince X_L = 2πfL:\nL = X_L / (2πf) = 480 / (100π) ≈ 1.53 H.",
            "id": "phy-ch07-t2-q21"
          },
          {
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "Complete LCR Numerical + Resonance Shift",
            "question": "A series LCR circuit with L = 0.1 H, C = 40 μF, and R = 40 Ω is connected to a variable-frequency 200 V (rms) AC source.\n(a) Find the angular resonant frequency ω₀ and frequency f₀.\n(b) Calculate the rms current and average power dissipated at resonance.\n(c) At resonance, calculate the rms potential drops across R, L, and C separately. Why is V_L + V_C + V_R ≠ 200 V algebraically?\n(d) If the source frequency is changed to ω = 200 rad/s, calculate the new impedance Z and phase angle φ.",
            "hint": "Use X_L = ωL, X_C = 1/(ωC), and remember phasor addition.",
            "rubric": "1 mark for (a) ω₀ = 500 rad/s, f₀ ≈ 79.6 Hz; 1 mark for (b) I = 5 A, P = 1000 W; 1.5 marks for (c) V_R = 200 V, V_L = V_C = 250 V + phasor reason; 1.5 marks for (d) Z ≈ 112.4 Ω, φ ≈ −69.1° (capacitive).",
            "modelAnswer": "(a) Resonant angular frequency:\nω₀ = 1 / √(LC) = 1 / √(0.1 × 40 × 10⁻⁶) = 1 / √(4 × 10⁻⁶) = 500 rad/s.\nf₀ = ω₀ / (2π) = 500 / (2π) ≈ 79.6 Hz.\n\n(b) At resonance, X_L = X_C ⇒ Z = R = 40 Ω.\nI_rms = V_rms / R = 200 / 40 = 5.0 A.\nAverage power P = I_rms² R = (5)² × 40 = 1000 W (cos φ = 1).\n\n(c) At ω₀ = 500 rad/s: X_L = 500 × 0.1 = 50 Ω; X_C = 50 Ω.\nV_R = I R = 5 × 40 = 200 V; V_L = I X_L = 5 × 50 = 250 V; V_C = I X_C = 5 × 50 = 250 V.\nAlgebraic sum differs from 200 V because voltages are added vectorially as phasors: V_L and V_C are 180° out of phase and cancel completely, leaving V = V_R = 200 V.\n\n(d) At ω = 200 rad/s:\nX_L = 200 × 0.1 = 20 Ω; X_C = 1 / (200 × 40 × 10⁻⁶) = 125 Ω.\nX_L − X_C = 20 − 125 = −105 Ω.\nZ = √[40² + (−105)²] = √(1600 + 11025) = √12625 ≈ 112.4 Ω.\ntan φ = −105 / 40 = −2.625 ⇒ φ ≈ −69.1° (current leads voltage; circuit is capacitive).",
            "id": "phy-ch07-t2-q22"
          },
          {
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "Transformer + Transmission Line Case",
            "question": "A small town with a demand of 800 kW of electric power at 220 V is situated 15 km away from an electric plant generating power at 440 V. The resistance of the two-wire transmission line carrying power is 0.5 Ω/km. The town receives power through a 4000–220 V step-down transformer at a substation.\n(a) Calculate the total resistance of the two-wire line.\n(b) Calculate the line power loss in the form of heat.\n(c) How much total power must the plant supply (assuming negligible leakage loss)?\n(d) Characterise the step-up transformer required at the generating plant (input/output voltages & turns ratio N_s/N_p).",
            "hint": "Remember the line sends power at 4000 V; compute V_drop = I R_line to find the output voltage needed at the plant!",
            "rubric": "0.5 mark for (a) R = 15 Ω; 1.5 marks for (b) I = 200 A, loss = 600 kW; 1 mark for (c) P_plant = 1400 kW; 2 marks for (d) V_drop = 3000 V ⇒ plant step-up 440 V to 7000 V, ratio ≈ 15.9:1.",
            "modelAnswer": "(a) Total wire length = 2 × 15 km = 30 km.\nTotal resistance R = 30 × 0.5 Ω/km = 15 Ω.\n\n(b) Current in transmission line (received at 4000 V):\nI = P_load / V_sub = (800 × 10³) / 4000 = 200 A.\nLine power loss: P_loss = I² R = (200)² × 15 = 600,000 W = 600 kW.\n\n(c) Total power supplied by plant:\nP_plant = P_load + P_loss = 800 kW + 600 kW = 1400 kW.\n\n(d) Voltage drop along the transmission line:\nV_drop = I R = 200 × 15 = 3000 V.\nTherefore, step-up transformer at plant must output: V_s = 4000 + 3000 = 7000 V.\nPlant step-up transformer rating: 440 V to 7000 V.\nTurns ratio: N_s / N_p = 7000 / 440 ≈ 15.9 : 1.",
            "id": "phy-ch07-t2-q23"
          }
        ]
      },
      {
        "id": "phy-ch07-t3",
        "title": "Mastery / Tough Test — Alternating Current",
        "level": 3,
        "levelLabel": "Mastery / Tough",
        "durationMins": 90,
        "totalMarks": 40,
        "sourceTag": "HOTS & Competency 2026-27",
        "questions": [
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "DC + AC Combined RMS",
            "question": "A current is given by I(t) = 3 + 4 sin(ωt) A. Its effective (rms) value is:",
            "options": [
              "7 A",
              "5 A",
              "√17 A",
              "√25/2 A"
            ],
            "answerIndex": 2,
            "rubric": "1 mark: I_rms = √(I_dc² + I₀²/2) = √(3² + 4²/2) = √(9 + 8) = √17 A.",
            "id": "phy-ch07-t3-q1"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Phase Between Two Waves",
            "question": "If V = V₀ sin(ωt + π/6) and I = I₀ cos(ωt − π/6), the phase difference between voltage and current is:",
            "options": [
              "0°",
              "30°",
              "60°",
              "90°"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: cos(ωt − π/6) = sin(ωt − π/6 + π/2) = sin(ωt + π/3) ⇒ Δφ = π/3 − π/6 = π/6 = 30° (I leads V).",
            "id": "phy-ch07-t3-q2"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Half Power Frequency",
            "question": "At what condition does the power dissipated in a series LCR circuit drop to half of its maximum (resonant) value?",
            "options": [
              "I = I_max / 2",
              "Z = 2R",
              "Z = √2 R",
              "X_L = 0"
            ],
            "answerIndex": 2,
            "rubric": "1 mark: P = I²R halves when I = I_max/√2 ⇒ Z = √2 R (i.e., |X_L − X_C| = R).",
            "id": "phy-ch07-t3-q3"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Two Identical Waves",
            "question": "In a series LCR circuit, the voltage drops across R, L, and C are V_R = 40 V, V_L = 80 V, and V_C = 50 V. The rms source voltage is:",
            "options": [
              "170 V",
              "50 V",
              "90 V",
              "√(40²+130²) V"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: V = √[40² + (80 − 50)²] = √(1600 + 900) = 50 V.",
            "id": "phy-ch07-t3-q4"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Same Reading AC/DC",
            "question": "A resistor and an unknown element X are connected in series. When connected to 100 V DC, current is 1 A. When connected to 100 V AC, current drops to 0.5 A. Element X is:",
            "options": [
              "Pure capacitor",
              "Pure resistor",
              "Pure inductor",
              "Ideal wire"
            ],
            "answerIndex": 2,
            "rubric": "1 mark: DC passes (rules out capacitor), AC drops due to extra inductive reactance X_L (rules out pure resistor).",
            "id": "phy-ch07-t3-q5"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Power Factor Correction",
            "question": "To raise the power factor of an inductive industrial load (X_L > 0) closer to 1, engineers connect a:",
            "options": [
              "Large inductor in series",
              "Suitably chosen capacitor in parallel/series",
              "Additional resistor in parallel",
              "Diode in series"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: Adding capacitive reactance cancels inductive reactance, reducing φ toward 0°.",
            "id": "phy-ch07-t3-q6"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Inductor Energy Swap",
            "question": "In a pure inductive AC circuit, how many times in ONE complete cycle of AC does the power flow reverse direction (between source and inductor)?",
            "options": [
              "Once",
              "Twice",
              "Four times",
              "Never"
            ],
            "answerIndex": 2,
            "rubric": "1 mark: P(t) = ½V₀I₀ sin(2ωt) has frequency 2f, crossing zero 4 times per cycle.",
            "id": "phy-ch07-t3-q7"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Max Energy in C vs L",
            "question": "At resonance in a series LCR circuit, if V_L = V_C, the ratio of maximum energy stored in the inductor to that in the capacitor is:",
            "options": [
              "L/C",
              "C/L",
              "1 : 1",
              "√(L/C)"
            ],
            "answerIndex": 2,
            "rubric": "1 mark: ½LI₀² / (½CV₀C²) = L / (C·X_C²) = L / [C/(ω₀²C²)] = ω₀²LC = 1!",
            "id": "phy-ch07-t3-q8"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Ideal Transformer Load",
            "question": "In an ideal step-down transformer with turns ratio N_s/N_p = 1/k (k > 1), a load resistor R connected across the secondary appears across the primary as an effective resistance of:",
            "options": [
              "R / k",
              "k R",
              "k² R",
              "R / k²"
            ],
            "answerIndex": 2,
            "rubric": "1 mark: R_p = V_p/I_p = (kV_s)/(I_s/k) = k²(V_s/I_s) = k²R.",
            "id": "phy-ch07-t3-q9"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Square Wave RMS",
            "question": "A symmetrical square wave alternates between +10 V and −10 V every half-period. Its rms value is:",
            "options": [
              "5 V",
              "7.07 V",
              "10 V",
              "0 V"
            ],
            "answerIndex": 2,
            "rubric": "1 mark: V² = 100 constantly ⇒ √(mean V²) = 10 V.",
            "id": "phy-ch07-t3-q10"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Phase Angle LCR",
            "question": "In a series LCR circuit at frequency f < f₀ (below resonant frequency), the circuit behaves predominantly as:",
            "options": [
              "Inductive (V leads I)",
              "Capacitive (I leads V)",
              "Purely resistive",
              "Open circuit"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: Below f₀, X_C = 1/(2πfC) > X_L = 2πfL ⇒ capacitive.",
            "id": "phy-ch07-t3-q11"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Wattless Power",
            "question": "In a series LCR circuit, the source reads V = 200 V and current is 5 A with power factor 0.6. The power dissipated in the resistor is:",
            "options": [
              "1000 W",
              "600 W",
              "800 W",
              "360 W"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: P = V I cos φ = 200 × 5 × 0.6 = 600 W.",
            "id": "phy-ch07-t3-q12"
          },
          {
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Zero Phase Not Only R",
            "question": "Assertion (A): If the current in an AC circuit is in phase with the applied voltage, the circuit cannot contain any inductor or capacitor.\nReason (R): In a series LCR circuit at resonance (X_L = X_C), the net phase difference is zero even though L and C are present.",
            "options": [
              "Both Assertion (A) and Reason (R) are true, and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true, but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true, but Reason (R) is false.",
              "Assertion (A) is false, but Reason (R) is true."
            ],
            "answerIndex": 3,
            "rubric": "1 mark: A is false, R is true.",
            "id": "phy-ch07-t3-q13"
          },
          {
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Capacitor RMS Current",
            "question": "Assertion (A): For a fixed AC voltage amplitude, increasing the frequency of the supply increases the rms current through a pure capacitor.\nReason (R): Capacitive reactance X_C = 1/(2πfC) decreases inversely with frequency f.",
            "options": [
              "Both Assertion (A) and Reason (R) are true, and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true, but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true, but Reason (R) is false.",
              "Assertion (A) is false, but Reason (R) is true."
            ],
            "answerIndex": 0,
            "rubric": "1 mark: Both A and R are true, and R correctly explains A.",
            "id": "phy-ch07-t3-q14"
          },
          {
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Transformer Frequency",
            "question": "Assertion (A): A step-up transformer increases both the voltage and the frequency of an alternating current.\nReason (R): The secondary emf oscillates at the exact same rate as the alternating magnetic flux generated by the primary.",
            "options": [
              "Both Assertion (A) and Reason (R) are true, and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true, but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true, but Reason (R) is false.",
              "Assertion (A) is false, but Reason (R) is true."
            ],
            "answerIndex": 3,
            "rubric": "1 mark: A is false (frequency stays unchanged), R is true.",
            "id": "phy-ch07-t3-q15"
          },
          {
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "AC/DC Combination Problem",
            "question": "An inductor L and resistor R = 100 Ω are connected in series. When connected to a 12 V DC battery, a current of 0.12 A flows. When connected to a 12 V, 50 Hz AC source, the current falls to 0.06 A. Find the self-inductance L of the inductor.",
            "hint": "On AC, Z = V/I = 200 Ω; find X_L = √(Z² − R²).",
            "rubric": "1 mark for Z = 200 Ω and X_L = 100√3 Ω; 1 mark for L ≈ 0.551 H.",
            "modelAnswer": "DC check: R = 12 / 0.12 = 100 Ω (coil has negligible internal resistance).\nOn AC: Z = V_rms / I_rms = 12 / 0.06 = 200 Ω.\nX_L = √(Z² − R²) = √(200² − 100²) = √30000 = 100√3 ≈ 173.2 Ω.\nL = X_L / (2πf) = 173.2 / (100π) ≈ 0.551 H.",
            "id": "phy-ch07-t3-q16"
          },
          {
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Impedance Matching Transformer",
            "question": "An audio amplifier expects a load of 1000 Ω, while the loudspeaker has a voice-coil resistance of 10 Ω. Calculate the turns ratio (N_p / N_s) of an ideal step-down transformer needed for impedance matching.",
            "hint": "Use R_p / R_s = (N_p / N_s)².",
            "rubric": "1 mark for formula R_p/R_s = (N_p/N_s)²; 1 mark for N_p/N_s = 10 : 1.",
            "modelAnswer": "For an ideal transformer: V_p / V_s = N_p / N_s and I_s / I_p = N_p / N_s.\nEffective primary impedance: R_p = V_p / I_p = (N_p / N_s)² (V_s / I_s) = (N_p / N_s)² R_s.\nTherefore: (N_p / N_s)² = R_p / R_s = 1000 / 10 = 100.\nTaking square root: N_p / N_s = 10 : 1.",
            "id": "phy-ch07-t3-q17"
          },
          {
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "RMS of Composite Wave",
            "question": "Calculate the rms value of an alternating current given by I(t) = (6 + 8 sin ωt) A. Also calculate the average power it dissipates in a 5 Ω resistor.",
            "hint": "Remember cross-term 2(6)(8 sin ωt) averages to zero over a full cycle!",
            "rubric": "1 mark for I_rms = √68 ≈ 8.25 A; 1 mark for P = I_rms² R = 340 W.",
            "modelAnswer": "I²(t) = 36 + 96 sin(ωt) + 64 sin²(ωt).\nOver one full cycle: average of sin(ωt) = 0, average of sin²(ωt) = 1/2.\nMean square current: I_rms² = 36 + 0 + 64(1/2) = 36 + 32 = 68 A².\nI_rms = √68 ≈ 8.25 A.\nAverage power in 5 Ω resistor: P = I_rms² R = 68 × 5 = 340 W.",
            "id": "phy-ch07-t3-q18"
          },
          {
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Average Power Derivation (General LCR)",
            "question": "Derive the expression for average power P_avg = V_rms I_rms cos φ consumed over one complete cycle in a general series LCR AC circuit where V = V₀ sin(ωt) and I = I₀ sin(ωt − φ).",
            "hint": "Expand sin(ωt − φ) and use full-cycle averages of sin²(ωt) and sin(ωt)cos(ωt).",
            "rubric": "1 mark for instantaneous power P(t) = V₀I₀ sin(ωt)sin(ωt−φ); 1.5 marks for expansion & averaging; 0.5 mark for final V_rms I_rms cos φ.",
            "modelAnswer": "Instantaneous power: P(t) = V(t) I(t) = V₀ I₀ sin(ωt) sin(ωt − φ).\nUsing identity sin A sin B = ½[cos(A − B) − cos(A + B)]:\nP(t) = ½ V₀ I₀ [cos φ − cos(2ωt − φ)].\nAverage over one complete cycle T:\n- cos φ is constant.\n- Average of cos(2ωt − φ) over a full cycle is zero.\nTherefore:\nP_avg = ½ V₀ I₀ cos φ = (V₀/√2)(I₀/√2) cos φ = V_rms I_rms cos φ.",
            "id": "phy-ch07-t3-q19"
          },
          {
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Two Elements Identification",
            "question": "Two unknown circuit elements X and Y are placed individually across a 220 V, 50 Hz AC source, each drawing 0.25 A. For X, current is in phase with voltage; for Y, current lags voltage by π/2.\n(i) Identify elements X and Y.\n(ii) When X and Y are connected in series across the same 220 V, 50 Hz source, calculate the resulting current and phase angle.",
            "hint": "Find R = X_L = 220/0.25 = 880 Ω, then compute Z = √(R² + X_L²).",
            "rubric": "1 mark for X = resistor (880 Ω), Y = inductor (X_L = 880 Ω); 1 mark for Z = 880√2 Ω and I ≈ 0.177 A; 1 mark for φ = 45° (lag).",
            "modelAnswer": "(i) Element X (in phase): Pure resistor of resistance R = V / I = 220 / 0.25 = 880 Ω.\nElement Y (current lags by π/2): Pure inductor of reactance X_L = V / I = 220 / 0.25 = 880 Ω (L = 880/100π ≈ 2.80 H).\n\n(ii) In series across 220 V, 50 Hz:\nZ = √(R² + X_L²) = √(880² + 880²) = 880√2 ≈ 1244.5 Ω.\nCurrent: I = V / Z = 220 / (880√2) = 1 / (4√2) ≈ 0.177 A.\ntan φ = X_L / R = 880 / 880 = 1 ⇒ φ = 45° (current lags voltage by 45°).",
            "id": "phy-ch07-t3-q20"
          },
          {
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Resonance & Parallel Capacitor Correction",
            "question": "An industrial coil of resistance 12 Ω and inductance 0.16/π H is connected to a 200 V, 50 Hz AC supply. Calculate: (i) current and power consumed by the coil, and (ii) the capacitance C needed in SERIES to bring the circuit to unity power factor (cos φ = 1), along with the new power consumed.",
            "hint": "Compute X_L = 2π(50)(0.16/π) = 16 Ω; for cos φ = 1 set X_C = X_L.",
            "rubric": "1.5 marks for (i) X_L = 16 Ω, Z = 20 Ω, I = 10 A, P = 1200 W; 1.5 marks for (ii) C ≈ 198.9 μF, P_new ≈ 3333 W.",
            "modelAnswer": "Given: R = 12 Ω, L = 0.16/π H, f = 50 Hz, V = 200 V.\n(i) X_L = 2πfL = 100π × (0.16/π) = 16 Ω.\nZ = √(12² + 16²) = 20 Ω.\nCurrent I = V / Z = 200 / 20 = 10 A.\nPower consumed: P = I²R = (10)² × 12 = 1200 W (cos φ = 12/20 = 0.6).\n\n(ii) For unity power factor (resonance), X_C = X_L = 16 Ω:\nC = 1 / (2πf X_C) = 1 / (100π × 16) ≈ 1.989 × 10⁻⁴ F = 198.9 μF.\nNew impedance Z' = R = 12 Ω ⇒ I' = 200/12 = 16.67 A.\nNew power consumed: P' = V²/R = 40000/12 ≈ 3333.3 W.",
            "id": "phy-ch07-t3-q21"
          },
          {
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "Complex LCR Power & Wattless Current",
            "question": "A series LCR circuit containing R = 80 Ω, L = 5.0 H, and C = 80 μF is connected to a variable-frequency 230 V AC source.\n(a) Determine the angular frequency ω₀ that drives the circuit in resonance.\n(b) Obtain the impedance Z and the rms current amplitude (and peak current I₀) at resonance.\n(c) Calculate the rms potential drops across R, L, and C at resonance.\n(d) Explain why power delivered at resonance is purely active power, and determine the average power dissipated over one cycle.\n(e) If L is replaced by a coil of resistance 20 Ω and same inductance 5.0 H, find the new resonant current and power.",
            "hint": "Check R_total = 80 + 20 = 100 Ω in part (e); ω₀ stays unchanged!",
            "rubric": "1 mark for (a) ω₀ = 50 rad/s; 1 mark for (b) Z = 80 Ω, I_rms = 2.875 A, I₀ ≈ 4.07 A; 1 mark for (c) V_R = 230 V, V_L = V_C = 718.75 V; 1 mark for (d) P = 661.25 W; 1 mark for (e) I_new = 2.3 A, P_new = 529 W.",
            "modelAnswer": "(a) ω₀ = 1 / √(LC) = 1 / √(5.0 × 80 × 10⁻⁶) = 1 / √(4 × 10⁻⁴) = 1 / 0.02 = 50 rad/s.\n\n(b) At resonance, X_L = X_C ⇒ Z = R = 80 Ω.\nI_rms = V_rms / R = 230 / 80 = 2.875 A.\nPeak current: I₀ = √2 × 2.875 ≈ 4.07 A.\n\n(c) At ω₀ = 50 rad/s: X_L = 50 × 5.0 = 250 Ω; X_C = 1/(50 × 80 × 10⁻⁶) = 250 Ω.\nV_R = I_rms × R = 2.875 × 80 = 230 V.\nV_L = V_C = I_rms × 250 = 2.875 × 250 = 718.75 V.\n\n(d) At resonance φ = 0°, so cos φ = 1 (wattless component I_rms sin φ = 0). All current delivers true active power.\nP_avg = V_rms I_rms = 230 × 2.875 = 661.25 W.\n\n(e) Adding coil resistance 20 Ω does not alter ω₀ (depends only on L and C).\nNew total resistance R' = 80 + 20 = 100 Ω.\nNew current I_new = 230 / 100 = 2.30 A.\nNew power P_new = V_rms I_new = 230 × 2.30 = 529 W.",
            "id": "phy-ch07-t3-q22"
          },
          {
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "Case-Based: Radio Tuning & Practical Transformer",
            "question": "Read carefully: A student tunes an AM radio receiver whose series LCR input circuit has a fixed inductance L = 200 μH and a variable tuning capacitor C. She wants to tune across the AM broadcast band from 800 kHz to 1200 kHz.\n(a) Explain the physical role of electrical resonance in selecting a single radio station out of many simultaneous broadcasts.\n(b) Calculate the range of capacitance C required to tune smoothly from 800 kHz to 1200 kHz.\n(c) A practical step-down adapter transformer plugged into 220 V AC outputs 12 V AC at 2.0 A to power the radio. If its efficiency is 80%, calculate the primary current drawn from the mains and the power lost as heat inside the adapter.",
            "hint": "Use C = 1/(4π²f₀²L) for (b), noting highest frequency gives smallest C!",
            "rubric": "1 mark for (a); 2 marks for (b) C ≈ 88 pF to 198 pF; 2 marks for (c) P_out = 24 W, P_in = 30 W, I_p ≈ 0.136 A, P_loss = 6 W.",
            "modelAnswer": "(a) Many radio waves induce small currents at different frequencies simultaneously in the antenna. By tuning C so that the circuit's resonant frequency f₀ = 1/[2π√(LC)] matches the desired station's frequency, impedance drops to its minimum (R), amplifying that station's signal sharply while rejecting off-resonant frequencies.\n\n(b) From f₀ = 1/[2π√(LC)] ⇒ C = 1 / (4π² f₀² L):\n- At f₁ = 1200 kHz = 1.2 × 10⁶ Hz:\nC_min = 1 / [4π² × (1.2 × 10⁶)² × 200 × 10⁻⁶] = 1 / (1.137 × 10¹⁰) ≈ 8.80 × 10⁻¹¹ F ≈ 88.0 pF.\n- At f₂ = 800 kHz = 8.0 × 10⁵ Hz:\nC_max = 1 / [4π² × (8.0 × 10⁵)² × 200 × 10⁻⁶] = 1 / (5.053 × 10⁹) ≈ 1.98 × 10⁻¹⁰ F ≈ 198 pF.\nRequired variable capacitor range: 88 pF to 198 pF.\n\n(c) Output power: P_out = V_s I_s = 12 × 2.0 = 24 W.\nEfficiency η = P_out / P_in = 0.80 ⇒ P_in = 24 / 0.80 = 30 W.\nPrimary current: I_p = P_in / V_p = 30 / 220 ≈ 0.136 A.\nPower lost as heat: P_loss = P_in − P_out = 30 − 24 = 6.0 W.",
            "id": "phy-ch07-t3-q23"
          }
        ]
      }
    ]
  },
  {
    "id": "phy-ch08",
    "number": 8,
    "title": "Electromagnetic Waves",
    "unit": "Unit V: EM Waves",
    "book": "NCERT Part I",
    "weightage": 3,
    "keyTopics": [
      "Displacement current & Ampere-Maxwell law (basic idea)",
      "Characteristics & transverse nature of EM waves",
      "Speed of light (c = 1/√(μ₀ε₀)) & E₀/B₀ = c",
      "EM spectrum: wavelength/frequency, production & uses"
    ],
    "deletedTopics": [
      "Detailed mathematical displacement current derivations in dielectrics",
      "Communication Systems (entire old Ch 15 removed)"
    ],
    "tests": [
      {
        "id": "phy-ch08-t1",
        "title": "Foundation Test — Electromagnetic Waves",
        "level": 1,
        "levelLabel": "Foundation",
        "durationMins": 60,
        "totalMarks": 40,
        "sourceTag": "NCERT Direct & Core (2026-27)",
        "questions": [
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Displacement Current",
            "question": "Displacement current arises whenever there is a:",
            "options": [
              "Steady DC current in a wire",
              "Time-varying electric flux",
              "Static electric charge",
              "Steady magnetic field"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: I_d = ε₀ (dΦ_E / dt).",
            "id": "phy-ch08-t1-q1"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Speed of Light",
            "question": "The speed of electromagnetic waves in free space (vacuum) is given by:",
            "options": [
              "√(μ₀ε₀)",
              "1 / √(μ₀ε₀)",
              "μ₀ / ε₀",
              "1 / (μ₀ε₀)"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: c = 1 / √(μ₀ε₀) ≈ 3 × 10⁸ m/s.",
            "id": "phy-ch08-t1-q2"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Transverse Nature",
            "question": "In an electromagnetic wave propagating along the +z axis, the electric field E and magnetic field B are:",
            "options": [
              "Both parallel to z-axis",
              "Mutually perpendicular to each other and both perpendicular to z-axis",
              "Parallel to each other and perpendicular to z-axis",
              "Inclined at 45° to each other"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: EM waves are transverse with E ⊥ B ⊥ direction of propagation.",
            "id": "phy-ch08-t1-q3"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "E and B Ratio",
            "question": "In an electromagnetic wave in vacuum, the ratio of electric field amplitude E₀ to magnetic field amplitude B₀ equals:",
            "options": [
              "1 / c",
              "c",
              "c²",
              "√c"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: E₀ / B₀ = c.",
            "id": "phy-ch08-t1-q4"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Shortest Wavelength",
            "question": "Which of the following regions of the electromagnetic spectrum has the SHORTEST wavelength (and highest frequency)?",
            "options": [
              "X-rays",
              "Ultraviolet rays",
              "Gamma rays",
              "Microwaves"
            ],
            "answerIndex": 2,
            "rubric": "1 mark: Gamma rays have λ < 10⁻¹² m (shortest λ, highest ν).",
            "id": "phy-ch08-t1-q5"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Longest Wavelength",
            "question": "Which electromagnetic waves have the LONGEST wavelength?",
            "options": [
              "Infrared rays",
              "Radio waves",
              "Microwaves",
              "Visible light"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: Radio waves have λ > 0.1 m (longest λ).",
            "id": "phy-ch08-t1-q6"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Thermal Radiation",
            "question": "Which electromagnetic waves are also known as 'heat waves' and are used in remote controls?",
            "options": [
              "Ultraviolet",
              "Infrared",
              "Microwaves",
              "Gamma rays"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: Infrared waves heat materials by exciting molecular vibrations.",
            "id": "phy-ch08-t1-q7"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Radar & Oven",
            "question": "Which part of the EM spectrum is used in RADAR systems and microwave ovens?",
            "options": [
              "Radio waves",
              "Infrared",
              "Microwaves",
              "X-rays"
            ],
            "answerIndex": 2,
            "rubric": "1 mark: Microwaves (mm to cm range) suit RADAR and water-molecule heating.",
            "id": "phy-ch08-t1-q8"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Ozone Layer",
            "question": "The Earth's ozone layer primarily absorbs harmful:",
            "options": [
              "Infrared waves",
              "Radio waves",
              "Ultraviolet (UV) radiations",
              "Visible light"
            ],
            "answerIndex": 2,
            "rubric": "1 mark: Ozone shields living organisms from solar UV radiation.",
            "id": "phy-ch08-t1-q9"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Gamma Ray Production",
            "question": "Gamma rays are produced mainly by:",
            "options": [
              "Vibrating atoms/molecules",
              "Rapidly decelerating electrons hitting metal target",
              "Radioactive decay of atomic nuclei",
              "LC oscillating circuits"
            ],
            "answerIndex": 2,
            "rubric": "1 mark: Gamma rays originate from nuclear transitions / decays.",
            "id": "phy-ch08-t1-q10"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Visible Spectrum",
            "question": "The approximate wavelength range of visible light is:",
            "options": [
              "1 nm to 400 nm",
              "400 nm to 700 nm",
              "700 nm to 1 mm",
              "1 mm to 1 m"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: Visible spectrum runs from ~400 nm (violet) to ~700 nm (red).",
            "id": "phy-ch08-t1-q11"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Momentum of EM Wave",
            "question": "An electromagnetic wave carries energy U and travels in vacuum at speed c. The linear momentum transferred upon complete absorption by a surface is:",
            "options": [
              "U / c",
              "2U / c",
              "U · c",
              "Zero"
            ],
            "answerIndex": 0,
            "rubric": "1 mark: p = U/c for complete absorption (2U/c for complete reflection).",
            "id": "phy-ch08-t1-q12"
          },
          {
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "EM Waves Need No Medium",
            "question": "Assertion (A): Electromagnetic waves can travel through empty space (vacuum) from the Sun to the Earth.\nReason (R): EM waves consist of self-sustaining oscillating electric and magnetic fields that regenerate each other without needing material particles.",
            "options": [
              "Both Assertion (A) and Reason (R) are true, and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true, but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true, but Reason (R) is false.",
              "Assertion (A) is false, but Reason (R) is true."
            ],
            "answerIndex": 0,
            "rubric": "1 mark: Both A and R are true, and R correctly explains A.",
            "id": "phy-ch08-t1-q13"
          },
          {
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Charge Acceleration",
            "question": "Assertion (A): A charge moving with constant velocity in vacuum emits electromagnetic waves.\nReason (R): Electromagnetic waves are generated only by accelerating electric charges.",
            "options": [
              "Both Assertion (A) and Reason (R) are true, and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true, but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true, but Reason (R) is false.",
              "Assertion (A) is false, but Reason (R) is true."
            ],
            "answerIndex": 3,
            "rubric": "1 mark: A is false (constant velocity gives no radiation), R is true.",
            "id": "phy-ch08-t1-q14"
          },
          {
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Phase of E and B",
            "question": "Assertion (A): In a plane electromagnetic wave, the electric and magnetic fields oscillate strictly in phase with each other.\nReason (R): Both E and B reach their maximum values and zero values at the exact same positions and instants.",
            "options": [
              "Both Assertion (A) and Reason (R) are true, and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true, but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true, but Reason (R) is false.",
              "Assertion (A) is false, but Reason (R) is true."
            ],
            "answerIndex": 0,
            "rubric": "1 mark: Both A and R are true, and R correctly explains A.",
            "id": "phy-ch08-t1-q15"
          },
          {
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Displacement Current Formula",
            "question": "Write the expression for Maxwell's displacement current I_d. Name the physical flaw in Ampere's original circuital law that Maxwell resolved by introducing I_d.",
            "hint": "Mention charging of a parallel plate capacitor and consistency of loop rule.",
            "rubric": "1 mark for I_d = ε₀ dΦ_E/dt and Ampere-Maxwell equation; 1 mark for capacitor gap inconsistency.",
            "modelAnswer": "Displacement current: I_d = ε₀ (dΦ_E / dt).\nAmpere-Maxwell law: ∮ B · dl = μ₀ (I_c + ε₀ dΦ_E/dt).\nFlaw resolved: For a charging parallel plate capacitor, a surface passing outside the gap cuts conduction current I_c, whereas a surface curving between the plates cuts zero conduction current—giving contradictory magnetic fields. Adding I_d = I_c restores continuity.",
            "id": "phy-ch08-t1-q16"
          },
          {
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Wave Speed & Amplitude Numerical",
            "question": "In a plane electromagnetic wave propagating in vacuum, the oscillating electric field has amplitude E₀ = 60 V/m and frequency 30 MHz. Calculate: (i) the amplitude of the oscillating magnetic field B₀, and (ii) the wavelength λ of the wave.",
            "hint": "Use B₀ = E₀/c and λ = c/ν.",
            "rubric": "1 mark for B₀ = 2 × 10⁻⁷ T; 1 mark for λ = 10 m.",
            "modelAnswer": "Given: E₀ = 60 V/m, ν = 30 MHz = 3 × 10⁷ Hz, c = 3 × 10⁸ m/s.\n(i) B₀ = E₀ / c = 60 / (3 × 10⁸) = 2.0 × 10⁻⁷ T.\n(ii) λ = c / ν = (3 × 10⁸) / (3 × 10⁷) = 10 m.",
            "id": "phy-ch08-t1-q17"
          },
          {
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "EM Wave Direction Rule",
            "question": "The direction of propagation of an EM wave is along the vector (E × B). If E points along +ĵ (y-axis) and the wave travels along +k̂ (z-axis), along which direction does the magnetic field B point?",
            "hint": "Check right-handed cross product: ĵ × B̂ = k̂.",
            "rubric": "1 mark for stating propagation ∥ E × B; 1 mark for B pointing along −î (−x-axis).",
            "modelAnswer": "Direction of propagation is given by E × B:\nĵ × B̂ = k̂.\nIn a right-handed coordinate system, ĵ × î = −k̂, so ĵ × (−î) = +k̂.\nTherefore, the magnetic field B points along −î (the negative x-axis).",
            "id": "phy-ch08-t1-q18"
          },
          {
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "EM Spectrum Table",
            "question": "Arrange the following EM waves in increasing order of wavelength: X-rays, Microwaves, Gamma rays, Infrared rays, Ultraviolet rays, Radio waves. Give ONE production method and ONE major application each for: (i) X-rays, (ii) Infrared rays, and (iii) Microwaves.",
            "hint": "Order: γ < X < UV < IR < Micro < Radio.",
            "rubric": "1.5 marks for exact order; 1.5 marks for production + use of the three waves.",
            "modelAnswer": "Increasing order of wavelength:\nGamma rays < X-rays < Ultraviolet rays < Infrared rays < Microwaves < Radio waves.\n\n(i) X-rays:\n- Production: Fast-moving electrons striking a heavy metal target (like tungsten) in an X-ray tube.\n- Use: Medical radiography / diagnosing bone fractures and airport baggage scanning.\n\n(ii) Infrared rays:\n- Production: Hot bodies and vibrating atoms/molecules.\n- Use: TV remote controls, thermal imaging/night vision, physiotherapy.\n\n(iii) Microwaves:\n- Production: Special vacuum tubes (klystrons, magnetrons, Gunn diodes).\n- Use: RADAR speed/aircraft detection and microwave ovens.",
            "id": "phy-ch08-t1-q19"
          },
          {
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Properties of EM Waves",
            "question": "State any six important characteristic properties of electromagnetic waves in vacuum.",
            "hint": "Cover speed, medium, transverse nature, E/B ratio, energy/momentum, and electrical neutrality.",
            "rubric": "0.5 mark for each distinct accurate property (total 3 marks).",
            "modelAnswer": "Six properties of electromagnetic waves:\n1. Generated by accelerating electric charges.\n2. Transverse in nature: E ⊥ B ⊥ direction of wave propagation (E × B).\n3. Travel in vacuum at constant speed c = 1/√(μ₀ε₀) ≈ 3 × 10⁸ m/s; require no material medium.\n4. E and B oscillate in the same phase with amplitude ratio E₀ / B₀ = c.\n5. Carry energy (split equally between electric and magnetic fields) and linear momentum (p = U/c).\n6. Electrically neutral — undeflected by external electric or magnetic fields.",
            "id": "phy-ch08-t1-q20"
          },
          {
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Wave Equation Reading",
            "question": "The magnetic field in a plane electromagnetic wave is given by:\nB_y = 2 × 10⁻⁷ sin(0.5 × 10³ x + 1.5 × 10¹¹ t) T.\nCalculate: (i) the wavelength λ, (ii) the frequency ν, and (iii) write the corresponding expression for the electric field E.",
            "hint": "Compare with B_y = B₀ sin(kx + ωt); note '+' sign means propagation along −x!",
            "rubric": "1 mark for λ ≈ 1.26 cm; 1 mark for ν ≈ 23.9 GHz; 1 mark for E_z = 60 sin(...) V/m (with correct direction!).",
            "modelAnswer": "Comparing with B_y = B₀ sin(kx + ωt): B₀ = 2 × 10⁻⁷ T, k = 0.5 × 10³ m⁻¹, ω = 1.5 × 10¹¹ rad/s.\n(i) Wavelength: λ = 2π / k = 2π / 500 ≈ 0.01257 m ≈ 1.26 cm.\n(ii) Frequency: ν = ω / (2π) = (1.5 × 10¹¹) / (2π) ≈ 2.39 × 10¹⁰ Hz = 23.9 GHz.\n(iii) Electric field amplitude: E₀ = c B₀ = (3 × 10⁸)(2 × 10⁻⁷) = 60 V/m.\nPropagation is along −î (since sign inside sine is +). Since Ê × ĵ = −î ⇒ Ê = +k̂ (+z direction).\nTherefore: E_z = 60 sin(0.5 × 10³ x + 1.5 × 10¹¹ t) V/m.",
            "id": "phy-ch08-t1-q21"
          },
          {
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "Comprehensive EM Wave Characteristics & Uses",
            "question": "Answer the following questions covering the electromagnetic spectrum and Maxwell's theory:\n(a) Identify the EM waves corresponding to these applications: (i) killing germs in water purifiers, (ii) cancer radiotherapy, (iii) satellite mobile communication, (iv) keeping the Earth warm (greenhouse effect), (v) detecting forged currency notes.\n(b) Explain briefly how a parallel plate capacitor being charged by an AC source carries both conduction current (in connecting wires) and displacement current (between the plates), showing that I_c = I_d.\n(c) Calculate the displacement current inside a parallel plate capacitor of capacitance 10 μF across which voltage changes at a rate of 500 V/s.",
            "hint": "Use I_d = ε₀ d(EA)/dt = C (dV/dt).",
            "rubric": "2.5 marks for (a) (0.5 each); 1.5 marks for (b) proving I_d = I_c; 1 mark for (c) I_d = 5 mA.",
            "modelAnswer": "(a) Identification:\n(i) Killing germs in water purifiers: Ultraviolet (UV) rays.\n(ii) Cancer radiotherapy: Gamma rays (or high-energy X-rays).\n(iii) Satellite mobile communication: Microwaves / Radio waves.\n(iv) Greenhouse effect warming Earth: Infrared (IR) rays.\n(v) Detecting forged currency notes: Ultraviolet (UV) rays.\n\n(b) In wires outside the capacitor, charge flows at rate I_c = dQ/dt.\nBetween the plates, electric field E = σ/ε₀ = Q/(ε₀A) ⇒ electric flux Φ_E = EA = Q/ε₀.\nDisplacement current: I_d = ε₀ (dΦ_E/dt) = ε₀ · d(Q/ε₀)/dt = dQ/dt = I_c.\nThus displacement current inside the gap exactly equals conduction current in the external wires, maintaining current continuity.\n\n(c) Since Q = CV: I_d = dQ/dt = C (dV/dt) = (10 × 10⁻⁶) × 500 = 5 × 10⁻³ A = 5 mA.",
            "id": "phy-ch08-t1-q22"
          },
          {
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "Charging Capacitor & Energy Density Problem",
            "question": "(a) Write the expressions for electric energy density u_E and magnetic energy density u_B in an electromagnetic wave in vacuum, and prove that their average values are equal (u_E = u_B).\n(b) Suppose the electric field amplitude of an EM wave in vacuum is E₀ = 120 N/C and its frequency is 50.0 MHz. Calculate:\n(i) B₀, ω, k, and λ,\n(ii) average total energy density of the EM wave (ε₀ = 8.854 × 10⁻¹² F/m).",
            "hint": "Use E₀/B₀ = c and c² = 1/(μ₀ε₀) to prove u_E = u_B; total average density u = ½ε₀E₀².",
            "rubric": "2 marks for (a) proof; 2 marks for (b)(i) B₀ = 400 nT, ω = 3.14 × 10⁸ rad/s, k = 1.05 rad/m, λ = 6.0 m; 1 mark for (b)(ii) u ≈ 6.37 × 10⁻⁸ J/m³.",
            "modelAnswer": "(a) Electric energy density: u_E = ½ε₀E² (average over cycle = ¼ε₀E₀²).\nMagnetic energy density: u_B = B² / (2μ₀) (average over cycle = B₀² / (4μ₀)).\nUsing B₀ = E₀ / c and c² = 1 / (μ₀ε₀):\n(u_B)_avg = [E₀² / c²] / (4μ₀) = [E₀² μ₀ε₀] / (4μ₀) = ¼ε₀E₀² = (u_E)_avg.\nHence energy is shared equally between electric and magnetic fields.\nTotal average energy density: u_avg = (u_E)_avg + (u_B)_avg = ½ε₀E₀².\n\n(b)(i) B₀ = E₀ / c = 120 / (3 × 10⁸) = 4.0 × 10⁻⁷ T = 400 nT.\nω = 2πν = 2π × 50 × 10⁶ ≈ 3.14 × 10⁸ rad/s.\nk = ω / c = (3.14 × 10⁸) / (3 × 10⁸) ≈ 1.05 rad/m.\nλ = c / ν = (3 × 10⁸) / (50 × 10⁶) = 6.0 m.\n\n(ii) Total average energy density:\nu_avg = ½ ε₀ E₀² = ½ (8.854 × 10⁻¹²)(120)² ≈ 6.37 × 10⁻⁸ J/m³.",
            "id": "phy-ch08-t1-q23"
          }
        ]
      },
      {
        "id": "phy-ch08-t2",
        "title": "Board Standard Test — Electromagnetic Waves",
        "level": 2,
        "levelLabel": "Board Standard",
        "durationMins": 75,
        "totalMarks": 40,
        "sourceTag": "Exemplar & Sample Paper 2026-27",
        "questions": [
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Radiation Pressure",
            "question": "If light of intensity I is completely REFLECTED normally by a mirror, the radiation pressure exerted on the mirror is:",
            "options": [
              "I / c",
              "2I / c",
              "I / (2c)",
              "I · c"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: Momentum reverses from +p to −p, giving Δp = 2p ⇒ P = 2I/c.",
            "id": "phy-ch08-t2-q1"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Displacement Current Inside Capacitor",
            "question": "A parallel plate capacitor is charged at a steady rate by a 2 A DC current. The displacement current between its plates is:",
            "options": [
              "0 A",
              "1 A",
              "2 A",
              "4 A"
            ],
            "answerIndex": 2,
            "rubric": "1 mark: Continuity gives I_d = I_c = 2 A.",
            "id": "phy-ch08-t2-q2"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Infrared Source",
            "question": "Which of the following is NOT used for medical diagnosis/treatment?",
            "options": [
              "X-rays for bone fractures",
              "Gamma rays for cancer therapy",
              "Infrared lamps for muscle pain relief",
              "Radio waves for killing germs"
            ],
            "answerIndex": 3,
            "rubric": "1 mark: UV rays (not radio waves) kill germs in water/medical sterilization.",
            "id": "phy-ch08-t2-q3"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Speed in Medium",
            "question": "The speed of an electromagnetic wave in a non-magnetic dielectric medium of dielectric constant K (relative permittivity ε_r) is:",
            "options": [
              "c · √K",
              "c / √K",
              "c / K",
              "c · K"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: v = 1/√(μ₀ε₀K) = c/√K.",
            "id": "phy-ch08-t2-q4"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Microwaves Heating",
            "question": "Microwave ovens cook food rapidly because the microwave frequency matches the resonant frequency of:",
            "options": [
              "Free electrons",
              "Water molecules",
              "Atomic nuclei",
              "Nitrogen molecules"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: Resonant rotational excitation of polar water molecules transfers energy efficiently as heat.",
            "id": "phy-ch08-t2-q5"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Ratio E/B in Medium",
            "question": "In a medium of refractive index n = 1.5 (non-magnetic), the ratio E₀ / B₀ of an EM wave equals:",
            "options": [
              "3 × 10⁸ m/s",
              "2 × 10⁸ m/s",
              "4.5 × 10⁸ m/s",
              "1.5 × 10⁸ m/s"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: E₀/B₀ = v = c/n = (3 × 10⁸)/1.5 = 2 × 10⁸ m/s.",
            "id": "phy-ch08-t2-q6"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Welders Goggles",
            "question": "Welders wear special glass goggles to protect their eyes from:",
            "options": [
              "Infrared rays only",
              "Ultraviolet radiations",
              "Gamma rays",
              "X-rays"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: Welding arcs emit intense harmful UV rays.",
            "id": "phy-ch08-t2-q7"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "TV Remote",
            "question": "Remote control switches of household TVs and ACs typically operate using:",
            "options": [
              "Microwaves",
              "Infrared waves",
              "UV waves",
              "X-rays"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: Infrared LEDs are standard in household remotes.",
            "id": "phy-ch08-t2-q8"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Amplitude of B",
            "question": "If the maximum electric field in an EM wave is 300 V/m, the maximum magnetic field is:",
            "options": [
              "10⁻⁶ T",
              "10⁻⁷ T",
              "9 × 10¹⁰ T",
              "3 × 10⁻⁶ T"
            ],
            "answerIndex": 0,
            "rubric": "1 mark: B₀ = E₀/c = 300 / (3 × 10⁸) = 10⁻⁶ T.",
            "id": "phy-ch08-t2-q9"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Greenhouse Effect",
            "question": "The greenhouse effect that keeps Earth's average surface temperature warm is primarily due to reflection/trapping of:",
            "options": [
              "Visible light",
              "Infrared radiation",
              "Ultraviolet rays",
              "X-rays"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: Atmospheric CO₂ and water vapour trap outgoing thermal infrared rays.",
            "id": "phy-ch08-t2-q10"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Dimension of √(μ₀ε₀)",
            "question": "The dimensional formula of 1/√(μ₀ε₀) is the same as that of:",
            "options": [
              "Acceleration",
              "Velocity",
              "Frequency",
              "Momentum"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: c = 1/√(μ₀ε₀) has dimensions of velocity [LT⁻¹].",
            "id": "phy-ch08-t2-q11"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "EM Wave Direction",
            "question": "If an EM wave travels along +x and its magnetic field points along +y at a given instant, its electric field points along:",
            "options": [
              "+z",
              "−z",
              "+y",
              "−x"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: Ê × ĵ = î ⇒ (−k̂) × ĵ = î! So E points along −z.",
            "id": "phy-ch08-t2-q12"
          },
          {
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "X-Ray Penetration",
            "question": "Assertion (A): X-rays can pass easily through soft human tissue but are strongly absorbed by bones.\nReason (R): Bones contain heavier elements (like calcium) with higher atomic numbers than soft tissue.",
            "options": [
              "Both Assertion (A) and Reason (R) are true, and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true, but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true, but Reason (R) is false.",
              "Assertion (A) is false, but Reason (R) is true."
            ],
            "answerIndex": 0,
            "rubric": "1 mark: Both A and R are true, and R correctly explains A.",
            "id": "phy-ch08-t2-q13"
          },
          {
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Infrared Fog Penetration",
            "question": "Assertion (A): Infrared photographs are preferred over visible-light photographs when imaging through mist or fog.\nReason (R): Infrared waves have longer wavelengths than visible light and scatter much less from tiny fog droplets.",
            "options": [
              "Both Assertion (A) and Reason (R) are true, and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true, but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true, but Reason (R) is false.",
              "Assertion (A) is false, but Reason (R) is true."
            ],
            "answerIndex": 0,
            "rubric": "1 mark: Both A and R are true, and R correctly explains A.",
            "id": "phy-ch08-t2-q14"
          },
          {
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Displacement Current Heating",
            "question": "Assertion (A): Displacement current between capacitor plates causes ohmic I²R heating inside a vacuum gap.\nReason (R): Displacement current arises from a time-varying electric field, not from actual motion of charge carriers.",
            "options": [
              "Both Assertion (A) and Reason (R) are true, and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true, but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true, but Reason (R) is false.",
              "Assertion (A) is false, but Reason (R) is true."
            ],
            "answerIndex": 3,
            "rubric": "1 mark: A is false (no free electrons in vacuum to dissipate I²R), R is true.",
            "id": "phy-ch08-t2-q15"
          },
          {
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Refractive Index & Wavelength",
            "question": "A light wave of frequency 5 × 10¹⁴ Hz enters from vacuum into glass of refractive index 1.5. Calculate its wavelength in: (i) vacuum, and (ii) glass. Does its frequency change?",
            "hint": "Use λ_vac = c/ν and λ_glass = λ_vac / n.",
            "rubric": "1 mark for λ_vac = 600 nm; 1 mark for λ_glass = 400 nm and frequency unchanged.",
            "modelAnswer": "Given: ν = 5 × 10¹⁴ Hz, n = 1.5.\n(i) λ_vac = c / ν = (3 × 10⁸) / (5 × 10¹⁴) = 6 × 10⁻⁷ m = 600 nm.\n(ii) λ_glass = λ_vac / n = 600 / 1.5 = 400 nm.\nFrequency depends only on the source, so it remains unchanged (5 × 10¹⁴ Hz).",
            "id": "phy-ch08-t2-q16"
          },
          {
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Capacitor Charging I_d",
            "question": "A parallel plate capacitor with circular plates of radius 0.1 m and plate separation 2 mm is charged by a steady current I = 0.15 A. Calculate the rate of change of electric field (dE/dt) between the plates.",
            "hint": "Use I_d = ε₀ A (dE/dt) = I_c.",
            "rubric": "1 mark for formula dE/dt = I/(ε₀A); 1 mark for dE/dt ≈ 5.39 × 10¹¹ V/(m·s).",
            "modelAnswer": "Area A = πr² = π(0.1)² = 0.03142 m².\nSince I_d = I_c = 0.15 A and I_d = ε₀ A (dE/dt):\ndE/dt = I / (ε₀ A) = 0.15 / (8.854 × 10⁻¹² × 0.03142) ≈ 5.39 × 10¹¹ V m⁻¹ s⁻¹.",
            "id": "phy-ch08-t2-q17"
          },
          {
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Intensity & Radiation Pressure",
            "question": "An EM wave carries an average energy flux (intensity) of 18 W/cm² and falls normally on a non-reflecting (black) surface of area 20 cm². Find the total force exerted on the surface.",
            "hint": "Convert cm² to m²; use F = P_rad × A = I A / c.",
            "rubric": "1 mark for P_total = I A = 360 W; 1 mark for F = 1.2 × 10⁻⁶ N.",
            "modelAnswer": "Total incident power: P = I × A = 18 W/cm² × 20 cm² = 360 W (360 J/s).\nFor complete absorption, momentum delivered per second (force):\nF = P / c = 360 / (3 × 10⁸) = 1.2 × 10⁻⁶ N.",
            "id": "phy-ch08-t2-q18"
          },
          {
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Ampere-Maxwell Law Explanation",
            "question": "State the Ampere-Maxwell law mathematically. How did Maxwell prove that a charging parallel plate capacitor produces a magnetic field inside the air gap between its plates even though no physical charges cross the gap?",
            "hint": "Show non-zero dΦ_E/dt produces displacement current I_d = I_c.",
            "rubric": "1 mark for Ampere-Maxwell equation; 2 marks for explaining magnetic field inside capacitor gap due to I_d = ε₀dΦ_E/dt.",
            "modelAnswer": "Ampere-Maxwell Law: ∮ B · dl = μ₀ (I_c + I_d) = μ₀ (I_c + ε₀ dΦ_E/dt).\nInside a charging parallel plate capacitor, no conduction charges jump across the air gap (I_c = 0). However, charge accumulating on the plates steadily increases the electric field E = σ/ε₀ and thus electric flux Φ_E = EA between the plates.\nBy Ampere-Maxwell law, this changing electric flux creates a displacement current I_d = ε₀(dΦ_E/dt) = I_c, which in turn generates a circular magnetic field inside the gap just like a real current in a wire (experimentally verified by placing a compass/probe inside a large charging capacitor).",
            "id": "phy-ch08-t2-q19"
          },
          {
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Wave Equations from Numbers",
            "question": "An electromagnetic wave of wavelength 25 mm travels in vacuum along the +x direction. At a certain point and instant, its magnetic field is B = 1.5 × 10⁻⁷ k̂ T.\nCalculate: (i) frequency ν, (ii) wave number k, (iii) angular frequency ω, and (iv) magnitude and direction of the electric field E at that instant.",
            "hint": "Use Ê × B̂ = î ⇒ Ê × k̂ = î ⇒ Ê = −ĵ.",
            "rubric": "1.5 marks for ν = 12 GHz, k ≈ 251.3 m⁻¹, ω ≈ 7.54 × 10¹⁰ rad/s; 1.5 marks for E = −45 ĵ V/m.",
            "modelAnswer": "Given: λ = 25 mm = 0.025 m, B = 1.5 × 10⁻⁷ k̂ T, propagation along +î.\n(i) ν = c / λ = (3 × 10⁸) / 0.025 = 1.2 × 10¹⁰ Hz = 12 GHz.\n(ii) k = 2π / λ = 2π / 0.025 ≈ 251.3 m⁻¹.\n(iii) ω = 2πν = 2π × 1.2 × 10¹⁰ ≈ 7.54 × 10¹⁰ rad/s.\n(iv) Magnitude: E = c B = (3 × 10⁸)(1.5 × 10⁻⁷) = 45 V/m.\nDirection: Ê × k̂ = î. Since (−ĵ) × k̂ = −î? Check: ĵ × k̂ = +î! So Ê = +ĵ (+y-axis).\nThus E = +45 ĵ V/m.",
            "id": "phy-ch08-t2-q20"
          },
          {
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Identify Waves by Wavelength",
            "question": "Identify the electromagnetic radiation corresponding to each wavelength/frequency below and give ONE practical use of each:\n(i) ν = 10²⁰ Hz\n(ii) λ = 0.1 nm (1 Å)\n(iii) λ = 200 nm\n(iv) ν = 3 × 10¹³ Hz\n(v) λ = 3 cm\n(vi) λ = 300 m",
            "hint": "Convert frequency to wavelength using λ = c/ν where needed.",
            "rubric": "0.5 mark for each correct identification + use (total 3 marks).",
            "modelAnswer": "(i) ν = 10²⁰ Hz (λ = 3 × 10⁻¹² m): Gamma rays — radiotherapy for cancer.\n(ii) λ = 1 Å: X-rays — medical imaging / crystallography.\n(iii) λ = 200 nm: Ultraviolet (UV) rays — water sterilization / LASIK eye surgery.\n(iv) ν = 3 × 10¹³ Hz (λ = 10 μm): Infrared rays — night vision / remote controls.\n(v) λ = 3 cm: Microwaves — RADAR / satellite links.\n(vi) λ = 300 m: Radio waves — AM radio broadcasting.",
            "id": "phy-ch08-t2-q21"
          },
          {
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "Spectrum Deep Dive",
            "question": "Prepare a structured summary of the following four bands of the electromagnetic spectrum covering (1) typical wavelength range, (2) one source/method of production, and (3) one distinct application:\n(a) Radio waves\n(b) Ultraviolet rays\n(c) X-rays\n(d) Gamma rays\nAlso explain why EM waves of very short wavelengths (like X-rays and gamma rays) are dangerous to living cells compared to radio waves.",
            "hint": "Connect energy per photon E = hν = hc/λ to ionisation damage.",
            "rubric": "4 marks for 4 bands (1 mark each); 1 mark for photon energy/ionisation danger explanation.",
            "modelAnswer": "(a) Radio waves: λ > 0.1 m. Production: Accelerated electrons in aerials / LC oscillator circuits. Use: Radio, TV broadcasting, mobile comms.\n(b) Ultraviolet (UV) rays: λ ≈ 1 nm to 400 nm. Production: Very hot bodies (Sun), welding arcs, mercury vapour lamps. Use: Water purification, sterilizing surgical tools.\n(c) X-rays: λ ≈ 10⁻³ nm to 1 nm. Production: Fast electrons decelerating on a heavy metal target. Use: Detecting bone fractures, security scanners.\n(d) Gamma rays: λ < 10⁻¹² m. Production: Nuclear reactions / radioactive nuclear transitions. Use: Destroying cancer cells (radiotherapy).\n\nBiological hazard: Photon energy E = hν = hc/λ is inversely proportional to wavelength. X-rays and gamma rays carry very high energy per photon, enough to ionise atoms and break DNA/molecular bonds inside living cells, whereas radio wave photons carry negligible energy.",
            "id": "phy-ch08-t2-q22"
          },
          {
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "Case-Based: Solar Constant & EM Energy",
            "question": "Read carefully: Sunlight strikes the top of Earth's atmosphere perpendicularly with an average intensity (solar constant) of I = 1400 W/m².\n(a) Assuming solar radiation is a plane EM wave, write the formula relating intensity I to electric field amplitude E₀ (in terms of ε₀ and c).\n(b) Calculate the rms values E_rms and B_rms of the solar electric and magnetic fields.\n(c) Calculate the peak values E₀ and B₀.\n(d) Find the radiation pressure and total force exerted on a flat absorbing solar panel of area 10 m² facing the Sun directly.",
            "hint": "Use I = u_avg · c = ε₀ c E_rms² = ½ε₀cE₀².",
            "rubric": "1 mark for (a); 2 marks for (b) E_rms ≈ 726.7 V/m, B_rms ≈ 2.42 × 10⁻⁶ T; 1 mark for (c) E₀ ≈ 1028 V/m, B₀ ≈ 3.43 × 10⁻⁶ T; 1 mark for (d) P ≈ 4.67 × 10⁻⁶ Pa, F ≈ 4.67 × 10⁻⁵ N.",
            "modelAnswer": "(a) Intensity I = (average energy density) × c = (½ε₀E₀²) c = ε₀ c E_rms².\n\n(b) E_rms = √[I / (ε₀ c)] = √[1400 / (8.854 × 10⁻¹² × 3 × 10⁸)]\n= √[1400 / (2.656 × 10⁻³)] = √(5.271 × 10⁵) ≈ 726.0 V/m (≈ 726–727 V/m).\nB_rms = E_rms / c = 726.0 / (3 × 10⁸) ≈ 2.42 × 10⁻⁶ T.\n\n(c) Peak values:\nE₀ = √2 E_rms = 1.414 × 726.0 ≈ 1027 V/m.\nB₀ = √2 B_rms = 1.414 × 2.42 × 10⁻⁶ ≈ 3.42 × 10⁻⁶ T.\n\n(d) For complete absorption:\nRadiation pressure P_rad = I / c = 1400 / (3 × 10⁸) ≈ 4.67 × 10⁻⁶ N/m² (Pa).\nTotal force on 10 m² panel: F = P_rad × A = 4.67 × 10⁻⁵ N.",
            "id": "phy-ch08-t2-q23"
          }
        ]
      },
      {
        "id": "phy-ch08-t3",
        "title": "Mastery / Tough Test — Electromagnetic Waves",
        "level": 3,
        "levelLabel": "Mastery / Tough",
        "durationMins": 90,
        "totalMarks": 40,
        "sourceTag": "HOTS & Competency 2026-27",
        "questions": [
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Displacement Current Inside Wire",
            "question": "Inside a good metallic conductor carrying a 50 Hz AC current, compared to the conduction current I_c, the displacement current I_d is:",
            "options": [
              "Equal to I_c",
              "Much larger than I_c",
              "Negligibly small compared to I_c",
              "Zero at all frequencies"
            ],
            "answerIndex": 2,
            "rubric": "1 mark: Inside good conductors σ ≫ ωε₀, so I_d ≪ I_c at 50 Hz.",
            "id": "phy-ch08-t3-q1"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "EM Energy Sharing",
            "question": "In a propagating plane EM wave in vacuum, the ratio of instantaneous electric energy density u_E to magnetic energy density u_B is:",
            "options": [
              "c : 1",
              "1 : c",
              "1 : 1",
              "1 : 2"
            ],
            "answerIndex": 2,
            "rubric": "1 mark: Since E = cB and c² = 1/(μ₀ε₀), u_E = u_B identically at every instant!",
            "id": "phy-ch08-t3-q2"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Reflecting Surface Force",
            "question": "A laser beam of power 30 mW falls normally on a perfectly reflecting mirror. The force exerted on the mirror is:",
            "options": [
              "1 × 10⁻¹⁰ N",
              "2 × 10⁻¹⁰ N",
              "6 × 10⁻¹⁰ N",
              "3 × 10⁻¹⁰ N"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: F = 2P/c = (2 × 0.03)/(3 × 10⁸) = 2 × 10⁻¹⁰ N.",
            "id": "phy-ch08-t3-q3"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Ampere-Maxwell Loop",
            "question": "A parallel plate capacitor of circular plates radius R is being charged steadily with current I. The magnetic field at a radial distance r < R inside the air gap varies with r as:",
            "options": [
              "1 / r",
              "r",
              "r²",
              "Constant"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: Enclosed displacement current = I(r²/R²) ⇒ B(2πr) = μ₀I(r²/R²) ⇒ B = μ₀Ir/(2πR²) ∝ r.",
            "id": "phy-ch08-t3-q4"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Magnetic Field Outside Cap",
            "question": "For the same charging circular capacitor (radius R, current I), at radial distance r > R inside the gap plane, the magnetic field B equals:",
            "options": [
              "Zero",
              "μ₀I / (2πr)",
              "μ₀Ir / (2πR²)",
              "μ₀I / (2πR)"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: Entire displacement current I_d = I is enclosed ⇒ B = μ₀I/(2πr), identical to a straight wire!",
            "id": "phy-ch08-t3-q5"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Energy Density Formula",
            "question": "Which expression is NOT equal to the average energy density of a plane EM wave in vacuum?",
            "options": [
              "½ε₀E₀²",
              "B₀² / (2μ₀)",
              "ε₀E_rms²",
              "ε₀E₀²"
            ],
            "answerIndex": 3,
            "rubric": "1 mark: Total avg energy density is ½ε₀E₀² = ε₀E_rms² = B₀²/(2μ₀), NOT ε₀E₀².",
            "id": "phy-ch08-t3-q6"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Permeability & Permittivity",
            "question": "If a medium has ε_r = 4 and μ_r = 9, the speed of electromagnetic waves in this medium is:",
            "options": [
              "c / 6",
              "c / 36",
              "c / 13",
              "6c"
            ],
            "answerIndex": 0,
            "rubric": "1 mark: v = c / √(μ_r ε_r) = c / √36 = c / 6.",
            "id": "phy-ch08-t3-q7"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Wavefront & E, B",
            "question": "The wavefront of a plane EM wave travelling in vacuum is always:",
            "options": [
              "Parallel to E and perpendicular to B",
              "Parallel to both E and B",
              "Perpendicular to E and parallel to B",
              "Spherical around propagation axis"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: Propagation vector k ⊥ wavefront; both E and B are ⊥ k, so both lie in the wavefront plane.",
            "id": "phy-ch08-t3-q8"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Spectrum Overlap",
            "question": "Which pair of consecutive EM wave bands has overlapping wavelength boundaries depending on production mechanism?",
            "options": [
              "Radio & Gamma",
              "X-rays & Gamma rays",
              "Microwaves & UV",
              "Visible & Radio"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: Hard X-rays and soft gamma rays overlap around ~10⁻¹¹–10⁻¹² m; classified by origin (atomic vs nuclear).",
            "id": "phy-ch08-t3-q9"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Point Charge Acceleration",
            "question": "An electron performs simple harmonic motion along the y-axis with frequency 10 MHz. The EM wave emitted by it has frequency:",
            "options": [
              "5 MHz",
              "10 MHz",
              "20 MHz",
              "3 × 10⁸ Hz"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: Frequency of emitted EM wave equals frequency of oscillation of the source charge (10 MHz).",
            "id": "phy-ch08-t3-q10"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Pointing Vector Unit",
            "question": "The SI unit of the energy flux / intensity vector S = (1/μ₀)(E × B) is:",
            "options": [
              "J/m³",
              "W/m²",
              "N/m²",
              "V·T/m"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: Intensity S represents power per unit area = W/m².",
            "id": "phy-ch08-t3-q11"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Half-Mirror Absorption",
            "question": "A beam of light of energy U strikes a surface that absorbs 50% and reflects 50% normally. The total momentum transferred to the surface is:",
            "options": [
              "U / c",
              "1.5 U / c",
              "2U / c",
              "0.5 U / c"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: Absorbed gives 0.5(U/c); reflected gives 0.5(2U/c) = U/c ⇒ total = 1.5 U/c.",
            "id": "phy-ch08-t3-q12"
          },
          {
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Radiation Pressure Value",
            "question": "Assertion (A): We do not feel knocked back by sunlight even though sunlight carries linear momentum.\nReason (R): Because the speed of light c is enormous (3 × 10⁸ m/s), momentum p = U/c and radiation pressure I/c are extremely tiny.",
            "options": [
              "Both Assertion (A) and Reason (R) are true, and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true, but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true, but Reason (R) is false.",
              "Assertion (A) is false, but Reason (R) is true."
            ],
            "answerIndex": 0,
            "rubric": "1 mark: Both A and R are true, and R correctly explains A.",
            "id": "phy-ch08-t3-q13"
          },
          {
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Capacitor B Field",
            "question": "Assertion (A): Inside the gap between the circular plates of a charging parallel plate capacitor, the magnetic field is maximum along the central axis.\nReason (R): The magnetic field inside a circular gap of radius R varies as B = μ₀Ir/(2πR²), vanishing at r = 0 and peaking at r = R.",
            "options": [
              "Both Assertion (A) and Reason (R) are true, and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true, but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true, but Reason (R) is false.",
              "Assertion (A) is false, but Reason (R) is true."
            ],
            "answerIndex": 3,
            "rubric": "1 mark: A is false (B = 0 at axis r = 0, maximum at edge r = R), R is true.",
            "id": "phy-ch08-t3-q14"
          },
          {
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "No Charge Radiation",
            "question": "Assertion (A): An electron orbiting smoothly in a Bohr stationary orbit radiates electromagnetic waves continuously.\nReason (R): According to Bohr's postulates, stationary orbits are non-radiating despite centripetal acceleration.",
            "options": [
              "Both Assertion (A) and Reason (R) are true, and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true, but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true, but Reason (R) is false.",
              "Assertion (A) is false, but Reason (R) is true."
            ],
            "answerIndex": 3,
            "rubric": "1 mark: A is false (does not radiate in stationary state), R is true.",
            "id": "phy-ch08-t3-q15"
          },
          {
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Capacitor Edge B Numerical",
            "question": "A parallel plate capacitor has circular plates of radius R = 6.0 cm separated by 3.0 mm and is being charged by a constant current I = 0.15 A. Calculate the magnetic field at a point between the plates located at radial distance: (i) r = 3.0 cm, and (ii) r = 10 cm from the axis.",
            "hint": "Use B = μ₀Ir/(2πR²) for r < R and B = μ₀I/(2πr) for r > R.",
            "rubric": "1 mark for (i) B = 2.5 × 10⁻⁷ T; 1 mark for (ii) B = 3.0 × 10⁻⁷ T.",
            "modelAnswer": "Given: R = 0.06 m, I = 0.15 A.\n(i) At r = 0.03 m (inside gap, r < R):\nB = μ₀ I r / (2π R²) = (2 × 10⁻⁷ × 0.15 × 0.03) / (0.06)² = 9 × 10⁻¹⁰ / 0.0036 = 2.5 × 10⁻⁷ T.\n(ii) At r = 0.10 m (outside edge, r > R):\nB = μ₀ I / (2π r) = (2 × 10⁻⁷ × 0.15) / 0.10 = 3.0 × 10⁻⁷ T.",
            "id": "phy-ch08-t3-q16"
          },
          {
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "AC Voltage Across Capacitor",
            "question": "A parallel plate capacitor of capacitance 2 μF has an AC voltage V = 100 sin(200t) V applied across it. Derive the expression for the instantaneous displacement current I_d(t) between its plates and find its peak value.",
            "hint": "I_d = C (dV/dt).",
            "rubric": "1 mark for I_d(t) = 0.04 cos(200t) A; 1 mark for peak I_d0 = 0.04 A (40 mA).",
            "modelAnswer": "Displacement current I_d = I_c = C (dV/dt).\nGiven C = 2 × 10⁻⁶ F, dV/dt = 100 × 200 cos(200t) = 20000 cos(200t) V/s.\nI_d(t) = (2 × 10⁻⁶)(20000) cos(200t) = 0.04 cos(200t) A.\nPeak displacement current = 0.04 A = 40 mA.",
            "id": "phy-ch08-t3-q17"
          },
          {
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "EM Wave Energy Flux",
            "question": "About 5% of the power of a 100 W incandescent bulb is converted into visible radiation. Calculate the average intensity of visible radiation at a distance of 1 m and 5 m from the bulb (assume isotropic point source).",
            "hint": "Use I = P_vis / (4πr²).",
            "rubric": "1 mark for P_vis = 5 W and I₁ ≈ 0.398 W/m²; 1 mark for I₅ ≈ 0.0159 W/m².",
            "modelAnswer": "Visible power radiated: P_vis = 5% of 100 W = 5 W.\nAt r₁ = 1 m: I₁ = 5 / (4π × 1²) ≈ 0.398 W/m².\nAt r₂ = 5 m: I₂ = 5 / (4π × 5²) = I₁ / 25 ≈ 0.0159 W/m².",
            "id": "phy-ch08-t3-q18"
          },
          {
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Magnetic Field Profile Inside Cap",
            "question": "A parallel plate capacitor has circular plates of radius R separated by a small gap and is being charged at constant current I. Using Ampere-Maxwell law, derive the magnitude of the induced magnetic field at distance r from the axis for: (i) r < R, and (ii) r > R. Identify where B is maximum.",
            "hint": "Enclosed electric flux fraction for r < R is πr² / πR².",
            "rubric": "1.5 marks for r < R derivation; 1 mark for r > R derivation; 0.5 mark for maximum at r = R.",
            "modelAnswer": "Total displacement current I_d = I spreads uniformly across area πR².\n(i) Inside the gap (r < R): Take a circular Amperian loop of radius r.\nI_d(enclosed) = I · (πr² / πR²) = I r² / R².\nBy Ampere-Maxwell law: B(2πr) = μ₀ I r² / R² ⇒ B = μ₀ I r / (2π R²).\n(ii) Outside the plate radius (r > R): Total I_d = I is enclosed.\nB(2πr) = μ₀ I ⇒ B = μ₀ I / (2πr).\nMagnetic field is zero at the centre (r = 0) and reaches its maximum B_max = μ₀I / (2πR) at the rim r = R.",
            "id": "phy-ch08-t3-q19"
          },
          {
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Pointing / Intensity to E0 and B0",
            "question": "A 100 W point source emits electromagnetic waves uniformly in all directions in vacuum. At a distance of 2.0 m from the source, calculate: (i) the wave intensity I, (ii) the rms electric field E_rms, and (iii) the peak magnetic field B₀.",
            "hint": "Find I = P/(4πr²), then I = ε₀cE_rms² and B₀ = √2 E_rms / c.",
            "rubric": "1 mark for I ≈ 1.99 W/m²; 1 mark for E_rms ≈ 27.4 V/m; 1 mark for B₀ ≈ 1.29 × 10⁻⁷ T.",
            "modelAnswer": "(i) Intensity at r = 2.0 m: I = P / (4πr²) = 100 / (16π) ≈ 1.99 W/m².\n(ii) From I = ε₀ c E_rms²:\nE_rms = √[1.99 / (8.854 × 10⁻¹² × 3 × 10⁸)] = √(749.2) ≈ 27.4 V/m.\n(iii) Peak electric field: E₀ = √2 E_rms ≈ 38.7 V/m.\nPeak magnetic field: B₀ = E₀ / c = 38.7 / (3 × 10⁸) ≈ 1.29 × 10⁻⁷ T.",
            "id": "phy-ch08-t3-q20"
          },
          {
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "EM Wave in Dielectric Medium",
            "question": "An electromagnetic wave of frequency 30 MHz passes from vacuum into a non-magnetic transparent dielectric medium of relative permittivity ε_r = 4.0. Find the change in its: (i) speed, (ii) wavelength, and (iii) frequency. Also compute the new ratio E₀ / B₀ inside the medium.",
            "hint": "Use v = c/√ε_r, λ = λ_0/√ε_r, ν unchanged.",
            "rubric": "1 mark for v = 1.5 × 10⁸ m/s; 1 mark for λ: 10 m → 5 m (decreases by 5 m); 1 mark for ν = 30 MHz unchanged & E₀/B₀ = 1.5 × 10⁸ m/s.",
            "modelAnswer": "In vacuum: c = 3 × 10⁸ m/s, ν = 30 MHz, λ₀ = c/ν = 10 m.\nRefractive index n = √(μ_r ε_r) = √(1 × 4) = 2.\n(i) Speed drops to v = c / n = 1.5 × 10⁸ m/s (decreases by 1.5 × 10⁸ m/s).\n(ii) Wavelength drops to λ = λ₀ / n = 10 / 2 = 5.0 m (decreases by 5.0 m).\n(iii) Frequency remains unchanged at 30 MHz.\nInside the medium, the amplitude ratio equals the wave speed: E₀ / B₀ = v = 1.5 × 10⁸ m/s.",
            "id": "phy-ch08-t3-q21"
          },
          {
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "Wave Expression Complete Analysis",
            "question": "The electric field part of a plane electromagnetic wave in vacuum is:\nE = { (3.1 N/C) cos[ (1.8 rad/m) y + (5.4 × 10⁸ rad/s) t ] } î.\n(a) What is the direction of propagation of the wave?\n(b) Calculate the wavelength λ and frequency ν.\n(c) Calculate the amplitude B₀ of the magnetic field.\n(d) Determine the direction of B and write the complete vector expression for B(y, t).\n(e) Compute the average intensity I of this EM wave.",
            "hint": "Argument is (ky + ωt) ⇒ propagation along −ĵ; check Ê × B̂ = −ĵ.",
            "rubric": "1 mark for (a) −y direction; 1 mark for (b) λ ≈ 3.49 m, ν ≈ 85.9 MHz; 1 mark for (c) B₀ ≈ 1.03 × 10⁻⁸ T; 1 mark for (d) B along +k̂; 1 mark for (e) I ≈ 0.0128 W/m².",
            "modelAnswer": "(a) Argument has form (ky + ωt) with '+' sign ⇒ wave propagates along the negative y-direction (−ĵ).\n\n(b) Wave number k = 1.8 rad/m, angular frequency ω = 5.4 × 10⁸ rad/s (note ω/k = 3.0 × 10⁸ m/s = c).\nWavelength: λ = 2π / k = 2π / 1.8 ≈ 3.49 m.\nFrequency: ν = ω / (2π) = (5.4 × 10⁸) / (2π) ≈ 8.59 × 10⁷ Hz = 85.9 MHz.\n\n(c) Amplitude B₀ = E₀ / c = 3.1 / (3 × 10⁸) ≈ 1.033 × 10⁻⁸ T.\n\n(d) Direction: Ê × B̂ = −ĵ with Ê = î. Since î × k̂ = −ĵ, the magnetic field B points along +k̂ (+z-direction).\nB = { (1.033 × 10⁻⁸ T) cos[ (1.8 rad/m) y + (5.4 × 10⁸ rad/s) t ] } k̂.\n\n(e) Average intensity: I = ½ ε₀ c E₀² = ½ (8.854 × 10⁻¹²)(3 × 10⁸)(3.1)² ≈ 0.0128 W/m².",
            "id": "phy-ch08-t3-q22"
          },
          {
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "Case-Based: Laser Beam & Radiation Force",
            "question": "Read carefully: A high-power pulse laser emits a collimated cylindrical beam of wavelength λ = 600 nm, power P = 60 W, and circular cross-sectional radius r = 1.0 mm in vacuum.\n(a) Calculate the intensity I of the laser beam.\n(b) Estimate the peak electric field E₀ and peak magnetic field B₀ inside the laser beam.\n(c) If the beam falls normally onto a small perfectly absorbing black disk of radius 2 mm and mass 0.1 mg, calculate the force exerted on the disk.\n(d) How would the force change if the disk were replaced by a perfectly reflecting mirror? State the physical reason.",
            "hint": "Remember cross-sectional area A = πr² = π(10⁻³)² m²!",
            "rubric": "1 mark for (a) I ≈ 1.91 × 10⁷ W/m²; 2 marks for (b) E₀ ≈ 1.20 × 10⁵ V/m, B₀ ≈ 4.00 × 10⁻⁴ T; 1 mark for (c) F = 2.0 × 10⁻⁷ N; 1 mark for (d) doubles to 4.0 × 10⁻⁷ N.",
            "modelAnswer": "(a) Beam area A = π r² = π (10⁻³)² = 3.1416 × 10⁻⁶ m².\nIntensity I = P / A = 60 / (3.1416 × 10⁻⁶) ≈ 1.91 × 10⁷ W/m².\n\n(b) From I = ½ ε₀ c E₀²:\nE₀ = √[2I / (ε₀ c)] = √[(2 × 1.91 × 10⁷) / (8.854 × 10⁻¹² × 3 × 10⁸)]\n= √(1.438 × 10¹⁰) ≈ 1.20 × 10⁵ V/m.\nB₀ = E₀ / c = (1.20 × 10⁵) / (3 × 10⁸) ≈ 4.00 × 10⁻⁴ T.\n\n(c) Entire beam hits the 2 mm disk. For complete absorption:\nF = P / c = 60 / (3 × 10⁸) = 2.0 × 10⁻⁷ N.\n\n(d) For a perfectly reflecting mirror, the force DOUBLES to F' = 2P/c = 4.0 × 10⁻⁷ N, because photons reverse their momentum from +p to −p, giving twice the impulse (Δp = 2p).",
            "id": "phy-ch08-t3-q23"
          }
        ]
      }
    ]
  },
  {
    "id": "phy-ch09",
    "number": 9,
    "title": "Ray Optics and Optical Instruments",
    "unit": "Unit VI: Optics",
    "book": "NCERT Part II",
    "weightage": 8,
    "keyTopics": [
      "Spherical mirrors, refraction & total internal reflection (TIR)",
      "Refraction at spherical surfaces, lens maker's formula & combinations",
      "Refraction through a prism & minimum deviation",
      "Simple/compound microscope & astronomical telescope"
    ],
    "deletedTopics": [
      "Scattering of light (Rayleigh scattering, blue sky, reddish sunset)",
      "Formation of rainbow (primary & secondary)",
      "Resolving power / limit of resolution of optical instruments"
    ],
    "tests": [
      {
        "id": "phy-ch09-t1",
        "title": "Foundation Test — Ray Optics and Optical Instruments",
        "level": 1,
        "levelLabel": "Foundation",
        "durationMins": 60,
        "totalMarks": 40,
        "sourceTag": "NCERT Direct & Core (2026-27)",
        "questions": [
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Mirror Formula",
            "question": "The relation between focal length f, object distance u, and image distance v for a spherical mirror is:",
            "options": [
              "1/f = 1/v − 1/u",
              "1/f = 1/v + 1/u",
              "f = u + v",
              "1/f = u − v"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: Mirror formula is 1/f = 1/v + 1/u.",
            "id": "phy-ch09-t1-q1"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Power of Lens",
            "question": "The SI unit of optical power of a lens is dioptre (D), which is equivalent to:",
            "options": [
              "m",
              "m⁻¹",
              "cm⁻¹",
              "m²"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: P = 1/f (in metres) ⇒ m⁻¹.",
            "id": "phy-ch09-t1-q2"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Concave Mirror Real Image",
            "question": "To obtain a magnified, real, and inverted image using a concave mirror of focal length f, the object must be placed:",
            "options": [
              "Between pole and focus",
              "Between F and C (centre of curvature)",
              "Beyond C",
              "At infinity"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: Object between F and C produces a real, inverted, enlarged image beyond C.",
            "id": "phy-ch09-t1-q3"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Snell's Law",
            "question": "When light travels from air into glass (n = 1.5), which quantity remains UNCHANGED?",
            "options": [
              "Speed",
              "Wavelength",
              "Frequency",
              "Direction"
            ],
            "answerIndex": 2,
            "rubric": "1 mark: Frequency depends solely on the source and stays constant across media.",
            "id": "phy-ch09-t1-q4"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Total Internal Reflection",
            "question": "Total internal reflection occurs when light travels from:",
            "options": [
              "Rarer to denser medium at i < i_c",
              "Denser to rarer medium at i > i_c",
              "Denser to rarer medium at i < i_c",
              "Rarer to denser medium at i = 90°"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: Both conditions required: denser → rarer AND angle of incidence i > critical angle i_c.",
            "id": "phy-ch09-t1-q5"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Critical Angle",
            "question": "If the critical angle of a transparent medium with respect to air is 30°, its refractive index is:",
            "options": [
              "1.5",
              "2.0",
              "√2",
              "1.33"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: n = 1 / sin i_c = 1 / sin 30° = 2.0.",
            "id": "phy-ch09-t1-q6"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Combination of Lenses",
            "question": "Two thin lenses of powers +4 D and −2 D are placed in contact. The focal length of the combination is:",
            "options": [
              "+0.5 m (+50 cm)",
              "−0.5 m (−50 cm)",
              "+2.0 m",
              "+0.167 m"
            ],
            "answerIndex": 0,
            "rubric": "1 mark: P = +4 − 2 = +2 D ⇒ f = 1/2 = +0.5 m.",
            "id": "phy-ch09-t1-q7"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Prism Formula",
            "question": "At minimum deviation (δ_m) of a prism of angle A and refractive index n, the angle of refraction r inside the prism equals:",
            "options": [
              "A",
              "A / 2",
              "2A",
              "90° − A"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: At minimum deviation r₁ = r₂ = r = A/2.",
            "id": "phy-ch09-t1-q8"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Optical Fibre",
            "question": "Optical fibres transmit light signals over long distances based on the principle of:",
            "options": [
              "Dispersion",
              "Diffraction",
              "Total internal reflection",
              "Interference"
            ],
            "answerIndex": 2,
            "rubric": "1 mark: Core has higher refractive index than cladding, causing repeated TIR.",
            "id": "phy-ch09-t1-q9"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Simple Microscope",
            "question": "The magnifying power of a simple microscope when the final image is formed at the near point (D = 25 cm) is:",
            "options": [
              "D / f",
              "1 + D / f",
              "1 − D / f",
              "f / D"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: M = 1 + D/f at near point D.",
            "id": "phy-ch09-t1-q10"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Telescope Length",
            "question": "An astronomical refracting telescope in normal adjustment (final image at infinity) has objective focal length f_o and eyepiece focal length f_e. Its tube length equals:",
            "options": [
              "f_o − f_e",
              "f_o + f_e",
              "f_o / f_e",
              "f_o × f_e"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: In normal adjustment, distance between objective and eyepiece L = f_o + f_e.",
            "id": "phy-ch09-t1-q11"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Reflecting Telescope",
            "question": "A major advantage of a reflecting telescope (like Cassegrain) over a refracting telescope is:",
            "options": [
              "It produces chromatic aberration",
              "It is free from chromatic aberration",
              "It requires thicker heavy glass lenses",
              "It has smaller light-gathering power"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: Mirrors reflect all wavelengths identically, eliminating chromatic aberration.",
            "id": "phy-ch09-t1-q12"
          },
          {
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Convex Mirror Rear View",
            "question": "Assertion (A): Convex mirrors are used as rear-view mirrors in automobiles.\nReason (R): A convex mirror always forms an erect, diminished image and provides a wider field of view than a plane mirror.",
            "options": [
              "Both Assertion (A) and Reason (R) are true, and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true, but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true, but Reason (R) is false.",
              "Assertion (A) is false, but Reason (R) is true."
            ],
            "answerIndex": 0,
            "rubric": "1 mark: Both A and R are true, and R correctly explains A.",
            "id": "phy-ch09-t1-q13"
          },
          {
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Diamond Brilliance",
            "question": "Assertion (A): Diamonds sparkle brilliantly when cut properly.\nReason (R): Diamond has a very high refractive index (≈ 2.42) and hence a very small critical angle (≈ 24.4°), trapping light via multiple TIR.",
            "options": [
              "Both Assertion (A) and Reason (R) are true, and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true, but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true, but Reason (R) is false.",
              "Assertion (A) is false, but Reason (R) is true."
            ],
            "answerIndex": 0,
            "rubric": "1 mark: Both A and R are true, and R correctly explains A.",
            "id": "phy-ch09-t1-q14"
          },
          {
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Lens Submerged in Same Index",
            "question": "Assertion (A): A glass lens (n = 1.5) immersed in a liquid of refractive index 1.5 behaves like a strong magnifying glass.\nReason (R): According to lens maker's formula, 1/f ∝ (n_lens / n_medium − 1), which becomes zero when n_lens = n_medium.",
            "options": [
              "Both Assertion (A) and Reason (R) are true, and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true, but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true, but Reason (R) is false.",
              "Assertion (A) is false, but Reason (R) is true."
            ],
            "answerIndex": 3,
            "rubric": "1 mark: A is false (it disappears / acts like a plane glass sheet, f = ∞), R is true.",
            "id": "phy-ch09-t1-q15"
          },
          {
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Mirror Numerical",
            "question": "An object 4 cm high is placed at 25 cm in front of a concave mirror of focal length 15 cm. Find the position and size of the image.",
            "hint": "Sign convention: u = −25 cm, f = −15 cm; use 1/f = 1/v + 1/u and m = h'/h = −v/u.",
            "rubric": "1 mark for v = −37.5 cm; 1 mark for h' = −6 cm (real, inverted, enlarged).",
            "modelAnswer": "By Cartesian sign convention: u = −25 cm, f = −15 cm, h = +4 cm.\n1/v = 1/f − 1/u = −1/15 − (−1/25) = (−5 + 3)/75 = −2/75 ⇒ v = −37.5 cm (in front of mirror).\nMagnification m = h'/h = −v/u = −(−37.5)/(−25) = −1.5.\nImage size h' = −1.5 × 4 = −6.0 cm (real, inverted, 6 cm tall).",
            "id": "phy-ch09-t1-q16"
          },
          {
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Critical Angle Numerical",
            "question": "A tank is filled with water (n = 4/3) to a depth of 12.5 cm. The apparent depth of a needle lying at the bottom measured by a microscope is 9.4 cm. Calculate the refractive index experimentally. Also find the critical angle for water-air interface given sin 48.6° = 0.75.",
            "hint": "Use n = real depth / apparent depth and sin i_c = 1/n.",
            "rubric": "1 mark for n ≈ 1.33; 1 mark for i_c ≈ 48.6°.",
            "modelAnswer": "Experimental refractive index: n = Real depth / Apparent depth = 12.5 / 9.4 ≈ 1.33.\nCritical angle: sin i_c = 1 / n = 1 / 1.33 ≈ 0.752 ⇒ i_c ≈ 48.6°.",
            "id": "phy-ch09-t1-q17"
          },
          {
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Lens Combination",
            "question": "Find the focal length and nature of the combination of a convex lens of focal length 30 cm placed in contact with a concave lens of focal length 20 cm. Is the system converging or diverging?",
            "hint": "Use 1/f = 1/f₁ + 1/f₂ with f₁ = +30 cm, f₂ = −20 cm.",
            "rubric": "1 mark for f = −60 cm; 1 mark for identifying diverging (concave) nature.",
            "modelAnswer": "Given: f₁ = +30 cm, f₂ = −20 cm.\n1/f = 1/30 + 1/(−20) = (2 − 3)/60 = −1/60 ⇒ f = −60 cm (−0.6 m).\nSince focal length is negative, the combination behaves as a DIVERGING (concave) lens.",
            "id": "phy-ch09-t1-q18"
          },
          {
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Prism Refractive Index Derivation",
            "question": "Derive the prism formula n = sin[(A + δ_m)/2] / sin(A/2) for a triangular prism of refracting angle A at minimum deviation δ_m.",
            "hint": "Show r₁ + r₂ = A and δ = i + e − A; at δ_m, i = e and r₁ = r₂.",
            "rubric": "1 mark for geometry relations A = r₁ + r₂ and δ = i + e − A; 1 mark for minimum deviation conditions; 1 mark for Snell's law yielding final formula.",
            "modelAnswer": "In prism ABC (refracting angle A), light enters at angle i (refraction r₁) and exits at angle e (internal angle r₂).\nFrom quadrilateral geometry: A + ∠QNR = 180° and r₁ + r₂ + ∠QNR = 180° ⇒ r₁ + r₂ = A ...(1)\nDeviation δ = (i − r₁) + (e − r₂) = (i + e) − A ...(2)\nAt minimum deviation (δ = δ_m), the ray travels symmetrically parallel to the base:\ni = e and r₁ = r₂ = r.\nFrom (1): 2r = A ⇒ r = A/2.\nFrom (2): δ_m = 2i − A ⇒ i = (A + δ_m)/2.\nApplying Snell's law at the first face:\nn = sin i / sin r = sin[(A + δ_m)/2] / sin(A/2).",
            "id": "phy-ch09-t1-q19"
          },
          {
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Spherical Refracting Surface Formula",
            "question": "Derive the relation n₂/v − n₁/u = (n₂ − n₁)/R for refraction at a convex spherical surface separating a rarer medium (n₁) from a denser medium (n₂) for a real point object.",
            "hint": "Use small-angle approximation Snell's law n₁i ≈ n₂r with exterior angles i = α + γ and γ = r + β.",
            "rubric": "1 mark for diagram/geometry angles α, β, γ; 1.5 marks for Snell's law substitution; 0.5 mark for Cartesian sign convention yielding n₂/v − n₁/u = (n₂−n₁)/R.",
            "modelAnswer": "Consider a convex spherical surface of radius R separating medium n₁ (left) from n₂ (right, n₂ > n₁), object O at distance u, real image I at distance v, normal drawn from centre C.\nFor small aperture, tan α ≈ α = PM/OM, tan β ≈ β = PM/MI, tan γ ≈ γ = PM/MC.\nExterior angle theorem:\ni = α + γ and γ = r + β ⇒ r = γ − β.\nSnell's law for small angles: n₁ i = n₂ r ⇒ n₁(α + γ) = n₂(γ − β).\nn₁ α + n₂ β = (n₂ − n₁) γ.\nSubstituting small-angle tangents and cancelling PM:\nn₁/OM + n₂/MI = (n₂ − n₁)/MC.\nApplying sign convention (OM = −u, MI = +v, MC = +R):\nn₂/v − n₁/u = (n₂ − n₁)/R.",
            "id": "phy-ch09-t1-q20"
          },
          {
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Astronomical Telescope Numerical",
            "question": "A small astronomical telescope has an objective lens of focal length 140 cm and an eyepiece of focal length 5.0 cm. Calculate the magnifying power and separation between lenses when the telescope is in normal adjustment (final image at infinity).",
            "hint": "Use M = f_o / f_e and L = f_o + f_e.",
            "rubric": "1.5 marks for M = 28 (or −28); 1.5 marks for L = 145 cm.",
            "modelAnswer": "Given: f_o = 140 cm, f_e = 5.0 cm.\nIn normal adjustment (final image at infinity):\nMagnifying power: M = f_o / f_e = 140 / 5.0 = 28 (magnitude; inverted image ⇒ −28).\nTube length (separation between lenses): L = f_o + f_e = 140 + 5.0 = 145 cm.",
            "id": "phy-ch09-t1-q21"
          },
          {
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "Lens Maker's Formula Derivation + Numerical",
            "question": "(a) Using the spherical refracting surface formula twice, derive the Lens Maker's Formula:\n1/f = (n − 1)(1/R₁ − 1/R₂) for a thin lens of refractive index n placed in air.\n(b) Double-convex lenses are to be manufactured from a glass of refractive index 1.55, with both faces of the same radius of curvature. What is the radius of curvature required if the focal length is to be 20 cm?",
            "hint": "Treat intermediate image I₁ from first surface as virtual object for second surface; add equations so I₁ cancels.",
            "rubric": "3 marks for complete two-surface derivation; 2 marks for numerical R = 22 cm.",
            "modelAnswer": "(a) Let thin lens of refractive index n₂ (in medium n₁) have surfaces of radii R₁ and R₂.\n- Refraction at first surface (n₁ → n₂), forming image I₁ at v₁:\nn₂/v₁ − n₁/u = (n₂ − n₁)/R₁ ...(1)\n- Refraction at second surface (n₂ → n₁), I₁ acts as object (at v₁), final image I at v:\nn₁/v − n₂/v₁ = (n₁ − n₂)/R₂ = −(n₂ − n₁)/R₂ ...(2)\nAdding (1) and (2) (n₂/v₁ cancels):\nn₁/v − n₁/u = (n₂ − n₁)(1/R₁ − 1/R₂).\nSetting relative index n = n₂/n₁ (in air, n₁ = 1) and object at u = ∞ ⇒ v = f:\n1/f = (n − 1)(1/R₁ − 1/R₂).\n\n(b) Double-convex lens: R₁ = +R, R₂ = −R, n = 1.55, f = +20 cm.\n1/20 = (1.55 − 1)[1/R − 1/(−R)] = 0.55 × (2/R) = 1.1 / R.\nR = 1.1 × 20 = 22 cm.",
            "id": "phy-ch09-t1-q22"
          },
          {
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "Compound Microscope Working & Magnifying Power",
            "question": "Describe the construction and ray diagram setup of a compound microscope forming a magnified virtual image at the near point (least distance of distinct vision D). Derive the expression for its total magnifying power M. State two ways to increase the magnifying power of a compound microscope.",
            "hint": "M = m_o × m_e, where m_e = 1 + D/f_e and m_o = v_o/u_o ≈ −L/f_o.",
            "rubric": "1.5 marks for construction & ray path; 2.5 marks for derivation M = −(L/f_o)(1 + D/f_e); 1 mark for two ways to increase M.",
            "modelAnswer": "Construction: Consists of two coaxial convex lenses separated by distance L:\n1. Objective lens (short focal length f_o, small aperture) placed near the object.\n2. Eyepiece (moderate focal length f_e, larger aperture) placed near the eye.\nRay Path: Object AB placed just beyond f_o forms a real, inverted, magnified image A'B' at distance v_o inside the focal length of the eyepiece. The eyepiece acts as a simple microscope, forming a final virtual, inverted, highly magnified image A''B'' at least distance D (25 cm).\n\nDerivation:\nLinear magnification of objective: m_o = h'/h = v_o / u_o (negative for inverted real image).\nAngular magnification of eyepiece (image at D): m_e = 1 + D / f_e.\nTotal magnifying power: M = m_o × m_e = (v_o / u_o)(1 + D / f_e).\nSince object is close to F_o (|u_o| ≈ f_o) and image forms near eyepiece (v_o ≈ L, tube length):\nM ≈ −(L / f_o)(1 + D / f_e).\n(At infinity / normal adjustment: M ≈ −(L/f_o)(D/f_e).)\n\nWays to increase M: Use an objective of very small focal length f_o and an eyepiece of small focal length f_e (or increase tube length L).",
            "id": "phy-ch09-t1-q23"
          }
        ]
      },
      {
        "id": "phy-ch09-t2",
        "title": "Board Standard Test — Ray Optics and Optical Instruments",
        "level": 2,
        "levelLabel": "Board Standard",
        "durationMins": 75,
        "totalMarks": 40,
        "sourceTag": "Exemplar & Sample Paper 2026-27",
        "questions": [
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Equiconvex Cut",
            "question": "An equiconvex lens of focal length f is cut into two equal plano-convex halves perpendicular to its principal axis. The focal length of each half is:",
            "options": [
              "f / 2",
              "f",
              "2f",
              "4f"
            ],
            "answerIndex": 2,
            "rubric": "1 mark: For equiconvex 1/f = 2(n−1)/R; for plano-convex 1/f' = (n−1)/R = 1/(2f) ⇒ f' = 2f.",
            "id": "phy-ch09-t2-q1"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Lens Cut Along Axis",
            "question": "If the same equiconvex lens is cut along its principal axis (horizontally into upper and lower halves), the focal length of each half is:",
            "options": [
              "f / 2",
              "f",
              "2f",
              "∞"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: Radii of curvature R₁, R₂ do not change ⇒ f stays unchanged (brightness halves).",
            "id": "phy-ch09-t2-q2"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "TIR Prism",
            "question": "A right-angled isosceles glass prism (n = 1.5, i_c ≈ 41.8°) can deviate a light ray entering perpendicularly to one short face by:",
            "options": [
              "45°",
              "60°",
              "90°",
              "30°"
            ],
            "answerIndex": 2,
            "rubric": "1 mark: Strikes hypotenuse at 45° > 41.8° → undergoes TIR and turns by 90°.",
            "id": "phy-ch09-t2-q3"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Prism Minimum Deviation",
            "question": "A glass prism (n = √3) has an angle of minimum deviation equal to its refracting angle A. The prism angle A is:",
            "options": [
              "30°",
              "45°",
              "60°",
              "90°"
            ],
            "answerIndex": 2,
            "rubric": "1 mark: n = sin(A)/sin(A/2) = 2 cos(A/2) = √3 ⇒ cos(A/2) = √3/2 ⇒ A/2 = 30° ⇒ A = 60°.",
            "id": "phy-ch09-t2-q4"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Magnifying Power Comparison",
            "question": "When an astronomical telescope shifts from normal adjustment (image at ∞) to near-point adjustment (image at D), its magnifying power:",
            "options": [
              "Decreases",
              "Increases",
              "Stays the same",
              "Becomes zero"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: M_D = (f_o/f_e)(1 + f_e/D) > f_o/f_e.",
            "id": "phy-ch09-t2-q5"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Virtual Image Convex Mirror",
            "question": "An object is placed at a distance f in front of a convex mirror of focal length f. The image is formed at distance:",
            "options": [
              "At infinity",
              "f / 2 behind mirror",
              "2f behind mirror",
              "f / 2 in front"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: 1/v = 1/f − 1/(−f) = 2/f ⇒ v = +f/2 (behind mirror).",
            "id": "phy-ch09-t2-q6"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Lens Immersed in Water",
            "question": "A glass convex lens (n_g = 1.5) of focal length 20 cm in air is immersed in water (n_w = 4/3). Its new focal length becomes:",
            "options": [
              "20 cm",
              "40 cm",
              "80 cm",
              "10 cm"
            ],
            "answerIndex": 2,
            "rubric": "1 mark: f_w/f_a = (1.5 − 1)/(1.5/1.333 − 1) = 0.5 / 0.125 = 4 ⇒ f_w = 80 cm.",
            "id": "phy-ch09-t2-q7"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Two Separated Lenses",
            "question": "Two thin lenses of focal lengths +10 cm and −10 cm are in contact. The focal length of the combination is:",
            "options": [
              "0 cm",
              "10 cm",
              "20 cm",
              "Infinite (plane plate)"
            ],
            "answerIndex": 3,
            "rubric": "1 mark: P = +10 − 10 = 0 D ⇒ f = ∞.",
            "id": "phy-ch09-t2-q8"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Apparent Depth",
            "question": "A small ink dot on a paper is covered by a glass slab (n = 1.5) of thickness 6 cm. The upward shift in the position of the dot is:",
            "options": [
              "4 cm",
              "2 cm",
              "3 cm",
              "1.5 cm"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: Shift = t(1 − 1/n) = 6(1 − 2/3) = 2 cm.",
            "id": "phy-ch09-t2-q9"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Thin Prism Deviation",
            "question": "For a thin prism of small angle A = 6° and refractive index n = 1.5, the angle of deviation δ is:",
            "options": [
              "3°",
              "6°",
              "9°",
              "4°"
            ],
            "answerIndex": 0,
            "rubric": "1 mark: δ = (n − 1)A = (0.5)(6°) = 3°.",
            "id": "phy-ch09-t2-q10"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Compound Microscope Objective",
            "question": "To achieve high magnifying power in a compound microscope, the focal lengths of objective (f_o) and eyepiece (f_e) should be:",
            "options": [
              "Both large",
              "f_o large, f_e small",
              "Both small (with f_o < f_e)",
              "f_o = f_e = large"
            ],
            "answerIndex": 2,
            "rubric": "1 mark: M ≈ (L/f_o)(D/f_e); both f_o and f_e should be small.",
            "id": "phy-ch09-t2-q11"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Cassegrain Telescope",
            "question": "The objective used in a Cassegrain reflecting telescope is a:",
            "options": [
              "Plane mirror",
              "Convex mirror",
              "Parabolic concave mirror with central hole",
              "Biconvex glass lens"
            ],
            "answerIndex": 2,
            "rubric": "1 mark: Concave parabolic primary avoids spherical aberration; convex secondary directs rays through central hole.",
            "id": "phy-ch09-t2-q12"
          },
          {
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Virtual Object Image",
            "question": "Assertion (A): A convex mirror can form a real image if a converging beam of light is directed toward a point behind it (virtual object).\nReason (R): For a convex mirror (f > 0) and a virtual object with 0 < u < f, the mirror formula 1/v = 1/f − 1/u gives v < 0, representing a real image in front of the mirror.",
            "options": [
              "Both Assertion (A) and Reason (R) are true, and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true, but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true, but Reason (R) is false.",
              "Assertion (A) is false, but Reason (R) is true."
            ],
            "answerIndex": 0,
            "rubric": "1 mark: Both A and R are true, and R correctly explains A.",
            "id": "phy-ch09-t2-q13"
          },
          {
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Aperture of Telescope Objective",
            "question": "Assertion (A): Astronomical telescopes use objective lenses or mirrors of very large aperture.\nReason (R): A larger aperture gathers more light, producing brighter images of faint distant stars.",
            "options": [
              "Both Assertion (A) and Reason (R) are true, and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true, but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true, but Reason (R) is false.",
              "Assertion (A) is false, but Reason (R) is true."
            ],
            "answerIndex": 0,
            "rubric": "1 mark: Both A and R are true, and R correctly explains A.",
            "id": "phy-ch09-t2-q14"
          },
          {
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Normal Incidence Prism",
            "question": "Assertion (A): A light ray passing symmetrically through an equilateral prism at minimum deviation travels parallel to the base of the prism.\nReason (R): At minimum deviation, the angle of incidence equals the angle of emergence (i = e) and r₁ = r₂.",
            "options": [
              "Both Assertion (A) and Reason (R) are true, and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true, but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true, but Reason (R) is false.",
              "Assertion (A) is false, but Reason (R) is true."
            ],
            "answerIndex": 0,
            "rubric": "1 mark: Both A and R are true, and R correctly explains A.",
            "id": "phy-ch09-t2-q15"
          },
          {
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Prism Deviation Numerical",
            "question": "A ray of light falls on an equilateral glass prism (A = 60°, n = √2) at an angle of incidence such that it suffers minimum deviation. Find the angle of minimum deviation δ_m and the angle of incidence i.",
            "hint": "Use n = sin[(A + δ_m)/2] / sin(A/2).",
            "rubric": "1 mark for δ_m = 30°; 1 mark for i = 45°.",
            "modelAnswer": "Given: A = 60°, n = √2 ⇒ sin(A/2) = sin 30° = 0.5.\n√2 = sin[(60° + δ_m)/2] / 0.5 ⇒ sin[(60° + δ_m)/2] = √2/2 = 1/√2 = sin 45°.\n(60° + δ_m)/2 = 45° ⇒ 60° + δ_m = 90° ⇒ δ_m = 30°.\nAngle of incidence i = (A + δ_m)/2 = 45°.",
            "id": "phy-ch09-t2-q16"
          },
          {
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Diverging/Converging Apparent Position",
            "question": "A convex lens of focal length 20 cm and a concave lens of focal length 10 cm are placed coaxial and separated by 0 cm (in contact). Find the power and focal length of the combination. If an object sits 50 cm from this combination, locate the image.",
            "hint": "Combine powers P = P₁ + P₂ first, then apply thin lens formula.",
            "rubric": "1 mark for P = −5 D, f = −20 cm; 1 mark for v ≈ −14.3 cm (virtual).",
            "modelAnswer": "P₁ = 1/0.20 = +5 D; P₂ = 1/(−0.10) = −10 D.\nP = +5 − 10 = −5 D ⇒ f = −0.20 m = −20 cm.\nFor u = −50 cm:\n1/v = 1/f + 1/u = −1/20 − 1/50 = −7/100 ⇒ v = −100/7 ≈ −14.3 cm (virtual, erect, on same side as object).",
            "id": "phy-ch09-t2-q17"
          },
          {
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Mirror Real & Virtual Image",
            "question": "Under what condition does a concave mirror produce a virtual, erect, and magnified image? Give the range of magnification m for that case and name one practical use.",
            "hint": "Place object between pole P and principal focus F.",
            "rubric": "1 mark for object between P and F + m > +1; 1 mark for practical use (shaving mirror / dentist mirror).",
            "modelAnswer": "When an object is placed between the pole (P) and principal focus (F) of a concave mirror (0 < |u| < f), it forms a virtual, erect, and magnified image behind the mirror.\nMagnification m is positive and greater than 1 (m > +1).\nPractical use: Shaving mirror / dentist's inspection mirror.",
            "id": "phy-ch09-t2-q18"
          },
          {
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Refracting vs Reflecting Telescope",
            "question": "Write any three advantages of a reflecting telescope (like the Cassegrain telescope) over a refracting telescope. Calculate the magnifying power of a telescope with objective focal length 15 m and eyepiece focal length 1.0 cm in normal adjustment.",
            "hint": "Mention chromatic aberration, spherical aberration, mechanical support/weight, and cost.",
            "rubric": "1.5 marks for 3 distinct advantages; 1.5 marks for M = 1500.",
            "modelAnswer": "Three advantages of reflecting telescopes:\n1. Zero chromatic aberration (mirrors reflect all wavelengths equally).\n2. Parabolic mirrors eliminate spherical aberration.\n3. Easier mechanical support and lighter/cheaper construction (mirrors only need one polished face and can be supported from behind).\n\nMagnifying power (normal adjustment):\nM = f_o / f_e = 1500 cm / 1.0 cm = 1500.",
            "id": "phy-ch09-t2-q19"
          },
          {
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Compound Microscope Numerical",
            "question": "A compound microscope consists of an objective lens of focal length 2.0 cm and an eyepiece of focal length 6.25 cm separated by a distance of 15 cm. How far from the objective should an object be placed so that the final image is formed at the least distance of distinct vision (D = 25 cm)? Also find its magnifying power.",
            "hint": "Work backwards: find u_e for eyepiece (v_e = −25 cm), then v_o = L − |u_e|, then u_o!",
            "rubric": "1 mark for u_e = −5 cm and v_o = +10 cm; 1 mark for u_o = −2.5 cm; 1 mark for M = −20.",
            "modelAnswer": "For eyepiece (v_e = −25 cm, f_e = +6.25 cm):\n1/u_e = 1/v_e − 1/f_e = −1/25 − 1/6.25 = −1/25 − 4/25 = −5/25 = −1/5 ⇒ u_e = −5 cm.\nSince lens separation L = 15 cm, objective image distance v_o = 15 − 5 = +10 cm.\nFor objective (v_o = +10 cm, f_o = +2.0 cm):\n1/u_o = 1/v_o − 1/f_o = 1/10 − 1/2 = −4/10 ⇒ u_o = −2.5 cm.\nObject should be placed 2.5 cm in front of the objective.\nMagnifying power: M = (v_o / u_o)(1 + D / f_e) = (10 / −2.5)(1 + 25 / 6.25) = (−4)(5) = −20.",
            "id": "phy-ch09-t2-q20"
          },
          {
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Lens Submerged Numerical",
            "question": "A convex lens of focal length 15 cm is made of glass (n_g = 1.5). Calculate its focal length when immersed in: (i) water (n_w = 4/3), and (ii) carbon disulphide (n_cs = 1.65). State whether it remains converging in both liquids.",
            "hint": "Use f_L / f_a = (n_g − 1) / (n_g/n_L − 1).",
            "rubric": "1.5 marks for f_water = +60 cm (converging); 1.5 marks for f_cs = −82.5 cm (diverging).",
            "modelAnswer": "Using f_L / f_a = (n_g − 1) / [(n_g / n_L) − 1] with f_a = +15 cm, n_g = 1.5:\n(i) In water (n_w = 4/3):\nf_w = 15 × (1.5 − 1) / [(1.5 × 3/4) − 1] = 15 × 0.5 / (1.125 − 1) = 7.5 / 0.125 = +60 cm (still converging).\n(ii) In carbon disulphide (n_cs = 1.65):\nf_cs = 15 × 0.5 / [(1.5 / 1.65) − 1] = 7.5 / (−0.15 / 1.65) = −7.5 × 11 = −82.5 cm (acts as a diverging lens because n_L > n_g).",
            "id": "phy-ch09-t2-q21"
          },
          {
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "Two-Lens Combination + Separation",
            "question": "(a) Derive the expression for the equivalent focal length f and power P of two thin lenses of focal lengths f₁ and f₂ placed in contact.\n(b) A real object is placed at a distance of 12 cm to the left of a convex lens L₁ (f₁ = +10 cm). A convex lens L₂ (f₂ = +15 cm) is placed 10 cm to the right of L₁. Locate the final image formed by the two-lens system, state its nature (real/virtual), and calculate the total linear magnification.",
            "hint": "Find image I₁ from L₁ (v₁ = +60 cm), then treat I₁ at distance u₂ = +(60 − 10) = +50 cm as a VIRTUAL object for L₂!",
            "rubric": "2 marks for (a) derivation; 3 marks for (b) v₁ = +60 cm, u₂ = +50 cm, v₂ ≈ +11.54 cm (real), m ≈ −1.15.",
            "modelAnswer": "(a) Let object O at u form intermediate image I₁ at v₁ through lens L₁:\n1/v₁ − 1/u = 1/f₁ ...(1)\nI₁ acts as virtual object for lens L₂, forming final image I at v:\n1/v − 1/v₁ = 1/f₂ ...(2)\nAdding (1) and (2): 1/v − 1/u = 1/f₁ + 1/f₂.\nComparing with single equivalent lens (1/v − 1/u = 1/f):\n1/f = 1/f₁ + 1/f₂ and P = P₁ + P₂.\n\n(b) For L₁ (u₁ = −12 cm, f₁ = +10 cm):\n1/v₁ = 1/10 + 1/(−12) = (6 − 5)/60 = +1/60 ⇒ v₁ = +60 cm (to the right of L₁).\nMagnification m₁ = v₁ / u₁ = 60 / (−12) = −5.\nSince L₂ is 10 cm to the right of L₁, I₁ lies 50 cm to the RIGHT of L₂ (virtual object: u₂ = +50 cm).\nFor L₂ (u₂ = +50 cm, f₂ = +15 cm):\n1/v₂ = 1/f₂ + 1/u₂ = 1/15 + 1/50 = (10 + 3)/150 = 13/150 ⇒ v₂ = 150/13 ≈ +11.54 cm (real image, 11.54 cm to the right of L₂).\nMagnification m₂ = v₂ / u₂ = (150/13) / 50 = +3/13 ≈ +0.231.\nTotal magnification: m = m₁ × m₂ = (−5)(3/13) = −15/13 ≈ −1.15 (real, inverted, slightly enlarged).",
            "id": "phy-ch09-t2-q22"
          },
          {
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "Telescope Ray Path & Numerical",
            "question": "Explain the working of an astronomical refracting telescope forming the final image at: (i) infinity (normal adjustment), and (ii) the least distance of distinct vision (D = 25 cm). Write the magnifying power and tube length in both cases. An astronomical telescope uses an objective of focal length 150 cm and eyepiece of focal length 5 cm. Compare its magnifying power and tube length in both adjustments.",
            "hint": "Compare M_∞ = f_o/f_e vs M_D = (f_o/f_e)(1 + f_e/D).",
            "rubric": "2 marks for working & ray geometry descriptions; 1 mark for both formulas; 2 marks for numerical comparison (M_∞ = 30, L_∞ = 155 cm vs M_D = 36, L_D ≈ 154.17 cm).",
            "modelAnswer": "(i) Normal adjustment (image at ∞): Objective forms real, inverted, diminished image A'B' of distant object right at its focal plane F_o. Eyepiece is placed so F_e coincides with F_o; parallel rays emerge into the relaxed eye.\nMagnifying power: M_∞ = −f_o / f_e; Tube length: L_∞ = f_o + f_e.\n\n(ii) Near-point adjustment (image at D = 25 cm): Eyepiece is moved slightly inward so A'B' lies between its optical centre and F_e, producing a final virtual, inverted magnified image at distance D.\nMagnifying power: M_D = −(f_o / f_e)(1 + f_e / D); Tube length: L_D = f_o + |u_e|.\n\nNumerical (f_o = 150 cm, f_e = 5 cm, D = 25 cm):\n- Normal adjustment: |M_∞| = 150 / 5 = 30; L_∞ = 150 + 5 = 155 cm.\n- Near-point adjustment: |M_D| = (150 / 5)(1 + 5 / 25) = 30 × 1.2 = 36.\nFor u_e: 1/u_e = −1/25 − 1/5 = −6/25 ⇒ |u_e| = 25/6 ≈ 4.17 cm.\nTube length: L_D = 150 + 4.17 = 154.17 cm.",
            "id": "phy-ch09-t2-q23"
          }
        ]
      },
      {
        "id": "phy-ch09-t3",
        "title": "Mastery / Tough Test — Ray Optics and Optical Instruments",
        "level": 3,
        "levelLabel": "Mastery / Tough",
        "durationMins": 90,
        "totalMarks": 40,
        "sourceTag": "HOTS & Competency 2026-27",
        "questions": [
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Bulb Underwater Disk",
            "question": "A point source of light is placed at depth h below the surface of water of refractive index n. The radius R of the circular patch on the water surface through which light escapes into air is:",
            "options": [
              "h / √(n² − 1)",
              "h √(n² − 1)",
              "h / n",
              "h n"
            ],
            "answerIndex": 0,
            "rubric": "1 mark: tan i_c = R/h and sin i_c = 1/n ⇒ R = h/√(n² − 1).",
            "id": "phy-ch09-t3-q1"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Grazing Emergence Prism",
            "question": "A ray of light hits one face of a prism (angle A) normally and just grazes the second face upon exiting (e = 90°). The refractive index of the prism is:",
            "options": [
              "sin A",
              "1 / sin A",
              "1 / cos A",
              "tan A"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: r₁ = 0 ⇒ r₂ = A = i_c ⇒ n = 1/sin A.",
            "id": "phy-ch09-t3-q2"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Silvered Plano-Convex Lens",
            "question": "The plane face of a plano-convex lens of focal length f is silvered. It behaves like a concave mirror of effective focal length:",
            "options": [
              "f",
              "f / 2",
              "2f",
              "f / 4"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: P_eff = 2P_L + P_m = 2/f + 0 ⇒ f_eff = f/2.",
            "id": "phy-ch09-t3-q3"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Double Concave Air Bubble",
            "question": "An air bubble inside water (n = 4/3) behaves as a:",
            "options": [
              "Converging lens",
              "Diverging lens",
              "Plane mirror",
              "Glass prism"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: Shape is convex, but n_air < n_water reverses bending → diverging lens.",
            "id": "phy-ch09-t3-q4"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Minimum Object-Image Distance",
            "question": "The minimum distance between a real object and its real image formed by a convex lens of focal length f is:",
            "options": [
              "f",
              "2f",
              "3f",
              "4f"
            ],
            "answerIndex": 3,
            "rubric": "1 mark: At u = −2f, v = +2f ⇒ distance = 4f (minimum real-to-real separation).",
            "id": "phy-ch09-t3-q5"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Displacement Method",
            "question": "In the lens displacement method, a sharp real image is formed on a fixed screen for two lens positions separated by d (total object-screen distance D > 4f). The focal length of the lens is:",
            "options": [
              "(D² − d²) / (4D)",
              "(D² + d²) / (4D)",
              "(D − d) / 4",
              "D / 4"
            ],
            "answerIndex": 0,
            "rubric": "1 mark: Classic formula f = (D² − d²) / (4D).",
            "id": "phy-ch09-t3-q6"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Prism Max Angle for No Exit",
            "question": "The maximum refracting angle A of a prism of refractive index n such that NO light ray can emerge from the second face regardless of incidence angle is:",
            "options": [
              "i_c",
              "2 i_c",
              "90° − i_c",
              "90°"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: Maximum r₁ = i_c; for no emergence at any i, r₂ = A − r₁ > i_c ⇒ A > 2i_c.",
            "id": "phy-ch09-t3-q7"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Concave Mirror Fluid",
            "question": "If a concave mirror of focal length 20 cm in air is completely submerged in water (n = 4/3), its focal length becomes:",
            "options": [
              "15 cm",
              "20 cm",
              "26.7 cm",
              "80 cm"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: Laws of reflection do not depend on surrounding medium → f stays 20 cm!",
            "id": "phy-ch09-t3-q8"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Deviation by Two Plane Mirrors",
            "question": "Two plane mirrors are inclined at angle θ = 60°. A ray hits one mirror and reflects off the second. The net deviation suffered by the ray (independent of angle of incidence) is:",
            "options": [
              "60°",
              "120°",
              "240°",
              "180°"
            ],
            "answerIndex": 2,
            "rubric": "1 mark: δ = 360° − 2θ = 360° − 120° = 240°.",
            "id": "phy-ch09-t3-q9"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Spherical Surface Virtual Image",
            "question": "A tiny air bubble trapped inside a solid glass sphere (n = 1.5, radius 10 cm) sits 4 cm from the centre. Viewed from the nearer side, it appears at distance (from the nearer surface):",
            "options": [
              "6.0 cm",
              "5.0 cm",
              "4.5 cm",
              "7.5 cm"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: Glass (n₁=1.5) → air (n₂=1.0), concave surface from inside R = −10 cm, u = −6 cm: 1/v − 1.5/(−6) = (1−1.5)/(−10) ⇒ 1/v + 0.25 = 0.05 ⇒ 1/v = −0.2 ⇒ v = −5.0 cm.",
            "id": "phy-ch09-t3-q10"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Terrestrial Telescope",
            "question": "A terrestrial telescope differs from an astronomical telescope because it produces an erect image using an extra:",
            "options": [
              "Diverging lens",
              "Erecting lens between objective and eyepiece",
              "Plane mirror in front",
              "Prism of angle 10°"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: Adding a converging erecting lens adds 4f_erect to length and flips the image upright.",
            "id": "phy-ch09-t3-q11"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Apparent Shift Compound Slab",
            "question": "A vessel contains two immiscible liquids: 6 cm of liquid A (n = 1.5) on top of 8 cm of liquid B (n = 4/3). Viewed normally from above, the apparent depth of the bottom is:",
            "options": [
              "14 cm",
              "10 cm",
              "9 cm",
              "11 cm"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: d_app = 6/1.5 + 8/(4/3) = 4 + 6 = 10 cm.",
            "id": "phy-ch09-t3-q12"
          },
          {
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Mirror vs Lens Immersion",
            "question": "Assertion (A): Submerging a glass lens in water changes its focal length dramatically, whereas submerging a concave mirror in water leaves its focal length unchanged.\nReason (R): Refraction depends on relative refractive index, whereas the law of reflection is independent of the surrounding medium.",
            "options": [
              "Both Assertion (A) and Reason (R) are true, and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true, but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true, but Reason (R) is false.",
              "Assertion (A) is false, but Reason (R) is true."
            ],
            "answerIndex": 0,
            "rubric": "1 mark: Both A and R are true, and R correctly explains A.",
            "id": "phy-ch09-t3-q13"
          },
          {
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Optical Fibre Bending",
            "question": "Assertion (A): Light inside an optical fibre fails to escape even when the fibre is gently bent around corners.\nReason (R): As long as bending keeps the internal angle of incidence greater than the critical angle, total internal reflection continues cleanly.",
            "options": [
              "Both Assertion (A) and Reason (R) are true, and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true, but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true, but Reason (R) is false.",
              "Assertion (A) is false, but Reason (R) is true."
            ],
            "answerIndex": 0,
            "rubric": "1 mark: Both A and R are true, and R correctly explains A.",
            "id": "phy-ch09-t3-q14"
          },
          {
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Silvered Convex Mirror",
            "question": "Assertion (A): A biconvex lens made of glass placed in water always forms a magnified real image of a distant object.\nReason (R): For a biconvex glass lens in water, f_water ≈ 4 f_air, which is still positive (converging).",
            "options": [
              "Both Assertion (A) and Reason (R) are true, and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true, but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true, but Reason (R) is false.",
              "Assertion (A) is false, but Reason (R) is true."
            ],
            "answerIndex": 3,
            "rubric": "1 mark: A is false (a distant object forms a DIMINISHED real image at the focus), R is true.",
            "id": "phy-ch09-t3-q15"
          },
          {
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Circle of Illuminance Numerical",
            "question": "A small LED bulb is placed at the bottom of a swimming pool at a depth of 0.80 m. Calculate the area of the water surface through which light emerges into the air. (n_water = 4/3)",
            "hint": "Use R = h / √(n² − 1) and Area = πR².",
            "rubric": "1 mark for R ≈ 0.907 m; 1 mark for Area = πR² ≈ 2.58–2.6 m².",
            "modelAnswer": "Given: h = 0.80 m, n = 4/3 ⇒ n² − 1 = 16/9 − 1 = 7/9.\nRadius R = h / √(n² − 1) = 0.80 / (√7/3) = 2.4 / √7 ≈ 0.907 m.\nArea A = π R² = π × (5.76 / 7) ≈ 2.59 m² (≈ 2.6 m²).",
            "id": "phy-ch09-t3-q16"
          },
          {
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Small Prism Total Deviation",
            "question": "A thin prism of refracting angle 5° and refractive index 1.50 is combined with another thin prism of refractive index 1.75 in opposite orientation to produce zero net deviation. Find the refracting angle A₂ of the second prism.",
            "hint": "Set net deviation δ₁ − δ₂ = 0 ⇒ (n₁ − 1)A₁ = (n₂ − 1)A₂.",
            "rubric": "1 mark for condition; 1 mark for A₂ = 3.33°.",
            "modelAnswer": "For zero net deviation: (n₁ − 1)A₁ = (n₂ − 1)A₂.\n(1.50 − 1) × 5° = (1.75 − 1) × A₂\n2.5° = 0.75 × A₂ ⇒ A₂ = 2.5 / 0.75 = 10/3 ≈ 3.33°.",
            "id": "phy-ch09-t3-q17"
          },
          {
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Equivalent Focal Length Separated Lenses",
            "question": "A convex lens of focal length 30 cm is placed 20 cm in front of a convex lens of focal length 20 cm. A parallel beam of light strikes the first lens. Locate where the beam comes to a final focus relative to the second lens.",
            "hint": "First lens focuses parallel rays at +30 cm, which is +10 cm behind the second lens (virtual object u₂ = +10 cm).",
            "rubric": "1 mark for u₂ = +10 cm; 1 mark for v₂ = +6.67 cm behind second lens.",
            "modelAnswer": "First lens focuses parallel rays at v₁ = +30 cm behind L₁.\nSince L₂ is 20 cm behind L₁, the converging beam heads to a point 10 cm behind L₂ (virtual object: u₂ = +10 cm).\nFor L₂ (f₂ = +20 cm): 1/v₂ = 1/f₂ + 1/u₂ = 1/20 + 1/10 = 3/20 ⇒ v₂ = +20/3 ≈ +6.67 cm behind L₂.",
            "id": "phy-ch09-t3-q18"
          },
          {
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Sphere Refraction Numerical",
            "question": "A mark placed on the surface of a glass sphere of radius 10 cm (n = 1.5) is viewed from the diametrically opposite side through the glass. Find the exact apparent position of the mark from the viewing surface.",
            "hint": "Glass (n₁ = 1.5) → air (n₂ = 1.0), u = −20 cm (diameter), R = −10 cm (centre is inside!).",
            "rubric": "1 mark for correct sign values u = −20, R = −10; 1 mark for formula substitution; 1 mark for v = −40 cm.",
            "modelAnswer": "Light travels from glass (n₁ = 1.5) to air (n₂ = 1.0).\nObject distance from viewing surface: u = −2R = −20 cm.\nCentre of curvature lies on the object side: R = −10 cm.\nApplying n₂/v − n₁/u = (n₂ − n₁)/R:\n1.0/v − 1.5/(−20) = (1.0 − 1.5)/(−10)\n1/v + 0.075 = +0.05\n1/v = 0.05 − 0.075 = −0.025 ⇒ v = −40 cm.\nThe virtual image appears 40 cm inside from the viewing surface (20 cm behind the mark).",
            "id": "phy-ch09-t3-q19"
          },
          {
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Silvered Lens / Mirror Combo",
            "question": "A point object is placed 15 cm in front of a convex lens of focal length 10 cm. On the other side of the lens, a convex mirror of radius of curvature 20 cm (f_m = +10 cm) is placed 10 cm behind the lens. Show where the final image forms after reflection and verify if rays retrace their path.",
            "hint": "Find v₁ from lens = +30 cm ⇒ hits mirror at virtual object u_m = +20 cm = R_m = 2f_m!",
            "rubric": "1.5 marks for v₁ = +30 cm; 1.5 marks for showing rays strike convex mirror normally (at C) and retrace to the object at 15 cm!",
            "modelAnswer": "For convex lens (u = −15 cm, f = +10 cm):\n1/v₁ = 1/10 + 1/(−15) = (3 − 2)/30 = +1/30 ⇒ v₁ = +30 cm (behind lens).\nConvex mirror sits 10 cm behind lens, so I₁ is at +20 cm behind the mirror.\nNotice radius of curvature of the convex mirror is R = 20 cm, meaning the converging rays are aimed directly at the mirror's centre of curvature C!\nTherefore, the rays strike the convex mirror normally (i = 0°), reflect straight back along the same paths, pass back through the lens, and form a final real image coinciding exactly with the object (15 cm in front of the lens).",
            "id": "phy-ch09-t3-q20"
          },
          {
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Minimum Object-Screen Proof",
            "question": "Prove that for a convex lens of focal length f, the minimum distance between a real object and its real image is 4f. Also find the focal length of a convex lens if two sharp images are formed on a screen 90 cm from the object when the lens is shifted by 20 cm between positions.",
            "hint": "Use D = |u| + v, substitute v = uf/(u−f), apply discriminant ≥ 0; then f = (D² − d²)/(4D).",
            "rubric": "1.5 marks for proving D ≥ 4f; 1.5 marks for f = (90² − 20²)/(360) ≈ 21.4 cm.",
            "modelAnswer": "Let distance between real object and screen be D. Set |u| = x, so v = D − x.\nLens formula: 1/(D − x) − 1/(−x) = 1/f ⇒ 1/(D − x) + 1/x = 1/f.\nD / [x(D − x)] = 1/f ⇒ x² − Dx + Df = 0.\nFor real object positions x, discriminant Δ ≥ 0:\nD² − 4Df ≥ 0 ⇒ D ≥ 4f.\nThus minimum separation is D_min = 4f (at x = 2f).\n\nDisplacement method numerical (D = 90 cm, d = 20 cm):\nf = (D² − d²) / (4D) = (8100 − 400) / 360 = 7700 / 360 ≈ 21.4 cm.",
            "id": "phy-ch09-t3-q21"
          },
          {
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "Prism Critical Emergence & Minimum Angle",
            "question": "A light ray is incident on face AB of a glass prism (refracting angle A = 60°, refractive index n = 1.5) in air.\n(a) Calculate the critical angle i_c for the glass-air interface. (Given sin 41.8° = 2/3)\n(b) Find the minimum angle of incidence i_min at face AB such that the ray just emerges (grazing emergence, e = 90°) from the opposite face AC.\n(c) Calculate the total deviation produced at this grazing emergence.\n(d) Explain what happens if the ray strikes face AB at an angle smaller than i_min.",
            "hint": "At grazing emergence r₂ = i_c = 41.8°, so r₁ = A − i_c = 18.2°; then sin i_min = n sin r₁.",
            "rubric": "1 mark for (a) i_c ≈ 41.8°; 2 marks for (b) r₁ = 18.2°, i_min ≈ 27.9°; 1 mark for (c) δ = i_min + 90° − 60° ≈ 57.9°; 1 mark for (d) TIR at second face.",
            "modelAnswer": "(a) sin i_c = 1 / n = 1 / 1.5 = 2/3 ⇒ i_c ≈ 41.8°.\n\n(b) For grazing emergence at face AC: e = 90° ⇒ r₂ = i_c = 41.8°.\nFrom r₁ + r₂ = A:\nr₁ = A − r₂ = 60° − 41.8° = 18.2°.\nApplying Snell's law at face AB:\nsin i_min = n sin r₁ = 1.5 × sin(18.2°) ≈ 1.5 × 0.3123 ≈ 0.4685.\ni_min = sin⁻¹(0.4685) ≈ 27.9°.\n\n(c) Total deviation at grazing emergence:\nδ = i_min + e − A = 27.9° + 90° − 60° = 57.9°.\n\n(d) If i < i_min, then r₁ decreases below 18.2°, causing r₂ = A − r₁ to exceed the critical angle 41.8°. Therefore, the ray undergoes total internal reflection at face AC and does not emerge from that face.",
            "id": "phy-ch09-t3-q22"
          },
          {
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "Case-Based: Optical Fibre & Endoscopy",
            "question": "Read carefully: Medical endoscopes and high-speed broadband cables use step-index optical fibres consisting of a silica glass core (n₁ = 1.50) surrounded by a lower-index cladding (n₂ = 1.44).\n(a) State why a cladding layer of lower refractive index (n₂ < n₁) is essential around the core instead of leaving the core bare.\n(b) Calculate the critical angle i_c at the core-cladding boundary. (sin 73.7° = 0.96)\n(c) Find the maximum angle of incidence (acceptance angle θ_a) at the flat air-core entrance face (n_air = 1.0) so that light undergoes TIR inside the fibre.\n(d) Give one practical reason why optical fibres have replaced copper cables for long-distance internet trunks.",
            "hint": "For acceptance angle, r₁ = 90° − i_c ⇒ sin θ_a = n₁ sin(90° − i_c) = √(n₁² − n₂²)!",
            "rubric": "1 mark for (a); 1 mark for (b) i_c ≈ 73.7°; 2 marks for (c) NA = √(n₁² − n₂²) ≈ 0.42, θ_a ≈ 24.8°; 1 mark for (d).",
            "modelAnswer": "(a) A lower-index cladding satisfies the denser-to-rarer condition required for TIR, protects the fragile core surface from scratches/dirt/moisture that would scatter light, and prevents optical crosstalk between adjacent fibres in a bundle.\n\n(b) At the core-cladding boundary:\nsin i_c = n₂ / n₁ = 1.44 / 1.50 = 0.96 ⇒ i_c ≈ 73.7°.\n\n(c) For grazing TIR inside, r = 90° − i_c.\nApplying Snell's law at the air-core entry face:\nsin θ_a = n₁ sin(90° − i_c) = n₁ cos i_c = n₁ √(1 − n₂²/n₁²) = √(n₁² − n₂²).\n= √(1.50² − 1.44²) = √(2.25 − 2.0736) = √0.1764 = 0.42.\nMaximum acceptance angle: θ_a = sin⁻¹(0.42) ≈ 24.8°.\n\n(d) Optical fibres offer vastly higher bandwidth (data carrying capacity), negligible signal attenuation over kilometres, and complete immunity to electromagnetic interference compared to copper wires.",
            "id": "phy-ch09-t3-q23"
          }
        ]
      }
    ]
  },
  {
    "id": "phy-ch10",
    "number": 10,
    "title": "Wave Optics",
    "unit": "Unit VI: Optics",
    "book": "NCERT Part II",
    "weightage": 6,
    "keyTopics": [
      "Wavefront & Huygens' principle (reflection & refraction proofs)",
      "Coherent sources & interference (intensity ratio)",
      "Young's double slit experiment (fringe width & conditions)",
      "Single slit diffraction (qualitative, central maximum width)"
    ],
    "deletedTopics": [
      "Polarisation of light, Brewster's law, Malus's law & Polaroids",
      "Resolving power of microscope and telescope",
      "Fresnel distance / validity of ray optics",
      "Detailed derivation of YDSE fringe width expression (conceptual + numericals retained)"
    ],
    "tests": [
      {
        "id": "phy-ch10-t1",
        "title": "Foundation Test — Wave Optics",
        "level": 1,
        "levelLabel": "Foundation",
        "durationMins": 60,
        "totalMarks": 40,
        "sourceTag": "NCERT Direct & Core (2026-27)",
        "questions": [
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Wavefront Point Source",
            "question": "The shape of a wavefront emitted by a point source of light placed in a homogeneous isotropic medium is:",
            "options": [
              "Planar",
              "Cylindrical",
              "Spherical",
              "Conical"
            ],
            "answerIndex": 2,
            "rubric": "1 mark: Wavefront from a point source is a concentric sphere.",
            "id": "phy-ch10-t1-q1"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Wavefront Distant Source",
            "question": "A small portion of a wavefront coming from a very distant star (at infinity) behaves as a:",
            "options": [
              "Spherical wavefront",
              "Cylindrical wavefront",
              "Plane wavefront",
              "Elliptical wavefront"
            ],
            "answerIndex": 2,
            "rubric": "1 mark: Very large radius of curvature approximates a plane wavefront.",
            "id": "phy-ch10-t1-q2"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Huygens' Principle",
            "question": "Rays of light are always oriented relative to the wavefront at an angle of:",
            "options": [
              "0°",
              "45°",
              "60°",
              "90°"
            ],
            "answerIndex": 3,
            "rubric": "1 mark: Rays are always perpendicular (normal) to the wavefront.",
            "id": "phy-ch10-t1-q3"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Coherent Sources",
            "question": "Two light sources are said to be coherent if they emit waves of the same frequency having:",
            "options": [
              "Identical intensity only",
              "Constant (zero or fixed) phase difference",
              "Randomly varying phase difference",
              "Different wavelengths"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: Coherent sources maintain same frequency/wavelength and constant phase difference.",
            "id": "phy-ch10-t1-q4"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Constructive Interference",
            "question": "The condition for constructive interference (bright fringe) in terms of path difference Δx is:",
            "options": [
              "Δx = nλ",
              "Δx = (n + ½)λ",
              "Δx = (2n + 1)λ/4",
              "Δx = nλ/2"
            ],
            "answerIndex": 0,
            "rubric": "1 mark: Δx = nλ (n = 0, 1, 2, ...).",
            "id": "phy-ch10-t1-q5"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Destructive Interference",
            "question": "The condition for destructive interference (dark fringe) in terms of phase difference Δφ is:",
            "options": [
              "Δφ = 2nπ",
              "Δφ = (2n + 1)π",
              "Δφ = nπ/2",
              "Δφ = 4nπ"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: Odd multiples of π give cos Δφ = −1 (destructive).",
            "id": "phy-ch10-t1-q6"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "YDSE Fringe Width",
            "question": "In Young's double slit experiment, the fringe width β is given by:",
            "options": [
              "β = λd / D",
              "β = λD / d",
              "β = dD / λ",
              "β = λ / (dD)"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: β = λD / d.",
            "id": "phy-ch10-t1-q7"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "YDSE Wavelength Change",
            "question": "If red light in Young's double slit experiment is replaced by blue light (keeping D and d fixed), the fringe width:",
            "options": [
              "Increases",
              "Decreases",
              "Remains unchanged",
              "Disappears"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: λ_blue < λ_red ⇒ β = λD/d decreases.",
            "id": "phy-ch10-t1-q8"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "YDSE Water",
            "question": "If the entire Young's double slit apparatus is immersed in water (n = 4/3), the fringe width becomes:",
            "options": [
              "4/3 times",
              "3/4 times",
              "Unchanged",
              "16/9 times"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: λ' = λ/n ⇒ β' = β/n = 3β/4.",
            "id": "phy-ch10-t1-q9"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Single Slit Central Max",
            "question": "In single-slit diffraction (slit width a, wavelength λ), the angular width of the central bright maximum is:",
            "options": [
              "λ / a",
              "2λ / a",
              "λ / (2a)",
              "a / λ"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: First minima lie at ±λ/a ⇒ total angular width = 2λ/a.",
            "id": "phy-ch10-t1-q10"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Intensity Ratio Equal Amplitudes",
            "question": "Two coherent waves each of intensity I₀ interfere constructively. The resultant intensity at a bright fringe is:",
            "options": [
              "I₀",
              "2I₀",
              "4I₀",
              "I₀/2"
            ],
            "answerIndex": 2,
            "rubric": "1 mark: I_max = (√I₀ + √I₀)² = 4I₀.",
            "id": "phy-ch10-t1-q11"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Interference & Energy",
            "question": "In the phenomenon of interference of light, energy is:",
            "options": [
              "Created at bright fringes",
              "Destroyed at dark fringes",
              "Redistributed from dark to bright fringes (conserved overall)",
              "Converted into heat"
            ],
            "answerIndex": 2,
            "rubric": "1 mark: Total energy is strictly conserved; average intensity equals I₁ + I₂.",
            "id": "phy-ch10-t1-q12"
          },
          {
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Two Independent Bulbs",
            "question": "Assertion (A): Two identical independent sodium lamps placed side by side do not produce a sustained visible interference pattern on a screen.\nReason (R): Independent light sources emit waves with rapidly and randomly varying phase differences, making them incoherent.",
            "options": [
              "Both Assertion (A) and Reason (R) are true, and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true, but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true, but Reason (R) is false.",
              "Assertion (A) is false, but Reason (R) is true."
            ],
            "answerIndex": 0,
            "rubric": "1 mark: Both A and R are true, and R correctly explains A.",
            "id": "phy-ch10-t1-q13"
          },
          {
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Fringe Width in Diffraction",
            "question": "Assertion (A): In single-slit diffraction, the central maximum is twice as wide as any secondary maximum.\nReason (R): The first minima occur at θ = ±λ/a, while subsequent minima occur at ±2λ/a, ±3λ/a, etc.",
            "options": [
              "Both Assertion (A) and Reason (R) are true, and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true, but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true, but Reason (R) is false.",
              "Assertion (A) is false, but Reason (R) is true."
            ],
            "answerIndex": 0,
            "rubric": "1 mark: Both A and R are true, and R correctly explains A.",
            "id": "phy-ch10-t1-q14"
          },
          {
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Refraction & Frequency",
            "question": "Assertion (A): When a plane light wave refracts from air into glass, its speed decreases and its frequency also decreases.\nReason (R): The refractive index n equals c/v = λ_air / λ_glass.",
            "options": [
              "Both Assertion (A) and Reason (R) are true, and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true, but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true, but Reason (R) is false.",
              "Assertion (A) is false, but Reason (R) is true."
            ],
            "answerIndex": 3,
            "rubric": "1 mark: A is false (frequency stays constant), R is true.",
            "id": "phy-ch10-t1-q15"
          },
          {
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Define Wavefront & Types",
            "question": "Define a wavefront. State the shape of the wavefront produced by: (i) a point source at finite distance, and (ii) a linear (slit) source at finite distance.",
            "hint": "Locus of all particles oscillating in the same phase.",
            "rubric": "1 mark for definition; 1 mark for spherical and cylindrical shapes.",
            "modelAnswer": "A wavefront is the continuous locus of all points in a medium that are vibrating in the same phase at a given instant.\n(i) Point source at finite distance: Spherical wavefront.\n(ii) Linear (narrow slit) source at finite distance: Cylindrical wavefront.",
            "id": "phy-ch10-t1-q16"
          },
          {
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "YDSE Fringe Width Numerical",
            "question": "In Young's double slit experiment, the slits are separated by 0.28 mm and the screen is placed 1.4 m away. The distance between the central bright fringe and the fourth bright fringe is measured to be 1.2 cm. Determine the wavelength of light used.",
            "hint": "Use y₄ = 4β = 4λD/d and solve for λ.",
            "rubric": "1 mark for β = 3 mm (or formula y₄ = 4λD/d); 1 mark for λ = 600 nm (6 × 10⁻⁷ m).",
            "modelAnswer": "Given: d = 0.28 mm = 2.8 × 10⁻⁴ m, D = 1.4 m, y₄ = 1.2 cm = 1.2 × 10⁻² m.\ny₄ = 4 λ D / d ⇒ λ = (y₄ × d) / (4D)\n= (1.2 × 10⁻² × 2.8 × 10⁻⁴) / (4 × 1.4) = (3.36 × 10⁻⁶) / 5.6 = 6.0 × 10⁻⁷ m = 600 nm.",
            "id": "phy-ch10-t1-q17"
          },
          {
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Single Slit Numerical",
            "question": "Light of wavelength 500 nm passes through a single narrow slit of width 0.2 mm and forms a diffraction pattern on a screen 1.0 m away. Calculate the angular width and linear width of the central maximum.",
            "hint": "Angular width = 2λ/a; linear width = 2λD/a.",
            "rubric": "1 mark for angular width = 5 × 10⁻³ rad; 1 mark for linear width = 5 mm.",
            "modelAnswer": "Given: λ = 500 × 10⁻⁹ m = 5 × 10⁻⁷ m, a = 0.2 × 10⁻³ m = 2 × 10⁻⁴ m, D = 1.0 m.\nAngular width: θ = 2λ / a = (2 × 5 × 10⁻⁷) / (2 × 10⁻⁴) = 5 × 10⁻³ rad.\nLinear width: W = 2λD / a = θ × D = 5 × 10⁻³ m = 5.0 mm.",
            "id": "phy-ch10-t1-q18"
          },
          {
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Huygens Reflection Proof",
            "question": "Using Huygens' principle, prove the law of reflection (angle of incidence i equals angle of reflection r) for a plane wavefront incident obliquely on a plane reflecting mirror.",
            "hint": "Compare right triangles ABC and ADC sharing hypotenuse AC with BC = AD = vt.",
            "rubric": "1 mark for Huygens wavefront setup; 1.5 marks for congruent triangle proof; 0.5 mark for concluding ∠i = ∠r.",
            "modelAnswer": "Consider a plane wavefront AB incident at angle i on reflecting surface MN at t = 0. While wavelet from B travels distance BC = vt to strike the mirror at C, secondary wavelet from A expands in the same medium to radius AD = vt.\nDraw tangent plane CD from C to this hemisphere of radius vt; CD represents the reflected wavefront making angle r with MN.\nIn right-angled triangles ΔABC and ΔADC:\n1. ∠B = ∠D = 90°\n2. Hypotenuse AC is common\n3. Side BC = AD = vt\nBy RHS congruence, ΔABC ≅ ΔADC.\nHence ∠BAC = ∠DCA ⇒ i = r (law of reflection proved).",
            "id": "phy-ch10-t1-q19"
          },
          {
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Sustained Interference Conditions",
            "question": "State any three essential conditions required to obtain a clear, sustained interference pattern on a screen.",
            "hint": "Cover coherence, equal/comparable amplitudes, narrow/close slits, and monochromatic light.",
            "rubric": "1 mark for each distinct accurate condition (total 3 marks).",
            "modelAnswer": "Three essential conditions for sustained interference:\n1. The two interfering sources must be strictly coherent (same frequency and constant phase difference).\n2. The sources should be very narrow and placed close together (small d) so that fringe width β = λD/d is clearly distinguishable.\n3. The amplitudes (intensities) of the two waves should be equal or nearly equal to produce good contrast (distinct dark minima).\n(Also: monochromatic light avoids overlapping coloured fringes.)",
            "id": "phy-ch10-t1-q20"
          },
          {
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Interference vs Diffraction",
            "question": "List any three key differences between interference (Young's double slit) and diffraction (single slit) patterns.",
            "hint": "Compare origin, fringe width, and intensity of bright maxima.",
            "rubric": "1 mark for each accurate contrasting pair (total 3 marks).",
            "modelAnswer": "1. Origin: Interference is caused by superposition of waves from two separate coherent slits; diffraction is caused by superposition of secondary wavelets from different parts of a single wavefront.\n2. Fringe width: In interference, all bright and dark fringes are of equal width (β = λD/d). In diffraction, the central maximum is twice as wide (2λD/a) as the secondary maxima (λD/a).\n3. Intensity: In interference (equal slits), all bright fringes have equal intensity. In diffraction, intensity falls rapidly for successive secondary maxima away from the centre.",
            "id": "phy-ch10-t1-q21"
          },
          {
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "Huygens Refraction (Snell's Law) Proof",
            "question": "State Huygens' principle. Using it, verify Snell's law of refraction (sin i / sin r = v₁/v₂ = n₂₁) when a plane wavefront passes obliquely from a rarer medium (speed v₁) into a denser medium (speed v₂ < v₁).",
            "hint": "In time t, wavelet travels BC = v₁t in medium 1 and AD = v₂t in medium 2; take ratio sin i / sin r.",
            "rubric": "1.5 marks for Huygens' two postulates; 2.5 marks for geometric proof deriving sin i / sin r = v₁/v₂; 1 mark for relating to refractive index & noting frequency stays constant.",
            "modelAnswer": "Huygens' Principle:\n1. Every point on a given wavefront acts as a fresh source of secondary spherical wavelets travelling outward at the speed of light in that medium.\n2. The new wavefront at any later instant is the forward common tangential envelope to all these secondary wavelets.\n\nRefraction Proof: Let plane wavefront AB hit boundary PP' at angle i at t = 0. Edge B reaches C in medium 1 in time t: distance BC = v₁t.\nIn the same time t, wavelet from A travels distance AD = v₂t inside medium 2 (v₂ < v₁).\nDraw tangent plane CD from C to the arc of radius AD = v₂t; CD is the refracted wavefront making angle r with PP'.\nIn right ΔABC: sin i = BC / AC = v₁t / AC.\nIn right ΔADC: sin r = AD / AC = v₂t / AC.\nDividing the two:\nsin i / sin r = v₁ / v₂ = n₂₁ (constant — Snell's Law!).\nAlso, since v = νλ and frequency ν stays constant across the boundary, n₂₁ = λ₁ / λ₂.",
            "id": "phy-ch10-t1-q22"
          },
          {
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "YDSE Intensity & Contrast Analysis",
            "question": "(a) Two coherent monochromatic sources of intensities I₁ and I₂ interfere with phase difference φ. Write the resultant intensity formula I = I₁ + I₂ + 2√(I₁I₂) cos φ and derive it by vector/trigonometric addition of amplitudes y₁ = a₁ sin ωt and y₂ = a₂ sin(ωt + φ).\n(b) Calculate the ratio of maximum intensity (I_max) to minimum intensity (I_min) if the two slits have widths in the ratio 4 : 9 (intensity ∝ slit width).\n(c) What is the resultant intensity at a point where path difference is λ/3 (assuming I₁ = I₂ = I₀)?",
            "hint": "Note a₁/a₂ = √(I₁/I₂) = 2/3, and phase difference φ = (2π/λ)Δx.",
            "rubric": "2.5 marks for amplitude/intensity derivation; 1.5 marks for I_max/I_min = 25:1; 1 mark for I(λ/3) = I₀.",
            "modelAnswer": "(a) y = y₁ + y₂ = a₁ sin(ωt) + a₂ sin(ωt + φ) = (a₁ + a₂ cos φ) sin(ωt) + (a₂ sin φ) cos(ωt).\nSetting a₁ + a₂ cos φ = A cos θ and a₂ sin φ = A sin θ, squaring and adding:\nA² = a₁² + a₂² + 2a₁a₂ cos φ.\nSince intensity I ∝ A²:\nI = I₁ + I₂ + 2√(I₁I₂) cos φ.\n\n(b) Slit width ratio = I₁ / I₂ = 4 / 9 ⇒ amplitude ratio a₁ / a₂ = √(4/9) = 2 / 3.\nI_max / I_min = (a₁ + a₂)² / (a₁ − a₂)² = (2 + 3)² / (2 − 3)² = 25 / 1 = 25 : 1.\n\n(c) Path difference Δx = λ/3 ⇒ phase difference φ = (2π/λ)(λ/3) = 2π/3 = 120° (cos 120° = −1/2).\nWith I₁ = I₂ = I₀:\nI = I₀ + I₀ + 2I₀(−1/2) = I₀.",
            "id": "phy-ch10-t1-q23"
          }
        ]
      },
      {
        "id": "phy-ch10-t2",
        "title": "Board Standard Test — Wave Optics",
        "level": 2,
        "levelLabel": "Board Standard",
        "durationMins": 75,
        "totalMarks": 40,
        "sourceTag": "Exemplar & Sample Paper 2026-27",
        "questions": [
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Path Diff for Dark Fringe",
            "question": "For the third dark fringe in Young's double slit experiment, the path difference between waves from the two slits is:",
            "options": [
              "3λ",
              "2.5λ (5λ/2)",
              "3.5λ (7λ/2)",
              "1.5λ (3λ/2)"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: Dark fringes at 0.5λ (1st), 1.5λ (2nd), 2.5λ (3rd).",
            "id": "phy-ch10-t2-q1"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Intensity at Phase 60°",
            "question": "Two coherent waves each of intensity I₀ interfere at a point with phase difference 60°. The resultant intensity is:",
            "options": [
              "I₀",
              "2I₀",
              "3I₀",
              "4I₀"
            ],
            "answerIndex": 2,
            "rubric": "1 mark: I = 4I₀ cos²(φ/2) = 4I₀ cos²(30°) = 4I₀(3/4) = 3I₀.",
            "id": "phy-ch10-t2-q2"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Ratio I_max : I_min",
            "question": "If the ratio of maximum to minimum intensity in an interference pattern is 9 : 1, the ratio of the amplitudes of the two waves is:",
            "options": [
              "9 : 1",
              "3 : 1",
              "2 : 1",
              "4 : 1"
            ],
            "answerIndex": 2,
            "rubric": "1 mark: (a₁+a₂)/(a₁−a₂) = 3/1 ⇒ a₁ + a₂ = 3a₁ − 3a₂ ⇒ 4a₂ = 2a₁ ⇒ a₁/a₂ = 2:1.",
            "id": "phy-ch10-t2-q3"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Single Slit First Minimum",
            "question": "In single-slit diffraction, the first dark fringe (minimum) forms at angle θ given by:",
            "options": [
              "a sin θ = λ / 2",
              "a sin θ = λ",
              "a sin θ = 2λ",
              "a sin θ = 3λ / 2"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: Condition for n-th diffraction minimum is a sin θ = nλ; n = 1 ⇒ a sin θ = λ.",
            "id": "phy-ch10-t2-q4"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Single Slit Width Change",
            "question": "If the width 'a' of a single slit is halved, the width of the central diffraction maximum becomes:",
            "options": [
              "Half",
              "Double",
              "Four times",
              "Unchanged"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: Width W = 2λD/a ∝ 1/a ⇒ halving 'a' doubles W.",
            "id": "phy-ch10-t2-q5"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "One Slit Covered",
            "question": "In Young's double slit experiment, if one of the two slits is completely covered with opaque black paper, what happens on the screen?",
            "options": [
              "Fringes get twice as bright",
              "Interference pattern disappears; single-slit diffraction pattern appears",
              "Screen becomes completely dark",
              "Fringe width doubles"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: Only one slit emits light → no two-slit interference; single-slit diffraction remains.",
            "id": "phy-ch10-t2-q6"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "White Light YDSE",
            "question": "When white light is used in Young's double slit experiment, the central fringe at the centre of the screen is:",
            "options": [
              "Red",
              "Violet",
              "White",
              "Dark"
            ],
            "answerIndex": 2,
            "rubric": "1 mark: Path difference is zero for ALL wavelengths at the centre → all colours interfere constructively to give white.",
            "id": "phy-ch10-t2-q7"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Slit Separation Change",
            "question": "In YDSE, if slit separation d is halved and screen distance D is doubled, the fringe width β becomes:",
            "options": [
              "Same",
              "2β",
              "4β",
              "β/4"
            ],
            "answerIndex": 2,
            "rubric": "1 mark: β' = λ(2D)/(d/2) = 4λD/d = 4β.",
            "id": "phy-ch10-t2-q8"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Average Intensity YDSE",
            "question": "If two equal coherent sources of intensity I₀ produce bright fringes of intensity 4I₀ and dark fringes of 0, the average intensity on the screen is:",
            "options": [
              "0",
              "I₀",
              "2I₀",
              "4I₀"
            ],
            "answerIndex": 2,
            "rubric": "1 mark: Avg of 4I₀ cos²(φ/2) = 2I₀ = I₁ + I₂.",
            "id": "phy-ch10-t2-q9"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Diffraction Condition",
            "question": "Appreciable diffraction of waves occurs when the size of the obstacle/aperture is:",
            "options": [
              "Much larger than wavelength λ",
              "Comparable to wavelength λ",
              "Infinite",
              "Zero"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: Bending is significant when aperture size ~ λ.",
            "id": "phy-ch10-t2-q10"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Sound vs Light Diffraction",
            "question": "Sound waves diffract easily around ordinary doorways whereas visible light waves do not, primarily because:",
            "options": [
              "Sound travels faster",
              "Sound is longitudinal",
              "Wavelength of sound (~m) matches doorway size, while λ_light (~nm) is tiny",
              "Light has no energy"
            ],
            "answerIndex": 2,
            "rubric": "1 mark: λ_sound ~ 0.1–1 m matches door openings; λ_light ~ 500 nm ≪ door width.",
            "id": "phy-ch10-t2-q11"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Path Difference in Phase",
            "question": "A phase difference of π/2 between two coherent light waves corresponds to a path difference of:",
            "options": [
              "λ",
              "λ / 2",
              "λ / 4",
              "λ / 8"
            ],
            "answerIndex": 2,
            "rubric": "1 mark: Δx = (λ/2π)Δφ = (λ/2π)(π/2) = λ/4.",
            "id": "phy-ch10-t2-q12"
          },
          {
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Zero Intensity Dark Fringe",
            "question": "Assertion (A): If two coherent waves of unequal amplitudes interfere destructively, the dark fringe intensity is still strictly zero.\nReason (R): Minimum intensity is I_min = (√I₁ − √I₂)².",
            "options": [
              "Both Assertion (A) and Reason (R) are true, and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true, but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true, but Reason (R) is false.",
              "Assertion (A) is false, but Reason (R) is true."
            ],
            "answerIndex": 3,
            "rubric": "1 mark: A is false (I_min > 0 when I₁ ≠ I₂), R is true.",
            "id": "phy-ch10-t2-q13"
          },
          {
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Single Slit Secondary Max",
            "question": "Assertion (A): In a single-slit diffraction pattern, the secondary maxima become progressively dimmer moving away from the centre.\nReason (R): Each successive secondary maximum receives uncancelled light from a smaller fraction of the slit width (1/3, 1/5, ...).",
            "options": [
              "Both Assertion (A) and Reason (R) are true, and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true, but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true, but Reason (R) is false.",
              "Assertion (A) is false, but Reason (R) is true."
            ],
            "answerIndex": 0,
            "rubric": "1 mark: Both A and R are true, and R correctly explains A.",
            "id": "phy-ch10-t2-q14"
          },
          {
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Prism & Wavefront",
            "question": "Assertion (A): When a plane wavefront passes through a thin convex lens, it emerges as a spherical wavefront converging toward the focus.\nReason (R): The central thicker part of the convex lens slows light down more than the thinner edges.",
            "options": [
              "Both Assertion (A) and Reason (R) are true, and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true, but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true, but Reason (R) is false.",
              "Assertion (A) is false, but Reason (R) is true."
            ],
            "answerIndex": 0,
            "rubric": "1 mark: Both A and R are true, and R correctly explains A.",
            "id": "phy-ch10-t2-q15"
          },
          {
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "YDSE Two Wavelengths",
            "question": "In a double-slit experiment using light of wavelength 600 nm, the angular width of a fringe formed on a distant screen is 0.1°. What is the spacing between the two slits?",
            "hint": "Use θ = λ / d with θ converted to radians!",
            "rubric": "1 mark for converting 0.1° to 1.745 × 10⁻³ rad; 1 mark for d ≈ 3.44 × 10⁻⁴ m (0.344 mm).",
            "modelAnswer": "Given: λ = 600 nm = 6 × 10⁻⁷ m, θ = 0.1° = 0.1 × (π/180) ≈ 1.745 × 10⁻³ rad.\nAngular fringe width: θ = λ / d ⇒ d = λ / θ\n= (6 × 10⁻⁷) / (1.745 × 10⁻³) ≈ 3.44 × 10⁻⁴ m = 0.344 mm.",
            "id": "phy-ch10-t2-q16"
          },
          {
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Single Slit vs YDSE Width",
            "question": "Calculate the width of the central maximum in a single-slit diffraction pattern if slit width is 0.1 mm, screen is 2.0 m away, and wavelength is 600 nm. How many times wider is it compared to a single YDSE fringe if double-slit spacing is also 0.1 mm?",
            "hint": "W_diff = 2λD/a and β_YDSE = λD/d.",
            "rubric": "1 mark for W = 24 mm (2.4 cm); 1 mark for ratio = 2 times wider.",
            "modelAnswer": "Single slit central maximum width:\nW = 2λD / a = (2 × 6 × 10⁻⁷ × 2.0) / (1 × 10⁻⁴) = 0.024 m = 24 mm = 2.4 cm.\nFor YDSE with same d = a = 0.1 mm: β = λD/d = 12 mm.\nHence, the central diffraction maximum is twice as wide as a YDSE fringe.",
            "id": "phy-ch10-t2-q17"
          },
          {
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Wavefront Through Optical Elements",
            "question": "Describe the shape of the emergent wavefront when a plane wavefront passes through: (i) a thin glass prism, (ii) a thin convex lens, and (iii) reflects off a concave mirror.",
            "hint": "Track which parts of the wavefront travel slower (thicker glass) or reflect earlier.",
            "rubric": "0.5–1 mark for each (total 2 marks).",
            "modelAnswer": "(i) Thin prism: Remains a plane wavefront, tilted toward the thicker base of the prism.\n(ii) Thin convex lens: Becomes a converging spherical wavefront centred at the principal focus F.\n(iii) Concave mirror: Becomes a converging spherical wavefront heading toward the principal focus F.",
            "id": "phy-ch10-t2-q18"
          },
          {
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Coincidence of Two Wavelengths",
            "question": "A beam of light consisting of two wavelengths 650 nm and 520 nm is used to obtain interference fringes in Young's double slit experiment (d = 2 mm, D = 1.2 m).\n(i) Find the distance of the third bright fringe on the screen from the central maximum for λ = 650 nm.\n(ii) What is the least distance from the central maximum where the bright fringes due to both wavelengths coincide?",
            "hint": "Set n₁λ₁ = n₂λ₂ ⇒ n₁/n₂ = 520/650 = 4/5 ⇒ smallest integers n₁ = 4, n₂ = 5!",
            "rubric": "1 mark for y₃(650) = 1.17 mm; 2 marks for coincidence at y = 4λ₁D/d = 1.56 mm.",
            "modelAnswer": "Given: λ₁ = 650 nm, λ₂ = 520 nm, d = 2 × 10⁻³ m, D = 1.2 m.\n(i) Third bright fringe for 650 nm:\ny₃ = 3 λ₁ D / d = (3 × 650 × 10⁻⁹ × 1.2) / (2 × 10⁻³) = 1.17 × 10⁻³ m = 1.17 mm.\n\n(ii) For bright fringes to coincide: n₁ λ₁ = n₂ λ₂.\nn₁ / n₂ = λ₂ / λ₁ = 520 / 650 = 4 / 5.\nLeast positive integers: n₁ = 4, n₂ = 5.\nLeast distance from central maximum:\ny = 4 λ₁ D / d = (4 × 650 × 10⁻⁹ × 1.2) / (2 × 10⁻³) = 1.56 × 10⁻³ m = 1.56 mm.",
            "id": "phy-ch10-t2-q19"
          },
          {
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Single Slit Qualitative Intensity",
            "question": "Explain qualitatively why in a single-slit diffraction pattern: (i) the central point is bright, (ii) the first minimum occurs at path difference λ between the two extreme edges of the slit (and NOT λ/2), and (iii) the first secondary maximum lies approximately at path difference 3λ/2.",
            "hint": "Divide the slit into equal halves (for 1st min) and thirds (for 1st secondary max).",
            "rubric": "1 mark for each clear explanation (total 3 marks).",
            "modelAnswer": "(i) Central maximum: Wavelets from all points across the slit travel nearly equal paths to the centre (path difference ≈ 0), arriving in phase and reinforcing constructively.\n(ii) First minimum (path difference = λ): Divide the slit into TWO equal halves. For every point in the upper half, there is a corresponding point in the lower half with path difference λ/2. These pairs cancel destructively across the entire slit, yielding zero intensity.\n(iii) First secondary maximum (path difference ≈ 3λ/2): Divide the slit into THREE equal parts. Two adjacent parts have pairwise path difference λ/2 and cancel each other, leaving only one-third of the slit contributing uncancelled light — producing a weak bright maximum.",
            "id": "phy-ch10-t2-q20"
          },
          {
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Intensity Formula Numerical",
            "question": "In Young's double slit experiment using monochromatic light of wavelength λ, the intensity of light at a point on the screen where path difference is λ is K units. Find the intensity at a point where path difference is: (i) λ/2, (ii) λ/4, and (iii) λ/6.",
            "hint": "Note Δx = λ gives I_max = 4I₀ = K; use I = K cos²(φ/2)!",
            "rubric": "1 mark for each: (i) 0, (ii) K/2, (iii) 3K/4.",
            "modelAnswer": "At Δx = λ, φ = 2π ⇒ I_max = 4I₀ = K.\nUsing I = 4I₀ cos²(φ/2) = K cos²(φ/2) where φ = (2π/λ)Δx:\n(i) Δx = λ/2 ⇒ φ = π ⇒ φ/2 = π/2 ⇒ I = K cos²(90°) = 0.\n(ii) Δx = λ/4 ⇒ φ = π/2 ⇒ φ/2 = π/4 ⇒ I = K cos²(45°) = K / 2.\n(iii) Δx = λ/6 ⇒ φ = π/3 ⇒ φ/2 = π/6 ⇒ I = K cos²(30°) = 3K / 4.",
            "id": "phy-ch10-t2-q21"
          },
          {
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "YDSE Full Numerical + Medium Immersion",
            "question": "(a) State what changes occur in the fringe pattern of Young's double slit experiment when: (i) the source slit is moved closer to the double slit, (ii) the screen is moved away from the slits, and (iii) the width of each slit is doubled.\n(b) In YDSE, slits are 1.0 mm apart and screen is 1.0 m away. Using wavelength 500 nm, calculate the fringe width β in air.\n(c) What will be the fringe width when the whole apparatus is immersed in a liquid of refractive index 1.25?\n(d) Find the position of the 2nd dark fringe from the central maximum in air.",
            "hint": "Use β = λD/d, β' = β/n, and y_dark(n) = (n − ½)β.",
            "rubric": "2 marks for (a); 1 mark for (b) β = 0.5 mm; 1 mark for (c) β' = 0.4 mm; 1 mark for (d) y₂_dark = 0.75 mm.",
            "modelAnswer": "(a)(i) Moving source closer reduces coherence/sharpness (if source becomes too wide, s/S > λ/d, fringes wash out).\n(ii) Moving screen away (D increases) increases fringe width β = λD/d and angular spacing stays constant.\n(iii) Doubling slit width doubles intensity per slit (bright fringes become ~4× brighter), without changing fringe width β (until diffraction envelope dominates).\n\n(b) In air: d = 10⁻³ m, D = 1.0 m, λ = 5 × 10⁻⁷ m.\nβ = λ D / d = (5 × 10⁻⁷ × 1.0) / 10⁻³ = 5 × 10⁻⁴ m = 0.50 mm.\n\n(c) In liquid (n = 1.25):\nβ' = β / n = 0.50 / 1.25 = 0.40 mm.\n\n(d) Position of 2nd dark fringe (n = 2): y = (2 − 0.5)β = 1.5 × 0.50 = 0.75 mm.",
            "id": "phy-ch10-t2-q22"
          },
          {
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "Diffraction Complete Analysis & Case",
            "question": "Read carefully: A parallel beam of light of wavelength 500 nm falls normally on a narrow single slit of width a = 0.25 mm. A converging lens of focal length f = 50 cm focuses the diffraction pattern onto a screen placed at its focal plane.\n(a) Explain why a screen placed at the focal plane of the lens behaves like Fraunhofer (far-field) diffraction.\n(b) Calculate the distance between the central bright maximum and the first dark fringe on one side.\n(c) Calculate the total linear width of the central bright maximum.\n(d) Find the linear distance between the first minimum and the third minimum on the same side of the central maximum.\n(e) Explain how the central maximum changes if the light source is changed from 500 nm (green) to 650 nm (red).",
            "hint": "Here D = f = 0.50 m; n-th minimum sits at y_n = nλf / a.",
            "rubric": "1 mark for (a); 1 mark for (b) y₁ = 1.0 mm; 1 mark for (c) W = 2.0 mm; 1 mark for (d) y₃ − y₁ = 2.0 mm; 1 mark for (e) expands by 30%.",
            "modelAnswer": "(a) A lens focuses parallel diffracted rays leaving at the same angle θ to a single point in its focal plane, mimicking a screen at infinity (Fraunhofer condition).\n\n(b) Given: λ = 5 × 10⁻⁷ m, a = 2.5 × 10⁻⁴ m, f = 0.50 m.\nFirst minimum: y₁ = λ f / a = (5 × 10⁻⁷ × 0.50) / (2.5 × 10⁻⁴) = 1.0 × 10⁻³ m = 1.0 mm.\n\n(c) Total linear width of central maximum: W = 2 y₁ = 2.0 mm.\n\n(d) Third minimum: y₃ = 3 λ f / a = 3.0 mm.\nDistance between 1st and 3rd minima: y₃ − y₁ = 3.0 − 1.0 = 2.0 mm.\n\n(e) Since width W ∝ λ, switching from 500 nm to 650 nm widens the central maximum by a factor of 650/500 = 1.3 (expands from 2.0 mm to 2.6 mm, a 30% increase).",
            "id": "phy-ch10-t2-q23"
          }
        ]
      },
      {
        "id": "phy-ch10-t3",
        "title": "Mastery / Tough Test — Wave Optics",
        "level": 3,
        "levelLabel": "Mastery / Tough",
        "durationMins": 90,
        "totalMarks": 40,
        "sourceTag": "HOTS & Competency 2026-27",
        "questions": [
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Thin Sheet Shift",
            "question": "When a thin transparent glass sheet of thickness t and refractive index n is inserted in front of one slit in YDSE, the fringe pattern:",
            "options": [
              "Spreads wider",
              "Contracts",
              "Shifts laterally by (n−1)tD/d without changing fringe width",
              "Disappears completely"
            ],
            "answerIndex": 2,
            "rubric": "1 mark: Extra optical path (n−1)t shifts central max to y = (n−1)tD/d; β stays λD/d.",
            "id": "phy-ch10-t3-q1"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Central Max Shift Fringes",
            "question": "If inserting a thin film of thickness t and index n = 1.5 shifts the YDSE pattern by exactly 5 fringe widths for λ = 500 nm, the thickness t is:",
            "options": [
              "2.5 μm",
              "5.0 μm",
              "1.0 μm",
              "10 μm"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: (n − 1)t = mλ ⇒ 0.5 t = 5 × 500 nm = 2500 nm ⇒ t = 5000 nm = 5.0 μm.",
            "id": "phy-ch10-t3-q2"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Double Slit + Diffraction",
            "question": "In YDSE with slit width a and slit separation d, if the 3rd interference bright fringe falls on the 1st diffraction minimum, then d/a equals:",
            "options": [
              "1",
              "2",
              "3",
              "6"
            ],
            "answerIndex": 2,
            "rubric": "1 mark: 3λ/d = λ/a ⇒ d/a = 3 (missing order!).",
            "id": "phy-ch10-t3-q3"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Slit Intensity Ratio 1:4",
            "question": "Two slits in YDSE have intensity ratio 1 : 4. What is the ratio of fringe visibility or (I_max − I_min)/(I_max + I_min)?",
            "options": [
              "4/5",
              "3/5",
              "1/2",
              "2/3"
            ],
            "answerIndex": 0,
            "rubric": "1 mark: a₁=1, a₂=2 ⇒ I_max=9, I_min=1 ⇒ (9−1)/(9+1) = 8/10 = 4/5.",
            "id": "phy-ch10-t3-q4"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Phase Difference Equal Path",
            "question": "Two coherent waves arrive at a point with intensities I and 4I. If the resultant intensity at that point is 5I, the phase difference between the waves is:",
            "options": [
              "0°",
              "60°",
              "90°",
              "180°"
            ],
            "answerIndex": 2,
            "rubric": "1 mark: 5I = I + 4I + 2(2I)cos φ ⇒ cos φ = 0 ⇒ φ = 90°.",
            "id": "phy-ch10-t3-q5"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "No Fringe Condition",
            "question": "In YDSE, if the two slits are illuminated by white light, which statement is TRUE at a point where path difference Δx = 300 nm?",
            "options": [
              "All colours are bright",
              "Wavelength 600 nm is completely missing (dark)",
              "Wavelength 300 nm is dark",
              "No interference occurs"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: For dark fringe Δx = (n + ½)λ; 300 = 0.5 × 600 ⇒ 600 nm interferes destructively!",
            "id": "phy-ch10-t3-q6"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Angular Width Liquid",
            "question": "When a single-slit diffraction setup is submerged in a liquid of refractive index n = 1.5, the angular width of the central maximum becomes:",
            "options": [
              "1.5 times",
              "2/3 times",
              "Unchanged",
              "9/4 times"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: θ = 2λ'/a = 2λ/(na) = θ_air / 1.5 = (2/3)θ_air.",
            "id": "phy-ch10-t3-q7"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Biprism / Oblique Incidence",
            "question": "In YDSE, if the incident plane wave strikes the slits at an oblique angle α to the normal, the central maximum (zero total path difference) forms at:",
            "options": [
              "y = 0 always",
              "Below or above centre such that sin θ = sin α (i.e., θ = α)",
              "Infinity",
              "Nowhere (no pattern)"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: Path diff before + after = d sin α − d sin θ = 0 ⇒ θ = α.",
            "id": "phy-ch10-t3-q8"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Secondary Max Intensity Ratio",
            "question": "In single-slit diffraction, the approximate intensity ratio of the central maximum : 1st secondary maximum : 2nd secondary maximum is:",
            "options": [
              "1 : 1/2 : 1/4",
              "1 : 1/9 : 1/25",
              "1 : 1/22 : 1/61 (approx)",
              "1 : 1/4 : 1/9"
            ],
            "answerIndex": 2,
            "rubric": "1 mark: Exact Fraunhofer ratio I_n/I₀ ≈ 1/[(n+½)π]² gives 1 : 4/(9π²) : 4/(25π²) ≈ 1 : 1/22 : 1/61.",
            "id": "phy-ch10-t3-q9"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Reflected Wave Phase Shift",
            "question": "When a light wave travelling in air reflects off a denser glass surface, it undergoes an abrupt phase change of:",
            "options": [
              "0",
              "π / 2",
              "π (180°)",
              "2π"
            ],
            "answerIndex": 2,
            "rubric": "1 mark: Reflection from denser boundary introduces phase jump of π (equivalent to path λ/2).",
            "id": "phy-ch10-t3-q10"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Speed of Light in Medium",
            "question": "According to Huygens' wave theory, when light passes from air into glass, light bends TOWARD the normal because:",
            "options": [
              "Speed of light in glass is GREATER than in air",
              "Speed of light in glass is LESS than in air",
              "Frequency drops in glass",
              "Wavelength increases in glass"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: Wave theory predicts v_glass < v_air (opposite to Newton's corpuscular theory!).",
            "id": "phy-ch10-t3-q11"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Number of Maxima",
            "question": "In YDSE with slit separation d = 3.2λ, the TOTAL number of bright interference maxima observed on an infinitely wide screen is:",
            "options": [
              "3",
              "6",
              "7",
              "5"
            ],
            "answerIndex": 2,
            "rubric": "1 mark: |n| ≤ d/λ = 3.2 ⇒ n = −3, −2, −1, 0, +1, +2, +3 → 7 bright fringes!",
            "id": "phy-ch10-t3-q12"
          },
          {
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Fringe Shift with Sheet",
            "question": "Assertion (A): Introducing a thin glass slab in front of the upper slit in YDSE shifts the central bright fringe upward toward the upper slit.\nReason (R): Light takes longer to pass through the glass slab, so equal optical paths are reached at a point closer to the upper slit.",
            "options": [
              "Both Assertion (A) and Reason (R) are true, and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true, but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true, but Reason (R) is false.",
              "Assertion (A) is false, but Reason (R) is true."
            ],
            "answerIndex": 0,
            "rubric": "1 mark: Both A and R are true, and R correctly explains A.",
            "id": "phy-ch10-t3-q13"
          },
          {
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Zero Amplitude Point",
            "question": "Assertion (A): At a dark fringe in Young's double slit experiment, the light energy is converted into thermal energy in the screen.\nReason (R): Interference redistributes energy from destructive zones to constructive zones while conserving total energy.",
            "options": [
              "Both Assertion (A) and Reason (R) are true, and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true, but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true, but Reason (R) is false.",
              "Assertion (A) is false, but Reason (R) is true."
            ],
            "answerIndex": 3,
            "rubric": "1 mark: A is false (no thermal conversion; light simply never arrives there in net), R is true.",
            "id": "phy-ch10-t3-q14"
          },
          {
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Angular Width Independence",
            "question": "Assertion (A): In YDSE, the angular fringe width (λ/d) is independent of the distance D between the slits and the screen.\nReason (R): Linear fringe width β = λD/d is directly proportional to D, so β/D = λ/d cancels D.",
            "options": [
              "Both Assertion (A) and Reason (R) are true, and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true, but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true, but Reason (R) is false.",
              "Assertion (A) is false, but Reason (R) is true."
            ],
            "answerIndex": 0,
            "rubric": "1 mark: Both A and R are true, and R correctly explains A.",
            "id": "phy-ch10-t3-q15"
          },
          {
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Thin Slab Shift Numerical",
            "question": "In YDSE, monochromatic light of wavelength 500 nm is used. When a thin mica sheet of refractive index 1.5 is placed in front of one slit, the central fringe shifts to the position originally occupied by the 4th bright fringe. Calculate the thickness of the mica sheet.",
            "hint": "Equate (n − 1)t = 4λ.",
            "rubric": "1 mark for optical path difference equation; 1 mark for t = 4.0 μm.",
            "modelAnswer": "For shift by m = 4 bright fringes:\n(n − 1) t = m λ\n(1.5 − 1) t = 4 × 500 nm = 2000 nm\n0.5 t = 2000 nm ⇒ t = 4000 nm = 4.0 × 10⁻⁶ m (4.0 μm).",
            "id": "phy-ch10-t3-q16"
          },
          {
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Maximum Fringes Count",
            "question": "In a double-slit setup, slit separation is d = 2.0 μm and wavelength is λ = 500 nm. Calculate the maximum total number of bright maxima visible on a large semicircular screen facing the slits.",
            "hint": "Find integer range of |n| < d/λ (strictly less than 90°).",
            "rubric": "1 mark for d/λ = 4; 1 mark for total count = 7 (or 9 including ±90°; clearly specify 7 strictly finite!).",
            "modelAnswer": "Condition for bright maxima: d sin θ = n λ ⇒ sin θ = n λ / d = n / 4.\nSince |sin θ| < 1 on a practical screen:\n|n| < 4 ⇒ n = −3, −2, −1, 0, +1, +2, +3.\nTotal finite bright maxima visible = 7 (n = ±4 would lie at θ = ±90° parallel to the screen).",
            "id": "phy-ch10-t3-q17"
          },
          {
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Contrast / Visibility",
            "question": "Two coherent light waves have intensities I₁ = 9I and I₂ = I. Calculate the ratio I_max / I_min and the fractional difference (I_max − I_min)/(I_max + I_min) (fringe visibility).",
            "hint": "Find amplitudes a₁ = 3√I, a₂ = √I.",
            "rubric": "1 mark for I_max = 16I, I_min = 4I ⇒ ratio 4:1; 1 mark for visibility = 0.6.",
            "modelAnswer": "Amplitudes: a₁ = √(9I) = 3√I, a₂ = √I.\nI_max = (3 + 1)² I = 16I; I_min = (3 − 1)² I = 4I.\nRatio I_max / I_min = 16 / 4 = 4 : 1.\nFringe visibility = (I_max − I_min) / (I_max + I_min) = (16 − 4) / (16 + 4) = 12 / 20 = 0.6 (60%).",
            "id": "phy-ch10-t3-q18"
          },
          {
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Newtonian vs Huygens Debate",
            "question": "How did the wave theory (Huygens) and corpuscular theory (Newton) give opposite predictions regarding the speed of light in glass compared to air? Show briefly how Snell's law follows from Huygens' construction, and name the experiment that settled the speed question.",
            "hint": "Recall v_glass < v_air (wave) vs v_glass > v_air (corpuscular); Foucault's experiment measured speed in water.",
            "rubric": "1.5 marks for opposite predictions + Foucault experiment; 1.5 marks for wave speed relation sin i/sin r = v₁/v₂.",
            "modelAnswer": "Opposite predictions:\n- Newton's corpuscular theory predicted light particles accelerate toward a denser medium (v_glass > v_air).\n- Huygens' wave theory predicted light slows down in a denser medium (v_glass < v_air) to bend toward the normal.\nFrom Huygens' construction at boundary: sin i / sin r = v₁ / v₂ = n₂₁. Since light bends toward the normal entering glass (i > r ⇒ sin i > sin r), wave theory requires v₂ < v₁.\nFoucault's 1850 experiment measured the speed of light in water to be LESS than in air, decisively confirming Huygens' wave theory.",
            "id": "phy-ch10-t3-q19"
          },
          {
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Missing Orders in YDSE",
            "question": "In Young's double slit experiment, each slit has width a = 0.05 mm and the centre-to-centre separation between the slits is d = 0.20 mm. Determine which bright interference orders (n = 1, 2, 3, ...) will be missing on the screen due to coinciding with single-slit diffraction minima.",
            "hint": "Equate interference bright condition d sin θ = nλ with diffraction dark condition a sin θ = mλ.",
            "rubric": "1 mark for ratio d/a = 4; 2 marks for concluding missing orders n = 4, 8, 12, ... (4m).",
            "modelAnswer": "Interference maxima: d sin θ = n λ (n = 0, ±1, ±2, ...)\nDiffraction minima: a sin θ = m λ (m = ±1, ±2, ...)\nA bright interference fringe vanishes if it coincides with a diffraction minimum:\nn / m = d / a = 0.20 / 0.05 = 4 ⇒ n = 4m.\nPutting m = 1, 2, 3, ... gives missing orders:\nn = ±4, ±8, ±12, ...",
            "id": "phy-ch10-t3-q20"
          },
          {
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "White Light Missing Wavelengths",
            "question": "White light (400 nm to 700 nm) illuminates two narrow slits 0.5 mm apart. A screen is placed 1.0 m away. Determine which visible wavelengths are completely missing (dark) at a point P located 2.0 mm from the central maximum.",
            "hint": "Find path difference Δx = y d / D = 1000 nm; test Δx = (n + ½)λ inside 400–700 nm!",
            "rubric": "1 mark for Δx = 1000 nm; 2 marks for finding n = 1 ⇒ 666.7 nm and n = 2 ⇒ 400 nm.",
            "modelAnswer": "Path difference at y = 2.0 mm = 2 × 10⁻³ m:\nΔx = y d / D = (2 × 10⁻³ × 0.5 × 10⁻³) / 1.0 = 1.0 × 10⁻⁶ m = 1000 nm.\nCondition for dark fringe (missing wavelength): Δx = (n + ½)λ ⇒ λ = 1000 / (n + 0.5).\nTesting integer n:\n- n = 0: λ = 2000 nm (IR — outside visible)\n- n = 1: λ = 1000 / 1.5 = 666.7 nm (RED — missing!)\n- n = 2: λ = 1000 / 2.5 = 400.0 nm (VIOLET — missing at lower boundary!)\n- n = 3: λ = 1000 / 3.5 = 285.7 nm (UV — outside visible)\nThus visible missing wavelengths are 666.7 nm and 400 nm.",
            "id": "phy-ch10-t3-q21"
          },
          {
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "YDSE Full Problem with Unequal Slits + Film",
            "question": "In a double-slit experiment, slit separation is d = 1.0 mm, screen distance is D = 2.0 m, and wavelength λ = 500 nm. Initially both slits emit equal intensity I₀.\n(a) Calculate the fringe width β on the screen.\n(b) Calculate the ratio of intensity at a point 0.25 mm from the centre to the central maximum intensity.\n(c) Now a partially absorbing filter is placed over one slit, reducing its intensity to I₀/4 (so ratio of amplitudes is 1:2). Calculate the new maximum and minimum intensities in terms of I₀.\n(d) Explain whether the dark fringes remain completely black in part (c), and calculate the ratio of the new I_max to the old I_max.",
            "hint": "At y = 0.25 mm = β/4, path diff = λ/4 ⇒ φ = π/2!",
            "rubric": "1 mark for (a) β = 1.0 mm; 1.5 marks for (b) I/I_max = 0.5; 1.5 marks for (c) I_max = 2.25 I₀, I_min = 0.25 I₀; 1 mark for (d) not completely black, ratio 9/16.",
            "modelAnswer": "(a) β = λ D / d = (5 × 10⁻⁷ × 2.0) / 10⁻³ = 1.0 × 10⁻³ m = 1.0 mm.\n\n(b) At y = 0.25 mm = β / 4:\nPhase difference φ = 2π (y / β) = 2π (1/4) = π/2 (90°).\nUsing I = I_max cos²(φ/2):\nI / I_max = cos²(45°) = 1/2 = 0.5.\n\n(c) Old amplitudes: a₁ = a₂ = a (old I_max = 4I₀).\nWith filter: I₁' = I₀, I₂' = I₀/4 ⇒ a₁' = a, a₂' = a/2.\nNew I_max' = (a + a/2)² = (3a/2)² = (9/4) I₀ = 2.25 I₀.\nNew I_min' = (a − a/2)² = (a/2)² = (1/4) I₀ = 0.25 I₀.\n\n(d) Dark fringes do NOT remain completely black because I_min' = 0.25 I₀ > 0 (waves no longer cancel completely due to unequal amplitudes).\nRatio new I_max / old I_max = 2.25 I₀ / 4 I₀ = 9 / 16.",
            "id": "phy-ch10-t3-q22"
          },
          {
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "Case-Based: Anti-Reflection & Thin-Film Concepts",
            "question": "Read carefully: During a laboratory session, a student observes diffraction from a razor-blade slit of width a = 0.20 mm illuminated by a laser of wavelength λ = 632.8 nm (He-Ne laser), projecting onto a wall 2.5 m away.\n(a) Explain why coherent laser light produces much sharper interference/diffraction fringes than an ordinary flashlight.\n(b) Calculate the angular spread (in radians and degrees) of the central bright maximum.\n(c) Calculate the linear width of the central bright maximum on the wall.\n(d) If the student gradually widens the slit to 2.0 mm, what happens to the diffraction pattern width and brightness? What happens if the slit becomes very wide (e.g., 5 cm)?",
            "hint": "Use θ = 2λ/a, W = 2λD/a, and 1 rad ≈ 57.3°.",
            "rubric": "1 mark for (a); 1.5 marks for (b) θ ≈ 6.33 × 10⁻³ rad (0.36°); 1 mark for (c) W ≈ 15.8 mm; 1.5 marks for (d) narrows by 10× & brightens, then gives crisp geometric shadow.",
            "modelAnswer": "(a) A laser emits strictly monochromatic, highly coherent waves in phase across its beam wavefront, ensuring stable stationary constructive and destructive zones. A flashlight emits incoherent multi-wavelength waves whose phases fluctuate randomly.\n\n(b) Angular width of central maximum:\nθ = 2λ / a = (2 × 632.8 × 10⁻⁹) / (0.20 × 10⁻³) = 6.328 × 10⁻³ rad.\nIn degrees: θ = 6.328 × 10⁻³ × (180/π) ≈ 0.363°.\n\n(c) Linear width on wall (D = 2.5 m):\nW = θ × D = (6.328 × 10⁻³) × 2.5 ≈ 0.01582 m = 15.8 mm (1.58 cm).\n\n(d) Widening slit 10× (to 2.0 mm) shrinks the central maximum width by 10× (to 1.58 mm) while making the central band much brighter (more light passes through). When widened to 5 cm (a ≫ λ), diffraction bending becomes negligible and only a sharp geometric shadow / image of the slit appears (ray optics limit).",
            "id": "phy-ch10-t3-q23"
          }
        ]
      }
    ]
  },
  {
    "id": "phy-ch11",
    "number": 11,
    "title": "Dual Nature of Radiation and Matter",
    "unit": "Unit VII: Dual Nature",
    "book": "NCERT Part II",
    "weightage": 4,
    "keyTopics": [
      "Photoelectric effect & experimental observations",
      "Einstein's photoelectric equation & stopping potential",
      "Photon properties (E = hν = hc/λ, p = h/λ)",
      "Matter waves & de Broglie wavelength"
    ],
    "deletedTopics": [
      "Davisson-Germer electron diffraction experiment (entirely deleted)"
    ],
    "tests": [
      {
        "id": "phy-ch11-t1",
        "title": "Foundation Test — Dual Nature of Radiation and Matter",
        "level": 1,
        "levelLabel": "Foundation",
        "durationMins": 60,
        "totalMarks": 40,
        "sourceTag": "NCERT Direct & Core (2026-27)",
        "questions": [
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Work Function Unit",
            "question": "The work function (φ₀) of a photosensitive metal is commonly expressed in:",
            "options": [
              "Volt (V)",
              "Electron-volt (eV)",
              "Watt (W)",
              "Weber (Wb)"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: Work function is minimum energy; 1 eV = 1.6 × 10⁻¹⁹ J.",
            "id": "phy-ch11-t1-q1"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Einstein Equation",
            "question": "According to Einstein's photoelectric equation, the maximum kinetic energy K_max of emitted photoelectrons is:",
            "options": [
              "K_max = hν + φ₀",
              "K_max = hν − φ₀",
              "K_max = φ₀ − hν",
              "K_max = hν / φ₀"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: hν = φ₀ + K_max ⇒ K_max = hν − φ₀.",
            "id": "phy-ch11-t1-q2"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Stopping Potential",
            "question": "The maximum kinetic energy K_max of photoelectrons is related to the stopping potential V₀ by:",
            "options": [
              "K_max = e / V₀",
              "K_max = e V₀",
              "K_max = V₀ / e",
              "K_max = ½ e V₀²"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: K_max = eV₀.",
            "id": "phy-ch11-t1-q3"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Threshold Frequency",
            "question": "No photoelectric emission takes place from a given metal surface if the frequency of incident light is:",
            "options": [
              "Greater than threshold frequency ν₀",
              "Equal to threshold frequency ν₀",
              "Less than threshold frequency ν₀",
              "Independent of threshold frequency"
            ],
            "answerIndex": 2,
            "rubric": "1 mark: Photoelectric emission requires ν ≥ ν₀ (hν ≥ φ₀).",
            "id": "phy-ch11-t1-q4"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Effect of Intensity",
            "question": "For light of fixed frequency ν > ν₀, increasing the intensity of incident light increases the:",
            "options": [
              "Stopping potential",
              "Maximum kinetic energy of photoelectrons",
              "Photoelectric saturation current",
              "Work function"
            ],
            "answerIndex": 2,
            "rubric": "1 mark: Higher intensity means more photons per second → more photoelectrons emitted per second → higher current.",
            "id": "phy-ch11-t1-q5"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Effect of Frequency",
            "question": "For fixed intensity, increasing the frequency of incident light (above ν₀) increases the:",
            "options": [
              "Saturation current",
              "Stopping potential V₀",
              "Work function",
              "Threshold wavelength"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: Higher frequency raises K_max = hν − φ₀, so higher V₀ is needed to stop electrons.",
            "id": "phy-ch11-t1-q6"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Photon Momentum",
            "question": "The linear momentum of a photon of wavelength λ is given by:",
            "options": [
              "hλ",
              "h / λ",
              "λ / h",
              "hc / λ"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: p = h / λ.",
            "id": "phy-ch11-t1-q7"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Photon Rest Mass",
            "question": "The rest mass of a photon is:",
            "options": [
              "9.1 × 10⁻³¹ kg",
              "1.6 × 10⁻²⁷ kg",
              "Zero",
              "hν / c²"
            ],
            "answerIndex": 2,
            "rubric": "1 mark: Photons always travel at c and have zero rest mass.",
            "id": "phy-ch11-t1-q8"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "de Broglie Relation",
            "question": "The de Broglie wavelength λ associated with a particle of mass m moving with velocity v is:",
            "options": [
              "h mv",
              "h / (mv)",
              "mv / h",
              "h² / (mv)"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: λ = h/p = h/(mv).",
            "id": "phy-ch11-t1-q9"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Electron Accelerating V",
            "question": "The de Broglie wavelength (in Å) of an electron accelerated from rest through a potential difference V (in volts) is approximately:",
            "options": [
              "12.27 / √V Å",
              "1.227 / √V Å",
              "12.27 × √V Å",
              "0.1227 / V Å"
            ],
            "answerIndex": 0,
            "rubric": "1 mark: λ = 1.227/√V nm = 12.27/√V Å.",
            "id": "phy-ch11-t1-q10"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Lowest Work Function",
            "question": "Which of the following metals has the lowest work function (most easily shows photoelectric emission with visible light)?",
            "options": [
              "Platinum",
              "Caesium",
              "Tungsten",
              "Aluminium"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: Alkali metals like caesium (φ₀ ≈ 2.14 eV) have very low work functions.",
            "id": "phy-ch11-t1-q11"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Photon Charge",
            "question": "When a beam of photons passes through a uniform transverse electric field, the photons are:",
            "options": [
              "Deflected toward positive plate",
              "Deflected toward negative plate",
              "Undeflected (electrically neutral)",
              "Accelerated to speed > c"
            ],
            "answerIndex": 2,
            "rubric": "1 mark: Photons carry zero electric charge.",
            "id": "phy-ch11-t1-q12"
          },
          {
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Instantaneous Emission",
            "question": "Assertion (A): Photoelectric emission starts instantaneously (~10⁻⁹ s) when light of frequency ν > ν₀ falls on a metal, even at very low intensity.\nReason (R): Energy transfer occurs in discrete one-to-one photon-electron collisions rather than continuous wave absorption.",
            "options": [
              "Both Assertion (A) and Reason (R) are true, and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true, but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true, but Reason (R) is false.",
              "Assertion (A) is false, but Reason (R) is true."
            ],
            "answerIndex": 0,
            "rubric": "1 mark: Both A and R are true, and R correctly explains A.",
            "id": "phy-ch11-t1-q13"
          },
          {
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Wave Theory Failure",
            "question": "Assertion (A): According to classical wave theory of light, increasing intensity should increase the maximum kinetic energy of emitted photoelectrons.\nReason (R): Experimentally, maximum kinetic energy depends strictly on frequency and is independent of intensity.",
            "options": [
              "Both Assertion (A) and Reason (R) are true, and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true, but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true, but Reason (R) is false.",
              "Assertion (A) is false, but Reason (R) is true."
            ],
            "answerIndex": 1,
            "rubric": "1 mark: Both statements are true facts, though R does not explain WHY wave theory predicted that (it predicted energy ∝ amplitude²); A is true, R is true, R is NOT the explanation of A.",
            "id": "phy-ch11-t1-q14"
          },
          {
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Macroscopic Matter Waves",
            "question": "Assertion (A): We do not observe wave behaviour (diffraction) of a moving cricket ball in daily life.\nReason (R): Due to the large mass of the cricket ball and tiny value of Planck's constant h, its de Broglie wavelength is negligibly small (~10⁻³⁴ m).",
            "options": [
              "Both Assertion (A) and Reason (R) are true, and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true, but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true, but Reason (R) is false.",
              "Assertion (A) is false, but Reason (R) is true."
            ],
            "answerIndex": 0,
            "rubric": "1 mark: Both A and R are true, and R correctly explains A.",
            "id": "phy-ch11-t1-q15"
          },
          {
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Threshold Wavelength Numerical",
            "question": "The work function of caesium metal is 2.14 eV. Calculate its threshold frequency ν₀ and threshold wavelength λ₀. (h = 6.63 × 10⁻³⁴ J·s, c = 3 × 10⁸ m/s, 1 eV = 1.6 × 10⁻¹⁹ J)",
            "hint": "Convert φ₀ to joules first; use ν₀ = φ₀/h and λ₀ = c/ν₀.",
            "rubric": "1 mark for ν₀ ≈ 5.16 × 10¹⁴ Hz; 1 mark for λ₀ ≈ 581 nm.",
            "modelAnswer": "φ₀ = 2.14 × 1.6 × 10⁻¹⁹ = 3.424 × 10⁻¹⁹ J.\nThreshold frequency: ν₀ = φ₀ / h = (3.424 × 10⁻¹⁹) / (6.63 × 10⁻³⁴) ≈ 5.16 × 10¹⁴ Hz.\nThreshold wavelength: λ₀ = c / ν₀ = (3 × 10⁸) / (5.16 × 10¹⁴) ≈ 5.81 × 10⁻⁷ m = 581 nm.",
            "id": "phy-ch11-t1-q16"
          },
          {
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Electron de Broglie Numerical",
            "question": "Calculate the de Broglie wavelength associated with an electron accelerated from rest through a potential difference of 100 V.",
            "hint": "Use λ = 1.227 / √V nm (or h/√(2meV)).",
            "rubric": "1 mark for formula; 1 mark for λ ≈ 0.123 nm (1.227 Å).",
            "modelAnswer": "Using λ = 1.227 / √V nm:\nFor V = 100 V: λ = 1.227 / √100 = 1.227 / 10 = 0.1227 nm ≈ 1.23 Å.",
            "id": "phy-ch11-t1-q17"
          },
          {
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Photon Energy & Number/sec",
            "question": "Monochromatic light of wavelength 600 nm is produced by a 2.0 mW laser. Calculate: (i) the energy of each photon in eV, and (ii) the number of photons emitted per second.",
            "hint": "Use E = hc/λ (or 1240/λ_nm eV) and N = P / E_joules.",
            "rubric": "1 mark for E ≈ 2.07 eV (3.31 × 10⁻¹⁹ J); 1 mark for N ≈ 6.04 × 10¹⁵ photons/s.",
            "modelAnswer": "(i) Energy of one photon: E = hc / λ = (6.63 × 10⁻³⁴ × 3 × 10⁸) / (600 × 10⁻⁹) = 3.315 × 10⁻¹⁹ J.\nIn eV: E = (3.315 × 10⁻¹⁹) / (1.6 × 10⁻¹⁹) ≈ 2.07 eV.\n(ii) Number of photons emitted per second:\nN = P / E = (2.0 × 10⁻³) / (3.315 × 10⁻¹⁹) ≈ 6.03 × 10¹⁵ photons/s.",
            "id": "phy-ch11-t1-q18"
          },
          {
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Laws of Photoelectric Emission",
            "question": "State the three main experimental laws (observations) of photoelectric emission regarding: (i) threshold frequency, (ii) effect of intensity on photocurrent and K_max, and (iii) effect of frequency on stopping potential and time lag.",
            "hint": "Cover threshold ν₀, intensity → current only, frequency → K_max & instantaneous emission.",
            "rubric": "1 mark for each clear experimental law (total 3 marks).",
            "modelAnswer": "1. Threshold frequency: For a given photosensitive material, there exists a minimum cut-off (threshold) frequency ν₀ below which no photoelectrons are emitted, no matter how intense the incident light is.\n2. Effect of intensity: Above ν₀, photoelectric saturation current is directly proportional to intensity of incident light, whereas maximum kinetic energy (and stopping potential) is independent of intensity.\n3. Effect of frequency & time lag: Stopping potential (and K_max) increases linearly with frequency ν above ν₀. Photoelectric emission is practically instantaneous (~10⁻⁹ s or less) with no measurable time lag.",
            "id": "phy-ch11-t1-q19"
          },
          {
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Wave Theory Failures",
            "question": "Explain three reasons why the classical wave theory of light failed to explain the photoelectric effect.",
            "hint": "Address K_max vs intensity, threshold frequency existence, and time lag.",
            "rubric": "1 mark for each failure explained clearly (total 3 marks).",
            "modelAnswer": "1. K_max independent of intensity: Wave theory predicts more intense light carries more energy per area, so electrons should emerge with higher kinetic energy. Experimentally, K_max depends only on frequency, not intensity.\n2. Existence of threshold frequency: Wave theory says ANY frequency of sufficiently high intensity should eventually eject electrons. Experimentally, below ν₀ zero emission occurs regardless of intensity.\n3. Instantaneous emission: Wave theory predicts energy spreads over the whole wavefront, so electrons should take hours/minutes to absorb enough energy from weak light. Experimentally, emission starts instantaneously (~10⁻⁹ s).",
            "id": "phy-ch11-t1-q20"
          },
          {
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Einstein Equation Stopping Potential Numerical",
            "question": "Light of frequency 7.21 × 10¹⁴ Hz is incident on a metal surface. Electrons with a maximum speed of 6.0 × 10⁵ m/s are ejected from the surface. Calculate the threshold frequency ν₀ for photoemission of electrons. (m_e = 9.1 × 10⁻³¹ kg, h = 6.63 × 10⁻³⁴ J·s)",
            "hint": "Compute K_max = ½mv² and use ν₀ = ν − K_max / h.",
            "rubric": "1 mark for K_max = 1.638 × 10⁻¹⁹ J; 1 mark for formula substitution; 1 mark for ν₀ ≈ 4.74 × 10¹⁴ Hz.",
            "modelAnswer": "Given: ν = 7.21 × 10¹⁴ Hz, v_max = 6.0 × 10⁵ m/s.\nMaximum kinetic energy: K_max = ½ m v_max² = ½ (9.1 × 10⁻³¹)(6.0 × 10⁵)² = 1.638 × 10⁻¹⁹ J.\nFrom Einstein's equation: hν = hν₀ + K_max ⇒ ν₀ = ν − (K_max / h).\nK_max / h = (1.638 × 10⁻¹⁹) / (6.63 × 10⁻³⁴) ≈ 2.47 × 10¹⁴ Hz.\nTherefore: ν₀ = (7.21 − 2.47) × 10¹⁴ = 4.74 × 10¹⁴ Hz.",
            "id": "phy-ch11-t1-q21"
          },
          {
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "Einstein Equation & Stopping Potential Graph",
            "question": "Write Einstein's photoelectric equation and define all terms. Rewrite it as a straight-line equation relating stopping potential V₀ (y-axis) to incident frequency ν (x-axis). Sketch/describe the graph of V₀ vs ν for two different metals A and B (with work functions φ_A < φ_B), and clearly show how to determine: (i) Planck's constant h, (ii) threshold frequency ν₀, and (iii) work function φ₀ from the graph.",
            "hint": "Divide hν = φ₀ + eV₀ by e ⇒ V₀ = (h/e)ν − φ₀/e.",
            "rubric": "1 mark for equation & terms; 1.5 marks for straight-line V₀ = (h/e)ν − φ₀/e; 1 mark for parallel lines for A and B; 1.5 marks for extracting h, ν₀, φ₀.",
            "modelAnswer": "Einstein's equation: hν = φ₀ + K_max = φ₀ + eV₀,\nwhere h = Planck's constant, ν = incident frequency, φ₀ = work function (= hν₀), e = electron charge, V₀ = stopping potential.\nRearranging: V₀ = (h/e) ν − (φ₀ / e).\nThis matches y = mx + c (straight line):\n- Slope m = h / e (identical universal constant for ALL metals!).\n- x-intercept (where V₀ = 0) = threshold frequency ν₀.\n- y-intercept (at ν = 0) = −φ₀ / e.\n\nGraph for two metals A and B (φ_A < φ_B): Two parallel straight lines with identical slope h/e; line A cuts the frequency axis closer to the origin (smaller ν_0A < ν_0B) and has smaller negative y-intercept magnitude.\nFrom graph:\n(i) h = e × slope = e × (ΔV₀ / Δν).\n(ii) ν₀ = x-intercept on the frequency axis.\n(iii) φ₀ = e × |y-intercept| (or hν₀).",
            "id": "phy-ch11-t1-q22"
          },
          {
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "de Broglie Wavelength Comparison Problem",
            "question": "(a) Derive the expression for the de Broglie wavelength λ of a charged particle of mass m and charge q accelerated from rest through a potential difference V.\n(b) A proton and an alpha particle are accelerated through the same potential difference V. Calculate the ratio of their de Broglie wavelengths (λ_p / λ_α).\n(c) Calculate the de Broglie wavelength of a neutron of kinetic energy 150 eV. (m_n = 1.675 × 10⁻²⁷ kg, h = 6.63 × 10⁻³⁴ J·s)",
            "hint": "Use λ = h / √(2mK) = h / √(2mqV).",
            "rubric": "1.5 marks for (a); 1.5 marks for (b) λ_p / λ_α = 2√2 : 1; 2 marks for (c) λ_n ≈ 2.34 × 10⁻¹² m (0.0234 Å).",
            "modelAnswer": "(a) Kinetic energy gained: K = ½mv² = qV ⇒ p²/(2m) = qV ⇒ p = √(2mqV).\nBy de Broglie relation λ = h / p:\nλ = h / √(2mqV).\n\n(b) For proton: m_p, q_p = e. For alpha particle: m_α = 4m_p, q_α = 2e.\nAt same V: λ ∝ 1 / √(mq).\nλ_p / λ_α = √[(m_α q_α) / (m_p q_p)] = √[(4 × 2) / (1 × 1)] = √8 = 2√2 : 1.\n\n(c) For neutron: K = 150 eV = 150 × 1.6 × 10⁻¹⁹ = 2.4 × 10⁻¹⁷ J.\nλ = h / √(2 m_n K) = (6.63 × 10⁻³⁴) / √(2 × 1.675 × 10⁻²⁷ × 2.4 × 10⁻¹⁷)\n= (6.63 × 10⁻³⁴) / √(8.04 × 10⁻⁴⁴) = (6.63 × 10⁻³⁴) / (2.835 × 10⁻²²) ≈ 2.34 × 10⁻¹² m (0.0234 Å).",
            "id": "phy-ch11-t1-q23"
          }
        ]
      },
      {
        "id": "phy-ch11-t2",
        "title": "Board Standard Test — Dual Nature of Radiation and Matter",
        "level": 2,
        "levelLabel": "Board Standard",
        "durationMins": 75,
        "totalMarks": 40,
        "sourceTag": "Exemplar & Sample Paper 2026-27",
        "questions": [
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Slope of V0 vs nu",
            "question": "The slope of the stopping potential (V₀) versus frequency (ν) graph for any photosensitive metal equals:",
            "options": [
              "h",
              "h / e",
              "e / h",
              "φ₀ / e"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: V₀ = (h/e)ν − φ₀/e ⇒ slope = h/e.",
            "id": "phy-ch11-t2-q1"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Same Kinetic Energy",
            "question": "An electron, a proton, and an alpha particle all have the SAME kinetic energy K. Which particle has the LONGEST de Broglie wavelength?",
            "options": [
              "Alpha particle",
              "Proton",
              "Electron",
              "All have same λ"
            ],
            "answerIndex": 2,
            "rubric": "1 mark: λ = h/√(2mK) ∝ 1/√m ⇒ smallest mass (electron) has longest λ.",
            "id": "phy-ch11-t2-q2"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Same Velocity",
            "question": "An electron and a proton travel at the SAME speed v. The ratio λ_electron / λ_proton equals:",
            "options": [
              "1",
              "m_p / m_e",
              "m_e / m_p",
              "√(m_p / m_e)"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: λ = h/(mv) ∝ 1/m ⇒ λ_e/λ_p = m_p/m_e.",
            "id": "phy-ch11-t2-q3"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Double Frequency Effect",
            "question": "In a photoelectric experiment, if the distance between the light source and the metallic emitter plate is halved (keeping frequency fixed above ν₀), the saturation photocurrent becomes:",
            "options": [
              "Double",
              "Four times",
              "Half",
              "Unchanged"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: Intensity I ∝ 1/r² ⇒ halving distance quadruples intensity and saturation current.",
            "id": "phy-ch11-t2-q4"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Photon Energy Rule",
            "question": "A photon has wavelength λ = 400 nm. Its energy in electron-volts (eV) is approximately:",
            "options": [
              "1.5 eV",
              "2.1 eV",
              "3.1 eV",
              "4.5 eV"
            ],
            "answerIndex": 2,
            "rubric": "1 mark: E(eV) ≈ 1240 / 400 = 3.1 eV.",
            "id": "phy-ch11-t2-q5"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Negative Stopping Potential",
            "question": "The photocurrent drops to zero at a retarding anode potential of −2.5 V. The maximum kinetic energy of the ejected photoelectrons is:",
            "options": [
              "2.5 J",
              "2.5 eV",
              "5.0 eV",
              "1.25 eV"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: K_max = eV₀ = 2.5 eV.",
            "id": "phy-ch11-t2-q6"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Thermal Neutron",
            "question": "The de Broglie wavelength of a thermal neutron at absolute temperature T (kinetic energy 3kT/2) varies as:",
            "options": [
              "T",
              "1 / T",
              "1 / √T",
              "√T"
            ],
            "answerIndex": 2,
            "rubric": "1 mark: λ = h/√(3mkT) ∝ 1/√T.",
            "id": "phy-ch11-t2-q7"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Intensity vs Stopping",
            "question": "For a fixed frequency ν > ν₀, a graph of stopping potential V₀ (y-axis) versus intensity I (x-axis) is a:",
            "options": [
              "Straight line through origin",
              "Horizontal straight line",
              "Parabola",
              "Hyperbola"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: Stopping potential is independent of intensity.",
            "id": "phy-ch11-t2-q8"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Photon vs Electron Same λ",
            "question": "A photon and an electron have the same de Broglie wavelength λ. Which of the following quantities is identical for both?",
            "options": [
              "Speed",
              "Kinetic energy",
              "Linear momentum",
              "Frequency"
            ],
            "answerIndex": 2,
            "rubric": "1 mark: p = h/λ ⇒ same λ guarantees identical linear momentum p!",
            "id": "phy-ch11-t2-q9"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Work Function Threshold",
            "question": "If the work function of a metal is 4.0 eV, the longest wavelength of light that can cause photoemission from it is approximately:",
            "options": [
              "310 nm",
              "410 nm",
              "620 nm",
              "155 nm"
            ],
            "answerIndex": 0,
            "rubric": "1 mark: λ₀ ≈ 1240 / 4.0 = 310 nm (UV region).",
            "id": "phy-ch11-t2-q10"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Retarding Potential",
            "question": "If light of frequency 2ν₀ falls on a metal of threshold frequency ν₀, the maximum kinetic energy of emitted photoelectrons is:",
            "options": [
              "hν₀",
              "2hν₀",
              "3hν₀",
              "½hν₀"
            ],
            "answerIndex": 0,
            "rubric": "1 mark: K_max = h(2ν₀) − hν₀ = hν₀.",
            "id": "phy-ch11-t2-q11"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Photoelectron Max Speed",
            "question": "In the above case, if incident frequency is raised from 2ν₀ to 3ν₀, the maximum velocity v_max of emitted electrons becomes:",
            "options": [
              "1.5 times",
              "√2 times",
              "2 times",
              "3 times"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: K₁ = hν₀, K₂ = 2hν₀ ⇒ K₂/K₁ = 2 ⇒ v₂/v₁ = √2.",
            "id": "phy-ch11-t2-q12"
          },
          {
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Photoelectron KE Spread",
            "question": "Assertion (A): When monochromatic light (ν > ν₀) illuminates a metal plate, emitted photoelectrons emerge with kinetic energies ranging from zero up to K_max.\nReason (R): Electrons ejected from deeper below the surface lose varying amounts of energy through collisions before escaping.",
            "options": [
              "Both Assertion (A) and Reason (R) are true, and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true, but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true, but Reason (R) is false.",
              "Assertion (A) is false, but Reason (R) is true."
            ],
            "answerIndex": 0,
            "rubric": "1 mark: Both A and R are true, and R correctly explains A.",
            "id": "phy-ch11-t2-q13"
          },
          {
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Photon Momentum & Mass",
            "question": "Assertion (A): A photon has zero rest mass, yet it carries linear momentum and exerts radiation pressure on a surface.\nReason (R): The momentum of a photon is given by p = h/λ = E/c.",
            "options": [
              "Both Assertion (A) and Reason (R) are true, and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true, but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true, but Reason (R) is false.",
              "Assertion (A) is false, but Reason (R) is true."
            ],
            "answerIndex": 0,
            "rubric": "1 mark: Both A and R are true, and R correctly explains A.",
            "id": "phy-ch11-t2-q14"
          },
          {
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Saturation Current & Voltage",
            "question": "Assertion (A): Increasing the positive anode potential beyond the saturation value continuously increases the photoelectric current.\nReason (R): At saturation, every photoelectron emitted per second from the cathode is already reaching the anode.",
            "options": [
              "Both Assertion (A) and Reason (R) are true, and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true, but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true, but Reason (R) is false.",
              "Assertion (A) is false, but Reason (R) is true."
            ],
            "answerIndex": 3,
            "rubric": "1 mark: A is false (current saturates at a constant maximum), R is true.",
            "id": "phy-ch11-t2-q15"
          },
          {
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Sodium Threshold Numerical",
            "question": "The photoelectric cut-off voltage (stopping potential) in a certain experiment is 1.5 V. Calculate the maximum kinetic energy of photoelectrons emitted (in both eV and joules) and their maximum speed. (e = 1.6 × 10⁻¹⁹ C, m_e = 9.1 × 10⁻³¹ kg)",
            "hint": "K_max = eV₀; v_max = √(2K_max / m_e).",
            "rubric": "1 mark for K_max = 1.5 eV = 2.4 × 10⁻¹⁹ J; 1 mark for v_max ≈ 7.26 × 10⁵ m/s.",
            "modelAnswer": "K_max = e V₀ = 1.5 eV = 1.5 × 1.6 × 10⁻¹⁹ = 2.4 × 10⁻¹⁹ J.\nv_max = √(2 K_max / m_e) = √[(2 × 2.4 × 10⁻¹⁹) / (9.1 × 10⁻³¹)] = √(5.275 × 10¹¹) ≈ 7.26 × 10⁵ m/s.",
            "id": "phy-ch11-t2-q16"
          },
          {
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Same λ Comparison",
            "question": "A proton and an alpha particle have the same de Broglie wavelength. Compare: (i) their linear momenta, and (ii) their kinetic energies (K_p / K_α).",
            "hint": "p = h/λ and K = p²/(2m).",
            "rubric": "1 mark for p_p : p_α = 1 : 1; 1 mark for K_p : K_α = 4 : 1.",
            "modelAnswer": "(i) Since λ = h / p, equal wavelengths imply equal linear momenta: p_p / p_α = 1 : 1.\n(ii) Kinetic energy K = p² / (2m) ∝ 1/m (for equal p).\nK_p / K_α = m_α / m_p = 4 : 1.",
            "id": "phy-ch11-t2-q17"
          },
          {
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Power & Photon Flux",
            "question": "A 100 W sodium lamp radiates energy uniformly in all directions. Assuming 100% conversion to yellow light of wavelength 589 nm, calculate the rate at which photons are delivered by the lamp.",
            "hint": "Find photon energy E = hc/λ, then N = P/E.",
            "rubric": "1 mark for E ≈ 3.38 × 10⁻¹⁹ J; 1 mark for N ≈ 2.96 × 10²⁰ photons/s.",
            "modelAnswer": "Energy per photon: E = hc / λ = (6.63 × 10⁻³⁴ × 3 × 10⁸) / (589 × 10⁻⁹) ≈ 3.377 × 10⁻¹⁹ J.\nRate of photon emission: N = P / E = 100 / (3.377 × 10⁻¹⁹) ≈ 2.96 × 10²⁰ photons/s.",
            "id": "phy-ch11-t2-q18"
          },
          {
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Graph: I vs V for Intensity & Frequency",
            "question": "Describe qualitatively the graphs of photoelectric current (y-axis) versus collector plate potential (x-axis) for:\n(i) Same frequency ν > ν₀, but two different intensities I₁ and I₂ (I₂ > I₁).\n(ii) Same intensity, but two different frequencies ν₁ and ν₂ (ν₂ > ν₁).\nState the key physical conclusion drawn from each graph.",
            "hint": "Fixed ν → same stopping potential −V₀; fixed I → same saturation current!",
            "rubric": "1.5 marks for graph (i) + conclusion; 1.5 marks for graph (ii) + conclusion.",
            "modelAnswer": "(i) Different intensities (I₂ > I₁), fixed frequency ν:\nBoth curves start from the SAME negative stopping potential (−V₀) on the x-axis, rise smoothly, and flatten at different saturation currents (I_sat2 > I_sat1).\nConclusion: Saturation current is proportional to intensity, while stopping potential (K_max) is independent of intensity.\n\n(ii) Different frequencies (ν₂ > ν₁), fixed intensity:\nBoth curves start at DIFFERENT negative stopping potentials (|V_02| > |V_01|), rise, and converge to the SAME saturation current level.\nConclusion: Stopping potential (K_max) increases with frequency of incident radiation.",
            "id": "phy-ch11-t2-q19"
          },
          {
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Finding h & φ₀ from Two Data Points",
            "question": "When light of wavelength 400 nm falls on a metal surface, the stopping potential is 1.1 V. When light of wavelength 500 nm falls on the same surface, the stopping potential drops to 0.48 V. Calculate: (i) Planck's constant h, and (ii) the work function φ₀ of the metal in eV.",
            "hint": "Subtract eV₀₁ − eV₀₂ = hc(1/λ₁ − 1/λ₂) to get h directly!",
            "rubric": "1.5 marks for h ≈ 6.61 × 10⁻³⁴ J·s; 1.5 marks for φ₀ ≈ 2.00 eV.",
            "modelAnswer": "Using eV₀ = hc/λ − φ₀:\n1. e(1.1) = hc / (4 × 10⁻⁷) − φ₀\n2. e(0.48) = hc / (5 × 10⁻⁷) − φ₀\nSubtracting (2) from (1):\ne(0.62) = hc [2.5 × 10⁶ − 2.0 × 10⁶] = hc (0.5 × 10⁶).\n0.62 × 1.6 × 10⁻¹⁹ = h (3 × 10⁸)(5 × 10⁵) = 1.5 × 10¹⁴ h.\nh = (9.92 × 10⁻²⁰) / (1.5 × 10¹⁴) ≈ 6.61 × 10⁻³⁴ J·s.\n(ii) Work function from (1): φ₀ = (hc/λ₁) − 1.1 eV\n= [(6.61 × 10⁻³⁴ × 3 × 10⁸) / (4 × 10⁻⁷ × 1.6 × 10⁻¹⁹)] − 1.1 = 3.10 − 1.10 = 2.00 eV.",
            "id": "phy-ch11-t2-q20"
          },
          {
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Quantum Efficiency Numerical",
            "question": "Monochromatic light of wavelength 400 nm and power 3.1 × 10⁻³ W falls on a caesium plate (φ₀ = 2.14 eV). If only 1% of the incident photons successfully eject photoelectrons, calculate: (i) the saturation photocurrent, and (ii) the stopping potential.",
            "hint": "Find photon rate N = P/E, then electron rate = 0.01 N, then I = (0.01N)e.",
            "rubric": "1.5 marks for N ≈ 6.24 × 10¹⁵/s and I_sat ≈ 9.98 μA (10 μA); 1.5 marks for E ≈ 3.10 eV and V₀ ≈ 0.96 V.",
            "modelAnswer": "Photon energy: E = hc / λ = (6.63 × 10⁻³⁴ × 3 × 10⁸) / (4 × 10⁻⁷) ≈ 4.97 × 10⁻¹⁹ J ≈ 3.11 eV.\nPhoton rate: N = P / E = (3.1 × 10⁻³) / (4.97 × 10⁻¹⁹) ≈ 6.24 × 10¹⁵ photons/s.\n(i) Photoelectron rate (1% efficiency): n_e = 0.01 × 6.24 × 10¹⁵ = 6.24 × 10¹³ s⁻¹.\nSaturation current: I_sat = n_e × e = (6.24 × 10¹³)(1.6 × 10⁻¹⁹) ≈ 9.98 × 10⁻⁶ A ≈ 10 μA.\n(ii) Stopping potential: eV₀ = E − φ₀ = 3.11 − 2.14 = 0.97 eV ⇒ V₀ ≈ 0.97 V.",
            "id": "phy-ch11-t2-q21"
          },
          {
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "Photon vs Electron Wavelength Comparison",
            "question": "(a) State the four characteristic properties of photons according to Einstein's quantum picture of radiation.\n(b) A photon and an electron both have the same energy E = 100 eV. Calculate the de Broglie wavelength of the electron and the wavelength of the photon. Compare them and state which is better suited to image atomic-scale details (~1 Å) at 100 eV.",
            "hint": "Use λ_e = 12.27/√V Å and λ_ph = hc/E (≈ 12400/E Å).",
            "rubric": "2 marks for (a); 2 marks for (b) λ_e ≈ 1.23 Å, λ_ph ≈ 124 Å; 1 mark for atomic imaging conclusion (electron wins!).",
            "modelAnswer": "(a) Four photon properties:\n1. Travels in straight lines at speed c in vacuum; energy E = hν = hc/λ.\n2. Carries linear momentum p = E/c = h/λ (zero rest mass).\n3. Electrically neutral — undeflected by electric and magnetic fields.\n4. In photon-particle collisions, total energy and momentum are conserved (photon number may not be conserved).\n\n(b) For E = 100 eV:\n- Electron: λ_e = 12.27 / √100 = 1.227 Å ≈ 0.123 nm.\n- Photon: λ_ph = hc / E ≈ (6.63 × 10⁻³⁴ × 3 × 10⁸) / (100 × 1.6 × 10⁻¹⁹) ≈ 1.243 × 10⁻⁸ m = 124.3 Å ≈ 12.4 nm.\nRatio λ_ph / λ_e ≈ 101.\nConclusion: At the same energy (100 eV), the electron's wavelength (1.23 Å) matches atomic spacing (~1 Å), making electron microscopes vastly better suited for atomic-scale resolution than 100 eV UV photons.",
            "id": "phy-ch11-t2-q22"
          },
          {
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "Metal Work Function & Graph Analysis",
            "question": "Read carefully: Photoelectric data recorded for a metal surface X is given below:\n- λ₁ = 300 nm → V₀ = 2.00 V\n- λ₂ = 400 nm → V₀ = 0.96 V\n- λ₃ = 500 nm → V₀ = 0.34 V\n(a) Compute the incident photon energy (in eV) for all three wavelengths (use hc = 1240 eV·nm).\n(b) Verify using Einstein's equation that all three readings yield the same work function φ₀ for metal X.\n(c) Calculate the threshold wavelength λ₀ for metal X.\n(d) Predict whether light of wavelength 620 nm (red) will eject photoelectrons from metal X, justifying mathematically.\n(e) Explain what happens to the stopping potential if the intensity of the 300 nm beam is tripled.",
            "hint": "Compare E(620 nm) against φ₀ ≈ 2.14 eV.",
            "rubric": "1.5 marks for (a); 1 mark for (b) φ₀ ≈ 2.14 eV; 1 mark for (c) λ₀ ≈ 580 nm; 1 mark for (d) no emission (E = 2.00 eV < 2.14 eV); 0.5 mark for (e).",
            "modelAnswer": "(a) Using E = 1240 / λ(nm) eV:\n- λ₁ = 300 nm: E₁ = 1240 / 300 ≈ 4.13 eV.\n- λ₂ = 400 nm: E₂ = 1240 / 400 = 3.10 eV.\n- λ₃ = 500 nm: E₃ = 1240 / 500 = 2.48 eV.\n\n(b) From φ₀ = E − eV₀:\n- Reading 1: 4.13 − 2.00 = 2.13 eV.\n- Reading 2: 3.10 − 0.96 = 2.14 eV.\n- Reading 3: 2.48 − 0.34 = 2.14 eV.\nAll three agree closely at φ₀ ≈ 2.14 eV (caesium).\n\n(c) Threshold wavelength: λ₀ = 1240 / 2.14 ≈ 579.4 nm ≈ 580 nm.\n\n(d) For λ = 620 nm: E = 1240 / 620 = 2.00 eV. Since 2.00 eV < 2.14 eV (equivalently λ > λ₀), NO photoelectrons will be emitted.\n\n(e) Tripling the intensity of 300 nm light triples the saturation photocurrent, while stopping potential V₀ remains UNCHANGED at 2.00 V.",
            "id": "phy-ch11-t2-q23"
          }
        ]
      },
      {
        "id": "phy-ch11-t3",
        "title": "Mastery / Tough Test — Dual Nature of Radiation and Matter",
        "level": 3,
        "levelLabel": "Mastery / Tough",
        "durationMins": 90,
        "totalMarks": 40,
        "sourceTag": "HOTS & Competency 2026-27",
        "questions": [
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Radiation Force on Plate",
            "question": "A beam of monochromatic light of wavelength λ and power P hits a perfectly reflecting mirror normally. The number of photons hitting the mirror per second is:",
            "options": [
              "Pλ / (hc)",
              "2Pλ / (hc)",
              "Phc / λ",
              "P / (hcλ)"
            ],
            "answerIndex": 0,
            "rubric": "1 mark: N = P / E = P / (hc/λ) = Pλ/(hc).",
            "id": "phy-ch11-t3-q1"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Graph 1/λ vs V0",
            "question": "In a plot of stopping potential V₀ (y-axis) versus inverse wavelength 1/λ (x-axis), the slope of the straight line equals:",
            "options": [
              "h / e",
              "hc / e",
              "e / (hc)",
              "h c"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: V₀ = (hc/e)(1/λ) − φ₀/e ⇒ slope = hc/e.",
            "id": "phy-ch11-t3-q2"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Two Accelerations Ratio",
            "question": "An electron is accelerated through V₁ = 100 V and a second electron through V₂ = 400 V. Their de Broglie wavelength ratio λ₁/λ₂ is:",
            "options": [
              "4 : 1",
              "2 : 1",
              "1 : 2",
              "1 : 4"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: λ ∝ 1/√V ⇒ √(400/100) = 2:1.",
            "id": "phy-ch11-t3-q3"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Double Kinetic Energy",
            "question": "If the kinetic energy of a free electron increases by a factor of 9, its de Broglie wavelength changes by a factor of:",
            "options": [
              "1/9",
              "1/3",
              "3",
              "9"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: λ ∝ 1/√K ⇒ 1/√9 = 1/3.",
            "id": "phy-ch11-t3-q4"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Photon Momentum (MeV)",
            "question": "What is the linear momentum of a photon whose energy equals 1 MeV?",
            "options": [
              "5.33 × 10⁻²² kg·m/s",
              "5.33 × 10⁻²⁵ kg·m/s",
              "1.6 × 10⁻¹³ kg·m/s",
              "3.0 × 10⁻²² kg·m/s"
            ],
            "answerIndex": 0,
            "rubric": "1 mark: p = E/c = (1.6 × 10⁻¹³) / (3 × 10⁸) ≈ 5.33 × 10⁻²² kg·m/s.",
            "id": "phy-ch11-t3-q5"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Maximum Wavelength Photo",
            "question": "Light of wavelength λ ejects photoelectrons with stopping potential V. If wavelength changes to 2λ, stopping potential becomes V/3 (same metal). The threshold wavelength λ₀ is:",
            "options": [
              "3λ",
              "4λ",
              "5λ",
              "6λ"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: eV = hc(1/λ − 1/λ₀) and eV/3 = hc(1/2λ − 1/λ₀) ⇒ 1/λ − 1/λ₀ = 3/2λ − 3/λ₀ ⇒ 2/λ₀ = 1/2λ ⇒ λ₀ = 4λ!",
            "id": "phy-ch11-t3-q6"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Thermal Equilibrium Gas",
            "question": "According to kinetic theory, gas molecules of mass m at temperature T have rms speed √(3kT/m). Their associated de Broglie wavelength is:",
            "options": [
              "h / √(3mkT)",
              "h / √(2mkT)",
              "h / √(mkT)",
              "√(3mkT) / h"
            ],
            "answerIndex": 0,
            "rubric": "1 mark: λ = h / (m v_rms) = h / √(3mkT).",
            "id": "phy-ch11-t3-q7"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Ratio E_photon / E_electron",
            "question": "An electron and a photon have the exact same wavelength λ = 1 Å. The ratio of the kinetic energy of the electron to the energy of the photon is:",
            "options": [
              "v / c",
              "v / (2c)",
              "2v / c",
              "1"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: E_e = p²/(2m) = pv/2; E_ph = pc ⇒ E_e / E_ph = v / (2c)!",
            "id": "phy-ch11-t3-q8"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Stopping Potential Point Source",
            "question": "A point source of light placed 0.5 m from a photocell produces saturation current I₀ and stopping potential V₀. If moved to 1.0 m, the new saturation current and stopping potential are:",
            "options": [
              "I₀/2, V₀/2",
              "I₀/4, V₀",
              "I₀/4, V₀/4",
              "I₀/2, V₀"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: Intensity drops to 1/4 → current I₀/4; frequency unchanged → stopping potential V₀ unchanged!",
            "id": "phy-ch11-t3-q9"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Threshold Two Metals",
            "question": "Metal A has work function 2 eV and metal B has 4 eV. If photons of energy 5 eV fall on both, the ratio of maximum kinetic energies K_A / K_B is:",
            "options": [
              "1 : 2",
              "2 : 1",
              "3 : 1",
              "1 : 3"
            ],
            "answerIndex": 2,
            "rubric": "1 mark: K_A = 5 − 2 = 3 eV, K_B = 5 − 4 = 1 eV ⇒ ratio = 3:1.",
            "id": "phy-ch11-t3-q10"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Zero Photo Current",
            "question": "In a photoelectric cell, even at zero collector potential (V = 0), a small photocurrent flows if ν > ν₀. This occurs because:",
            "options": [
              "Electrons are attracted by gravity",
              "Emitted photoelectrons leave the cathode with finite kinetic energy",
              "Photons push electrons directly through vacuum wire",
              "Battery leaks current"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: Electrons possess initial KE > 0 and reach the anode even without accelerating voltage.",
            "id": "phy-ch11-t3-q11"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Photon Density",
            "question": "Two beams of light, red (λ = 660 nm) and blue (λ = 440 nm), have equal optical power P. The ratio of number of red photons per second to blue photons per second (N_red / N_blue) is:",
            "options": [
              "2 : 3",
              "3 : 2",
              "1 : 1",
              "9 : 4"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: N = Pλ/(hc) ∝ λ ⇒ N_red / N_blue = 660 / 440 = 3 : 2.",
            "id": "phy-ch11-t3-q12"
          },
          {
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Mass-Energy Photon Check",
            "question": "Assertion (A): If a photon of energy E is absorbed by a stationary free electron, the electron CANNOT absorb the photon completely while remaining free.\nReason (R): Simultaneously conserving both total energy and linear momentum is impossible for a free electron absorbing a single photon.",
            "options": [
              "Both Assertion (A) and Reason (R) are true, and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true, but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true, but Reason (R) is false.",
              "Assertion (A) is false, but Reason (R) is true."
            ],
            "answerIndex": 0,
            "rubric": "1 mark: Both A and R are true, and R correctly explains A (photoelectric effect requires a bound electron / metal lattice!).",
            "id": "phy-ch11-t3-q13"
          },
          {
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Same Wavelength Momentum",
            "question": "Assertion (A): A photon and an electron having the same de Broglie wavelength have the exact same kinetic energy.\nReason (R): Both particles have the exact same linear momentum p = h/λ.",
            "options": [
              "Both Assertion (A) and Reason (R) are true, and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true, but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true, but Reason (R) is false.",
              "Assertion (A) is false, but Reason (R) is true."
            ],
            "answerIndex": 3,
            "rubric": "1 mark: A is false (E_ph = pc while E_e = p²/2m), R is true.",
            "id": "phy-ch11-t3-q14"
          },
          {
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Intensity & Power",
            "question": "Assertion (A): For two monochromatic beams of equal intensity (power per unit area), a beam of red light delivers more photons per second per unit area than a beam of violet light.\nReason (R): A red photon carries less energy (hν) than a violet photon, so more red photons are needed to make up the same power.",
            "options": [
              "Both Assertion (A) and Reason (R) are true, and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true, but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true, but Reason (R) is false.",
              "Assertion (A) is false, but Reason (R) is true."
            ],
            "answerIndex": 0,
            "rubric": "1 mark: Both A and R are true, and R correctly explains A.",
            "id": "phy-ch11-t3-q15"
          },
          {
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Threshold λ Ratio Proof",
            "question": "Light of wavelength λ produces stopping potential V₀ from a photosensitive surface. When wavelength is increased to 2λ, the stopping potential falls to V₀/4. Derive the threshold wavelength λ₀ in terms of λ.",
            "hint": "Form two equations eV₀ = hc(1/λ − 1/λ₀) and eV₀/4 = hc(1/2λ − 1/λ₀).",
            "rubric": "1 mark for ratio equation; 1 mark for λ₀ = 3λ.",
            "modelAnswer": "1. eV₀ = hc (1/λ − 1/λ₀)\n2. eV₀ / 4 = hc (1/2λ − 1/λ₀)\nEquating 4 × (2) with (1):\n4(1/2λ − 1/λ₀) = 1/λ − 1/λ₀\n2/λ − 4/λ₀ = 1/λ − 1/λ₀\n1/λ = 3/λ₀ ⇒ λ₀ = 3λ.",
            "id": "phy-ch11-t3-q16"
          },
          {
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Kinetic Energy Ratio Given Same λ",
            "question": "An alpha particle and a proton have the same de Broglie wavelength λ. Find the ratio of their velocities (v_p / v_α) and kinetic energies (K_p / K_α).",
            "hint": "Use v = h/(mλ) and K = p²/(2m).",
            "rubric": "1 mark for v_p/v_α = 4:1; 1 mark for K_p/K_α = 4:1.",
            "modelAnswer": "Same λ means equal linear momentum p_p = p_α = h/λ.\nSince m_α = 4 m_p:\nVelocity ratio: v_p / v_α = m_α / m_p = 4 : 1.\nKinetic energy ratio: K_p / K_α = (p²/2m_p) / (p²/2m_α) = m_α / m_p = 4 : 1.",
            "id": "phy-ch11-t3-q17"
          },
          {
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Hydrogen Molecule Thermal λ",
            "question": "Estimate the de Broglie wavelength of a nitrogen molecule (N₂, molar mass 28 g/mol) moving at room temperature T = 27°C (300 K). Take k_B = 1.38 × 10⁻²³ J/K, N_A = 6.02 × 10²³ mol⁻¹, h = 6.63 × 10⁻³⁴ J·s.",
            "hint": "Mass m = M / N_A; use λ = h / √(3 m k_B T).",
            "rubric": "1 mark for m ≈ 4.65 × 10⁻²⁶ kg; 1 mark for λ ≈ 2.76 × 10⁻¹¹ m (0.276 Å).",
            "modelAnswer": "Mass of one N₂ molecule: m = (28 × 10⁻³) / (6.02 × 10²³) ≈ 4.65 × 10⁻²⁶ kg.\nλ = h / √(3 m k_B T) = (6.63 × 10⁻³⁴) / √(3 × 4.65 × 10⁻²⁶ × 1.38 × 10⁻²³ × 300)\n= (6.63 × 10⁻³⁴) / √(5.775 × 10⁻⁴⁶) = (6.63 × 10⁻³⁴) / (2.403 × 10⁻²³) ≈ 2.76 × 10⁻¹¹ m (0.276 Å).",
            "id": "phy-ch11-t3-q18"
          },
          {
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Photon Energy vs Electron KE Proof",
            "question": "Show mathematically that if an electron of speed v (v ≪ c) and a photon of light have the same de Broglie wavelength λ, then the ratio of the electron's kinetic energy to the photon's energy equals v / (2c).",
            "hint": "Write E_e = ½mv² = (mv)v/2 = pv/2 and E_ph = hc/λ = pc.",
            "rubric": "1 mark for p_e = p_ph = h/λ; 1.5 marks for writing E_e = pv/2 and E_ph = pc; 0.5 mark for ratio v/(2c).",
            "modelAnswer": "Since both have the same wavelength λ, by de Broglie relation:\np_e = p_ph = p = h / λ.\nFor the electron (non-relativistic): K_e = ½ m v² = ½ (mv) v = ½ p v.\nFor the photon: E_ph = h c / λ = (h / λ) c = p c.\nTaking the ratio:\nK_e / E_ph = (½ p v) / (p c) = v / (2c).",
            "id": "phy-ch11-t3-q19"
          },
          {
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Two Sources Intensity & Photo Current",
            "question": "A photosensitive metal plate (φ₀ = 2.0 eV) is illuminated simultaneously by two beams: Beam A (λ = 400 nm, intensity I) and Beam B (λ = 700 nm, intensity 5I). Determine which beam(s) emit photoelectrons, calculate the stopping potential V₀, and explain what happens to V₀ if Beam B is turned off completely.",
            "hint": "Check E_A ≈ 3.10 eV vs E_B ≈ 1.77 eV against φ₀ = 2.0 eV!",
            "rubric": "1.5 marks for showing only Beam A emits (Beam B < φ₀); 1 mark for V₀ = 1.10 V; 0.5 mark for V₀ unchanged when B turned off.",
            "modelAnswer": "Energy of Beam A (400 nm): E_A = 1240 / 400 = 3.10 eV > 2.0 eV ⇒ EMITS photoelectrons.\nEnergy of Beam B (700 nm): E_B = 1240 / 700 ≈ 1.77 eV < 2.0 eV ⇒ BELOW threshold, emits ZERO photoelectrons despite 5× higher intensity.\nStopping potential (governed by Beam A): eV₀ = 3.10 − 2.00 = 1.10 eV ⇒ V₀ = 1.10 V.\nIf Beam B is turned off, neither the photocurrent nor the stopping potential changes at all.",
            "id": "phy-ch11-t3-q20"
          },
          {
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Magnetic Field Bending Photoelectrons",
            "question": "Photoelectrons emitted by UV light of wavelength 250 nm from a metal surface (work function 2.96 eV) enter perpendicularly into a uniform magnetic field B = 2.0 × 10⁻⁴ T. Calculate the maximum radius of the circular path described by these electrons. (hc = 1240 eV·nm, m_e = 9.1 × 10⁻³¹ kg)",
            "hint": "Find K_max = E − φ₀ in eV, convert to J, then r = √(2mK_max)/(eB).",
            "rubric": "1 mark for E = 4.96 eV and K_max = 2.0 eV (3.2 × 10⁻¹⁹ J); 1 mark for p ≈ 7.63 × 10⁻²⁵ kg·m/s; 1 mark for r ≈ 2.38 cm.",
            "modelAnswer": "Incident photon energy: E = 1240 / 250 = 4.96 eV.\nMaximum kinetic energy: K_max = 4.96 − 2.96 = 2.00 eV = 3.2 × 10⁻¹⁹ J.\nMaximum momentum: p = √(2 m_e K_max) = √(2 × 9.1 × 10⁻³¹ × 3.2 × 10⁻¹⁹) = √(5.824 × 10⁻⁴⁹) ≈ 7.632 × 10⁻²⁵ kg·m/s.\nMaximum circular radius:\nr = p / (e B) = (7.632 × 10⁻²⁵) / (1.6 × 10⁻¹⁹ × 2.0 × 10⁻⁴) ≈ 0.0238 m = 2.38 cm.",
            "id": "phy-ch11-t3-q21"
          },
          {
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "Inverse-Square + Photocell Synthesis",
            "question": "A small isotropic 100 W ultraviolet lamp radiates 5% of its electrical power as monochromatic UV light of wavelength 250 nm. A flat caesium photocathode (area 2.0 cm², work function 2.14 eV) sits 1.0 m away facing the lamp normally.\n(a) Calculate the UV power striking the photocathode plate.\n(b) Calculate the energy of each UV photon in eV and joules.\n(c) Calculate how many UV photons strike the plate per second.\n(d) Assuming 1 photoelectron is ejected for every 1000 incident photons, calculate the saturation photocurrent.\n(e) Calculate the stopping potential required to halt the most energetic photoelectrons.",
            "hint": "Use I = P_uv / (4πr²), then P_plate = I × A_plate!",
            "rubric": "1 mark for (a) P_plate ≈ 7.96 × 10⁻⁵ W; 1 mark for (b) E = 4.96 eV (7.94 × 10⁻¹⁹ J); 1 mark for (c) N ≈ 1.00 × 10¹⁴ photons/s; 1 mark for (d) I_sat ≈ 16 nA; 1 mark for (e) V₀ ≈ 2.82 V.",
            "modelAnswer": "(a) Total UV power: P_uv = 5% of 100 W = 5.0 W.\nIntensity at r = 1.0 m: I = P_uv / (4πr²) = 5.0 / (4π) ≈ 0.3979 W/m².\nArea of plate: A = 2.0 cm² = 2.0 × 10⁻⁴ m².\nUV power hitting plate: P_plate = I × A = 0.3979 × 2.0 × 10⁻⁴ ≈ 7.96 × 10⁻⁵ W.\n\n(b) Photon energy: E = hc / λ = (6.63 × 10⁻³⁴ × 3 × 10⁸) / (250 × 10⁻⁹) ≈ 7.956 × 10⁻¹⁹ J ≈ 4.97 eV.\n\n(c) Photons hitting plate per second:\nN = P_plate / E = (7.96 × 10⁻⁵) / (7.956 × 10⁻¹⁹) ≈ 1.00 × 10¹⁴ photons/s.\n\n(d) Photoelectrons emitted per second (1 in 1000): n_e = 1.00 × 10¹¹ s⁻¹.\nSaturation current: I_sat = n_e × e = (1.00 × 10¹¹)(1.6 × 10⁻¹⁹) = 1.60 × 10⁻⁸ A = 16 nA.\n\n(e) Stopping potential: eV₀ = E − φ₀ = 4.97 − 2.14 = 2.83 eV ⇒ V₀ ≈ 2.83 V.",
            "id": "phy-ch11-t3-q22"
          },
          {
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "Case-Based: Matter Waves & Bohr Orbits",
            "question": "Read carefully: In 1924 Louis de Broglie hypothesized that moving matter particles exhibit wave-like properties with wavelength λ = h/p. This led to a profound explanation of Bohr's second postulate (quantisation of angular momentum in atoms) and enabled modern electron microscopes.\n(a) State the formula for de Broglie wavelength of a particle of mass m moving with kinetic energy K.\n(b) Calculate the de Broglie wavelength of an electron accelerated from rest through 400 V.\n(c) Using the concept of standing matter waves around a circular orbit of radius r (circumference 2πr = nλ), show that angular momentum L = nh / (2π).\n(d) Why can electron microscopes resolve viruses and atoms far better than optical light microscopes?",
            "hint": "Set 2πr = nλ = n(h/mv) and rearrange for mvr!",
            "rubric": "1 mark for (a); 1 mark for (b) λ ≈ 0.614 Å; 2 marks for (c) proof L = nh/(2π); 1 mark for (d).",
            "modelAnswer": "(a) λ = h / √(2 m K).\n\n(b) λ = 12.27 / √V Å = 12.27 / √400 = 12.27 / 20 ≈ 0.6135 Å (0.0614 nm).\n\n(c) For an electron wave in a stationary orbit NOT to destroy itself by destructive interference, the orbit circumference must contain an exact integer number of wavelengths:\n2πr = n λ (where n = 1, 2, 3, ...).\nSubstituting de Broglie wavelength λ = h / (mv):\n2πr = n h / (mv).\nRearranging: m v r = n h / (2π) ⇒ L = n h / (2π) (Bohr's second postulate).\n\n(d) Microscope resolution is limited by the wavelength of the probing wave (diffraction limit). Visible light has wavelengths of 400–700 nm, too large to resolve atoms (~0.1 nm). High-energy accelerated electrons have de Broglie wavelengths orders of magnitude smaller (~0.01–0.1 nm), allowing crisp imaging of viruses, molecules, and crystal lattices.",
            "id": "phy-ch11-t3-q23"
          }
        ]
      }
    ]
  },
  {
    "id": "phy-ch12",
    "number": 12,
    "title": "Atoms",
    "unit": "Unit VIII: Atoms & Nuclei",
    "book": "NCERT Part II",
    "weightage": 4,
    "keyTopics": [
      "Alpha-particle scattering & Rutherford's model",
      "Distance of closest approach & impact parameter",
      "Bohr's model of hydrogen (postulates, r_n, v_n, E_n)",
      "Hydrogen line spectra & de Broglie's explanation"
    ],
    "deletedTopics": [
      "Detailed Thomson plum-pudding model derivations",
      "Spectral series historical fine-structure details (Lyman–Pfund retained)"
    ],
    "tests": [
      {
        "id": "phy-ch12-t1",
        "title": "Foundation Test — Atoms",
        "level": 1,
        "levelLabel": "Foundation",
        "durationMins": 60,
        "totalMarks": 40,
        "sourceTag": "NCERT Direct & Core (2026-27)",
        "questions": [
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Rutherford Result",
            "question": "In Geiger-Marsden alpha-particle scattering experiment with thin gold foil, most of the alpha particles:",
            "options": [
              "Were deflected back by 180°",
              "Passed straight through undeflected",
              "Were absorbed inside gold",
              "Scattered through 90°"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: Most α-particles pass straight through, showing most of the atom is empty space.",
            "id": "phy-ch12-t1-q1"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Impact Parameter",
            "question": "When an alpha particle undergoes a head-on collision and rebounds by 180° from a gold nucleus, its impact parameter b is:",
            "options": [
              "Infinite",
              "Zero",
              "Equal to nuclear radius R",
              "Equal to atomic radius"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: Head-on collision (θ = 180°) corresponds to impact parameter b = 0.",
            "id": "phy-ch12-t1-q2"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Bohr Angular Momentum",
            "question": "According to Bohr's second postulate, the angular momentum of an electron in the n-th stationary orbit is:",
            "options": [
              "n h",
              "n h / (2π)",
              "h / (2πn)",
              "2π n h"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: L = mvr = n h / (2π).",
            "id": "phy-ch12-t1-q3"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Ground State Energy",
            "question": "The total energy of an electron in the ground state (n = 1) of a hydrogen atom is:",
            "options": [
              "+13.6 eV",
              "−13.6 eV",
              "−3.4 eV",
              "−1.51 eV"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: E_n = −13.6 / n² eV ⇒ E₁ = −13.6 eV.",
            "id": "phy-ch12-t1-q4"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Bohr Radius Scaling",
            "question": "The radius r_n of the n-th stationary orbit of a hydrogen atom is proportional to:",
            "options": [
              "n",
              "n²",
              "1 / n",
              "1 / n²"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: r_n = n² a₀ (a₀ ≈ 0.53 Å).",
            "id": "phy-ch12-t1-q5"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Bohr Velocity Scaling",
            "question": "The orbital speed v_n of an electron in the n-th Bohr orbit of hydrogen varies with principal quantum number n as:",
            "options": [
              "n",
              "n²",
              "1 / n",
              "1 / n²"
            ],
            "answerIndex": 2,
            "rubric": "1 mark: v_n = v₁ / n ∝ 1/n.",
            "id": "phy-ch12-t1-q6"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Lyman Series",
            "question": "The Lyman series of the hydrogen emission spectrum lies completely in the:",
            "options": [
              "Visible region",
              "Infrared region",
              "Ultraviolet region",
              "Microwave region"
            ],
            "answerIndex": 2,
            "rubric": "1 mark: Transitions ending at n₁ = 1 emit high-energy UV photons.",
            "id": "phy-ch12-t1-q7"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Balmer Series",
            "question": "The Balmer series of the hydrogen spectrum (transitions ending at n₁ = 2) lies predominantly in the:",
            "options": [
              "Ultraviolet region",
              "Visible region",
              "Infrared region",
              "X-ray region"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: First 4 Balmer lines (H_α to H_δ) fall in visible light.",
            "id": "phy-ch12-t1-q8"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Ionisation Energy",
            "question": "The minimum energy required to completely remove an electron from the ground state (n = 1) of a hydrogen atom is:",
            "options": [
              "3.4 eV",
              "10.2 eV",
              "13.6 eV",
              "12.09 eV"
            ],
            "answerIndex": 2,
            "rubric": "1 mark: Ionisation energy = 0 − (−13.6) = 13.6 eV.",
            "id": "phy-ch12-t1-q9"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "KE vs Total Energy",
            "question": "In any Bohr orbit of hydrogen, if the total energy of the electron is E, its kinetic energy K is:",
            "options": [
              "E",
              "−E",
              "2E",
              "−2E"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: K = −E and U = 2E (since E = K + U = K − 2K = −K).",
            "id": "phy-ch12-t1-q10"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Paschen Series",
            "question": "Spectral lines belonging to the Paschen series terminate at quantum number n₁ equal to:",
            "options": [
              "1",
              "2",
              "3",
              "4"
            ],
            "answerIndex": 2,
            "rubric": "1 mark: Lyman (1), Balmer (2), Paschen (3), Brackett (4), Pfund (5).",
            "id": "phy-ch12-t1-q11"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Number of Spectral Lines",
            "question": "If hydrogen atoms are excited to the n = 3 state, the maximum number of distinct spectral lines emitted as they de-excite to ground state is:",
            "options": [
              "2",
              "3",
              "4",
              "6"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: N = n(n − 1)/2 = 3(2)/2 = 3 (3→2, 3→1, 2→1).",
            "id": "phy-ch12-t1-q12"
          },
          {
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Nuclear Size",
            "question": "Assertion (A): In Rutherford's experiment, only about 1 in 8000 alpha particles deflected by more than 90°.\nReason (R): The entire positive charge and nearly all the mass of an atom are concentrated inside a tiny nucleus of size ~10⁻¹⁵ m.",
            "options": [
              "Both Assertion (A) and Reason (R) are true, and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true, but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true, but Reason (R) is false.",
              "Assertion (A) is false, but Reason (R) is true."
            ],
            "answerIndex": 0,
            "rubric": "1 mark: Both A and R are true, and R correctly explains A.",
            "id": "phy-ch12-t1-q13"
          },
          {
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Negative Total Energy",
            "question": "Assertion (A): The total energy of an electron revolving in a stable hydrogen orbit is negative.\nReason (R): A negative total energy indicates that the electron is bound to the nucleus and external work must be done to free it.",
            "options": [
              "Both Assertion (A) and Reason (R) are true, and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true, but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true, but Reason (R) is false.",
              "Assertion (A) is false, but Reason (R) is true."
            ],
            "answerIndex": 0,
            "rubric": "1 mark: Both A and R are true, and R correctly explains A.",
            "id": "phy-ch12-t1-q14"
          },
          {
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Bohr Stationary Orbits",
            "question": "Assertion (A): An electron revolving in a stationary Bohr orbit continuously emits electromagnetic radiation.\nReason (R): According to Bohr's first postulate, electrons revolve in certain non-radiating stationary orbits despite centripetal acceleration.",
            "options": [
              "Both Assertion (A) and Reason (R) are true, and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true, but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true, but Reason (R) is false.",
              "Assertion (A) is false, but Reason (R) is true."
            ],
            "answerIndex": 3,
            "rubric": "1 mark: A is false, R is true.",
            "id": "phy-ch12-t1-q15"
          },
          {
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Distance of Closest Approach",
            "question": "Define 'distance of closest approach' (r₀) of an alpha particle approaching a nucleus head-on. Write its formula in terms of atomic number Z and kinetic energy K of the alpha particle.",
            "hint": "Equate initial KE to electrostatic PE at stopping distance r₀.",
            "rubric": "1 mark for definition; 1 mark for r₀ = (1/4πε₀)(2Ze² / K).",
            "modelAnswer": "Distance of closest approach (r₀) is the minimum centre-to-centre distance up to which an alpha particle moving straight toward a nucleus approaches before momentarily coming to rest and retracing its path.\nAt closest approach: K = (1 / 4πε₀) · [(Ze)(2e) / r₀]\n⇒ r₀ = (1 / 4πε₀) · (2Ze² / K).",
            "id": "phy-ch12-t1-q16"
          },
          {
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Hydrogen Radius & Speed",
            "question": "The radius of the innermost electron orbit (n = 1) of a hydrogen atom is 5.3 × 10⁻¹¹ m. What are the radii of the n = 2 and n = 3 orbits?",
            "hint": "Use r_n = n² r₁.",
            "rubric": "1 mark for r₂ = 2.12 × 10⁻¹⁰ m (2.12 Å); 1 mark for r₃ = 4.77 × 10⁻¹⁰ m (4.77 Å).",
            "modelAnswer": "Since r_n = n² r₁ with r₁ = 5.3 × 10⁻¹¹ m:\nFor n = 2: r₂ = 4 × 5.3 × 10⁻¹¹ = 2.12 × 10⁻¹⁰ m (2.12 Å).\nFor n = 3: r₃ = 9 × 5.3 × 10⁻¹¹ = 4.77 × 10⁻¹⁰ m (4.77 Å).",
            "id": "phy-ch12-t1-q17"
          },
          {
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "First Excited Energy Numerical",
            "question": "Calculate the energy of the photon emitted when a hydrogen atom transitions from the n = 3 excited state to the n = 2 state. Which spectral series does this line belong to?",
            "hint": "Use ΔE = E₃ − E₂ = −1.51 − (−3.40) eV.",
            "rubric": "1 mark for ΔE = 1.89 eV; 1 mark for identifying Balmer series (H_α red line).",
            "modelAnswer": "E₃ = −13.6 / 9 = −1.51 eV; E₂ = −13.6 / 4 = −3.40 eV.\nPhoton energy: ΔE = E₃ − E₂ = −1.51 − (−3.40) = 1.89 eV.\nSince the electron terminates at n = 2, this line belongs to the Balmer series (H_α red line, λ ≈ 656 nm).",
            "id": "phy-ch12-t1-q18"
          },
          {
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Bohr's Three Postulates",
            "question": "State the three fundamental postulates of Bohr's model of the hydrogen atom.",
            "hint": "Cover stationary orbits, quantised angular momentum, and frequency condition.",
            "rubric": "1 mark for each postulate clearly stated (total 3 marks).",
            "modelAnswer": "1. Stationary Orbits: An electron revolves around the nucleus in certain stable circular orbits without radiating electromagnetic energy, where Coulomb attraction supplies centripetal force.\n2. Quantisation of Angular Momentum: Only those orbits are allowed in which the electron's orbital angular momentum is an integral multiple of h/(2π): L = mvr = nh/(2π) (n = 1, 2, 3, ...).\n3. Frequency Condition: Radiation is emitted or absorbed only when an electron transitions between two stationary orbits of energies E_i and E_f, emitting/absorbing a photon of energy hν = |E_i − E_f|.",
            "id": "phy-ch12-t1-q19"
          },
          {
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Kinetic, Potential & Total Energy",
            "question": "The total energy of an electron in the first excited state (n = 2) of a hydrogen atom is −3.4 eV. Find: (i) its kinetic energy, (ii) its potential energy, and (iii) the energy needed to raise it from n = 2 to n = 4.",
            "hint": "Use K = −E, U = 2E, and E₄ = −13.6/16 = −0.85 eV.",
            "rubric": "1 mark for K = +3.4 eV; 1 mark for U = −6.8 eV; 1 mark for ΔE = 2.55 eV.",
            "modelAnswer": "Given E₂ = −3.4 eV:\n(i) Kinetic energy: K = −E₂ = +3.4 eV.\n(ii) Potential energy: U = 2 E₂ = 2(−3.4) = −6.8 eV.\n(iii) Energy in n = 4: E₄ = −13.6 / 16 = −0.85 eV.\nRequired excitation energy: ΔE = E₄ − E₂ = −0.85 − (−3.40) = 2.55 eV.",
            "id": "phy-ch12-t1-q20"
          },
          {
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "de Broglie Justification of Bohr",
            "question": "Using de Broglie's hypothesis of matter waves, explain Bohr's second postulate of quantisation of angular momentum in the hydrogen atom.",
            "hint": "Form a circular standing wave: circumference 2πr must equal nλ.",
            "rubric": "1.5 marks for standing wave condition 2πr = nλ; 1.5 marks for substituting λ = h/(mv) yielding mvr = nh/(2π).",
            "modelAnswer": "According to de Broglie, a revolving electron behaves as a matter wave of wavelength λ = h / (mv). For a stationary orbit to persist without self-cancellation by destructive interference, the circumference of the circular orbit must equal an integral number of wavelengths:\n2πr = n λ (where n = 1, 2, 3, ...).\nSubstituting λ = h / (mv):\n2πr = n h / (mv) ⇒ m v r = n h / (2π).\nSince angular momentum L = mvr, we obtain L = nh/(2π), explaining Bohr's second postulate.",
            "id": "phy-ch12-t1-q21"
          },
          {
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "Bohr Radius & Total Energy Derivation",
            "question": "Using Bohr's postulates for the hydrogen atom (Z = 1), derive expressions for:\n(i) the radius r_n of the n-th stationary orbit,\n(ii) the orbital speed v_n, and\n(iii) the total energy E_n of the electron in terms of m, e, ε₀, h, and n.\nExplain the physical significance of the negative sign in E_n.",
            "hint": "Combine mv²/r = e²/(4πε₀r²) and mvr = nh/(2π).",
            "rubric": "1.5 marks for r_n; 1 mark for v_n; 2 marks for E_n = −me⁴/(8ε₀²h²n²); 0.5 mark for negative sign meaning.",
            "modelAnswer": "Centripetal force supplied by electrostatic attraction:\nm v² / r = e² / (4πε₀ r²) ⇒ m v² r = e² / (4πε₀) ...(1)\nBohr's second postulate:\nm v r = n h / (2π) ⇒ v = n h / (2π m r) ...(2)\n\n(i) Radius r_n: Substitute (2) into (1):\nm [n²h² / (4π²m²r²)] r = e² / (4πε₀) ⇒ r_n = (ε₀ h² n²) / (π m e²).\n\n(ii) Velocity v_n: Substitute r_n back into (2):\nv_n = e² / (2 ε₀ h n).\n\n(iii) Total Energy E_n = K + U:\nKinetic energy: K = ½mv² = e² / (8πε₀r).\nPotential energy: U = −e² / (4πε₀r).\nTotal energy: E_n = K + U = −e² / (8πε₀r_n).\nSubstituting r_n:\nE_n = −(m e⁴) / (8 ε₀² h² n²).\n(Numerically, E_n = −13.6 / n² eV.)\nSignificance of negative sign: Electron is bound to the proton by attractive electrostatic force; external energy |E_n| is required to free it to infinity.",
            "id": "phy-ch12-t1-q22"
          },
          {
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "Hydrogen Spectrum & Shortest/Longest λ",
            "question": "Write the Rydberg formula for wavelengths of spectral lines in the hydrogen atom (R = 1.097 × 10⁷ m⁻¹). Calculate:\n(i) the longest wavelength (first line, H_α) of the Balmer series,\n(ii) the shortest wavelength (series limit) of the Balmer series,\n(iii) the shortest wavelength of the Lyman series.\nState the region of the EM spectrum for each.",
            "hint": "Use 1/λ = R(1/n₁² − 1/n₂²) with n₂ = n₁ + 1 for longest λ and n₂ = ∞ for shortest λ.",
            "rubric": "1 mark for Rydberg formula; 1.5 marks for (i) 656.3 nm (red/visible); 1.5 marks for (ii) 364.6 nm (UV/violet edge); 1 mark for (iii) 91.2 nm (UV).",
            "modelAnswer": "Rydberg formula: 1 / λ = R (1/n₁² − 1/n₂²), where R = 1.097 × 10⁷ m⁻¹.\n\n(i) Longest wavelength of Balmer series (n₁ = 2, n₂ = 3):\n1/λ = R (1/4 − 1/9) = 5R / 36 ⇒ λ = 36 / (5 × 1.097 × 10⁷) ≈ 6.563 × 10⁻⁷ m = 656.3 nm (Visible red).\n\n(ii) Shortest wavelength (series limit) of Balmer series (n₁ = 2, n₂ = ∞):\n1/λ = R (1/4 − 0) = R / 4 ⇒ λ = 4 / (1.097 × 10⁷) ≈ 3.646 × 10⁻⁷ m = 364.6 nm (Near UV / edge of visible).\n\n(iii) Shortest wavelength of Lyman series (n₁ = 1, n₂ = ∞):\n1/λ = R (1/1 − 0) = R ⇒ λ = 1 / (1.097 × 10⁷) ≈ 9.116 × 10⁻⁸ m = 91.2 nm (Ultraviolet).",
            "id": "phy-ch12-t1-q23"
          }
        ]
      },
      {
        "id": "phy-ch12-t2",
        "title": "Board Standard Test — Atoms",
        "level": 2,
        "levelLabel": "Board Standard",
        "durationMins": 75,
        "totalMarks": 40,
        "sourceTag": "Exemplar & Sample Paper 2026-27",
        "questions": [
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Shortest Balmer Ratio",
            "question": "The ratio of the shortest wavelength of the Lyman series to the shortest wavelength of the Balmer series is:",
            "options": [
              "1 : 2",
              "1 : 4",
              "4 : 1",
              "1 : 9"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: λ_Lyman(∞) = 1/R; λ_Balmer(∞) = 4/R ⇒ ratio = 1:4.",
            "id": "phy-ch12-t2-q1"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Excitation Potential",
            "question": "The second excitation potential of a hydrogen atom (n = 1 to n = 3) is:",
            "options": [
              "10.2 V",
              "12.09 V",
              "13.6 V",
              "1.89 V"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: E₃ − E₁ = −1.51 − (−13.6) = 12.09 eV ⇒ potential 12.09 V.",
            "id": "phy-ch12-t2-q2"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Distance of Closest Approach K",
            "question": "If the kinetic energy of an incident alpha particle approaching a nucleus is doubled, its distance of closest approach r₀ becomes:",
            "options": [
              "Double",
              "Four times",
              "Half",
              "One-fourth"
            ],
            "answerIndex": 2,
            "rubric": "1 mark: r₀ = 2kZe²/K ∝ 1/K ⇒ halving.",
            "id": "phy-ch12-t2-q3"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Alpha vs Proton Closest",
            "question": "A proton and an alpha particle with the same kinetic energy head straight toward the same gold nucleus. The ratio of their closest approach distances (r_p / r_α) is:",
            "options": [
              "1 : 1",
              "1 : 2",
              "2 : 1",
              "1 : 4"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: r₀ ∝ q_projectile ⇒ q_p / q_α = e / (2e) = 1:2.",
            "id": "phy-ch12-t2-q4"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Standing Waves in n=4",
            "question": "According to de Broglie's interpretation, how many complete electron matter waves fit along the circumference of the n = 4 orbit of hydrogen?",
            "options": [
              "2",
              "4",
              "8",
              "16"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: 2πr = nλ ⇒ exactly 4 full wavelengths in n = 4.",
            "id": "phy-ch12-t2-q5"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Time Period Scaling",
            "question": "The time period T_n of revolution of an electron in the n-th Bohr orbit of hydrogen is proportional to:",
            "options": [
              "n",
              "n²",
              "n³",
              "1 / n²"
            ],
            "answerIndex": 2,
            "rubric": "1 mark: T_n = 2πr_n / v_n ∝ n² / (1/n) = n³.",
            "id": "phy-ch12-t2-q6"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Limitations of Bohr",
            "question": "Bohr's atomic model successfully explains the line spectrum of:",
            "options": [
              "All multi-electron atoms",
              "Only hydrogen-like single-electron atoms/ions (H, He⁺, Li²⁺)",
              "All neutral noble gases",
              "Molecules like H₂"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: Bohr model ignores electron-electron repulsion → single-electron species only.",
            "id": "phy-ch12-t2-q7"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Fine Structure Failure",
            "question": "Which experimental feature could NOT be explained by the simple Bohr model?",
            "options": [
              "Stability of hydrogen atom",
              "Balmer series wavelengths",
              "Relative intensities and fine splitting of spectral lines",
              "Ground state energy −13.6 eV"
            ],
            "answerIndex": 2,
            "rubric": "1 mark: Bohr model cannot predict intensities or doublet/fine splitting.",
            "id": "phy-ch12-t2-q8"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Maximum Transition Jump",
            "question": "When an electron jumps from n = 4 to n = 1, the photon emitted has energy:",
            "options": [
              "10.2 eV",
              "12.09 eV",
              "12.75 eV",
              "13.6 eV"
            ],
            "answerIndex": 2,
            "rubric": "1 mark: E₄ − E₁ = −0.85 − (−13.6) = 12.75 eV.",
            "id": "phy-ch12-t2-q9"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Impact Parameter Large",
            "question": "When an alpha particle approaches a gold nucleus with a very large impact parameter (b ≫ R), the scattering angle θ is:",
            "options": [
              "180°",
              "90°",
              "Close to 0°",
              "45°"
            ],
            "answerIndex": 2,
            "rubric": "1 mark: Distant pass experiences negligible repulsion → nearly undeflected (θ ≈ 0°).",
            "id": "phy-ch12-t2-q10"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Bohr Radius Value",
            "question": "The value of the first Bohr radius (a₀) of the hydrogen atom is approximately:",
            "options": [
              "0.053 Å",
              "0.53 Å",
              "5.3 Å",
              "53 Å"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: a₀ = 0.529 Å ≈ 0.53 × 10⁻¹⁰ m.",
            "id": "phy-ch12-t2-q11"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Recoil/Absorption",
            "question": "A hydrogen atom in its ground state absorbs a photon of energy 12.09 eV. To which principal quantum level is the electron excited?",
            "options": [
              "n = 2",
              "n = 3",
              "n = 4",
              "n = 5"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: −13.6 + 12.09 = −1.51 eV = E₃ ⇒ n = 3.",
            "id": "phy-ch12-t2-q12"
          },
          {
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Rutherford Instability",
            "question": "Assertion (A): According to classical electromagnetic theory, Rutherford's nuclear atom would collapse within ~10⁻⁸ s.\nReason (R): An accelerating orbiting electron must continuously radiate energy, spiralling into the nucleus.",
            "options": [
              "Both Assertion (A) and Reason (R) are true, and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true, but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true, but Reason (R) is false.",
              "Assertion (A) is false, but Reason (R) is true."
            ],
            "answerIndex": 0,
            "rubric": "1 mark: Both A and R are true, and R correctly explains A.",
            "id": "phy-ch12-t2-q13"
          },
          {
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Discrete Spectra",
            "question": "Assertion (A): Hydrogen gas emits a discrete line spectrum rather than a continuous spectrum.\nReason (R): Electrons in a hydrogen atom can occupy only specific quantised energy levels, emitting photons of discrete energies ΔE = hν.",
            "options": [
              "Both Assertion (A) and Reason (R) are true, and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true, but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true, but Reason (R) is false.",
              "Assertion (A) is false, but Reason (R) is true."
            ],
            "answerIndex": 0,
            "rubric": "1 mark: Both A and R are true, and R correctly explains A.",
            "id": "phy-ch12-t2-q14"
          },
          {
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Absorption vs Emission",
            "question": "Assertion (A): At room temperature, hydrogen atoms absorb photons corresponding to all Balmer lines readily.\nReason (R): Nearly all hydrogen atoms at room temperature are in the ground state (n = 1), so they primarily absorb Lyman lines.",
            "options": [
              "Both Assertion (A) and Reason (R) are true, and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true, but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true, but Reason (R) is false.",
              "Assertion (A) is false, but Reason (R) is true."
            ],
            "answerIndex": 3,
            "rubric": "1 mark: A is false, R is true.",
            "id": "phy-ch12-t2-q15"
          },
          {
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Closest Approach Numerical",
            "question": "An alpha particle of kinetic energy 5.0 MeV strikes a gold nucleus (Z = 79) head-on. Calculate the distance of closest approach. (1 MeV = 1.6 × 10⁻¹³ J, e = 1.6 × 10⁻¹⁹ C)",
            "hint": "Use r₀ = (9 × 10⁹ × 2 Z e²) / K.",
            "rubric": "1 mark for substitution in SI units; 1 mark for r₀ ≈ 4.55 × 10⁻¹⁴ m (45.5 fm).",
            "modelAnswer": "K = 5.0 × 1.6 × 10⁻¹³ = 8.0 × 10⁻¹³ J.\nr₀ = (9 × 10⁹ × 2 × 79 × (1.6 × 10⁻¹⁹)²) / (8.0 × 10⁻¹³)\n= (3.640 × 10⁻²⁶) / (8.0 × 10⁻¹³) ≈ 4.55 × 10⁻¹⁴ m = 45.5 fm.",
            "id": "phy-ch12-t2-q16"
          },
          {
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Two Limitations of Bohr",
            "question": "State any two major limitations of Bohr's model of the atom.",
            "hint": "Mention multi-electron atoms, spectral line intensities, fine structure, or elliptical orbits.",
            "rubric": "1 mark for each distinct limitation (total 2 marks).",
            "modelAnswer": "Two limitations of Bohr's model:\n1. Applicable only to single-electron atoms/ions (H, He⁺, Li²⁺); fails for multi-electron atoms due to unmodelled electron-electron interactions.\n2. Fails to explain the relative intensities of spectral lines and fine-structure splitting (doublets/triplets) observed under high-resolution spectroscopes.",
            "id": "phy-ch12-t2-q17"
          },
          {
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Emission Spectral Lines Count",
            "question": "A hydrogen atom in the ground state is excited by monochromatic radiation of wavelength 97.5 nm. How many distinct spectral lines are possible in the resulting emission spectrum?",
            "hint": "Find photon energy E = 1240/97.5 ≈ 12.72 eV → excites to n = 4; then use n(n−1)/2.",
            "rubric": "1 mark for identifying excited state n = 4; 1 mark for 6 spectral lines.",
            "modelAnswer": "Photon energy: E = 1240 / 97.5 ≈ 12.72 eV (≈ 12.75 eV).\nEnergy after absorption: E_f = −13.6 + 12.75 = −0.85 eV = E₄ ⇒ n = 4.\nMaximum distinct spectral lines emitted: N = n(n − 1) / 2 = 4(3) / 2 = 6 lines.",
            "id": "phy-ch12-t2-q18"
          },
          {
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Impact Parameter & Scattering",
            "question": "Define impact parameter (b) in Rutherford's alpha-particle scattering experiment. Write its qualitative relation with scattering angle θ for: (i) b = 0, (ii) small b, and (iii) very large b. How does this experiment establish the size of the nucleus?",
            "hint": "Larger b → weaker deflection; head-on b = 0 → θ = 180°.",
            "rubric": "1 mark for definition; 1.5 marks for three b vs θ cases; 0.5 mark for nuclear size (~10⁻¹⁴–10⁻¹⁵ m).",
            "modelAnswer": "Impact parameter (b): The perpendicular distance of the initial velocity vector of an approaching alpha particle from the centre of the target nucleus.\n(i) b = 0 (head-on collision): θ = 180° (rebounds straight back).\n(ii) Small b: Large scattering angle (θ > 90°).\n(iii) Very large b: Almost zero deflection (θ ≈ 0°).\nNuclear size: The distance of closest approach for fast alpha particles (~MeV) gives an upper bound on nuclear radius of order 10⁻¹⁴ m to 10⁻¹⁵ m.",
            "id": "phy-ch12-t2-q19"
          },
          {
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Electron Beam Excitation (12.5 eV)",
            "question": "A 12.5 eV electron beam is used to bombard gaseous hydrogen at room temperature. What series of wavelengths will be emitted? Calculate the shortest wavelength in the Lyman and Balmer series emitted by these excited atoms.",
            "hint": "12.5 eV can excite H to n = 3 (12.09 eV), NOT n = 4 (12.75 eV)!",
            "rubric": "1 mark for determining highest state n = 3; 1 mark for Lyman shortest 3→1 (≈ 102.6 nm); 1 mark for Balmer 3→2 (≈ 656 nm).",
            "modelAnswer": "Excitation energy to n = 3 is 12.09 eV (< 12.5 eV), while n = 4 requires 12.75 eV (> 12.5 eV).\nSo hydrogen atoms are excited up to n = 3.\nEmitted lines:\n- Lyman series (n = 3 → 1 and 2 → 1): Shortest is 3 → 1 (ΔE = 12.09 eV):\nλ = 1240 / 12.09 ≈ 102.6 nm.\n- Balmer series (only n = 3 → 2): ΔE = 1.89 eV:\nλ = 1240 / 1.89 ≈ 656 nm (H_α line).",
            "id": "phy-ch12-t2-q20"
          },
          {
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Ground State Speed & Period",
            "question": "Calculate the orbital speed and time period of an electron in the first Bohr orbit (n = 1) of a hydrogen atom (r₁ = 5.3 × 10⁻¹¹ m, m = 9.1 × 10⁻³¹ kg, e = 1.6 × 10⁻¹⁹ C). Also calculate the equivalent electric current caused by its motion.",
            "hint": "Use v₁ = h/(2πmr₁), T = 2πr₁/v₁, and I = e/T.",
            "rubric": "1 mark for v₁ ≈ 2.19 × 10⁶ m/s; 1 mark for T ≈ 1.52 × 10⁻¹⁶ s; 1 mark for I ≈ 1.05 mA.",
            "modelAnswer": "From m v₁ r₁ = h / (2π):\nv₁ = h / (2π m r₁) = (6.63 × 10⁻³⁴) / (2π × 9.1 × 10⁻³¹ × 5.3 × 10⁻¹¹) ≈ 2.19 × 10⁶ m/s.\nTime period: T = 2π r₁ / v₁ = (2π × 5.3 × 10⁻¹¹) / (2.19 × 10⁶) ≈ 1.52 × 10⁻¹⁶ s.\nEquivalent orbital current: I = e / T = (1.6 × 10⁻¹⁹) / (1.52 × 10⁻¹⁶) ≈ 1.05 × 10⁻³ A = 1.05 mA.",
            "id": "phy-ch12-t2-q21"
          },
          {
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "Complete Energy Level Diagram & Series",
            "question": "Using E_n = −13.6 / n² eV for the hydrogen atom:\n(a) Compute the energy values for the first four levels n = 1, 2, 3, and 4 (and n = ∞).\n(b) Calculate the photon energy (in eV) and wavelength (in nm, using hc = 1240 eV·nm) for the transitions:\n(i) n = 2 → 1 (Lyman-α)\n(ii) n = 4 → 2 (Balmer-β)\n(iii) n = 4 → 3 (Paschen-α)\n(c) Show mathematically that the sum of frequencies of the (4→3) and (3→2) transitions equals the frequency of the (4→2) transition (Ritz combination principle).",
            "hint": "Compute energies cleanly, divide 1240 by ΔE for wavelengths.",
            "rubric": "1 mark for (a); 2.5 marks for (b) 10.2 eV (121.6 nm), 2.55 eV (486.3 nm), 0.66 eV (1879 nm); 1.5 marks for (c).",
            "modelAnswer": "(a) Energy levels: E₁ = −13.6 eV, E₂ = −3.40 eV, E₃ = −1.51 eV, E₄ = −0.85 eV, E_∞ = 0 eV.\n\n(b)(i) n = 2 → 1: ΔE = −3.40 − (−13.6) = 10.2 eV.\nλ = 1240 / 10.2 ≈ 121.6 nm (UV).\n(ii) n = 4 → 2: ΔE = −0.85 − (−3.40) = 2.55 eV.\nλ = 1240 / 2.55 ≈ 486.3 nm (Visible blue-green).\n(iii) n = 4 → 3: ΔE = −0.85 − (−1.51) = 0.66 eV.\nλ = 1240 / 0.66 ≈ 1879 nm (Infrared).\n\n(c) By Bohr's frequency condition:\nhν₄₃ = E₄ − E₃,  hν₃₂ = E₃ − E₂.\nAdding: h(ν₄₃ + ν₃₂) = (E₄ − E₃) + (E₃ − E₂) = E₄ − E₂ = hν₄₂.\nDividing by h: ν₄₃ + ν₃₂ = ν₄₂.",
            "id": "phy-ch12-t2-q22"
          },
          {
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "Case-Based: Rutherford vs Bohr Model",
            "question": "Read carefully: In 1911, Geiger and Marsden directed a narrow beam of 5.5 MeV alpha particles from a Bismuth-214 source at a thin gold foil (thickness 2.1 × 10⁻⁷ m, Z = 79). Most passed straight through, some deflected through small angles, and a tiny fraction (~0.014%) deflected by more than 90°.\n(a) Explain why the gold foil had to be extremely thin.\n(b) Explain why electrons inside the gold atom did NOT appreciably deflect the alpha particles.\n(c) Calculate the distance of closest approach for a 5.5 MeV alpha particle striking a gold nucleus head-on.\n(d) Explain how the exact same experimental result would change if the gold foil (Z = 79) were replaced by an aluminium foil (Z = 13) of equal thickness and atomic number density.",
            "hint": "Compare r₀ ∝ Z and electrostatic repulsive force F ∝ Z.",
            "rubric": "1 mark for (a); 1 mark for (b); 2 marks for (c) r₀ ≈ 4.14 × 10⁻¹⁴ m (41.4 fm); 1 mark for (d) far fewer large-angle deflections and smaller closest approach r₀.",
            "modelAnswer": "(a) A very thin foil ensures each alpha particle undergoes at most a single collision with a gold nucleus rather than multiple overlapping scatterings.\n\n(b) Electrons have mass ~1/7300 that of an alpha particle (m_e ≪ m_α), so collisions with electrons cannot significantly alter the velocity or trajectory of a heavy alpha particle.\n\n(c) K = 5.5 MeV = 5.5 × 1.6 × 10⁻¹³ = 8.8 × 10⁻¹³ J.\nr₀ = (9 × 10⁹ × 2 × 79 × (1.6 × 10⁻¹⁹)²) / (8.8 × 10⁻¹³)\n= (3.640 × 10⁻²⁶) / (8.8 × 10⁻¹³) ≈ 4.14 × 10⁻¹⁴ m = 41.4 fm.\n\n(d) Aluminium has much lower nuclear charge (Z = 13 vs 79), so the repulsive Coulomb force is ~6 times weaker. Consequently, far fewer alpha particles scatter through large angles (>90°), and a head-on alpha particle gets closer before stopping (r₀ drops roughly by factor 13/79 ≈ 1/6).",
            "id": "phy-ch12-t2-q23"
          }
        ]
      },
      {
        "id": "phy-ch12-t3",
        "title": "Mastery / Tough Test — Atoms",
        "level": 3,
        "levelLabel": "Mastery / Tough",
        "durationMins": 90,
        "totalMarks": 40,
        "sourceTag": "HOTS & Competency 2026-27",
        "questions": [
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "He⁺ Ion Energy",
            "question": "For a singly ionised helium ion (He⁺, Z = 2), the ground state energy (n = 1) is:",
            "options": [
              "−13.6 eV",
              "−27.2 eV",
              "−54.4 eV",
              "−6.8 eV"
            ],
            "answerIndex": 2,
            "rubric": "1 mark: E_n = −13.6 Z² / n² ⇒ −13.6 × 4 = −54.4 eV.",
            "id": "phy-ch12-t3-q1"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Li²⁺ Same Wavelength",
            "question": "Which transition in a doubly ionised lithium ion (Li²⁺, Z = 3) produces a photon of the EXACT SAME wavelength as the first Lyman line (2 → 1) of hydrogen (Z = 1)?",
            "options": [
              "n = 4 → 2",
              "n = 6 → 3",
              "n = 3 → 1",
              "n = 9 → 3"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: Z²(1/n₁² − 1/n₂²) = 1(1 − 1/4) ⇒ n₁ = 3, n₂ = 6 gives 9(1/9 − 1/36) = 9(3/36) = 3/4!",
            "id": "phy-ch12-t3-q2"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Orbital Magnetic Moment",
            "question": "In Bohr's hydrogen atom, the magnetic dipole moment μ_n of an electron in the n-th stationary orbit is proportional to:",
            "options": [
              "n",
              "n²",
              "1 / n",
              "n⁰"
            ],
            "answerIndex": 0,
            "rubric": "1 mark: μ_n = (e/2m)L_n = n(eh/4πm) = n μ_B ∝ n (Bohr magneton).",
            "id": "phy-ch12-t3-q3"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Magnetic Field at Nucleus",
            "question": "The magnetic field produced at the nucleus of a hydrogen atom by the electron revolving in the n-th Bohr orbit varies with n as:",
            "options": [
              "1 / n³",
              "1 / n⁵",
              "1 / n²",
              "n²"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: B = μ₀I/(2r) ∝ (1/T)/r ∝ (1/n³)/n² = 1/n⁵!",
            "id": "phy-ch12-t3-q4"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Frequency of Revolution",
            "question": "If an electron jumps from level n = 2 to n = 1, the frequency of revolution of the electron in its orbit increases by a factor of:",
            "options": [
              "2",
              "4",
              "8",
              "16"
            ],
            "answerIndex": 2,
            "rubric": "1 mark: f = 1/T ∝ 1/n³ ⇒ f₁/f₂ = (2/1)³ = 8.",
            "id": "phy-ch12-t3-q5"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Double de Broglie Orbit",
            "question": "The ratio of the de Broglie wavelengths of an electron in the n = 1 orbit to the n = 3 orbit of hydrogen is:",
            "options": [
              "1 : 3",
              "3 : 1",
              "1 : 9",
              "9 : 1"
            ],
            "answerIndex": 0,
            "rubric": "1 mark: λ = h/(mv) ∝ 1/v ∝ n ⇒ λ₁/λ₃ = 1:3.",
            "id": "phy-ch12-t3-q6"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Second Balmer Line",
            "question": "The wavelength ratio of the first line (H_α: 3→2) to the second line (H_β: 4→2) of the Balmer series is:",
            "options": [
              "27 : 20",
              "20 : 27",
              "9 : 16",
              "4 : 3"
            ],
            "answerIndex": 0,
            "rubric": "1 mark: 1/λ_α = 5R/36, 1/λ_β = 3R/16 ⇒ λ_α/λ_β = (3/16)/(5/36) = 108/80 = 27:20.",
            "id": "phy-ch12-t3-q7"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Minimum KE to Ionize He+",
            "question": "An electron collides with a ground-state He⁺ ion. What minimum energy is needed to excite the He⁺ ion from n = 1 to n = 2?",
            "options": [
              "10.2 eV",
              "20.4 eV",
              "40.8 eV",
              "54.4 eV"
            ],
            "answerIndex": 2,
            "rubric": "1 mark: ΔE = 10.2 × Z² = 10.2 × 4 = 40.8 eV.",
            "id": "phy-ch12-t3-q8"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Alpha Scattering Fraction",
            "question": "In Rutherford scattering, if the scattering angle is θ, the number of alpha particles scattered per unit area N(θ) varies with θ as:",
            "options": [
              "sin⁴(θ/2)",
              "1 / sin⁴(θ/2)",
              "1 / sin²(θ/2)",
              "cos⁴(θ/2)"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: Rutherford scattering formula N(θ) ∝ cosec⁴(θ/2) = 1/sin⁴(θ/2).",
            "id": "phy-ch12-t3-q9"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Series Ratio Check",
            "question": "Which series limit has a wavelength equal to 4 times the series limit of the Lyman series?",
            "options": [
              "Balmer",
              "Paschen",
              "Brackett",
              "Pfund"
            ],
            "answerIndex": 0,
            "rubric": "1 mark: λ_limit = n₁² / R ⇒ n₁ = 2 (Balmer) gives 4/R.",
            "id": "phy-ch12-t3-q10"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Potential Energy Ratio",
            "question": "In a Bohr hydrogen atom, when the electron transitions from n = 2 to n = 1, the potential energy U changes by:",
            "options": [
              "−20.4 eV",
              "+20.4 eV",
              "−10.2 eV",
              "+10.2 eV"
            ],
            "answerIndex": 0,
            "rubric": "1 mark: U₂ = −6.8 eV, U₁ = −27.2 eV ⇒ ΔU = U₁ − U₂ = −20.4 eV.",
            "id": "phy-ch12-t3-q11"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "KE Change in Transition",
            "question": "During the same transition (n = 2 to n = 1), the kinetic energy K of the electron changes by:",
            "options": [
              "+10.2 eV",
              "−10.2 eV",
              "+20.4 eV",
              "0 eV"
            ],
            "answerIndex": 0,
            "rubric": "1 mark: K₂ = +3.4 eV, K₁ = +13.6 eV ⇒ ΔK = +10.2 eV. (Note ΔK + ΔU = 10.2 − 20.4 = −10.2 eV emitted!)",
            "id": "phy-ch12-t3-q12"
          },
          {
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Hydrogen-like Ion Scaling",
            "question": "Assertion (A): The radius of the n = 2 orbit of a Be³⁺ ion (Z = 4) is identical to the radius of the n = 1 orbit of the hydrogen atom.\nReason (R): For hydrogen-like ions, orbital radius scales as r_n = (n² / Z) a₀.",
            "options": [
              "Both Assertion (A) and Reason (R) are true, and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true, but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true, but Reason (R) is false.",
              "Assertion (A) is false, but Reason (R) is true."
            ],
            "answerIndex": 0,
            "rubric": "1 mark: Both A and R are true, and R correctly explains A (2² / 4 = 1 ⇒ r₂(Be³⁺) = a₀ = r₁(H)).",
            "id": "phy-ch12-t3-q13"
          },
          {
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Fine Structure Constant",
            "question": "Assertion (A): In the ground state of a hydrogen atom, the orbital speed of the electron is about 1/137th the speed of light.\nReason (R): The ground-state speed is given by v₁ = e² / (2ε₀h) ≈ 2.19 × 10⁶ m/s.",
            "options": [
              "Both Assertion (A) and Reason (R) are true, and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true, but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true, but Reason (R) is false.",
              "Assertion (A) is false, but Reason (R) is true."
            ],
            "answerIndex": 0,
            "rubric": "1 mark: Both A and R are true, and R correctly explains A (fine structure constant α = 1/137).",
            "id": "phy-ch12-t3-q14"
          },
          {
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Positronium Atom",
            "question": "Assertion (A): If a hydrogen atom's proton were replaced by a lighter particle of equal charge +e (positron, m = m_e), the ground-state binding energy would remain exactly 13.6 eV.\nReason (R): Energy of a bound two-body system is directly proportional to the reduced mass μ = m₁m₂/(m₁+m₂).",
            "options": [
              "Both Assertion (A) and Reason (R) are true, and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true, but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true, but Reason (R) is false.",
              "Assertion (A) is false, but Reason (R) is true."
            ],
            "answerIndex": 3,
            "rubric": "1 mark: A is false (reduced mass halves → binding energy drops to 6.8 eV), R is true.",
            "id": "phy-ch12-t3-q15"
          },
          {
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "He+ Ion Spectral Numerical",
            "question": "Calculate the ionisation energy and shortest wavelength of the Balmer series for a singly ionised helium ion (He⁺, Z = 2).",
            "hint": "Scale hydrogen values by Z² = 4 (energy × 4, wavelength ÷ 4).",
            "rubric": "1 mark for ionisation energy = 54.4 eV; 1 mark for Balmer limit λ ≈ 91.2 nm.",
            "modelAnswer": "For He⁺ (Z = 2): E_n = −13.6 Z² / n² = −54.4 / n² eV.\nIonisation energy (n = 1 → ∞) = 54.4 eV.\nBalmer series limit (n = ∞ → 2): ΔE = 54.4 / 4 = 13.6 eV.\nShortest wavelength: λ = 1240 / 13.6 ≈ 91.2 nm (same as H Lyman limit!).",
            "id": "phy-ch12-t3-q16"
          },
          {
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Orbital Magnetic Moment Proof",
            "question": "Starting from Bohr's second postulate, derive the expression for the Bohr magneton (μ_B), the magnetic dipole moment of an electron in the first stationary orbit (n = 1) of a hydrogen atom, and calculate its numerical value.",
            "hint": "Use μ_l = (e/2m) L with L = h/(2π).",
            "rubric": "1 mark for μ_B = eh/(4πm); 1 mark for numerical ≈ 9.27 × 10⁻²⁴ A·m².",
            "modelAnswer": "Orbital magnetic dipole moment: μ_l = (e / 2m) L.\nBy Bohr's postulate for n = 1: L = h / (2π).\nTherefore Bohr magneton: μ_B = e h / (4π m).\nNumerical value: μ_B = (1.6 × 10⁻¹⁹ × 6.63 × 10⁻³⁴) / (4π × 9.1 × 10⁻³¹) ≈ 9.27 × 10⁻²⁴ A·m² (J/T).",
            "id": "phy-ch12-t3-q17"
          },
          {
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "KE & U Changes in Transition",
            "question": "An electron in a hydrogen atom drops from the n = 3 level to the ground state (n = 1). Calculate the exact change in: (i) kinetic energy ΔK, (ii) potential energy ΔU, and (iii) total energy ΔE of the atom.",
            "hint": "Use E₁ = −13.6 eV, E₃ = −1.51 eV, K = −E, U = 2E.",
            "rubric": "0.5 mark for ΔK = +12.09 eV; 0.5 mark for ΔU = −24.18 eV; 1 mark for ΔE = −12.09 eV (photon emitted = 12.09 eV).",
            "modelAnswer": "E₃ = −1.51 eV ⇒ K₃ = +1.51 eV, U₃ = −3.02 eV.\nE₁ = −13.60 eV ⇒ K₁ = +13.60 eV, U₁ = −27.20 eV.\n(i) ΔK = K₁ − K₃ = 13.60 − 1.51 = +12.09 eV (increases).\n(ii) ΔU = U₁ − U₃ = −27.20 − (−3.02) = −24.18 eV (decreases).\n(iii) ΔE = ΔK + ΔU = 12.09 − 24.18 = −12.09 eV (12.09 eV emitted as UV photon).",
            "id": "phy-ch12-t3-q18"
          },
          {
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Impact Parameter Formula Check",
            "question": "Write the expression for the distance of closest approach r₀ of a charged particle (charge q, kinetic energy K) hitting a nucleus of atomic number Z. Compare r₀ for a proton, a deuteron, and an alpha particle if all three have: (i) equal kinetic energy K, and (ii) equal speed v (assuming m_d = 2m_p, m_α = 4m_p).",
            "hint": "r₀ ∝ q/K for equal K; r₀ ∝ q/(mv²) for equal v!",
            "rubric": "1 mark for general formula; 1 mark for (i) 1 : 1 : 2; 1 mark for (ii) 2 : 1 : 1.",
            "modelAnswer": "General formula: r₀ = (1 / 4πε₀) · (Z e q / K).\nCharges: q_p = e, q_d = e, q_α = 2e. Masses: m_p = m, m_d = 2m, m_α = 4m.\n(i) Equal kinetic energy K: r₀ ∝ q ⇒ r_p : r_d : r_α = 1 : 1 : 2.\n(ii) Equal speed v: K = ½mv², so r₀ ∝ q / m ⇒ (1/1) : (1/2) : (2/4) = 1 : ½ : ½ = 2 : 1 : 1.",
            "id": "phy-ch12-t3-q19"
          },
          {
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Rydberg Constant Theoretical Formula",
            "question": "Derive the theoretical expression for the Rydberg constant R in terms of m, e, ε₀, h, and c using Bohr's energy formula E_n = −me⁴/(8ε₀²h²n²). Verify its order of magnitude numerically (~1.097 × 10⁷ m⁻¹).",
            "hint": "Write hc/λ = E_i − E_f and compare with 1/λ = R(1/n_f² − 1/n_i²).",
            "rubric": "1.5 marks for deriving R = me⁴ / (8ε₀²h³c); 1.5 marks for numerical check ≈ 1.097 × 10⁷ m⁻¹.",
            "modelAnswer": "Photon emitted in jump n_i → n_f:\nh c / λ = E_i − E_f = [m e⁴ / (8 ε₀² h²)] (1/n_f² − 1/n_i²).\nDividing by hc:\n1 / λ = [m e⁴ / (8 ε₀² h³ c)] (1/n_f² − 1/n_i²).\nComparing with Rydberg equation: R = m e⁴ / (8 ε₀² h³ c).\nNumerical check:\nR = [9.11 × 10⁻³¹ × (1.602 × 10⁻¹⁹)⁴] / [8 × (8.854 × 10⁻¹²)² × (6.626 × 10⁻³⁴)³ × (3 × 10⁸)]\n≈ 1.097 × 10⁷ m⁻¹.",
            "id": "phy-ch12-t3-q20"
          },
          {
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Atom Recoil & Photon Absorption",
            "question": "A hydrogen atom initially at rest in the n = 3 state emits a photon while jumping to the ground state (n = 1). Calculate the energy of the emitted photon (ignore tiny recoil) and estimate the recoil speed acquired by the hydrogen atom. (m_H = 1.67 × 10⁻²⁷ kg)",
            "hint": "Conserve linear momentum: p_atom = p_photon = E / c.",
            "rubric": "1 mark for ΔE = 12.09 eV (1.934 × 10⁻¹⁸ J); 1 mark for p = 6.45 × 10⁻²⁷ kg·m/s; 1 mark for v_recoil ≈ 3.86 m/s.",
            "modelAnswer": "Photon energy: ΔE = E₃ − E₁ = −1.51 − (−13.6) = 12.09 eV = 1.934 × 10⁻¹⁸ J.\nMomentum of emitted photon: p = ΔE / c = (1.934 × 10⁻¹⁸) / (3 × 10⁸) ≈ 6.448 × 10⁻²⁷ kg·m/s.\nBy conservation of linear momentum, recoil speed of hydrogen atom:\nv_recoil = p / m_H = (6.448 × 10⁻²⁷) / (1.67 × 10⁻²⁷) ≈ 3.86 m/s.",
            "id": "phy-ch12-t3-q21"
          },
          {
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "Spectral Series Synthesis Problem",
            "question": "For a doubly ionised lithium ion (Li²⁺, Z = 3):\n(a) Write the general formula for orbital radius r_n, speed v_n, and total energy E_n in terms of n and the hydrogen ground-state constants (a₀ = 0.53 Å, E₀ = −13.6 eV).\n(b) Calculate the energy required to excite Li²⁺ from n = 1 to n = 3.\n(c) Calculate the wavelength of the photon emitted when Li²⁺ falls from n = 4 to n = 2. Compare it with the corresponding hydrogen Balmer-β line.\n(d) Find the ratio of the orbital radius of n = 3 in Li²⁺ to n = 1 in hydrogen.",
            "hint": "Scale: r_n = (n²/Z) a₀, v_n = (Z/n) v₁, E_n = (Z²/n²) E₀.",
            "rubric": "1.5 marks for (a); 1 mark for (b) 108.8 eV; 1.5 marks for (c) λ ≈ 54.0 nm (1/9 of H Balmer-β 486 nm); 1 mark for (d) 3 : 1.",
            "modelAnswer": "(a) For Li²⁺ (Z = 3):\n- Radius: r_n = (n² / 3) × 0.53 Å.\n- Speed: v_n = (3 / n) v₁ (where v₁ ≈ 2.19 × 10⁶ m/s).\n- Energy: E_n = (9 / n²) (−13.6 eV) = −122.4 / n² eV.\n\n(b) Excitation n = 1 → 3:\nE₁ = −122.4 eV; E₃ = −122.4 / 9 = −13.6 eV.\nΔE = −13.6 − (−122.4) = 108.8 eV.\n\n(c) Transition n = 4 → 2:\nΔE = Z² × (2.55 eV) = 9 × 2.55 = 22.95 eV.\nWavelength: λ = 1240 / 22.95 ≈ 54.03 nm (extreme UV).\nThis is exactly 1/9th the wavelength of the hydrogen Balmer-β line (486.3 nm).\n\n(d) r₃(Li²⁺) / r₁(H) = (3² / 3) / (1² / 1) = 3 / 1 = 3 : 1.",
            "id": "phy-ch12-t3-q22"
          },
          {
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "Case-Based: Franck-Hertz / Discrete Excitation",
            "question": "Read carefully: A cloud of cool atomic hydrogen gas (all atoms in ground state n = 1) is bombarded with a beam of electrons accelerated through a potential difference V. A spectroscope detects emitted photons as the gas glows.\n(a) Explain why no light is emitted from the hydrogen gas when V = 9.0 V.\n(b) At V = 10.2 V, a single UV spectral line appears. Calculate its wavelength.\n(c) If V is increased to 12.2 V, list ALL distinct transitions emitted (in terms of n_i → n_f) and identify which single line lies in the visible spectrum.\n(d) What happens if a beam of 10.5 eV PHOTONS (instead of 10.5 eV electrons) passes through the cool hydrogen gas?",
            "hint": "Key conceptual twist in (d): electrons can transfer PART of their KE; photons must be absorbed ALL-OR-NOTHING!",
            "rubric": "1 mark for (a); 1 mark for (b) 121.6 nm; 1.5 marks for (c) 3→2 (visible red), 3→1, 2→1; 1.5 marks for (d) 10.5 eV photons pass straight through unabsorbed!",
            "modelAnswer": "(a) Minimum excitation energy from n = 1 to n = 2 is ΔE = −3.40 − (−13.60) = 10.2 eV. At V = 9.0 V, electrons carry only 9.0 eV < 10.2 eV, so collisions are purely elastic and no atoms are excited.\n\n(b) Transition n = 2 → 1 emits ΔE = 10.2 eV:\nλ = 1240 / 10.2 ≈ 121.6 nm (Lyman-α UV line).\n\n(c) At V = 12.2 V, electrons can excite hydrogen up to n = 3 (needs 12.09 eV), but NOT n = 4 (needs 12.75 eV). Three emission transitions occur:\n- n = 3 → 1 (Lyman-β, UV)\n- n = 2 → 1 (Lyman-α, UV)\n- n = 3 → 2 (Balmer-α / H_α, VISIBLE red line, 656 nm).\n\n(d) A 10.5 eV photon has NO matching energy gap from n = 1 (gaps are 10.2 eV, 12.09 eV, 12.75 eV, ...). Unlike electrons (which can give 10.2 eV and keep 0.3 eV), a photon must be absorbed completely or not at all. Therefore, 10.5 eV photons pass right through the gas without exciting any hydrogen atom!",
            "id": "phy-ch12-t3-q23"
          }
        ]
      }
    ]
  },
  {
    "id": "phy-ch13",
    "number": 13,
    "title": "Nuclei",
    "unit": "Unit VIII: Atoms & Nuclei",
    "book": "NCERT Part II",
    "weightage": 4,
    "keyTopics": [
      "Nuclear composition, size (R = R₀A^(1/3)) & constant density",
      "Mass-energy equivalence (1 u = 931.5 MeV) & mass defect",
      "Binding energy per nucleon curve & nuclear force",
      "Nuclear fission, fusion & Q-value energy calculations"
    ],
    "deletedTopics": [
      "Radioactivity (alpha, beta, gamma decay processes)",
      "Law of radioactive decay (N = N₀e^(−λt)), half-life, mean life & activity units",
      "Nuclear reactor construction and working"
    ],
    "tests": [
      {
        "id": "phy-ch13-t1",
        "title": "Foundation Test — Nuclei",
        "level": 1,
        "levelLabel": "Foundation",
        "durationMins": 60,
        "totalMarks": 40,
        "sourceTag": "NCERT Direct & Core (2026-27)",
        "questions": [
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Nuclear Composition",
            "question": "In the nucleus of ⁹²U₂₃₈ (written ²³⁸₉₂U), the number of protons and neutrons respectively are:",
            "options": [
              "92 and 238",
              "92 and 146",
              "146 and 92",
              "238 and 92"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: Z = 92 protons; N = A − Z = 238 − 92 = 146 neutrons.",
            "id": "phy-ch13-t1-q1"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Isotopes",
            "question": "Isotopes of an element are nuclides having the same:",
            "options": [
              "Mass number A",
              "Atomic number Z",
              "Neutron number N",
              "Nuclear mass"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: Same number of protons (Z), different neutron number (N).",
            "id": "phy-ch13-t1-q2"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Isotones",
            "question": "The pair of nuclei ¹⁴₆C and ¹⁵₇N are examples of:",
            "options": [
              "Isotopes",
              "Isobars",
              "Isotones",
              "Isomers"
            ],
            "answerIndex": 2,
            "rubric": "1 mark: Both have N = A − Z = 8 neutrons → isotones.",
            "id": "phy-ch13-t1-q3"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Nuclear Radius",
            "question": "The radius R of a nucleus of mass number A varies with A as:",
            "options": [
              "A",
              "A^(1/2)",
              "A^(1/3)",
              "A²"
            ],
            "answerIndex": 2,
            "rubric": "1 mark: R = R₀ A^(1/3), where R₀ ≈ 1.2 × 10⁻¹⁵ m.",
            "id": "phy-ch13-t1-q4"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Nuclear Density",
            "question": "The ratio of the nuclear densities of ²⁷Al and ¹²⁵Te nuclei is:",
            "options": [
              "27 : 125",
              "3 : 5",
              "1 : 1",
              "5 : 3"
            ],
            "answerIndex": 2,
            "rubric": "1 mark: Nuclear density ρ ≈ 2.3 × 10¹⁷ kg/m³ is independent of mass number A!",
            "id": "phy-ch13-t1-q5"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Mass Energy Unit",
            "question": "One atomic mass unit (1 u) is equivalent in energy to approximately:",
            "options": [
              "931.5 eV",
              "931.5 keV",
              "931.5 MeV",
              "13.6 eV"
            ],
            "answerIndex": 2,
            "rubric": "1 mark: 1 u × c² ≈ 931.5 MeV.",
            "id": "phy-ch13-t1-q6"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Peak Binding Energy",
            "question": "The binding energy per nucleon (BE/A) reaches its maximum value (~8.75 MeV) for:",
            "options": [
              "Hydrogen (¹H)",
              "Helium (⁴He)",
              "Iron (⁵⁶Fe)",
              "Uranium (²³⁸U)"
            ],
            "answerIndex": 2,
            "rubric": "1 mark: ⁵⁶Fe has the highest BE/A ≈ 8.75 MeV (most stable region).",
            "id": "phy-ch13-t1-q7"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Nuclear Force Range",
            "question": "The strong nuclear force acting between nucleons inside a nucleus is:",
            "options": [
              "Long-range and charge-dependent",
              "Short-range and charge-independent",
              "Long-range and purely repulsive",
              "Gravitational in origin"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: Strong nuclear force acts over ~1–3 fm and treats p-p, n-n, and p-n equally.",
            "id": "phy-ch13-t1-q8"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Fission Process",
            "question": "Nuclear fission typically releases energy because:",
            "options": [
              "Heavy nucleus splits into medium-mass nuclei having HIGHER binding energy per nucleon",
              "Heavy nucleus splits into lighter nuclei having LOWER binding energy per nucleon",
              "Mass increases after fission",
              "Electrons convert into neutrons"
            ],
            "answerIndex": 0,
            "rubric": "1 mark: Total binding energy increases (higher BE/A in daughter nuclei), releasing Δm·c².",
            "id": "phy-ch13-t1-q9"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Fusion Energy Source",
            "question": "The primary source of energy radiated by the Sun and stars is:",
            "options": [
              "Nuclear fission of uranium",
              "Chemical burning of hydrogen",
              "Thermonuclear fusion of hydrogen into helium",
              "Gravitational collapse alone"
            ],
            "answerIndex": 2,
            "rubric": "1 mark: Proton-proton cycle fuses hydrogen into helium inside stellar cores.",
            "id": "phy-ch13-t1-q10"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "1 Fermi",
            "question": "1 fermi (1 fm), commonly used to measure nuclear dimensions, equals:",
            "options": [
              "10⁻¹⁰ m",
              "10⁻¹² m",
              "10⁻¹⁵ m",
              "10⁻¹⁸ m"
            ],
            "answerIndex": 2,
            "rubric": "1 mark: 1 fm = 10⁻¹⁵ m.",
            "id": "phy-ch13-t1-q11"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Neutron Mass",
            "question": "Which fundamental particle is electrically neutral with mass nearly equal to that of a proton?",
            "options": [
              "Electron",
              "Positron",
              "Neutron",
              "Photon"
            ],
            "answerIndex": 2,
            "rubric": "1 mark: Neutron has zero charge and mass ≈ 1.00866 u.",
            "id": "phy-ch13-t1-q12"
          },
          {
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Constant Nuclear Density",
            "question": "Assertion (A): The density of nuclear matter is practically the same for all nuclei regardless of their mass number A.\nReason (R): Nuclear volume V = (4/3)πR³ is directly proportional to mass number A since R = R₀A^(1/3).",
            "options": [
              "Both Assertion (A) and Reason (R) are true, and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true, but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true, but Reason (R) is false.",
              "Assertion (A) is false, but Reason (R) is true."
            ],
            "answerIndex": 0,
            "rubric": "1 mark: Both A and R are true, and R correctly explains A.",
            "id": "phy-ch13-t1-q13"
          },
          {
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Charge Independence of Nuclear Force",
            "question": "Assertion (A): The strong nuclear force between two protons equals the strong nuclear force between two neutrons at the same nuclear separation.\nReason (R): The strong nuclear force is charge-independent.",
            "options": [
              "Both Assertion (A) and Reason (R) are true, and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true, but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true, but Reason (R) is false.",
              "Assertion (A) is false, but Reason (R) is true."
            ],
            "answerIndex": 0,
            "rubric": "1 mark: Both A and R are true, and R correctly explains A.",
            "id": "phy-ch13-t1-q14"
          },
          {
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Why Fusion Requires High Temp",
            "question": "Assertion (A): Nuclear fusion reactions occur spontaneously at room temperature.\nReason (R): Two positively charged nuclei experience strong electrostatic repulsion and need very high kinetic energy (~10⁸ K) to come within nuclear force range.",
            "options": [
              "Both Assertion (A) and Reason (R) are true, and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true, but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true, but Reason (R) is false.",
              "Assertion (A) is false, but Reason (R) is true."
            ],
            "answerIndex": 3,
            "rubric": "1 mark: A is false (requires extreme temperature/pressure), R is true.",
            "id": "phy-ch13-t1-q15"
          },
          {
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Nuclear Radius Ratio Numerical",
            "question": "Two nuclei have mass numbers in the ratio 1 : 8. Calculate the ratio of: (i) their nuclear radii, and (ii) their nuclear densities.",
            "hint": "Use R ∝ A^(1/3) and remember density is independent of A.",
            "rubric": "1 mark for R₁/R₂ = 1 : 2; 1 mark for ρ₁/ρ₂ = 1 : 1.",
            "modelAnswer": "(i) R₁ / R₂ = (A₁ / A₂)^(1/3) = (1 / 8)^(1/3) = 1 / 2 ⇒ 1 : 2.\n(ii) Since nuclear density ρ is constant and independent of A:\nρ₁ / ρ₂ = 1 : 1.",
            "id": "phy-ch13-t1-q16"
          },
          {
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "1 u = 931.5 MeV Verification",
            "question": "Show mathematically that the energy equivalent of 1 atomic mass unit (1 u = 1.6605 × 10⁻²⁷ kg) is approximately 931.5 MeV. (c = 3 × 10⁸ m/s, 1 MeV = 1.602 × 10⁻¹³ J)",
            "hint": "Use E = m c², then divide by 1.602 × 10⁻¹³ J/MeV.",
            "rubric": "1 mark for E in joules (≈ 1.492 × 10⁻¹⁰ J); 1 mark for ≈ 931.5 MeV.",
            "modelAnswer": "Using Einstein's mass-energy relation E = m c² (with c = 2.9979 × 10⁸ m/s):\nE = 1.6605 × 10⁻²⁷ × (2.9979 × 10⁸)² ≈ 1.4924 × 10⁻¹⁰ J.\nConverting to MeV (1 MeV = 1.6022 × 10⁻¹³ J):\nE = (1.4924 × 10⁻¹⁰) / (1.6022 × 10⁻¹³) ≈ 931.5 MeV.",
            "id": "phy-ch13-t1-q17"
          },
          {
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Fission vs Fusion Comparison",
            "question": "State two major differences between nuclear fission and nuclear fusion.",
            "hint": "Compare mass of participating nuclei, temperature condition, and energy per nucleon released.",
            "rubric": "1 mark for each contrasting pair (total 2 marks).",
            "modelAnswer": "1. Process: Fission splits a heavy unstable nucleus (like ²³⁵U) into two medium-mass nuclei; fusion combines two light nuclei (like ¹H, ²H) to form a heavier nucleus (like ⁴He).\n2. Conditions: Fission can be triggered by slow thermal neutrons at ordinary temperatures; fusion requires extremely high temperatures (~10⁷–10⁸ K) and pressures to overcome Coulomb repulsion.",
            "id": "phy-ch13-t1-q18"
          },
          {
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Constant Nuclear Density Proof",
            "question": "Prove mathematically that the density of a nucleus is independent of its mass number A, and estimate its numerical order of magnitude in kg/m³. (Take R₀ = 1.2 × 10⁻¹⁵ m and average nucleon mass m ≈ 1.67 × 10⁻²⁷ kg)",
            "hint": "Divide nuclear mass M = mA by volume V = (4/3)π(R₀A^(1/3))³.",
            "rubric": "1.5 marks for showing A cancels out; 1.5 marks for numerical ρ ≈ 2.3 × 10¹⁷ kg/m³.",
            "modelAnswer": "Let a nucleus of mass number A have average nucleon mass m.\nTotal mass of nucleus: M ≈ m A.\nNuclear radius: R = R₀ A^(1/3).\nNuclear volume: V = (4/3) π R³ = (4/3) π R₀³ A.\nNuclear density:\nρ = M / V = (m A) / [(4/3) π R₀³ A] = 3m / (4π R₀³).\nSince A cancels out identically, nuclear density is independent of mass number A.\n\nNumerical estimate:\nρ = (3 × 1.67 × 10⁻²⁷) / [4π × (1.2 × 10⁻¹⁵)³]\n= (5.01 × 10⁻²⁷) / (2.171 × 10⁻⁴⁴) ≈ 2.31 × 10¹⁷ kg/m³.",
            "id": "phy-ch13-t1-q19"
          },
          {
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Binding Energy Calculation (Nitrogen/Oxygen)",
            "question": "Calculate the binding energy (in MeV) and binding energy per nucleon of a nitrogen nucleus (¹⁴₇N) from the given data:\nMass of ¹⁴₇N atom = 14.00307 u, mass of ¹₁H atom = 1.00783 u, mass of neutron m_n = 1.00867 u. (Take 1 u = 931.5 MeV)",
            "hint": "Compute mass defect Δm = [7m_p + 7m_n − M(¹⁴N)], then BE = Δm × 931.5 MeV.",
            "rubric": "1 mark for Δm = 0.11243 u; 1 mark for BE ≈ 104.7 MeV; 1 mark for BE/A ≈ 7.48 MeV.",
            "modelAnswer": "Number of protons Z = 7, number of neutrons N = 14 − 7 = 7.\nTotal mass of constituent nucleons:\n7 m_p + 7 m_n = 7(1.00783) + 7(1.00867) = 7(2.01650) = 14.11550 u.\nMass defect: Δm = 14.11550 − 14.00307 = 0.11243 u.\nTotal binding energy: BE = 0.11243 × 931.5 ≈ 104.73 MeV.\nBinding energy per nucleon: BE / A = 104.73 / 14 ≈ 7.48 MeV.",
            "id": "phy-ch13-t1-q20"
          },
          {
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Nuclear Force Properties",
            "question": "List any three characteristic properties of the strong nuclear force. Explain qualitatively why the nuclear force must become strongly repulsive at extremely short distances (< 0.8 fm).",
            "hint": "Mention strongest force, short range, saturation, charge independence, and repulsive core.",
            "rubric": "1.5 marks for 3 properties; 1.5 marks for repulsive core preventing nuclear collapse.",
            "modelAnswer": "Three properties of the strong nuclear force:\n1. Strongest known fundamental force in nature (~100 times stronger than Coulomb force, ~10³⁸ times stronger than gravity).\n2. Short-range force — drops rapidly to zero beyond a few femtometres (~2–3 fm).\n3. Charge-independent — acts identically between p-p, n-n, and p-n pairs.\n(Also exhibits saturation: a nucleon interacts only with its immediate neighbours.)\n\nRepulsive core (< 0.8 fm): Below ~0.8 fm, the force switches from attractive to strongly repulsive. This prevents nucleons from crushing into one another and keeps nuclear density constant instead of collapsing to a point.",
            "id": "phy-ch13-t1-q21"
          },
          {
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "Binding Energy Curve & Consequences",
            "question": "Describe the variation of binding energy per nucleon (BE/A) with mass number A from A = 1 to A = 240. Highlight its peak value, broad flat plateau (30 < A < 170), and sharp light-nuclei peaks (⁴He, ¹²C, ¹⁶O). Using this curve, clearly explain:\n(i) why energy is released in nuclear FISSION of heavy nuclei (like ²³⁵U),\n(ii) why energy is released in nuclear FUSION of light nuclei (like ²H + ²H → ⁴He), and\n(iii) why the nuclear force must be short-ranged and saturated.",
            "hint": "Connect constancy of BE/A ≈ 8 MeV across 30 < A < 170 directly to saturation of nuclear force!",
            "rubric": "2 marks for describing BE/A curve features; 1 mark for (i) fission; 1 mark for (ii) fusion; 1 mark for (iii) saturation.",
            "modelAnswer": "BE/A vs A Curve Features:\n- Starts low for very light nuclei (²H ≈ 1.1 MeV), rises steeply with sharp local maxima at doubly magic/even-even nuclei like ⁴He (~7.07 MeV), ¹²C, and ¹⁶O (extra stability).\n- Remains practically constant around ~8.0 MeV across the broad middle plateau 30 < A < 170.\n- Peaks at ⁵⁶Fe with BE/A ≈ 8.75 MeV (most tightly bound nucleus).\n- Drops gradually beyond A = 170 down to ~7.6 MeV at ²³⁸U.\n\nConsequences:\n(i) Fission: Splitting a heavy nucleus (A ≈ 240, BE/A ≈ 7.6 MeV) into two medium nuclei (A ≈ 120, BE/A ≈ 8.5 MeV) increases BE/A by ~0.9 MeV/nucleon → total energy released ≈ 240 × 0.9 ≈ 200 MeV.\n(ii) Fusion: Fusing two very light nuclei (A ≤ 4, low BE/A) into a heavier nucleus (higher BE/A) greatly raises total binding energy, releasing large energy per nucleon.\n(iii) Saturation: Because BE/A stays nearly constant (~8 MeV) for 30 < A < 170 instead of growing with A, each nucleon binds only to its nearest neighbours — proving the nuclear force is short-ranged and exhibits saturation.",
            "id": "phy-ch13-t1-q22"
          },
          {
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "Q-Value of Nuclear Reactions (Fission + Fusion)",
            "question": "Define the Q-value of a nuclear reaction and state the conditions for exothermic (Q > 0) and endothermic (Q < 0) reactions.\nCalculate the energy released (Q-value in MeV) in the following fusion reaction:\n²₁H + ²₁H → ³₂He + ¹₀n\nGiven: m(²₁H) = 2.014102 u, m(³₂He) = 3.016029 u, m(¹₀n) = 1.008665 u, 1 u = 931.5 MeV.\nAlso calculate how many joules are released when 1.0 g of deuterium undergoes complete fusion via this reaction.",
            "hint": "Find Δm = m_reactants − m_products, multiply by 931.5 MeV; for 1 g, note 2 deuterons per reaction!",
            "rubric": "1.5 marks for Q-value definition & sign rules; 2 marks for Δm = 0.00351 u and Q ≈ 3.27 MeV; 1.5 marks for energy from 1 g ≈ 7.87 × 10¹⁰ J.",
            "modelAnswer": "Q-value: Total energy absorbed or released during a nuclear reaction, given by Q = (m_reactants − m_products) c².\n- Q > 0: Exothermic (mass converts into released kinetic energy).\n- Q < 0: Endothermic (minimum kinetic energy must be supplied).\n\nFusion Q-value:\nTotal mass of reactants = 2 × 2.014102 = 4.028204 u.\nTotal mass of products = 3.016029 + 1.008665 = 4.024694 u.\nMass defect Δm = 4.028204 − 4.024694 = 0.003510 u.\nEnergy released per reaction: Q = 0.003510 × 931.5 ≈ 3.27 MeV.\n\nFor 1.0 g of deuterium (molar mass = 2 g/mol):\nNumber of ²H atoms = (1.0 / 2) × 6.023 × 10²³ = 3.0115 × 10²³ atoms.\nSince each reaction consumes 2 deuterons:\nNumber of reactions = 3.0115 × 10²³ / 2 = 1.506 × 10²³.\nTotal energy = 1.506 × 10²³ × 3.27 MeV × 1.6 × 10⁻¹³ J/MeV ≈ 7.88 × 10¹⁰ J.",
            "id": "phy-ch13-t1-q23"
          }
        ]
      },
      {
        "id": "phy-ch13-t2",
        "title": "Board Standard Test — Nuclei",
        "level": 2,
        "levelLabel": "Board Standard",
        "durationMins": 75,
        "totalMarks": 40,
        "sourceTag": "Exemplar & Sample Paper 2026-27",
        "questions": [
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Isobars",
            "question": "Nuclides having the SAME mass number (A) but DIFFERENT atomic numbers (Z) are called:",
            "options": [
              "Isotopes",
              "Isobars",
              "Isotones",
              "Isomers"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: e.g., ³₁H and ³₂He (both A = 3).",
            "id": "phy-ch13-t2-q1"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Binding Energy Unit",
            "question": "If the mass defect of a nucleus is 0.03 u, its total binding energy is approximately:",
            "options": [
              "27.9 MeV",
              "9.3 MeV",
              "279 MeV",
              "2.79 MeV"
            ],
            "answerIndex": 0,
            "rubric": "1 mark: BE = 0.03 × 931.5 ≈ 27.95 MeV.",
            "id": "phy-ch13-t2-q2"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Nuclear Force Graph",
            "question": "In a graph of potential energy U(r) between two nucleons versus separation r, the potential energy is minimum (strongest net attraction) at approximately:",
            "options": [
              "0.1 fm",
              "0.8 fm",
              "5.0 fm",
              "10 fm"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: NCERT PE curve has its deep minimum at r₀ ≈ 0.8 fm.",
            "id": "phy-ch13-t2-q3"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Fission Energy Value",
            "question": "The average energy released per fission of one ²³⁵U nucleus by a thermal neutron is approximately:",
            "options": [
              "2 MeV",
              "20 MeV",
              "200 MeV",
              "2000 MeV"
            ],
            "answerIndex": 2,
            "rubric": "1 mark: Typical U-235 fission yields ~200 MeV per nucleus.",
            "id": "phy-ch13-t2-q4"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Thermal Neutron Energy",
            "question": "Thermal neutrons used to initiate fission in ²³⁵U have kinetic energy roughly equal to:",
            "options": [
              "0.025 eV",
              "10 MeV",
              "100 keV",
              "200 MeV"
            ],
            "answerIndex": 0,
            "rubric": "1 mark: Thermal equilibrium at room temp (300 K) gives ~0.025–0.04 eV.",
            "id": "phy-ch13-t2-q5"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Nucleus Mass vs Constituents",
            "question": "The actual rest mass of a stable nucleus is always:",
            "options": [
              "Greater than sum of masses of its nucleons",
              "Equal to sum of masses of its nucleons",
              "Less than sum of masses of its nucleons",
              "Zero"
            ],
            "answerIndex": 2,
            "rubric": "1 mark: Difference Δm converts into binding energy holding the nucleus together.",
            "id": "phy-ch13-t2-q6"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Doubly Magic Peak",
            "question": "Which light nucleus exhibits an unexpectedly sharp peak in the binding energy per nucleon curve?",
            "options": [
              "²₁H",
              "³₁H",
              "⁴₂He",
              "⁶₃Li"
            ],
            "answerIndex": 2,
            "rubric": "1 mark: ⁴He has BE/A ≈ 7.07 MeV, sharply above neighbours.",
            "id": "phy-ch13-t2-q7"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Charge Independence",
            "question": "The nuclear force between two nucleons is:",
            "options": [
              "Always attractive at all distances",
              "Repulsive for r < 0.8 fm and attractive for r > 0.8 fm (up to ~3 fm)",
              "Attractive for r < 0.8 fm and repulsive for r > 0.8 fm",
              "Purely electrostatic"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: Repulsive core below 0.8 fm, attractive well beyond 0.8 fm.",
            "id": "phy-ch13-t2-q8"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Energy of 1 g Matter",
            "question": "If 1 gram of matter is completely converted into energy, the energy produced is:",
            "options": [
              "9 × 10¹⁰ J",
              "9 × 10¹³ J",
              "3 × 10⁸ J",
              "9 × 10¹⁶ J"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: E = mc² = (10⁻³)(3 × 10⁸)² = 9 × 10¹³ J.",
            "id": "phy-ch13-t2-q9"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Nuclear Volume Ratio",
            "question": "Two nuclei have mass numbers 27 and 64. The ratio of their nuclear volumes V₁ / V₂ is:",
            "options": [
              "3 : 4",
              "9 : 16",
              "27 : 64",
              "1 : 1"
            ],
            "answerIndex": 2,
            "rubric": "1 mark: V ∝ R³ ∝ A ⇒ V₁/V₂ = A₁/A₂ = 27 : 64.",
            "id": "phy-ch13-t2-q10"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Neutron Separation",
            "question": "If a nucleus splits symmetrically into two equal fragments, the total surface area of the fragments compared to the original nucleus:",
            "options": [
              "Increases",
              "Decreases",
              "Stays constant",
              "Becomes zero"
            ],
            "answerIndex": 0,
            "rubric": "1 mark: Two spheres of total volume V have surface area 2^(1/3) ≈ 1.26× original sphere.",
            "id": "phy-ch13-t2-q11"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Proton-Neutron Stability",
            "question": "For heavy stable nuclei (Z > 20), the ratio of neutrons to protons (N/Z) is:",
            "options": [
              "Equal to 1",
              "Greater than 1",
              "Less than 1",
              "Equal to 0"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: Extra neutrons add strong attractive nuclear force to counter growing long-range p-p Coulomb repulsion.",
            "id": "phy-ch13-t2-q12"
          },
          {
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Mass Number vs Atomic Mass",
            "question": "Assertion (A): The mass of a stable nucleus is always slightly less than the sum of the masses of its individual free protons and neutrons.\nReason (R): The missing mass (mass defect) appears as the binding energy holding the nucleons together.",
            "options": [
              "Both Assertion (A) and Reason (R) are true, and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true, but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true, but Reason (R) is false.",
              "Assertion (A) is false, but Reason (R) is true."
            ],
            "answerIndex": 0,
            "rubric": "1 mark: Both A and R are true, and R correctly explains A.",
            "id": "phy-ch13-t2-q13"
          },
          {
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Saturation of Nuclear Force",
            "question": "Assertion (A): The binding energy per nucleon increases continuously and linearly with mass number A for all nuclei from A = 1 to A = 240.\nReason (R): Each nucleon experiences strong nuclear attraction only from its nearest neighbours due to the short range of the nuclear force.",
            "options": [
              "Both Assertion (A) and Reason (R) are true, and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true, but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true, but Reason (R) is false.",
              "Assertion (A) is false, but Reason (R) is true."
            ],
            "answerIndex": 3,
            "rubric": "1 mark: A is false (it plateaus ~8 MeV and then falls), R is true.",
            "id": "phy-ch13-t2-q14"
          },
          {
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Neutrons Trigger Fission",
            "question": "Assertion (A): Neutrons are preferred over protons for triggering nuclear fission of heavy nuclei like ²³⁵U.\nReason (R): Being electrically neutral, neutrons suffer no Coulomb repulsion from the positively charged nucleus and can enter it even at low speeds.",
            "options": [
              "Both Assertion (A) and Reason (R) are true, and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true, but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true, but Reason (R) is false.",
              "Assertion (A) is false, but Reason (R) is true."
            ],
            "answerIndex": 0,
            "rubric": "1 mark: Both A and R are true, and R correctly explains A.",
            "id": "phy-ch13-t2-q15"
          },
          {
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Mass Defect of Iron-56",
            "question": "Find the energy equivalent of 1.0 mg of mass in joules and in kilowatt-hours (kWh). (1 kWh = 3.6 × 10⁶ J)",
            "hint": "Convert 1 mg = 10⁻⁶ kg; use E = mc².",
            "rubric": "1 mark for E = 9 × 10¹⁰ J; 1 mark for E = 2.5 × 10⁴ kWh.",
            "modelAnswer": "m = 1.0 mg = 1.0 × 10⁻⁶ kg.\nE = m c² = (10⁻⁶)(3 × 10⁸)² = 9.0 × 10¹⁰ J.\nIn kWh: E = (9.0 × 10¹⁰) / (3.6 × 10⁶) = 2.5 × 10⁴ kWh (25,000 units of electricity).",
            "id": "phy-ch13-t2-q16"
          },
          {
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Binding Energy of Deuteron",
            "question": "Calculate the binding energy (in MeV) of a deuteron (²₁H) given: m_p = 1.007825 u, m_n = 1.008665 u, and m(²₁H) = 2.014102 u.",
            "hint": "Δm = m_p + m_n − m(²H); multiply by 931.5 MeV.",
            "rubric": "1 mark for Δm = 0.002388 u; 1 mark for BE ≈ 2.22 MeV.",
            "modelAnswer": "Δm = (1.007825 + 1.008665) − 2.014102 = 2.016490 − 2.014102 = 0.002388 u.\nBE = 0.002388 × 931.5 ≈ 2.224 MeV ≈ 2.22 MeV.\n(BE per nucleon = 2.22 / 2 ≈ 1.11 MeV.)",
            "id": "phy-ch13-t2-q17"
          },
          {
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Gold Nucleus Density & Radius",
            "question": "Calculate the radius of a gold nucleus (¹⁹⁷₇₉Au) taking R₀ = 1.2 fm. Compare its nuclear density with that of a carbon nucleus (¹²₆C).",
            "hint": "Use R = R₀ A^(1/3) with 197^(1/3) ≈ 5.82.",
            "rubric": "1 mark for R ≈ 6.98 fm (≈ 7.0 × 10⁻¹⁵ m); 1 mark for equal density (ratio 1:1).",
            "modelAnswer": "R = R₀ A^(1/3) = 1.2 × (197)^(1/3) ≈ 1.2 × 5.819 ≈ 6.98 fm (6.98 × 10⁻¹⁵ m).\nNuclear density is independent of A, so the density of ¹⁹⁷Au equals that of ¹²C (ratio 1 : 1, ≈ 2.3 × 10¹⁷ kg/m³).",
            "id": "phy-ch13-t2-q18"
          },
          {
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "U-235 Power Plant Numerical",
            "question": "Calculate the energy generated in joules and kWh if 1.0 g of ²³⁵U undergoes complete fission, assuming 200 MeV is released per fission event. (N_A = 6.023 × 10²³ mol⁻¹)",
            "hint": "Find number of atoms N = (1/235) × N_A, multiply by 200 MeV in joules.",
            "rubric": "1 mark for N ≈ 2.56 × 10²¹ nuclei; 1 mark for E ≈ 8.20 × 10¹⁰ J; 1 mark for ≈ 2.28 × 10⁴ kWh.",
            "modelAnswer": "Number of nuclei in 1.0 g of ²³⁵U:\nN = (1.0 / 235) × 6.023 × 10²³ ≈ 2.563 × 10²¹ nuclei.\nEnergy per fission: 200 MeV = 200 × 1.6 × 10⁻¹³ = 3.2 × 10⁻¹¹ J.\nTotal energy: E = 2.563 × 10²¹ × 3.2 × 10⁻¹¹ ≈ 8.20 × 10¹⁰ J.\nIn kWh: E = (8.20 × 10¹⁰) / (3.6 × 10⁶) ≈ 2.28 × 10⁴ kWh.",
            "id": "phy-ch13-t2-q19"
          },
          {
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Potential Energy vs Separation Graph",
            "question": "Describe the shape of the potential energy (U) versus separation (r) curve for a pair of nucleons. Mark/identify clearly: (i) the equilibrium separation r₀, (ii) the region of attractive force, and (iii) the region of repulsive force.",
            "hint": "Negative slope (dU/dr < 0) means repulsive force; positive slope (dU/dr > 0) means attractive force!",
            "rubric": "1 mark for U(r) shape (deep minimum at r₀ ≈ 0.8 fm); 1 mark for r < 0.8 fm repulsive; 1 mark for r > 0.8 fm attractive vanishing by ~3–4 fm.",
            "modelAnswer": "The U(r) curve drops sharply from large positive values at very small r, crosses zero, reaches a deep negative minimum (~−100 MeV) around r₀ ≈ 0.8 fm, and rises asymptotically back to zero beyond ~3–4 fm.\n(i) Equilibrium separation r₀ ≈ 0.8 fm (force F = −dU/dr = 0).\n(ii) For r > r₀ (0.8 fm to ~3 fm): dU/dr > 0 ⇒ F = −dU/dr < 0 (strongly ATTRACTIVE nuclear force).\n(iii) For r < r₀ (< 0.8 fm): dU/dr < 0 ⇒ F = −dU/dr > 0 (strongly REPULSIVE core force).",
            "id": "phy-ch13-t2-q20"
          },
          {
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Mass of Copper Atom Defect",
            "question": "Obtain the binding energy (in MeV) of a ⁶³₂₉Cu nucleus from the following data (atomic masses include 29 electrons, matching 29 × m_H!):\nm(⁶³₂₉Cu) = 62.92960 u, m(¹₁H) = 1.007825 u, m_n = 1.008665 u.",
            "hint": "29 protons + 29 electrons = 29 × m(¹H) — electron masses cancel out automatically!",
            "rubric": "1 mark for Δm = 0.59194 u; 1 mark for BE ≈ 551.4 MeV; 1 mark for BE/A ≈ 8.75 MeV.",
            "modelAnswer": "Z = 29 protons, N = 63 − 29 = 34 neutrons.\nTotal mass of constituents (including 29 electron masses):\n29 m(¹H) + 34 m_n = 29(1.007825) + 34(1.008665) = 29.226925 + 34.294610 = 63.521535 u.\nMass defect: Δm = 63.521535 − 62.92960 = 0.591935 u.\nBinding energy: BE = 0.591935 × 931.5 ≈ 551.4 MeV.\nBinding energy per nucleon: BE/A = 551.4 / 63 ≈ 8.75 MeV.",
            "id": "phy-ch13-t2-q21"
          },
          {
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "Nuclear Fusion in Sun + Energy Comparison",
            "question": "The proton-proton fusion cycle inside the Sun effectively combines four protons into one helium nucleus:\n4 ¹₁H → ⁴₂He + 2 e⁺ + 2 ν + Q.\nGiven atomic masses: m(¹₁H) = 1.007825 u, m(⁴₂He) = 4.002603 u, and positron mass m_e = 0.000548 u.\n(a) Show carefully why the mass defect includes 4 electron masses (since atomic m(¹H) has 1 e⁻ and m(⁴He) has 2 e⁻, leaving 2 extra e⁻ plus 2 emitted e⁺!).\n(b) Calculate the energy Q released per helium nucleus formed (in MeV).\n(c) Calculate the energy released per kilogram of hydrogen fused, and explain how this compares to chemical combustion (~10⁷ J/kg) or uranium fission (~8 × 10¹³ J/kg).",
            "hint": "Account for electron-positron annihilation: direct defect is 4m(¹H) − m(⁴He) − 4m_e; including annihilation of 2 e⁺ with 2 ambient e⁻ gives total released = [4m(¹H) − m(⁴He)]c² ≈ 26.7 MeV.",
            "rubric": "1.5 marks for electron/positron accounting; 2 marks for Q ≈ 24.7 MeV (without annihilation) or 26.7 MeV (with annihilation — clearly state both!); 1.5 marks for energy/kg ≈ 6.4 × 10¹⁴ J/kg.",
            "modelAnswer": "(a) Let M_p, M_He be nuclear masses.\nNuclear mass defect = 4 M_p − M_He − 2 m_e (2 positrons created).\nConverting to atomic masses: M_p = m(¹H) − m_e, M_He = m(⁴He) − 2 m_e.\nΔm = 4[m(¹H) − m_e] − [m(⁴He) − 2m_e] − 2m_e = 4 m(¹H) − m(⁴He) − 4 m_e.\n(Note: When the 2 positrons immediately annihilate with 2 ambient electrons, they release an extra 4 m_e c² ≈ 2.04 MeV, giving net effective mass defect Δm_eff = 4 m(¹H) − m(⁴He)!)\n\n(b) Direct nuclear reaction defect:\n4 × 1.007825 − 4.002603 = 4.031300 − 4.002603 = 0.028697 u.\nIncluding annihilation energy (standard solar Q-value):\nQ_total = 0.028697 × 931.5 ≈ 26.73 MeV.\n(Before positron annihilation: Q = (0.028697 − 4×0.000548) × 931.5 ≈ 24.69 MeV.)\n\n(c) Energy per 1 kg of hydrogen (≈ 1000 moles; 4 protons per reaction):\nN_rxn = (1000 / 4) × 6.023 × 10²³ = 1.506 × 10²⁶ reactions.\nE = 1.506 × 10²⁶ × 26.73 MeV × 1.6 × 10⁻¹³ J/MeV ≈ 6.44 × 10¹⁴ J/kg.\nThis is ~60 million times greater than chemical burning (~10⁷ J/kg) and ~8 times greater than uranium fission per kg (~8 × 10¹³ J/kg)!",
            "id": "phy-ch13-t2-q22"
          },
          {
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "Case-Based: Comparing Stability & Fission",
            "question": "Read carefully: Given the binding energy per nucleon (BE/A) values of four nuclides:\n- ²₁H: 1.11 MeV\n- ⁴₂He: 7.07 MeV\n- ⁵⁶₂₆Fe: 8.75 MeV\n- ²³⁸₉₂U: 7.57 MeV\n- ¹¹⁹₄₆Pd (approx split half): 8.50 MeV\n(a) Arrange these nuclides in increasing order of nuclear stability.\n(b) Calculate the total binding energy of ⁵⁶₂₆Fe and ⁴₂He.\n(c) Suppose a hypothetical heavy nucleus of A = 238 (BE/A = 7.57 MeV) splits into two equal fragments of A = 119 (BE/A = 8.50 MeV). Calculate the total energy released in MeV.\n(d) Explain why fusion of two ²₁H nuclei into one ⁴₂He nucleus releases huge energy, while splitting ⁵⁶₂₆Fe into two equal halves would require supplying energy instead of releasing it.",
            "hint": "Compare total binding energy before and after: Q = BE_products − BE_reactants!",
            "rubric": "1 mark for (a); 1 mark for (b) 490 MeV & 28.28 MeV; 1.5 marks for (c) 221.3 MeV; 1.5 marks for (d).",
            "modelAnswer": "(a) Increasing stability (= increasing BE/A):\n²₁H (1.11) < ⁴₂He (7.07) < ²³⁸₉₂U (7.57) < ¹¹⁹Pd (8.50) < ⁵⁶₂₆Fe (8.75 MeV).\n\n(b) Total binding energies:\n- ⁵⁶Fe: 56 × 8.75 = 490.0 MeV.\n- ⁴He: 4 × 7.07 = 28.28 MeV.\n\n(c) Fission energy release:\nBE_initial = 238 × 7.57 = 1801.66 MeV.\nBE_final = 2 × (119 × 8.50) = 238 × 8.50 = 2023.00 MeV.\nEnergy released Q = BE_final − BE_initial = 2023.00 − 1801.66 = 221.34 MeV.\n\n(d) Fusing ²H + ²H → ⁴He increases BE/A from 1.11 MeV to 7.07 MeV (releases 28.28 − 4.44 = 23.84 MeV). In contrast, ⁵⁶Fe sits at the PEAK of the BE/A curve — any daughter fragments have LOWER BE/A, so splitting ⁵⁶Fe is endothermic (absorbs energy).",
            "id": "phy-ch13-t2-q23"
          }
        ]
      },
      {
        "id": "phy-ch13-t3",
        "title": "Mastery / Tough Test — Nuclei",
        "level": 3,
        "levelLabel": "Mastery / Tough",
        "durationMins": 90,
        "totalMarks": 40,
        "sourceTag": "HOTS & Competency 2026-27",
        "questions": [
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Splitting Nucleus Energy",
            "question": "A nucleus of mass number A = 240 with BE/A = 7.6 MeV breaks into two identical fragments of A = 120 with BE/A = 8.5 MeV. The total energy released is:",
            "options": [
              "108 MeV",
              "216 MeV",
              "0.9 MeV",
              "180 MeV"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: Q = 240 × (8.5 − 7.6) = 240 × 0.9 = 216 MeV.",
            "id": "phy-ch13-t3-q1"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Separation Energy",
            "question": "If total binding energy of ⁴₂He is 28.3 MeV and of ³₂He is 7.7 MeV, the energy required to pull ONE neutron out of a ⁴₂He nucleus is:",
            "options": [
              "28.3 MeV",
              "20.6 MeV",
              "7.7 MeV",
              "36.0 MeV"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: Neutron separation energy S_n = BE(⁴He) − BE(³He) = 28.3 − 7.7 = 20.6 MeV.",
            "id": "phy-ch13-t3-q2"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Recoil Split Ratio",
            "question": "A stationary nucleus splits asymmetrically into two daughter nuclei of mass numbers A₁ and A₂ (A₁ = 8 A₂). The ratio of their recoil kinetic energies K₁ / K₂ is:",
            "options": [
              "8 : 1",
              "1 : 8",
              "64 : 1",
              "1 : 2"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: Conservation of momentum p₁ = p₂ ⇒ K = p²/(2m) ∝ 1/m ⇒ K₁/K₂ = A₂/A₁ = 1:8.",
            "id": "phy-ch13-t3-q3"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Velocity Ratio of Split",
            "question": "In the asymmetric fission above (A₁ = 8 A₂), the ratio of the nuclear radii R₁ / R₂ and recoil speeds v₁ / v₂ are respectively:",
            "options": [
              "2 : 1 and 1 : 8",
              "8 : 1 and 1 : 8",
              "2 : 1 and 1 : 2",
              "1 : 2 and 8 : 1"
            ],
            "answerIndex": 0,
            "rubric": "1 mark: R ∝ A^(1/3) = 8^(1/3) = 2:1; v ∝ 1/m = 1:8.",
            "id": "phy-ch13-t3-q4"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Mass-Energy Conversion",
            "question": "A 1000 MW nuclear power plant operates continuously for 1 second. Assuming 100% conversion of mass defect to electrical energy, the mass converted per second is approximately:",
            "options": [
              "1.1 × 10⁻⁸ kg",
              "1.1 × 10⁻⁵ kg",
              "3.3 × 10⁻⁵ kg",
              "9 × 10⁷ kg"
            ],
            "answerIndex": 0,
            "rubric": "1 mark: Δm = E/c² = (10⁹)/(9 × 10¹⁶) ≈ 1.11 × 10⁻⁸ kg/s.",
            "id": "phy-ch13-t3-q5"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "D-T Fusion Coulomb Barrier",
            "question": "Two deuterons (radius ≈ 2.0 fm each) must just touch to undergo fusion. Their mutual electrostatic Coulomb potential energy barrier (in MeV) at separation 4.0 fm is approximately:",
            "options": [
              "0.36 MeV",
              "0.72 MeV",
              "1.44 MeV",
              "3.6 MeV"
            ],
            "answerIndex": 0,
            "rubric": "1 mark: U = ke²/r = (9×10⁹)(1.6×10⁻¹⁹)² / (4×10⁻¹⁵) = 5.76×10⁻¹⁴ J = 0.36 MeV.",
            "id": "phy-ch13-t3-q6"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Nuclear Mass Estimation",
            "question": "For a nucleus with mass number A = 64, taking R₀ = 1.2 fm, its nuclear radius is:",
            "options": [
              "2.4 fm",
              "4.8 fm",
              "6.0 fm",
              "7.2 fm"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: R = 1.2 × 64^(1/3) = 1.2 × 4 = 4.8 fm.",
            "id": "phy-ch13-t3-q7"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Reaction Mass Balance",
            "question": "In a nuclear reaction A + B → C + D, energy is released (Q > 0) when:",
            "options": [
              "BE(A) + BE(B) > BE(C) + BE(D)",
              "BE(C) + BE(D) > BE(A) + BE(B)",
              "m(C) + m(D) > m(A) + m(B)",
              "Z increases"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: Higher total binding energy of products means lower product mass → energy released!",
            "id": "phy-ch13-t3-q8"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Two Light Fusion",
            "question": "Two light nuclei each of binding energy per nucleon 1.5 MeV fuse to form a nucleus of mass number A = 4 with BE/A = 7.0 MeV. The energy released is:",
            "options": [
              "5.5 MeV",
              "11 MeV",
              "22 MeV",
              "28 MeV"
            ],
            "answerIndex": 2,
            "rubric": "1 mark: Q = 4(7.0 − 1.5) = 4 × 5.5 = 22 MeV.",
            "id": "phy-ch13-t3-q9"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Nuclear Force Nature",
            "question": "Which statement is TRUE regarding the strong nuclear force?",
            "options": [
              "It obeys the inverse-square law like gravity",
              "It is a central force purely along the line joining nucleons",
              "It is non-central and spin-dependent",
              "It acts only between protons"
            ],
            "answerIndex": 2,
            "rubric": "1 mark: Nuclear force is short-range, non-central, spin-dependent, and charge-independent.",
            "id": "phy-ch13-t3-q10"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Gold vs Silver Volume",
            "question": "If the nuclear radius of ²⁷Al is 3.6 fm, the approximate nuclear radius of ⁶⁴Cu is:",
            "options": [
              "4.8 fm",
              "5.4 fm",
              "6.0 fm",
              "8.5 fm"
            ],
            "answerIndex": 0,
            "rubric": "1 mark: R₂ = 3.6 × (64/27)^(1/3) = 3.6 × (4/3) = 4.8 fm.",
            "id": "phy-ch13-t3-q11"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Solar Power Mass Loss",
            "question": "The Sun radiates power at roughly 3.9 × 10²⁶ W. The approximate mass lost by the Sun every second due to fusion is:",
            "options": [
              "4.3 × 10⁹ kg/s",
              "4.3 × 10⁶ kg/s",
              "1.3 × 10¹⁸ kg/s",
              "4.3 × 10³ kg/s"
            ],
            "answerIndex": 0,
            "rubric": "1 mark: Δm/Δt = P/c² = (3.9 × 10²⁶)/(9 × 10¹⁶) ≈ 4.33 × 10⁹ kg/s.",
            "id": "phy-ch13-t3-q12"
          },
          {
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Nuclear Stability & N/Z",
            "question": "Assertion (A): For stable nuclei beyond calcium (Z = 20), the number of neutrons always exceeds the number of protons.\nReason (R): Long-range electrostatic repulsion grows roughly as Z(Z−1)/2, while short-range nuclear attraction scales only linearly with A, requiring extra neutrons to bind the nucleus.",
            "options": [
              "Both Assertion (A) and Reason (R) are true, and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true, but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true, but Reason (R) is false.",
              "Assertion (A) is false, but Reason (R) is true."
            ],
            "answerIndex": 0,
            "rubric": "1 mark: Both A and R are true, and R correctly explains A.",
            "id": "phy-ch13-t3-q13"
          },
          {
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Endothermic Split",
            "question": "Assertion (A): Splitting a ⁵⁶Fe nucleus into two equal fragments releases approximately 200 MeV of energy.\nReason (R): ⁵⁶Fe sits at the maximum of the binding energy per nucleon curve, so its fragments are less tightly bound than the parent.",
            "options": [
              "Both Assertion (A) and Reason (R) are true, and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true, but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true, but Reason (R) is false.",
              "Assertion (A) is false, but Reason (R) is true."
            ],
            "answerIndex": 3,
            "rubric": "1 mark: A is false (splitting ⁵⁶Fe absorbs energy), R is true.",
            "id": "phy-ch13-t3-q14"
          },
          {
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Coulomb Repulsion in Stars",
            "question": "Assertion (A): Thermonuclear fusion inside the Sun requires temperatures of order 10⁷ K even though the average thermal energy (~1 keV) is much less than the classical Coulomb barrier (~400 keV).\nReason (R): Hydrogen nuclei can overcome the barrier easily by classical mechanics alone at 10⁷ K.",
            "options": [
              "Both Assertion (A) and Reason (R) are true, and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true, but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true, but Reason (R) is false.",
              "Assertion (A) is false, but Reason (R) is true."
            ],
            "answerIndex": 2,
            "rubric": "1 mark: A is true (actually quantum tunnelling allows fusion far below the classical barrier!), R is false.",
            "id": "phy-ch13-t3-q15"
          },
          {
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Coulomb Barrier Estimate",
            "question": "Estimate the height (in MeV) of the Coulomb potential energy barrier that two protons (taken as spheres of radius 1.0 fm each) must overcome just to touch each other.",
            "hint": "Separation r = 2.0 fm; U = ke² / r.",
            "rubric": "1 mark for U in joules (1.15 × 10⁻¹³ J); 1 mark for U ≈ 0.72 MeV.",
            "modelAnswer": "r = 1.0 + 1.0 = 2.0 fm = 2.0 × 10⁻¹⁵ m.\nU = (9 × 10⁹) × (1.6 × 10⁻¹⁹)² / (2.0 × 10⁻¹⁵) = 1.152 × 10⁻¹³ J.\nIn MeV: U = (1.152 × 10⁻¹³) / (1.6 × 10⁻¹³) = 0.72 MeV.",
            "id": "phy-ch13-t3-q16"
          },
          {
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Nuclear Power Mass Consumption",
            "question": "A nuclear power plant generates 500 MW of electrical power with 25% efficiency. If each fission of ²³⁵U releases 200 MeV, calculate the mass of ²³⁵U consumed per day (86400 s). (Use 1 u = 1.66 × 10⁻²⁷ kg)",
            "hint": "Thermal power required = 500 / 0.25 = 2000 MW!",
            "rubric": "1 mark for thermal power 2000 MW and fission rate 6.25 × 10¹⁹ / s; 1 mark for mass ≈ 2.11 kg/day.",
            "modelAnswer": "Required thermal power: P_th = 500 / 0.25 = 2000 MW = 2.0 × 10⁹ J/s.\nEnergy per fission: 200 MeV = 3.2 × 10⁻¹¹ J.\nFissions per second: n = (2.0 × 10⁹) / (3.2 × 10⁻¹¹) = 6.25 × 10¹⁹ s⁻¹.\nTotal fissions per day: N = 6.25 × 10¹⁹ × 86400 = 5.4 × 10²⁴.\nMass consumed: M = N × 235 × 1.66 × 10⁻²⁷ ≈ 2.11 kg/day.",
            "id": "phy-ch13-t3-q17"
          },
          {
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Symmetric Split Momentum & KE",
            "question": "A stationary nucleus of mass number 220 splits into two daughter nuclei of mass numbers 216 and 4 (alpha-like cluster). If the total kinetic energy shared by the fragments (Q-value) is 5.5 MeV, calculate the exact kinetic energy carried away by the lighter fragment (A = 4).",
            "hint": "Use K_light = [A_heavy / (A_heavy + A_light)] × Q.",
            "rubric": "1 mark for momentum conservation ratio K₂/K₁ = A₁/A₂; 1 mark for K_light = 5.4 MeV.",
            "modelAnswer": "By momentum conservation, p₁ = p₂ ⇒ K₁/K₂ = m₂/m₁ = 4/216.\nTherefore: K_light = [216 / (216 + 4)] × Q = (216 / 220) × 5.5 = 5.4 MeV.\n(Heavy daughter carries only 0.1 MeV recoil energy!)",
            "id": "phy-ch13-t3-q18"
          },
          {
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "D-T Fusion Q-Value & Comparison",
            "question": "Calculate the energy released (in MeV) in the deuterium-tritium (D-T) fusion reaction:\n²₁H + ³₁H → ⁴₂He + ¹₀n.\nGiven: m(²₁H) = 2.014102 u, m(³₁H) = 3.016049 u, m(⁴₂He) = 4.002603 u, m(¹₀n) = 1.008665 u.\nCompare the energy released PER NUCLEON in D-T fusion with typical ²³⁵U fission (~0.85 MeV/nucleon).",
            "hint": "Find Δm, Q = Δm × 931.5 MeV, and divide Q by total nucleons A = 5!",
            "rubric": "1.5 marks for Δm = 0.018883 u and Q ≈ 17.6 MeV; 1.5 marks for 3.52 MeV/nucleon (≈ 4× higher than fission!).",
            "modelAnswer": "Total reactant mass = 2.014102 + 3.016049 = 5.030151 u.\nTotal product mass = 4.002603 + 1.008665 = 5.011268 u.\nMass defect Δm = 5.030151 − 5.011268 = 0.018883 u.\nQ-value: Q = 0.018883 × 931.5 ≈ 17.59 MeV (≈ 17.6 MeV).\nEnergy per nucleon = 17.59 / 5 ≈ 3.52 MeV/nucleon.\nThis is over 4 times greater than the energy released per nucleon in ²³⁵U fission (~0.85 MeV/nucleon)!",
            "id": "phy-ch13-t3-q19"
          },
          {
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Two Fission Pathways Check",
            "question": "Check if the fission reaction ²³⁵₉₂U + ¹₀n → ¹⁴¹₅₆Ba + ⁹²₃₆Kr + 3 ¹₀n is exothermic by calculating its Q-value in MeV.\nGiven: m(²³⁵U) = 235.04393 u, m(¹n) = 1.00867 u, m(¹⁴¹Ba) = 140.91441 u, m(⁹²Kr) = 91.92616 u.",
            "hint": "Remember 3 neutrons on the right side (net loss of 2 neutron masses compared to reactant 1 neutron)!",
            "rubric": "1 mark for reactant mass 236.05260 u & product mass 235.86658 u; 1 mark for Δm = 0.18602 u; 1 mark for Q ≈ 173.3 MeV (exothermic).",
            "modelAnswer": "Reactants: 235.04393 + 1.00867 = 236.05260 u.\nProducts: 140.91441 + 91.92616 + 3(1.00867) = 232.84057 + 3.02601 = 235.86658 u.\nMass defect: Δm = 236.05260 − 235.86658 = 0.18602 u.\nQ-value: Q = 0.18602 × 931.5 ≈ +173.3 MeV.\nSince Q > 0, the reaction is strongly exothermic.",
            "id": "phy-ch13-t3-q20"
          },
          {
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Binding Energy of Neutron vs Proton (Mirror Nuclei)",
            "question": "Calculate the difference in binding energy between the two mirror nuclei ³₁H (tritium) and ³₂He (helium-3), and explain physically why ³₁H is slightly more tightly bound than ³₂He.\nGiven: m(³₁H) = 3.016049 u, m(³₂He) = 3.016029 u, m(¹₁H) = 1.007825 u, m_n = 1.008665 u.",
            "hint": "Compute BE of each separately; notice ³₂He has two protons exerting electrostatic repulsion!",
            "rubric": "1 mark for BE(³H) ≈ 8.48 MeV; 1 mark for BE(³He) ≈ 7.72 MeV (ΔBE ≈ 0.76 MeV); 1 mark for Coulomb repulsion explanation.",
            "modelAnswer": "For ³₁H (1p, 2n): Δm₁ = (1.007825 + 2×1.008665) − 3.016049 = 0.009106 u ⇒ BE(³H) = 8.482 MeV.\nFor ³₂He (2p, 1n): Δm₂ = (2×1.007825 + 1.008665) − 3.016029 = 0.008286 u ⇒ BE(³He) = 7.718 MeV.\nDifference: BE(³H) − BE(³He) ≈ 0.764 MeV.\nExplanation: The strong nuclear force is charge-independent (identical in both mirror nuclei). However, ³₂He contains 2 protons experiencing electrostatic Coulomb repulsion (~0.76 MeV), which weakens its net binding energy relative to ³₁H (only 1 proton).",
            "id": "phy-ch13-t3-q21"
          },
          {
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "Neutron Star & Density Synthesis",
            "question": "Consider a neutron star — an extraordinarily dense collapsed stellar remnant held together by gravity with a density comparable to atomic nuclei (~2.3 × 10¹⁷ kg/m³).\n(a) Show explicitly from R = R₀A^(1/3) that nuclear density ρ ≈ 2.3 × 10¹⁷ kg/m³ is independent of A.\n(b) Estimate the radius of a hypothetical spherical neutron star having the same mass as our Sun (M_Sun = 2.0 × 10³⁰ kg) and constant nuclear density ρ = 2.3 × 10¹⁷ kg/m³.\n(c) Estimate the approximate total number of neutrons inside this neutron star (m_n = 1.67 × 10⁻²⁷ kg).\n(d) Compare this radius with the radius of a normal city (~10–15 km) and state why ordinary atoms collapse down to this scale under extreme stellar gravity.",
            "hint": "Solve (4/3)πR³ρ = M_Sun for R!",
            "rubric": "1.5 marks for (a); 2 marks for (b) R ≈ 12.8 km; 1 mark for (c) N ≈ 1.2 × 10⁵⁷ neutrons; 0.5 mark for (d).",
            "modelAnswer": "(a) Nuclear mass M ≈ mA; radius R = R₀A^(1/3) ⇒ volume V = (4/3)πR₀³A.\nρ = M/V = 3m/(4πR₀³) (A cancels!). With m = 1.67 × 10⁻²⁷ kg, R₀ = 1.2 × 10⁻¹⁵ m ⇒ ρ ≈ 2.31 × 10¹⁷ kg/m³.\n\n(b) V = M_Sun / ρ = (2.0 × 10³⁰) / (2.3 × 10¹⁷) ≈ 8.696 × 10¹² m³.\nR³ = (3V) / (4π) = (3 × 8.696 × 10¹²) / (4π) ≈ 2.076 × 10¹² m³.\nR = (2.076 × 10¹²)^(1/3) ≈ 1.276 × 10⁴ m ≈ 12.8 km.\n\n(c) Number of neutrons: N = M_Sun / m_n = (2.0 × 10³⁰) / (1.67 × 10⁻²⁷) ≈ 1.20 × 10⁵⁷ neutrons.\n\n(d) The entire mass of the Sun gets compressed to the size of a single medium city (~13 km radius) because extreme gravity squeezes out the vast empty space between the nucleus and electron shells inside ordinary atoms.",
            "id": "phy-ch13-t3-q22"
          },
          {
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "Case-Based: Fission Energy vs Fusion Reactor Conditions",
            "question": "Read carefully: Clean future power plants aim to harness D-T fusion (²₁H + ³₁H → ⁴₂He + ¹₀n, Q = 17.6 MeV) rather than uranium fission. Unlike a fission bomb or uranium plant, D-T fusion produces no long-lived actinide nuclear waste and uses abundant fuel (deuterium extracted from seawater).\n(a) Explain why the kinetic energy of the product neutron (¹₀n) in D-T fusion is MUCH larger than that of the alpha particle (⁴₂He), and calculate both kinetic energies exactly (assuming reactants start nearly at rest).\n(b) Calculate how much energy (in joules) is released from 1.0 kg of a stoichiometric 2:3 mass mixture of deuterium and tritium (1 mole of D-T pairs ≈ 5 g).\n(c) State the two major physical challenges that make sustaining controlled terrestrial fusion far more difficult than fission.",
            "hint": "In (a), K_n/K_α = m_α/m_n = 4/1 ⇒ K_n = (4/5)×17.6 MeV!",
            "rubric": "2 marks for (a) K_n ≈ 14.08 MeV, K_α ≈ 3.52 MeV; 2 marks for (b) ≈ 3.39 × 10¹⁴ J; 1 mark for (c) extreme temperature (~10⁸ K) & magnetic/plasma confinement.",
            "modelAnswer": "(a) By conservation of linear momentum, p_n = p_α.\nSince K = p² / (2m), K_n / K_α = m_α / m_n ≈ 4 / 1.\nThus the lighter neutron carries 4/5 of the released energy:\nK_n = (4 / 5) × 17.6 = 14.08 MeV.\nK_α = (1 / 5) × 17.6 = 3.52 MeV.\n\n(b) 1 mole of D-T reacting pairs has mass 2 + 3 = 5 g = 0.005 kg.\nIn 1.0 kg of mixture: n_moles = 1.0 / 0.005 = 200 moles.\nTotal reactions N = 200 × 6.023 × 10²³ = 1.205 × 10²⁶ reactions.\nTotal energy: E = 1.205 × 10²⁶ × 17.6 MeV × 1.6 × 10⁻¹³ J/MeV ≈ 3.39 × 10¹⁴ J.\n\n(c) Two major challenges:\n1. Overcoming strong electrostatic Coulomb repulsion requires heating plasma to ~10⁸ K (extreme temperature).\n2. No solid material container can withstand 10⁸ K, requiring complex magnetic confinement (tokamaks) or inertial laser confinement at high enough density and confinement time.",
            "id": "phy-ch13-t3-q23"
          }
        ]
      }
    ]
  },
  {
    "id": "phy-ch14",
    "number": 14,
    "title": "Semiconductor Electronics",
    "unit": "Unit IX: Electronic Devices",
    "book": "NCERT Part II",
    "weightage": 7,
    "keyTopics": [
      "Energy bands in conductors, semiconductors & insulators",
      "Intrinsic & extrinsic semiconductors (p-type & n-type)",
      "p-n junction formation, depletion region & barrier potential",
      "Diode I-V characteristics & half-wave / full-wave rectifier"
    ],
    "deletedTopics": [
      "Zener diode and voltage regulator",
      "Optoelectronic diodes (LED, Photodiode, Solar cell)",
      "Bipolar junction transistors (npn/pnp, CE amplifier, oscillator)",
      "Digital logic gates (AND, OR, NOT, NAND, NOR)"
    ],
    "tests": [
      {
        "id": "phy-ch14-t1",
        "title": "Foundation Test — Semiconductor Electronics",
        "level": 1,
        "levelLabel": "Foundation",
        "durationMins": 60,
        "totalMarks": 40,
        "sourceTag": "NCERT Direct & Core (2026-27)",
        "questions": [
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Forbidden Energy Gap",
            "question": "The forbidden energy band gap (E_g) for pure silicon at room temperature is approximately:",
            "options": [
              "0.2 eV",
              "0.7 eV",
              "1.1 eV",
              "5.5 eV"
            ],
            "answerIndex": 2,
            "rubric": "1 mark: E_g(Si) ≈ 1.1 eV; E_g(Ge) ≈ 0.72 eV.",
            "id": "phy-ch14-t1-q1"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Insulator Gap",
            "question": "For an electrical insulator like diamond, the energy band gap E_g is typically:",
            "options": [
              "0 eV",
              "< 0.5 eV",
              "≈ 1 eV",
              "> 3 eV (e.g., ~5.4 eV)"
            ],
            "answerIndex": 3,
            "rubric": "1 mark: Insulators have large band gap E_g > 3 eV.",
            "id": "phy-ch14-t1-q2"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Intrinsic Semiconductor",
            "question": "In a pure (intrinsic) semiconductor at room temperature, the relation between free electron density (n_e) and hole density (n_h) is:",
            "options": [
              "n_e > n_h",
              "n_e < n_h",
              "n_e = n_h = n_i",
              "n_e = 0"
            ],
            "answerIndex": 2,
            "rubric": "1 mark: Thermal breaking of covalent bonds produces equal numbers of electrons and holes.",
            "id": "phy-ch14-t1-q3"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "n-type Dopant",
            "question": "To make silicon an n-type semiconductor, it is doped with a small amount of:",
            "options": [
              "Boron (Group 13)",
              "Aluminium (Group 13)",
              "Phosphorus (Group 15)",
              "Indium (Group 13)"
            ],
            "answerIndex": 2,
            "rubric": "1 mark: Pentavalent impurities (P, As, Sb) donate extra conduction electrons.",
            "id": "phy-ch14-t1-q4"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "p-type Majority Carriers",
            "question": "In a p-type semiconductor, the majority and minority charge carriers are respectively:",
            "options": [
              "Electrons and holes",
              "Holes and electrons",
              "Protons and electrons",
              "Ions and electrons"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: Trivalent dopants create holes as majority carriers.",
            "id": "phy-ch14-t1-q5"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "p-type Net Charge",
            "question": "The net electrical charge of an isolated p-type semiconductor crystal is:",
            "options": [
              "Positive",
              "Negative",
              "Electrically neutral (zero)",
              "Depends on temperature"
            ],
            "answerIndex": 2,
            "rubric": "1 mark: Every neutral silicon atom is replaced by a neutral trivalent atom → overall zero charge!",
            "id": "phy-ch14-t1-q6"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Depletion Region",
            "question": "The depletion region around an unbiased p-n junction contains primarily:",
            "options": [
              "Free electrons only",
              "Free holes only",
              "Immobile donor and acceptor ions",
              "Equal numbers of free electrons and holes"
            ],
            "answerIndex": 2,
            "rubric": "1 mark: Mobile carriers diffuse across and recombine, leaving uncovered immobile ions.",
            "id": "phy-ch14-t1-q7"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Forward Biasing",
            "question": "When a p-n junction diode is forward biased (p to +, n to −), the width of the depletion layer:",
            "options": [
              "Increases",
              "Decreases",
              "Remains unchanged",
              "Becomes infinite"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: External forward voltage opposes barrier potential, narrowing the depletion zone.",
            "id": "phy-ch14-t1-q8"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Silicon Knee Voltage",
            "question": "The approximate cut-in (knee/threshold) voltage of a silicon p-n junction diode in forward bias is:",
            "options": [
              "0.2 V",
              "0.7 V",
              "1.5 V",
              "5.0 V"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: Knee voltage ≈ 0.7 V for Si (≈ 0.3 V for Ge).",
            "id": "phy-ch14-t1-q9"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Rectifier Function",
            "question": "A semiconductor diode acts as a rectifier because it:",
            "options": [
              "Amplifies weak AC signals",
              "Conducts easily in forward bias and blocks current in reverse bias",
              "Generates DC without any AC input",
              "Stores magnetic energy"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: Unidirectional conduction converts AC to pulsating DC.",
            "id": "phy-ch14-t1-q10"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Full Wave Output Freq",
            "question": "If the input AC frequency to a full-wave rectifier is 50 Hz, the ripple frequency of the output pulsating DC is:",
            "options": [
              "25 Hz",
              "50 Hz",
              "100 Hz",
              "200 Hz"
            ],
            "answerIndex": 2,
            "rubric": "1 mark: Full-wave rectifier converts both half-cycles to positive pulses → 2 × 50 = 100 Hz.",
            "id": "phy-ch14-t1-q11"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Half Wave Output Freq",
            "question": "If the input AC frequency to a half-wave rectifier is 50 Hz, the output ripple frequency is:",
            "options": [
              "25 Hz",
              "50 Hz",
              "100 Hz",
              "0 Hz"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: Passes one pulse per full input cycle → 50 Hz.",
            "id": "phy-ch14-t1-q12"
          },
          {
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Zero K Semiconductor",
            "question": "Assertion (A): At absolute zero temperature (0 K), a pure intrinsic semiconductor behaves as a perfect insulator.\nReason (R): At 0 K, the valence band is completely filled and the conduction band is completely empty, with no thermal energy to lift electrons across E_g.",
            "options": [
              "Both Assertion (A) and Reason (R) are true, and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true, but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true, but Reason (R) is false.",
              "Assertion (A) is false, but Reason (R) is true."
            ],
            "answerIndex": 0,
            "rubric": "1 mark: Both A and R are true, and R correctly explains A.",
            "id": "phy-ch14-t1-q13"
          },
          {
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "n-Type Neutrality",
            "question": "Assertion (A): An n-type semiconductor is negatively charged because it contains excess free electrons.\nReason (R): Each pentavalent donor atom introduced into silicon is electrically neutral overall.",
            "options": [
              "Both Assertion (A) and Reason (R) are true, and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true, but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true, but Reason (R) is false.",
              "Assertion (A) is false, but Reason (R) is true."
            ],
            "answerIndex": 3,
            "rubric": "1 mark: A is false (it is electrically neutral overall), R is true.",
            "id": "phy-ch14-t1-q14"
          },
          {
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Diode Resistance",
            "question": "Assertion (A): An ideal p-n junction diode offers zero resistance in forward bias and infinite resistance in reverse bias.\nReason (R): During forward bias, the barrier height is lowered, allowing heavy majority carrier flow.",
            "options": [
              "Both Assertion (A) and Reason (R) are true, and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true, but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true, but Reason (R) is false.",
              "Assertion (A) is false, but Reason (R) is true."
            ],
            "answerIndex": 0,
            "rubric": "1 mark: Both A and R are true, and R correctly explains A.",
            "id": "phy-ch14-t1-q15"
          },
          {
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Energy Bands Classification",
            "question": "Distinguish between conductors, semiconductors, and insulators based on their forbidden energy band gap (E_g) between the valence band and conduction band.",
            "hint": "Give E_g values: ≈0 (overlap), < 3 eV (~0.7–1.1 eV), and > 3 eV.",
            "rubric": "1 mark for E_g values of all three; 1 mark for conductivity implications.",
            "modelAnswer": "1. Conductors (metals): Valence and conduction bands overlap (E_g = 0). Electrons move freely even under tiny fields → very high conductivity.\n2. Semiconductors (Si, Ge): Small forbidden gap (E_g < 3 eV; Si ≈ 1.1 eV, Ge ≈ 0.72 eV). At room temperature, a few electrons cross thermally to conduction band → moderate conductivity.\n3. Insulators (diamond, glass): Large forbidden gap (E_g > 3 eV, e.g., diamond ≈ 5.4 eV). Thermal energy cannot excite electrons to conduction band → negligible conductivity.",
            "id": "phy-ch14-t1-q16"
          },
          {
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "n-type vs p-type Table",
            "question": "State two key differences between n-type and p-type semiconductors in terms of dopant type and majority/minority carriers. Give one dopant example for each.",
            "hint": "Compare Group 15 (pentavalent) vs Group 13 (trivalent).",
            "rubric": "1 mark for n-type details; 1 mark for p-type details.",
            "modelAnswer": "n-type semiconductor:\n- Dopant: Pentavalent (Group 15) atoms such as Phosphorus (P), Arsenic (As), or Antimony (Sb).\n- Carriers: Electrons are majority carriers; holes are minority carriers (n_e ≫ n_h).\n\np-type semiconductor:\n- Dopant: Trivalent (Group 13) atoms such as Boron (B), Aluminium (Al), or Indium (In).\n- Carriers: Holes are majority carriers; electrons are minority carriers (n_h ≫ n_e).",
            "id": "phy-ch14-t1-q17"
          },
          {
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Mass Action Law Numerical",
            "question": "A pure silicon sample has intrinsic carrier concentration n_i = 1.5 × 10¹⁶ m⁻³. It is doped with indium (acceptor) atoms at concentration 4.5 × 10²² m⁻³. Identify the semiconductor type and calculate the new free electron concentration n_e.",
            "hint": "Use mass action law n_e × n_h = n_i² with n_h ≈ N_a.",
            "rubric": "0.5 mark for identifying p-type; 1.5 marks for n_e = 5.0 × 10⁹ m⁻³.",
            "modelAnswer": "Indium is trivalent (acceptor), so the doped silicon is p-type with hole concentration n_h ≈ 4.5 × 10²² m⁻³.\nBy mass action law, n_e × n_h = n_i²:\nn_e = n_i² / n_h = (1.5 × 10¹⁶)² / (4.5 × 10²²) = (2.25 × 10³²) / (4.5 × 10²²) = 5.0 × 10⁹ m⁻³.",
            "id": "phy-ch14-t1-q18"
          },
          {
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Depletion Layer & Barrier Potential",
            "question": "Explain the formation of the depletion region and barrier potential (V_B) in a p-n junction diode using the processes of diffusion and drift.",
            "hint": "Trace majority carrier diffusion → uncovered ions → internal electric field → opposing drift → equilibrium.",
            "rubric": "1 mark for diffusion current; 1 mark for uncovered immobile ions & barrier electric field; 1 mark for drift balancing diffusion at equilibrium.",
            "modelAnswer": "When a p-n junction is formed, concentration gradients drive two simultaneous processes:\n1. Diffusion: Majority holes diffuse from p-side to n-side and majority electrons diffuse from n-side to p-side, recombining near the junction.\n2. Depletion layer & Barrier field: Recombination leaves behind immobile positively charged donor ions on the n-side and negatively charged acceptor ions on the p-side. This carrier-free zone is the depletion region, and it sets up an internal electric field directed from n to p, producing a barrier potential V_B (~0.7 V for Si, ~0.3 V for Ge).\n3. Drift & Equilibrium: The internal field sweeps minority carriers across the junction (drift current), opposing diffusion. At equilibrium, diffusion current equals drift current, giving zero net current.",
            "id": "phy-ch14-t1-q19"
          },
          {
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Diode Forward & Reverse I-V",
            "question": "Describe the V-I characteristic curve of a silicon p-n junction diode in: (i) forward bias, and (ii) reverse bias. Define knee (threshold) voltage and dynamic resistance of a diode.",
            "hint": "Note mA scale in forward bias, μA scale in reverse bias, and sharp breakdown at V_br.",
            "rubric": "1.5 marks for forward & reverse curve descriptions; 1.5 marks for knee voltage & dynamic resistance definitions.",
            "modelAnswer": "(i) Forward bias: Current stays tiny until applied voltage reaches knee voltage (~0.7 V for Si), then rises sharply and exponentially (order of mA) as barrier collapses.\n(ii) Reverse bias: A very small, nearly voltage-independent reverse saturation current (order of nA–μA) flows due to minority carriers. At a high reverse breakdown voltage (V_br), current shoots up abruptly.\n\nKnee voltage: The forward voltage above which diode current starts rising rapidly (~0.7 V for Si, ~0.3 V for Ge).\nDynamic resistance (r_d): Ratio of small change in voltage to resulting small change in current: r_d = ΔV / ΔI.",
            "id": "phy-ch14-t1-q20"
          },
          {
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Ideal Diode Circuit Numerical",
            "question": "Two ideal p-n junction diodes D₁ and D₂ are connected in parallel to a 10 V DC battery (positive on left, negative on right) through a 100 Ω series resistor:\n- D₁ is oriented from left to right (anode on left, cathode on right).\n- D₂ is oriented from right to left (cathode on left, anode on right).\nCalculate the current flowing through D₁, D₂, and the 100 Ω resistor. What changes if the battery polarity is reversed?",
            "hint": "One diode is forward biased (short circuit) and the other is reverse biased (open circuit).",
            "rubric": "1.5 marks for I(D₁) = 0.1 A, I(D₂) = 0 A, I_total = 0.1 A; 1.5 marks for reversed case (D₂ conducts 0.1 A, D₁ blocks).",
            "modelAnswer": "With + terminal on left:\n- D₁ is forward biased ⇒ acts as short circuit (0 Ω).\n- D₂ is reverse biased ⇒ acts as open circuit (blocks completely, I₂ = 0).\nCircuit current: I_total = I₁ = V / R = 10 / 100 = 0.1 A (100 mA).\n\nWhen battery polarity is reversed (+ terminal on right):\n- D₁ becomes reverse biased (I₁ = 0).\n- D₂ becomes forward biased (short circuit).\nCurrent flows right-to-left through D₂: I₂ = I_total = 10 / 100 = 0.1 A.",
            "id": "phy-ch14-t1-q21"
          },
          {
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "Full-Wave Rectifier Working & Waveforms",
            "question": "Explain the construction and working of a centre-tapped full-wave rectifier using two p-n junction diodes. Clearly describe the input AC voltage waveform and the corresponding output voltage waveform across the load resistor R_L. State the role of a capacitor filter connected in parallel across R_L.",
            "hint": "Trace positive half-cycle (D₁ ON, D₂ OFF) and negative half-cycle (D₁ OFF, D₂ ON) — both drive current through R_L in the SAME direction!",
            "rubric": "1.5 marks for circuit description (centre-tapped transformer, D₁, D₂, R_L); 2 marks for working in both half-cycles; 1 mark for input/output waveforms (100 Hz ripple); 0.5 mark for capacitor filter role.",
            "modelAnswer": "Construction: Consists of a step-down centre-tapped transformer, two diodes D₁ and D₂ connected to the outer ends A and B of the secondary winding, and a load resistor R_L connected between the common cathodes and the centre-tap C.\n\nWorking:\n- Positive half-cycle: End A is positive and end B is negative relative to centre-tap C. Diode D₁ is forward biased (conducts) and D₂ is reverse biased (blocks). Current flows through D₁ → R_L → C.\n- Negative half-cycle: End A becomes negative and end B becomes positive relative to C. Now D₁ is reverse biased (blocks) and D₂ is forward biased (conducts). Current flows through D₂ → R_L → C — in the EXACT SAME direction through R_L!\n\nWaveforms: Input is a full sinusoidal wave (both + and − peaks, frequency 50 Hz). Output is a series of unidirectional positive half-sine pulses with NO gaps (double frequency = 100 Hz).\nCapacitor filter: Connected in parallel across R_L; it charges during rising pulse peaks and discharges slowly through R_L during falling troughs, smoothing the pulsating DC into nearly steady DC.",
            "id": "phy-ch14-t1-q22"
          },
          {
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "Half-Wave Rectifier + Si vs Ge Comparison",
            "question": "(a) Draw/describe the circuit and working of a half-wave rectifier using a single p-n junction diode. Describe its input and output waveforms.\n(b) A silicon diode (forward barrier drop 0.7 V, negligible bulk resistance) is connected in series with a 430 Ω resistor across a 5.0 V DC supply in forward bias. Calculate: (i) the current in the circuit, and (ii) the voltage drop across the 430 Ω resistor.\n(c) Explain briefly why the conductivity of a pure semiconductor increases with temperature, whereas that of a metal decreases with temperature.",
            "hint": "In (b), subtract 0.7 V barrier drop: I = (5.0 − 0.7) / 430!",
            "rubric": "2 marks for (a); 1.5 marks for (b) I = 10 mA, V_R = 4.3 V; 1.5 marks for (c).",
            "modelAnswer": "(a) Circuit: AC supply feeds primary of a step-down transformer. Secondary coil connects in series with a single diode D and load resistor R_L.\nWorking: During positive half-cycle, diode D is forward biased and conducts current through R_L. During negative half-cycle, diode D is reverse biased and blocks current (zero output). Thus output consists only of positive half-cycles separated by blank half-cycle gaps (ripple frequency = input frequency).\n\n(b)(i) Effective voltage across resistor: V_R = 5.0 − 0.7 = 4.3 V.\nCurrent: I = V_R / R = 4.3 / 430 = 0.01 A = 10 mA.\n(ii) Voltage drop across 430 Ω resistor = 4.3 V.\n\n(c) In metals, free electron density n is fixed, while higher temperature boosts lattice vibrations (shorter relaxation time τ), reducing conductivity. In semiconductors, rising temperature breaks more covalent bonds, causing carrier density (n_e, n_h) to rise exponentially — overwhelmingly dominating the small fall in τ, so conductivity increases.",
            "id": "phy-ch14-t1-q23"
          }
        ]
      },
      {
        "id": "phy-ch14-t2",
        "title": "Board Standard Test — Semiconductor Electronics",
        "level": 2,
        "levelLabel": "Board Standard",
        "durationMins": 75,
        "totalMarks": 40,
        "sourceTag": "Exemplar & Sample Paper 2026-27",
        "questions": [
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Si vs Ge Barrier",
            "question": "The approximate barrier potentials for unbiased silicon and germanium p-n junctions at room temperature are respectively:",
            "options": [
              "0.3 V and 0.7 V",
              "0.7 V and 0.3 V",
              "1.1 V and 0.7 V",
              "0.1 V and 0.5 V"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: Si ≈ 0.7 V, Ge ≈ 0.3 V.",
            "id": "phy-ch14-t2-q1"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Drift vs Diffusion",
            "question": "In an unbiased p-n junction at equilibrium, the net current across the junction is zero because:",
            "options": [
              "No carriers move at all",
              "Diffusion current equals and opposes drift current",
              "Depletion width becomes zero",
              "Temperature drops to 0 K"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: Dynamic equilibrium: I_diffusion = I_drift.",
            "id": "phy-ch14-t2-q2"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Reverse Bias Depletion",
            "question": "When a p-n junction diode is reverse biased, its depletion layer width and barrier height:",
            "options": [
              "Both decrease",
              "Both increase",
              "Width increases, barrier decreases",
              "Stay unchanged"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: Applied reverse field reinforces internal field → wider depletion & taller barrier.",
            "id": "phy-ch14-t2-q3"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Conductivity Formula",
            "question": "The total electrical conductivity σ of a semiconductor with electron density n_e, hole density n_h, and mobilities μ_e, μ_h is:",
            "options": [
              "e(n_e μ_e − n_h μ_h)",
              "e(n_e μ_e + n_h μ_h)",
              "e(n_e/μ_e + n_h/μ_h)",
              "n_e n_h e μ_e"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: Both electrons and holes carry current in the same direction under E: σ = e(n_eμ_e + n_hμ_h).",
            "id": "phy-ch14-t2-q4"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Electron vs Hole Mobility",
            "question": "In a semiconductor at room temperature, compare the mobility of free electrons (μ_e) to that of holes (μ_h):",
            "options": [
              "μ_e < μ_h",
              "μ_e > μ_h",
              "μ_e = μ_h always",
              "μ_h = 0"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: Electrons move freely in conduction band whereas holes hop via bound valence bonds → μ_e > μ_h.",
            "id": "phy-ch14-t2-q5"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Band Gap of C, Si, Ge",
            "question": "The correct decreasing order of energy band gap E_g among Carbon (diamond), Silicon, and Germanium is:",
            "options": [
              "Ge > Si > C",
              "C > Si > Ge",
              "Si > C > Ge",
              "C > Ge > Si"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: Diamond (5.4 eV) > Si (1.1 eV) > Ge (0.72 eV).",
            "id": "phy-ch14-t2-q6"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Why C is Insulator",
            "question": "Although carbon, silicon, and germanium all belong to Group 14 with 4 valence electrons, carbon (diamond) is an insulator because:",
            "options": [
              "It has no valence electrons",
              "Its forbidden energy gap (~5.4 eV) is far too large for room-temp thermal excitation",
              "Its lattice is metallic",
              "Its atoms are too heavy"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: Small C-C bond length creates strong covalent overlap and huge band gap ~5.4 eV.",
            "id": "phy-ch14-t2-q7"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Dopant Level",
            "question": "In an n-type semiconductor, the donor energy level lies:",
            "options": [
              "Just above the valence band",
              "Just below the conduction band",
              "Exactly in the middle of the gap",
              "Inside the valence band"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: Only ~0.01–0.05 eV below conduction band edge, easily ionised at room temp.",
            "id": "phy-ch14-t2-q8"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Acceptor Level",
            "question": "In a p-type semiconductor, the acceptor energy level lies:",
            "options": [
              "Just above the valence band",
              "Just below the conduction band",
              "Far above conduction band",
              "Middle of forbidden gap"
            ],
            "answerIndex": 0,
            "rubric": "1 mark: ~0.01–0.05 eV above valence band edge.",
            "id": "phy-ch14-t2-q9"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Dynamic Resistance",
            "question": "In a forward-biased diode, if voltage increases from 0.70 V to 0.80 V and current rises from 10 mA to 20 mA, the dynamic resistance r_d is:",
            "options": [
              "1 Ω",
              "10 Ω",
              "100 Ω",
              "0.1 Ω"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: r_d = ΔV/ΔI = 0.10 V / 0.010 A = 10 Ω.",
            "id": "phy-ch14-t2-q10"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Doping Concentration Ratio",
            "question": "In extrinsic semiconductors, the typical ratio of impurity atoms to pure host silicon atoms is of order:",
            "options": [
              "1 : 1",
              "1 : 10",
              "1 : 10⁶ to 1 : 10⁸ (ppm level)",
              "1 : 100"
            ],
            "answerIndex": 2,
            "rubric": "1 mark: Heavy enough to dominate carrier count without distorting the crystal lattice!",
            "id": "phy-ch14-t2-q11"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Half-Wave vs Full-Wave Ripple",
            "question": "A 60 Hz AC signal is fed into (i) a half-wave rectifier and (ii) a full-wave rectifier. Their output ripple frequencies are respectively:",
            "options": [
              "60 Hz and 60 Hz",
              "60 Hz and 120 Hz",
              "30 Hz and 60 Hz",
              "120 Hz and 60 Hz"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: Half-wave = f = 60 Hz; full-wave = 2f = 120 Hz.",
            "id": "phy-ch14-t2-q12"
          },
          {
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Reverse Saturation Current",
            "question": "Assertion (A): The tiny reverse current in a reverse-biased p-n junction depends strongly on temperature.\nReason (R): Reverse current is carried by thermally generated minority carriers, whose density increases rapidly with temperature.",
            "options": [
              "Both Assertion (A) and Reason (R) are true, and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true, but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true, but Reason (R) is false.",
              "Assertion (A) is false, but Reason (R) is true."
            ],
            "answerIndex": 0,
            "rubric": "1 mark: Both A and R are true, and R correctly explains A.",
            "id": "phy-ch14-t2-q13"
          },
          {
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "No Free Battery at Junction",
            "question": "Assertion (A): Connecting a sensitive voltmeter directly across the terminals of an unbiased p-n junction diode measures the barrier potential (~0.7 V).\nReason (R): Inside an unbiased diode, contact potentials at metal-semiconductor leads cancel the internal junction barrier potential completely in a closed loop.",
            "options": [
              "Both Assertion (A) and Reason (R) are true, and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true, but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true, but Reason (R) is false.",
              "Assertion (A) is false, but Reason (R) is true."
            ],
            "answerIndex": 3,
            "rubric": "1 mark: A is false (voltmeter reads 0 V — cannot extract free energy!), R is true.",
            "id": "phy-ch14-t2-q14"
          },
          {
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Rectifier Output Waveform",
            "question": "Assertion (A): The direct output of a full-wave rectifier across a pure resistor load R_L is steady constant DC with zero ripple.\nReason (R): A capacitor filter placed in parallel with R_L is required to smooth out the pulsating DC waveform.",
            "options": [
              "Both Assertion (A) and Reason (R) are true, and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true, but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true, but Reason (R) is false.",
              "Assertion (A) is false, but Reason (R) is true."
            ],
            "answerIndex": 3,
            "rubric": "1 mark: A is false (output is pulsating DC), R is true.",
            "id": "phy-ch14-t2-q15"
          },
          {
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Intrinsic Conductivity Numerical",
            "question": "Pure silicon at 300 K has n_e = n_h = 1.5 × 10¹⁶ m⁻³, electron mobility μ_e = 0.135 m² V⁻¹ s⁻¹, and hole mobility μ_h = 0.048 m² V⁻¹ s⁻¹. Calculate its intrinsic electrical conductivity σ.",
            "hint": "Use σ = e n_i (μ_e + μ_h).",
            "rubric": "1 mark for formula & substitution; 1 mark for σ ≈ 4.39 × 10⁻⁴ S/m (Ω⁻¹ m⁻¹).",
            "modelAnswer": "σ = e n_i (μ_e + μ_h) = (1.6 × 10⁻¹⁹)(1.5 × 10¹⁶)(0.135 + 0.048)\n= (2.4 × 10⁻³)(0.183) ≈ 4.39 × 10⁻⁴ Ω⁻¹·m⁻¹ (S/m).",
            "id": "phy-ch14-t2-q16"
          },
          {
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Doping Effect on Conductivity",
            "question": "Why is pure silicon NOT directly suitable for building electronic devices like diodes, and how does doping at ~1 ppm transform its conductivity?",
            "hint": "Mention very low intrinsic carrier density (~10¹⁶ m⁻³) vs huge increase (~10²² m⁻³) upon doping.",
            "rubric": "1 mark for limitation of intrinsic Si; 1 mark for dopant raising majority carrier density by orders of magnitude.",
            "modelAnswer": "Pure silicon has very few charge carriers at room temperature (~1.5 × 10¹⁶ m⁻³), giving poor conductivity and strong sensitivity to ambient temperature. Doping ~1 impurity atom per 10⁶–10⁸ host atoms adds ~10²² majority carriers/m³ (a million-fold jump), letting engineers precisely control conductivity and choose whether electrons or holes dominate.",
            "id": "phy-ch14-t2-q17"
          },
          {
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Barrier Electric Field Numerical",
            "question": "A silicon p-n junction has a barrier potential of 0.70 V and a depletion region width of 0.5 μm. Calculate the average internal barrier electric field inside the depletion region.",
            "hint": "Use E = V_B / d.",
            "rubric": "1 mark for formula; 1 mark for E = 1.4 × 10⁶ V/m.",
            "modelAnswer": "Given: V_B = 0.70 V, d = 0.5 × 10⁻⁶ m.\nBarrier electric field: E = V_B / d = 0.70 / (0.5 × 10⁻⁶) = 1.4 × 10⁶ V/m (directed from n-side to p-side).",
            "id": "phy-ch14-t2-q18"
          },
          {
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Si vs Ge Breakdown & Dynamic Res",
            "question": "From a silicon diode's forward bias graph, current is 10 mA at 0.70 V and 25 mA at 0.85 V. Calculate: (i) the dynamic resistance r_d in this region, and (ii) the DC static resistance at 0.85 V. Why is dynamic resistance much smaller than static resistance?",
            "hint": "r_d = ΔV / ΔI; R_static = V / I.",
            "rubric": "1 mark for r_d = 10 Ω; 1 mark for R_static = 34 Ω; 1 mark for reason (steep exponential slope above knee).",
            "modelAnswer": "(i) Dynamic resistance: r_d = ΔV / ΔI = (0.85 − 0.70) / (25 − 10) × 10⁻³ = 0.15 / 0.015 = 10 Ω.\n(ii) Static resistance at 0.85 V: R_static = V / I = 0.85 / 0.025 = 34 Ω.\nReason: Because the I-V curve is flat until 0.7 V and then rises very steeply, the ratio V/I includes the large dead zone before the knee, whereas incremental slope ΔV/ΔI is much smaller.",
            "id": "phy-ch14-t2-q19"
          },
          {
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Hole Movement Explanation",
            "question": "What is a 'hole' in a semiconductor? Explain clearly how a hole behaves like a positively charged mobile particle even though only valence electrons actually move inside the crystal lattice.",
            "hint": "Visualize a vacancy shifting left-to-right as neighbouring bound electrons hop right-to-left.",
            "rubric": "1 mark for defining hole (vacant covalent bond site); 2 marks for step-by-step shifting mechanism equivalent to +e charge moving opposite to electrons.",
            "modelAnswer": "A hole is a vacancy created in a covalent bond of a semiconductor crystal when a valence electron breaks free into the conduction band.\nHow it moves: Under an applied electric field E, a bound electron from an adjacent filled covalent bond jumps into the empty hole site, filling the original vacancy and leaving a new vacancy behind. As successive electrons hop opposite to E, the vacancy (hole) effectively migrates in the direction of E — behaving mathematically and electrically just like a positive charge carrier (+e).",
            "id": "phy-ch14-t2-q20"
          },
          {
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Capacitor Filter Explanation",
            "question": "Explain with reference to waveform timing how a capacitor C connected in parallel across the load resistor R_L of a full-wave rectifier converts pulsating DC into nearly smooth steady DC. What condition on the time constant (R_L C) is required for good filtering?",
            "hint": "Fast charging during peak vs slow exponential discharge during valley when R_L C ≫ T.",
            "rubric": "2 marks for charging/discharging cycle across diode conduction vs non-conduction; 1 mark for R_L C ≫ T (input period).",
            "modelAnswer": "During the rising portion of each rectified pulse, the diode is forward biased and rapidly charges capacitor C up to peak voltage V_p.\nOnce the pulse starts falling below the capacitor voltage, the diode becomes reverse biased (blocks backward flow), and the capacitor slowly discharges through the load resistor R_L, keeping the load voltage nearly constant until the next peak recharges it.\nCondition for smooth DC output: Time constant R_L C must be much greater than the time period T of the AC ripple (R_L C ≫ T).",
            "id": "phy-ch14-t2-q21"
          },
          {
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "Diode Network Analysis (3 Cases)",
            "question": "Consider three ideal diode circuits fed by a DC battery (assume silicon diodes with constant barrier drop V_B = 0.7 V in forward bias):\n(a) A single Si diode in forward bias connected in series with R = 215 Ω across a 5.0 V supply. Find the current and voltage across R.\n(b) Two Si diodes connected in SERIES (both forward biased) with R = 180 Ω across a 5.0 V supply. Find the circuit current.\n(c) A Si diode (0.7 V drop) and a Ge diode (0.3 V drop) connected in PARALLEL (both oriented forward) in series with a 470 Ω resistor across a 5.0 V supply. Which diode conducts and why? Find the output node voltage and current through R.",
            "hint": "In (c), the Ge diode turns on FIRST at 0.3 V, clamping the node voltage to 0.3 V — below Si's 0.7 V turn-on!",
            "rubric": "1.5 marks for (a) I = 20 mA, V_R = 4.3 V; 1.5 marks for (b) I = 20 mA; 2 marks for (c) only Ge conducts (clamps at 0.3 V), I = 10 mA.",
            "modelAnswer": "(a) V_R = 5.0 − 0.7 = 4.3 V ⇒ I = 4.3 / 215 = 0.020 A = 20 mA.\n\n(b) Total barrier drop = 0.7 + 0.7 = 1.4 V.\nV_R = 5.0 − 1.4 = 3.6 V ⇒ I = 3.6 / 180 = 0.020 A = 20 mA.\n\n(c) In parallel, the Germanium diode turns ON first as soon as voltage reaches 0.3 V, clamping the parallel voltage across both diodes at 0.3 V. Since 0.3 V < 0.7 V (silicon threshold), the silicon diode remains OFF (non-conducting)!\nVoltage across 470 Ω resistor: V_R = 5.0 − 0.3 = 4.7 V.\nCurrent through resistor (all via Ge diode): I = 4.7 / 470 = 0.010 A = 10 mA.",
            "id": "phy-ch14-t2-q22"
          },
          {
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "Full-Wave Bridge Concept & Numerical",
            "question": "Read carefully: A centre-tapped full-wave rectifier feeds a load resistor R_L = 1000 Ω using a transformer whose secondary delivers V_rms = 12 V between the centre tap and each outer end at 50 Hz. Assume ideal diodes.\n(a) Calculate the peak AC voltage (V_m) across each half of the secondary winding.\n(b) Calculate the peak load current (I_m) and DC (average) load current (I_dc = 2I_m / π).\n(c) Calculate the DC output voltage across R_L.\n(d) State the ripple frequency of the output waveform.\n(e) Compare one advantage of a centre-tapped full-wave rectifier over a half-wave rectifier, and one drawback (mention Peak Inverse Voltage = 2V_m).",
            "hint": "Use V_m = √2 V_rms and I_dc = 2I_m / π.",
            "rubric": "1 mark for (a) V_m ≈ 16.97 V; 1.5 marks for (b) I_m ≈ 17.0 mA, I_dc ≈ 10.8 mA; 1 mark for (c) V_dc ≈ 10.8 V; 0.5 mark for (d) 100 Hz; 1 mark for (e).",
            "modelAnswer": "(a) Peak voltage per half-secondary: V_m = √2 V_rms = 1.414 × 12 ≈ 16.97 V (≈ 17.0 V).\n\n(b) Peak load current: I_m = V_m / R_L = 16.97 / 1000 ≈ 0.01697 A = 17.0 mA.\nAverage (DC) current: I_dc = 2 I_m / π = (2 × 16.97) / π ≈ 10.80 mA.\n\n(c) DC output voltage: V_dc = I_dc × R_L = 10.80 V.\n\n(d) Output ripple frequency = 2 × 50 Hz = 100 Hz.\n\n(e) Advantage: Twice the DC output voltage/current and much lower ripple (double frequency, easier to filter) compared to a half-wave rectifier.\nDrawback: Requires a bulky expensive centre-tapped transformer, and each diode must withstand a high Peak Inverse Voltage (PIV = 2V_m ≈ 34 V).",
            "id": "phy-ch14-t2-q23"
          }
        ]
      },
      {
        "id": "phy-ch14-t3",
        "title": "Mastery / Tough Test — Semiconductor Electronics",
        "level": 3,
        "levelLabel": "Mastery / Tough",
        "durationMins": 90,
        "totalMarks": 40,
        "sourceTag": "HOTS & Competency 2026-27",
        "questions": [
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Si Doped Donor Electron",
            "question": "A silicon crystal (atomic density ≈ 5 × 10²⁸ m⁻³) is doped with 1 ppm (1 in 10⁶) arsenic atoms. The approximate conduction electron density n_e at room temperature is:",
            "options": [
              "5 × 10²² m⁻³",
              "5 × 10²⁸ m⁻³",
              "1.5 × 10¹⁶ m⁻³",
              "5 × 10¹⁶ m⁻³"
            ],
            "answerIndex": 0,
            "rubric": "1 mark: n_e ≈ N_d = (5 × 10²⁸) / 10⁶ = 5 × 10²² m⁻³.",
            "id": "phy-ch14-t3-q1"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Minority Hole Density",
            "question": "In the arsenic-doped silicon above (n_i = 1.5 × 10¹⁶ m⁻³, n_e = 5 × 10²² m⁻³), the minority hole density n_h is:",
            "options": [
              "4.5 × 10⁹ m⁻³",
              "4.5 × 10¹⁰ m⁻³",
              "5.0 × 10⁹ m⁻³",
              "1.5 × 10⁶ m⁻³"
            ],
            "answerIndex": 0,
            "rubric": "1 mark: n_h = n_i² / n_e = (2.25 × 10³²) / (5 × 10²²) = 4.5 × 10⁹ m⁻³.",
            "id": "phy-ch14-t3-q2"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Anti-Parallel Diodes AC",
            "question": "Two ideal diodes are connected anti-parallel (head-to-tail) across a 10 V (rms) AC source in series with a 10 Ω resistor. The rms current through the resistor is:",
            "options": [
              "0 A",
              "0.5 A",
              "1.0 A",
              "1.41 A"
            ],
            "answerIndex": 2,
            "rubric": "1 mark: One diode conducts every half-cycle ⇒ resistor sees full AC wave ⇒ I_rms = 10/10 = 1.0 A!",
            "id": "phy-ch14-t3-q3"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Clipper Action",
            "question": "If a sinusoidal signal of peak ±5 V is applied to a resistor R in series with a silicon diode (0.7 V) connected to ground, the positive peak across the resistor (ignoring forward drop? with 0.7 V drop) is:",
            "options": [
              "+5.0 V",
              "+4.3 V",
              "0 V",
              "−4.3 V"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: Diode conducts positive half above 0.7 V → peak across R = 5.0 − 0.7 = 4.3 V.",
            "id": "phy-ch14-t3-q4"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Both Input Reverse",
            "question": "Four identical ideal diodes sit in a full-wave bridge. At any instant during the positive half-cycle, how many diodes conduct simultaneously?",
            "options": [
              "1",
              "2",
              "3",
              "4"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: Two diagonally opposite diodes conduct in series each half-cycle.",
            "id": "phy-ch14-t3-q5"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "PIV Full Wave Centre Tap",
            "question": "If a centre-tapped full-wave rectifier has peak voltage V_m = 20 V across each half of the secondary, the peak inverse voltage (PIV) appearing across the non-conducting diode is:",
            "options": [
              "10 V",
              "20 V",
              "40 V",
              "28.3 V"
            ],
            "answerIndex": 2,
            "rubric": "1 mark: PIV = 2 V_m = 40 V across the reverse-biased diode.",
            "id": "phy-ch14-t3-q6"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Temperature & Diode Knee",
            "question": "If the temperature of a forward-biased silicon p-n junction diode increases, its forward voltage drop (knee voltage) for a given current:",
            "options": [
              "Increases",
              "Decreases (approx −2 mV/°C)",
              "Stays identical",
              "Becomes 0 V"
            ],
            "answerIndex": 1,
            "rubric": "1 mark: Higher thermal energy helps carriers surmount the barrier more easily → knee voltage drops slightly.",
            "id": "phy-ch14-t3-q7"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Energy Gap Absorption",
            "question": "A semiconductor has a forbidden energy gap E_g = 2.0 eV. What is the maximum wavelength of light that can excite electrons across its band gap?",
            "options": [
              "310 nm",
              "450 nm",
              "620 nm",
              "1240 nm"
            ],
            "answerIndex": 2,
            "rubric": "1 mark: λ_max = 1240 / 2.0 = 620 nm (orange-red light).",
            "id": "phy-ch14-t3-q8"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Doping Concentration Symmetry",
            "question": "Two silicon wafers A and B are doped with equal concentrations (10²² m⁻³) of Phosphorus and Boron respectively. At room temperature, compare their conductivities σ_A and σ_B:",
            "options": [
              "σ_A > σ_B",
              "σ_A < σ_B",
              "σ_A = σ_B",
              "σ_A = 0"
            ],
            "answerIndex": 0,
            "rubric": "1 mark: Equal majority density, but μ_e > μ_h ⇒ n-type wafer A conducts better!",
            "id": "phy-ch14-t3-q9"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Series Diode Orientation",
            "question": "Two identical diodes D₁ and D₂ are connected in SERIES head-to-head (anode-to-cathode-to-cathode-to-anode) across a 10 V DC battery. The current in the circuit is:",
            "options": [
              "Depends on resistor",
              "Maximum",
              "Zero (one diode is always reverse biased)",
              "Half of single diode"
            ],
            "answerIndex": 2,
            "rubric": "1 mark: Back-to-back series diodes always have one reverse biased → blocks both polarities!",
            "id": "phy-ch14-t3-q10"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Current Gain / Power Rectifier",
            "question": "In a half-wave rectifier with ideal diode feeding pure resistor R_L, the ratio of peak output current I_m to average (DC) output current I_dc is:",
            "options": [
              "π",
              "π / 2",
              "√2",
              "2"
            ],
            "answerIndex": 0,
            "rubric": "1 mark: I_dc = I_m / π ⇒ I_m / I_dc = π.",
            "id": "phy-ch14-t3-q11"
          },
          {
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Equal Electron-Hole Power",
            "question": "In an intrinsic semiconductor, if μ_e = 2 μ_h, the fraction of total electric current carried by electrons is:",
            "options": [
              "1/3",
              "1/2",
              "2/3",
              "1"
            ],
            "answerIndex": 2,
            "rubric": "1 mark: I_e / I_total = μ_e / (μ_e + μ_h) = 2 / (2 + 1) = 2/3.",
            "id": "phy-ch14-t3-q12"
          },
          {
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "n-type Higher Conductivity",
            "question": "Assertion (A): For the same doping concentration, an n-type silicon wafer has higher electrical conductivity than a p-type silicon wafer.\nReason (R): Free electrons in the conduction band have greater drift mobility than holes moving in the valence band.",
            "options": [
              "Both Assertion (A) and Reason (R) are true, and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true, but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true, but Reason (R) is false.",
              "Assertion (A) is false, but Reason (R) is true."
            ],
            "answerIndex": 0,
            "rubric": "1 mark: Both A and R are true, and R correctly explains A.",
            "id": "phy-ch14-t3-q13"
          },
          {
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Diode Transparent to Visible",
            "question": "Assertion (A): Pure silicon (E_g = 1.1 eV) is opaque to visible light (1.8–3.1 eV) but transparent to far-infrared radiation (E < 1.1 eV).\nReason (R): A photon is absorbed across the band gap only if its energy hν ≥ E_g.",
            "options": [
              "Both Assertion (A) and Reason (R) are true, and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true, but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true, but Reason (R) is false.",
              "Assertion (A) is false, but Reason (R) is true."
            ],
            "answerIndex": 0,
            "rubric": "1 mark: Both A and R are true, and R correctly explains A.",
            "id": "phy-ch14-t3-q14"
          },
          {
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Depletion Width & Doping",
            "question": "Assertion (A): Increasing the doping concentration on both sides of a p-n junction widens the depletion region.\nReason (R): Heavier doping provides higher ion density per unit volume, so fewer layers need to be depleted to generate the barrier potential.",
            "options": [
              "Both Assertion (A) and Reason (R) are true, and Reason (R) is the correct explanation of Assertion (A).",
              "Both Assertion (A) and Reason (R) are true, but Reason (R) is not the correct explanation of Assertion (A).",
              "Assertion (A) is true, but Reason (R) is false.",
              "Assertion (A) is false, but Reason (R) is true."
            ],
            "answerIndex": 3,
            "rubric": "1 mark: A is false (heavier doping NARROWS the depletion region), R is true.",
            "id": "phy-ch14-t3-q15"
          },
          {
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Optical Transparency of Semiconductors",
            "question": "Explain why a pure diamond crystal (E_g = 5.4 eV) is completely transparent to visible light (400–700 nm), whereas silicon (E_g = 1.1 eV) looks dark and opaque.",
            "hint": "Compare visible photon energy range (1.77 eV to 3.10 eV) against E_g!",
            "rubric": "1 mark for visible photon energy range (≈ 1.8–3.1 eV); 1 mark for diamond E_g > 3.1 eV (no absorption) vs silicon E_g < 1.8 eV (absorbs all visible).",
            "modelAnswer": "Visible light (400–700 nm) has photon energies from E = 1240/700 ≈ 1.77 eV up to 1240/400 = 3.10 eV.\n- Diamond (E_g = 5.4 eV > 3.10 eV): No visible photon has enough energy to excite electrons across the band gap → passes straight through (transparent).\n- Silicon (E_g = 1.1 eV < 1.77 eV): ALL visible photons are energetic enough to excite valence electrons → strongly absorbed (opaque metallic grey).",
            "id": "phy-ch14-t3-q16"
          },
          {
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Conductivity Fraction Calculation",
            "question": "In a pure germanium sample, electron mobility μ_e = 0.39 m² V⁻¹ s⁻¹ and hole mobility μ_h = 0.19 m² V⁻¹ s⁻¹. If the intrinsic density is n_i = 2.4 × 10¹⁹ m⁻³, calculate the fraction of total current carried by holes.",
            "hint": "f_h = μ_h / (μ_e + μ_h) since n_e = n_h = n_i.",
            "rubric": "1 mark for fraction formula; 1 mark for f_h ≈ 0.328 (32.8%).",
            "modelAnswer": "In intrinsic Ge, n_e = n_h = n_i.\nFraction carried by holes: f_h = I_h / (I_e + I_h) = μ_h / (μ_e + μ_h)\n= 0.19 / (0.39 + 0.19) = 0.19 / 0.58 ≈ 0.328 (32.8%).\n(Electrons carry the remaining 67.2%.)",
            "id": "phy-ch14-t3-q17"
          },
          {
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Ideal Diode Bridge Check",
            "question": "A symmetrical square-wave AC voltage alternating between +6 V and −6 V is applied to a half-wave rectifier using an ideal diode and a 120 Ω load resistor. Calculate the average (DC) voltage and average (DC) current across the load.",
            "hint": "Output is +6 V for half the period and 0 V for the other half!",
            "rubric": "1 mark for V_dc = 3.0 V; 1 mark for I_dc = 25 mA.",
            "modelAnswer": "During positive half-period (T/2): V_out = +6 V.\nDuring negative half-period (T/2): diode blocks ⇒ V_out = 0 V.\nAverage (DC) output voltage: V_dc = (6 × T/2 + 0 × T/2) / T = 3.0 V.\nAverage (DC) load current: I_dc = V_dc / R_L = 3.0 / 120 = 0.025 A = 25 mA.",
            "id": "phy-ch14-t3-q18"
          },
          {
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Doping Concentration Numerical (Complete)",
            "question": "Suppose a pure silicon crystal has 5 × 10²⁸ atoms/m³. It is doped by 1 ppm concentration of pentavalent arsenic atoms and simultaneously counter-doped by 0.2 ppm of trivalent boron atoms. Given n_i = 1.5 × 10¹⁶ m⁻³, determine: (i) whether the resulting crystal is n-type or p-type, (ii) the majority carrier concentration, and (iii) the minority carrier concentration.",
            "hint": "Net donor concentration N_d − N_a dominates since N_d > N_a!",
            "rubric": "1 mark for identifying n-type; 1 mark for n_e = 4 × 10²² m⁻³; 1 mark for n_h = 5.625 × 10⁹ m⁻³.",
            "modelAnswer": "Donor density: N_d = (1 / 10⁶) × 5 × 10²⁸ = 5 × 10²² m⁻³.\nAcceptor density: N_a = (0.2 / 10⁶) × 5 × 10²⁸ = 1 × 10²² m⁻³.\n(i) Since N_d > N_a, electrons dominate → resulting crystal is n-type.\n(ii) Majority electron density (compensated): n_e ≈ N_d − N_a = (5 − 1) × 10²² = 4.0 × 10²² m⁻³.\n(iii) Minority hole density (mass action law): n_h = n_i² / n_e = (1.5 × 10¹⁶)² / (4.0 × 10²²) = 2.25 × 10³² / 4.0 × 10²² = 5.625 × 10⁹ m⁻³.",
            "id": "phy-ch14-t3-q19"
          },
          {
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Energy Band Diagrams: Conductor, Semi, Insulator",
            "question": "Compare the electron occupancy of the valence band (VB) and conduction band (CB) at room temperature for: (i) a metal (conductor), (ii) an intrinsic semiconductor (Si), and (iii) an insulator (diamond). Briefly explain why raising temperature has opposite effects on resistance in metals versus semiconductors.",
            "hint": "Describe filled/empty bands + E_g width + carrier density vs relaxation time.",
            "rubric": "1.5 marks for band occupancy of all three; 1.5 marks for opposite temperature behaviour.",
            "modelAnswer": "(i) Metal: VB and CB overlap (or CB partially filled, E_g = 0). Huge density of free conduction electrons exists at all temperatures.\n(ii) Intrinsic semiconductor (Si): Small gap E_g ≈ 1.1 eV. At room temp, VB is nearly full with a few holes, and CB has a small number of thermally excited electrons.\n(iii) Insulator (diamond): Huge gap E_g ≈ 5.4 eV. VB is completely full and CB is completely empty at room temperature.\n\nTemperature effect: In metals, free electron density is fixed, so heating only lowers relaxation time τ → resistance INCREASES. In semiconductors, heating breaks covalent bonds exponentially, raising carrier density far faster than τ drops → resistance DECREASES.",
            "id": "phy-ch14-t3-q20"
          },
          {
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Real Diode Half-Wave Calculation",
            "question": "A silicon diode (knee voltage 0.7 V, forward dynamic resistance 20 Ω) is used in a half-wave rectifier with a load resistor R_L = 480 Ω across a 10 V (peak) sinusoidal AC supply (50 Hz). Calculate: (i) the peak current through the load, (ii) the peak output voltage across R_L, and (iii) the fraction of input cycle time during which the diode does NOT conduct.",
            "hint": "Subtract 0.7 V drop; total resistance = 20 + 480 = 500 Ω. Note diode only conducts when V_in > 0.7 V!",
            "rubric": "1 mark for I_peak = 18.6 mA; 1 mark for V_out_peak = 8.93 V; 1 mark for non-conducting fraction > 50% (explicitly ~52.2%!).",
            "modelAnswer": "Peak supply voltage V_m = 10 V. Total series resistance R_total = 20 + 480 = 500 Ω.\n(i) Peak load current: I_m = (V_m − V_B) / R_total = (10 − 0.7) / 500 = 9.3 / 500 = 0.0186 A = 18.6 mA.\n(ii) Peak voltage across load resistor: V_L(peak) = I_m × R_L = 0.0186 × 480 ≈ 8.93 V.\n(iii) Conduction starts when 10 sin(ωt) = 0.7 ⇒ sin θ₁ = 0.07 ⇒ θ₁ ≈ 4.0° (0.070 rad) and stops at 180° − 4° = 176°.\nConduction spans 172° out of 360° (47.8%). Non-conducting fraction = 188° / 360° ≈ 52.2% (> 50% due to Si barrier drop).",
            "id": "phy-ch14-t3-q21"
          },
          {
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "Complex Multi-Diode Circuit Problem",
            "question": "Consider a resistor-diode logic/clamping circuit powered by a 12 V DC battery (+ at top, − grounded at bottom):\n- Top node connects via a 1 kΩ resistor (R₁) to middle node P.\n- From node P, two parallel branches go down to ground:\n  Branch 1: A Silicon diode D₁ (forward drop 0.7 V, pointing downward) in series with a 2 kΩ resistor (R₂).\n  Branch 2: A Germanium diode D₂ (forward drop 0.3 V, pointing downward) in series with a 2 kΩ resistor (R₃).\nAssume both diodes conduct! (Verify your assumption self-consistently!)\n(a) Write the node equation at P (KCL) relating I₁ (in R₁), I₂ (in R₂), and I₃ (in R₃).\n(b) Solve for the voltage V_P at node P and verify that both diodes are indeed forward biased.\n(c) Calculate the exact currents I₁, I₂, and I₃ in milliamperes.\n(d) What happens to node voltage V_P and current I₂ if Branch 2 is replaced by an ideal wire in series with D₂ (R₃ = 0)?",
            "hint": "Set I₁ = I₂ + I₃ with I₁ = (12 − V_P)/1, I₂ = (V_P − 0.7)/2, I₃ = (V_P − 0.3)/2 (in kΩ & mA)!",
            "rubric": "1 mark for (a); 2 marks for (b) V_P = 6.25 V (both > 0.7 V, so both ON!); 1 mark for (c) I₁ = 5.75 mA, I₂ = 2.775 mA, I₃ = 2.975 mA; 1 mark for (d) V_P clamped to 0.3 V ⇒ D₁ turns OFF (I₂ = 0).",
            "modelAnswer": "Working in kΩ, V, and mA:\n(a) By KCL at node P: I₁ = I₂ + I₃.\n- I₁ = (12 − V_P) / 1\n- I₂ = (V_P − 0.7) / 2\n- I₃ = (V_P − 0.3) / 2\n\n(b) Substituting into KCL:\n12 − V_P = (V_P − 0.7)/2 + (V_P − 0.3)/2 = (2V_P − 1.0)/2 = V_P − 0.5\n2V_P = 12.5 ⇒ V_P = 6.25 V.\nCheck: V_P = 6.25 V > 0.7 V (D₁ forward drop) and > 0.3 V (D₂ forward drop) — assumption confirmed, both diodes conduct!\n\n(c) Currents:\n- I₁ = 12 − 6.25 = 5.75 mA\n- I₂ = (6.25 − 0.7) / 2 = 5.55 / 2 = 2.775 mA\n- I₃ = (6.25 − 0.3) / 2 = 5.95 / 2 = 2.975 mA\n(Check: 2.775 + 2.975 = 5.75 mA exact!)\n\n(d) If R₃ = 0, Ge diode D₂ clamps node P directly to 0.3 V. Since 0.3 V < 0.7 V, silicon diode D₁ turns OFF completely (I₂ = 0 mA), and all current (I₁ = I₃ = (12 − 0.3)/1 = 11.7 mA) flows through D₂.",
            "id": "phy-ch14-t3-q22"
          },
          {
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "Case-Based: Power Supply Rectification Design",
            "question": "Read carefully: An electronics hobbyist builds a 12 V DC mobile charger from 220 V, 50 Hz mains AC. The design uses three stages:\nStage 1: Step-down transformer outputting 12 V (rms) per half-winding (centre-tapped).\nStage 2: Full-wave rectifier using two silicon diodes (0.7 V drop each).\nStage 3: Parallel filter capacitor C across load R_L = 500 Ω.\n(a) State clearly the function of each of the three stages.\n(b) Calculate the peak output voltage across the load resistor R_L accounting for the 0.7 V forward drop of the conducting silicon diode.\n(c) Calculate the output ripple frequency before filtering.\n(d) To ensure smooth DC filtering, the capacitor time constant R_L C must be at least 10 times the ripple period T_ripple. Calculate the minimum capacitance C required (in μF).\n(e) Why is silicon preferred over germanium for most modern power rectifier diodes?",
            "hint": "Ripple frequency = 100 Hz ⇒ T_ripple = 0.01 s; require R_L C ≥ 0.1 s!",
            "rubric": "1 mark for (a); 1 mark for (b) V_peak ≈ 16.27 V; 0.5 mark for (c) 100 Hz; 1.5 marks for (d) C ≥ 200 μF; 1 mark for (e).",
            "modelAnswer": "(a) Stage 1 (Transformer): Steps down high dangerous 220 V AC mains to safe low 12 V AC.\nStage 2 (Full-wave Rectifier): Converts bidirectional AC into unidirectional pulsating DC.\nStage 3 (Capacitor Filter): Smooths pulsating peaks into nearly steady constant DC.\n\n(b) Peak AC voltage per half-winding: V_m = √2 × 12 ≈ 16.97 V.\nSubtracting one conducting silicon diode drop (0.7 V):\nV_load(peak) = 16.97 − 0.7 = 16.27 V.\n\n(c) Output ripple frequency (full-wave) = 2 × 50 Hz = 100 Hz.\n\n(d) Ripple time period: T_ripple = 1 / 100 = 0.01 s.\nCondition: R_L C ≥ 10 T_ripple = 0.10 s.\nC ≥ 0.10 / R_L = 0.10 / 500 = 2.0 × 10⁻⁴ F = 200 μF.\n\n(e) Silicon is preferred over germanium because it has a wider band gap (1.1 eV vs 0.72 eV), giving vastly lower reverse leakage current, better high-temperature stability, higher reverse breakdown voltage tolerance, and lower manufacturing cost/abundance.",
            "id": "phy-ch14-t3-q23"
          }
        ]
      }
    ]
  }
]);
