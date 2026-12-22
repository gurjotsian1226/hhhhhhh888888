window.BOARDPREP_REGISTER_SUBJECT("ip", [
  {
    "id": "ip-ch01",
    "number": 1,
    "title": "Querying and SQL Functions",
    "unit": "Unit 2: Database Query using SQL",
    "book": "NCERT IP Class 12",
    "weightage": 25,
    "keyTopics": [
      "Math Functions: POWER(), ROUND(), MOD()",
      "Text Functions: UCASE/LCASE, MID/SUBSTR, LENGTH, LEFT, RIGHT, INSTR, LTRIM/RTRIM/TRIM",
      "Date Functions: NOW, DATE, MONTH, MONTHNAME, YEAR, DAY, DAYNAME",
      "Aggregate Functions: MAX, MIN, AVG, SUM, COUNT, COUNT(*) & NULL handling",
      "GROUP BY, HAVING, ORDER BY, Cartesian Product & Equi-Join"
    ],
    "deletedTopics": "No chapter-level deletion for 2026-27. Focus strictly on prescribed MySQL functions (POWER, ROUND, MOD; text & date functions listed in NCERT Ch 1); TRUNCATE(), subqueries, and complex OUTER JOINs are outside Class 12 IP (065) theory scope. Basic DDL/DML from Class 11 may appear as revision.",
    "tests": [
      {
        "id": "ip-ch01-t1",
        "title": "SQL Functions & Grouping — Foundation",
        "level": 1,
        "levelLabel": "Foundation",
        "durationMins": 60,
        "totalMarks": 40,
        "sourceTag": "NCERT Direct & Core (2026-27)",
        "questions": [
          {
            "id": "q1",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Math Functions · ROUND",
            "question": "What will be the output of the following MySQL query?\n```sql\nSELECT ROUND(45.678, 1);\n```",
            "options": [
              "45.6",
              "45.68",
              "46.0",
              "45.7"
            ],
            "answerIndex": 3,
            "rubric": "1 mark for identifying 45.7 (rounds digit at 1st decimal place up since 2nd decimal digit is 7 >= 5)."
          },
          {
            "id": "q2",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Math Functions · MOD",
            "question": "Evaluate the MySQL expression:\n```sql\nSELECT MOD(29, 6);\n```",
            "options": [
              "4",
              "4.83",
              "5",
              "1"
            ],
            "answerIndex": 2,
            "rubric": "1 mark for 5, the remainder when 29 is divided by 6 (6 × 4 + 5 = 29)."
          },
          {
            "id": "q3",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Math Functions · POWER",
            "question": "What is the result of the query below?\n```sql\nSELECT POWER(3, 4);\n```",
            "options": [
              "81",
              "64",
              "12",
              "27"
            ],
            "answerIndex": 0,
            "rubric": "1 mark for 81 (3^4 = 3 × 3 × 3 × 3 = 81)."
          },
          {
            "id": "q4",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Text Functions · LENGTH",
            "question": "What will be returned by:\n```sql\nSELECT LENGTH('CBSE 2027');\n```",
            "options": [
              "8",
              "10",
              "9",
              "7"
            ],
            "answerIndex": 2,
            "rubric": "1 mark for 9 (C-B-S-E-space-2-0-2-7 = 9 characters including space)."
          },
          {
            "id": "q5",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Text Functions · UCASE",
            "question": "Which MySQL function converts all characters of a given string to uppercase?",
            "options": [
              "UPPERCASE()",
              "CAPS()",
              "TOUPPER()",
              "UCASE()"
            ],
            "answerIndex": 3,
            "rubric": "1 mark for UCASE() (alias UPPER())."
          },
          {
            "id": "q6",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Text Functions · LEFT",
            "question": "Predict the output of:\n```sql\nSELECT LEFT('INFORMATICS', 5);\n```",
            "options": [
              "INFORMA",
              "ATICS",
              "INFOR",
              "NFORM"
            ],
            "answerIndex": 2,
            "rubric": "1 mark for 'INFOR' (first 5 characters from the left)."
          },
          {
            "id": "q7",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Text Functions · RIGHT",
            "question": "What does the following query return?\n```sql\nSELECT RIGHT('PRACTICES', 4);\n```",
            "options": [
              "PRAC",
              "CES",
              "TICES",
              "ICES"
            ],
            "answerIndex": 3,
            "rubric": "1 mark for 'ICES' (last 4 characters from the right)."
          },
          {
            "id": "q8",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Text Functions · INSTR",
            "question": "Find the output of:\n```sql\nSELECT INSTR('DATABASE', 'BASE');\n```",
            "options": [
              "5",
              "4",
              "0",
              "6"
            ],
            "answerIndex": 0,
            "rubric": "1 mark for 5 (1-based index: D=1, A=2, T=3, A=4, B=5)."
          },
          {
            "id": "q9",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Date Functions · MONTH",
            "question": "What value is returned by:\n```sql\nSELECT MONTH('2027-02-15');\n```",
            "options": [
              "2",
              "'February'",
              "15",
              "2027"
            ],
            "answerIndex": 0,
            "rubric": "1 mark for 2 (MONTH() returns the numeric month 1–12; MONTHNAME() returns the name)."
          },
          {
            "id": "q10",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Date Functions · NOW vs DATE",
            "question": "Which MySQL function returns both the current system date and current system time?",
            "options": [
              "DATE()",
              "SYSDATE_ONLY()",
              "NOW()",
              "TODAY()"
            ],
            "answerIndex": 2,
            "rubric": "1 mark for NOW() (returns YYYY-MM-DD HH:MM:SS)."
          },
          {
            "id": "q11",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Aggregate Functions · NULL",
            "question": "Which of the following aggregate functions includes rows containing `NULL` values in its count?",
            "options": [
              "COUNT(column_name)",
              "AVG(column_name)",
              "SUM(column_name)",
              "COUNT(*)"
            ],
            "answerIndex": 3,
            "rubric": "1 mark for COUNT(*) as it counts all rows regardless of NULL values."
          },
          {
            "id": "q12",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "SQL Clauses · HAVING",
            "question": "Which clause is used to specify a condition on groups formed by `GROUP BY`?",
            "options": [
              "HAVING",
              "ORDER BY",
              "WHERE",
              "DISTINCT"
            ],
            "answerIndex": 0,
            "rubric": "1 mark for HAVING (WHERE filters individual rows before grouping)."
          },
          {
            "id": "q13",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "SQL Clauses · ORDER BY",
            "question": "What is the default sorting order of the `ORDER BY` clause in MySQL?",
            "options": [
              "Descending (DESC)",
              "Random order",
              "Ascending (ASC)",
              "Insertion order"
            ],
            "answerIndex": 2,
            "rubric": "1 mark for Ascending (ASC)."
          },
          {
            "id": "q14",
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Assertion-Reason · Scalar vs Aggregate",
            "question": "**Assertion (A):** Single-row (scalar) functions return one result for every row processed.\n**Reason (R):** `SUM()` and `AVG()` are examples of single-row functions in MySQL.",
            "options": [
              "Both A and R are true and R is the correct explanation of A.",
              "Both A and R are true but R is not the correct explanation of A.",
              "A is true but R is false.",
              "A is false but R is true."
            ],
            "answerIndex": 2,
            "rubric": "1 mark for C: A is true, R is false because SUM() and AVG() are multiple-row (aggregate) functions."
          },
          {
            "id": "q15",
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Assertion-Reason · Cartesian Product",
            "question": "**Assertion (A):** The degree of the Cartesian product of two tables is the sum of their degrees.\n**Reason (R):** In a Cartesian product, every row of the first table is paired with every row of the second table.",
            "options": [
              "Both A and R are true and R is the correct explanation of A.",
              "Both A and R are true but R is not the correct explanation of A.",
              "A is true but R is false.",
              "A is false but R is true."
            ],
            "answerIndex": 1,
            "rubric": "1 mark for B: Both statements are true, though pairing rows directly explains cardinality (product of rows), not degree (sum of columns)."
          },
          {
            "id": "q16",
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Scalar vs Aggregate Functions",
            "question": "Differentiate between **Single-Row (Scalar) Functions** and **Multiple-Row (Aggregate) Functions** in MySQL with one example of each.",
            "hint": "Compare how many rows they operate on and how many outputs they produce.",
            "rubric": "1 mark for clear difference (1 output per row vs 1 output per group/table); 1 mark for one valid example of each.",
            "modelAnswer": "**Single-Row (Scalar) Functions:**\n- Operate on a single value/row at a time and return **one result per row**.\n- Can be used in `SELECT`, `WHERE`, and `ORDER BY` clauses.\n- Example: `UCASE('india')` -> `'INDIA'`, `ROUND(12.67, 1)` -> `12.7`.\n\n**Multiple-Row (Aggregate) Functions:**\n- Operate on a set/group of rows and return **a single summary value** per group (or whole table).\n- Used with `SELECT` and `HAVING` (not directly in `WHERE`).\n- Example: `SUM(Salary)`, `AVG(Marks)`, `COUNT(*)`."
          },
          {
            "id": "q17",
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Text Functions · TRIM",
            "question": "Explain the difference between `LTRIM()`, `RTRIM()`, and `TRIM()` in MySQL with suitable output examples using the string `'   SQL   '` (3 leading and 3 trailing spaces).",
            "hint": "Track the length of the string after each function removes spaces.",
            "rubric": "0.5 mark for each function explanation and 0.5 mark for accurate length/output comparison.",
            "modelAnswer": "Given `'   SQL   '` (length = 9):\n- `LTRIM('   SQL   ')` removes **leading (left)** spaces only → `'SQL   '` (length = 6).\n- `RTRIM('   SQL   ')` removes **trailing (right)** spaces only → `'   SQL'` (length = 6).\n- `TRIM('   SQL   ')` removes **both leading and trailing** spaces → `'SQL'` (length = 3)."
          },
          {
            "id": "q18",
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Date Functions · Output",
            "question": "Write the output of the following MySQL queries:\n(a) `SELECT YEAR('2026-12-25');`\n(b) `SELECT MONTHNAME('2026-12-25');`\n(c) `SELECT DAY('2026-12-25');`\n(d) `SELECT DATE('2026-12-25 14:30:00');`",
            "hint": "Recall exact return formats of MySQL date extraction functions.",
            "rubric": "0.5 mark for each correct output (4 × 0.5 = 2 marks).",
            "modelAnswer": "(a) `2026`\n(b) `'December'`\n(c) `25`\n(d) `'2026-12-25'`"
          },
          {
            "id": "q19",
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "SQL Queries · STUDENT Table",
            "question": "Consider the table `STUDENT(RollNo, Name, Stream, Marks, DOB)`:\nWrite MySQL queries to:\n(a) Display student names in uppercase along with the number of characters in each name.\n(b) Display the name and birth year of students born in **2009**.\n(c) Display all student records sorted by `Marks` in descending order.",
            "hint": "Use `UCASE()`, `LENGTH()`, `YEAR()`, and `ORDER BY ... DESC`.",
            "rubric": "1 mark for each syntactically valid MySQL query.",
            "modelAnswer": "(a)\n```sql\nSELECT UCASE(Name), LENGTH(Name)\nFROM STUDENT;\n```\n(b)\n```sql\nSELECT Name, YEAR(DOB)\nFROM STUDENT\nWHERE YEAR(DOB) = 2009;\n```\n(c)\n```sql\nSELECT *\nFROM STUDENT\nORDER BY Marks DESC;\n```"
          },
          {
            "id": "q20",
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Output Tracing · Text & Math",
            "question": "Predict the exact output of each of the following MySQL queries:\n```sql\n(a) SELECT MID('EXAMINATION', 4, 5);\n(b) SELECT ROUND(675.43, -1);\n(c) SELECT MOD(100, 7) + POWER(2, 3);\n```",
            "hint": "MySQL strings start at position 1. Negative decimal argument in ROUND rounds left of the decimal point.",
            "rubric": "1 mark for each exact output.",
            "modelAnswer": "(a) `'MINAT'` (Positions in `'EXAMINATION'`: 1=E, 2=X, 3=A, 4=M, 5=I, 6=N, 7=A, 8=T → 5 characters starting at index 4 = `'MINAT'`).\n(b) `680` (Units digit 5 rounds the tens place 7 up to 8).\n(c) `10` (`MOD(100, 7) = 2` since 7×14 = 98; `POWER(2, 3) = 8`; `2 + 8 = 10`)."
          },
          {
            "id": "q21",
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "WHERE vs HAVING",
            "question": "Differentiate between the `WHERE` clause and the `HAVING` clause in MySQL on three points, supporting your answer with a short query using both.",
            "hint": "Think about execution order, aggregate functions, and row vs group filtering.",
            "rubric": "1.5 marks for 3 valid differences; 1.5 marks for a correct combined SQL example.",
            "modelAnswer": "**Differences:**\n1. **Level of filtering:** `WHERE` filters individual rows before grouping; `HAVING` filters groups created by `GROUP BY`.\n2. **Aggregate functions:** `WHERE` cannot directly use aggregate functions (`SUM`, `AVG`, `COUNT`); `HAVING` is designed to use them.\n3. **Dependency:** `WHERE` can be used with `SELECT`, `UPDATE`, `DELETE` without `GROUP BY`; `HAVING` is used with `SELECT` and typically follows `GROUP BY`.\n\n**Example using both:**\n```sql\nSELECT Dept, AVG(Salary)\nFROM EMP\nWHERE Status = 'Active'\nGROUP BY Dept\nHAVING AVG(Salary) > 50000;\n```"
          },
          {
            "id": "q22",
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "SQL Queries · EMPLOYEE Table",
            "question": "Consider the table `EMPLOYEE`:\n```text\nEmpID | EName  | Dept    | Salary | DOJ\n------+--------+---------+--------+------------\n101   | Aarav  | IT      | 65000  | 2021-03-15\n102   | Diya   | HR      | 48000  | 2022-07-10\n103   | Kabir  | IT      | 72000  | 2020-11-05\n104   | Meera  | Sales   | NULL   | 2023-01-20\n105   | Rohan  | HR      | 52000  | 2021-09-12\n106   | Sana   | IT      | 60000  | 2022-04-18\n```\nWrite MySQL queries for the following:\n(a) Display the total salary paid to each department.\n(b) Display department names having more than 1 employee.\n(c) Display the maximum, minimum, and average salary across the company.\n(d) Display the name and month name of joining for employees who joined in 2022.\n(e) Count the number of employees whose salary is not `NULL`.",
            "hint": "Use `GROUP BY Dept`, `HAVING COUNT(*) > 1`, `MAX/MIN/AVG`, `MONTHNAME()`/`YEAR()`, and `COUNT(Salary)`.",
            "rubric": "1 mark for each correct query (5 × 1 = 5 marks).",
            "modelAnswer": "(a)\n```sql\nSELECT Dept, SUM(Salary) AS TotalSalary\nFROM EMPLOYEE\nGROUP BY Dept;\n```\n(b)\n```sql\nSELECT Dept, COUNT(*)\nFROM EMPLOYEE\nGROUP BY Dept\nHAVING COUNT(*) > 1;\n```\n(c)\n```sql\nSELECT MAX(Salary), MIN(Salary), AVG(Salary)\nFROM EMPLOYEE;\n```\n(d)\n```sql\nSELECT EName, MONTHNAME(DOJ)\nFROM EMPLOYEE\nWHERE YEAR(DOJ) = 2022;\n```\n(e)\n```sql\nSELECT COUNT(Salary) FROM EMPLOYEE;\n```"
          },
          {
            "id": "q23",
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "Joins & Relational Algebra",
            "question": "Consider two tables `COURSE` and `ENROL`:\n```text\nCOURSE:                               ENROL:\nCID | CName    | Fee                  RNo | SName | CID\n----+----------+------                ----+-------+-----\nC1  | Python   | 5000                 1   | Ananya| C1\nC2  | SQL      | 4000                 2   | Vikas | C2\nC3  | Pandas   | 6000                 3   | Neha  | C1\n                                      4   | Dev   | C3\n```\nAnswer the following:\n(a) What is the **degree** and **cardinality** of the Cartesian product `COURSE × ENROL`? (1M)\n(b) Write a MySQL query to perform an **Equi-Join** showing `SName`, `CName`, and `Fee` for all enrolled students. (2M)\n(c) Explain how an Equi-Join differs from a Cartesian Product in terms of output rows. (1M)\n(d) Write the output of:\n```sql\nSELECT C.CName, COUNT(E.RNo)\nFROM COURSE C, ENROL E\nWHERE C.CID = E.CID\nGROUP BY C.CName;\n``` (1M)",
            "hint": "Degree = sum of columns; Cardinality = product of rows. Qualify ambiguous column `CID` with table names/aliases.",
            "rubric": "(a) 0.5M degree + 0.5M cardinality; (b) 2M valid equi-join query; (c) 1M valid distinction; (d) 1M exact output.",
            "modelAnswer": "(a) `COURSE` has degree 3, cardinality 3. `ENROL` has degree 3, cardinality 4.\n- **Degree** of `COURSE × ENROL` = 3 + 3 = **6**\n- **Cardinality** of `COURSE × ENROL` = 3 × 4 = **12**\n\n(b)\n```sql\nSELECT E.SName, C.CName, C.Fee\nFROM COURSE C, ENROL E\nWHERE C.CID = E.CID;\n```\n\n(c) A **Cartesian Product** pairs every row of the first table with every row of the second (producing 12 mostly meaningless combinations). An **Equi-Join** adds an equality condition on the common column (`C.CID = E.CID`), returning only the **4 matching rows**.\n\n(d) Output:\n```text\nCName  | COUNT(E.RNo)\n-------+-------------\nPython | 2\nSQL    | 1\nPandas | 1\n```"
          }
        ]
      },
      {
        "id": "ip-ch01-t2",
        "title": "SQL Functions & Joins — Board Standard",
        "level": 2,
        "levelLabel": "Board Standard",
        "durationMins": 75,
        "totalMarks": 40,
        "sourceTag": "Sample Paper 2026-27 Style",
        "questions": [
          {
            "id": "q1",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Math Functions · Negative ROUND",
            "question": "Predict the output of the following MySQL statement:\n```sql\nSELECT ROUND(156.78, -2);\n```",
            "options": [
              "156.78",
              "200",
              "160",
              "100"
            ],
            "answerIndex": 1,
            "rubric": "1 mark for 200 (tens digit 5 rounds hundreds place 1 up to 2)."
          },
          {
            "id": "q2",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Text Functions · Negative MID",
            "question": "What will be the output of:\n```sql\nSELECT MID('INFORMATICS', -4, 3);\n```",
            "options": [
              "TIC",
              "TICS",
              "MAT",
              "ATI"
            ],
            "answerIndex": 0,
            "rubric": "1 mark for 'TIC' (4th char from end is 'T'; 3 chars forward: T-I-C)."
          },
          {
            "id": "q3",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Text Functions · INSTR Miss",
            "question": "What does MySQL return when the substring is NOT found by `INSTR()`?\n```sql\nSELECT INSTR('BOARD EXAM', 'QUIZ');\n```",
            "options": [
              "-1",
              "NULL",
              "Error",
              "0"
            ],
            "answerIndex": 3,
            "rubric": "1 mark for 0 (MySQL INSTR returns 0 when substring is absent)."
          },
          {
            "id": "q4",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Text Functions · SUBSTR",
            "question": "Evaluate:\n```sql\nSELECT SUBSTR('CLASS 12 IP', 7, 2);\n```",
            "options": [
              "'IP'",
              "' 1'",
              "'2 '",
              "'12'"
            ],
            "answerIndex": 3,
            "rubric": "1 mark for '12' (1=C,2=L,3=A,4=S,5=S,6=' ',7='1',8='2')."
          },
          {
            "id": "q5",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Date Functions · DAYNAME",
            "question": "What will be returned by `SELECT DAYNAME('2026-08-15');`? (15 August 2026 is a Saturday.)",
            "options": [
              "6",
              "7",
              "'Saturday'",
              "'Sat'"
            ],
            "answerIndex": 2,
            "rubric": "1 mark for 'Saturday' (DAYNAME returns full weekday name)."
          },
          {
            "id": "q6",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Aggregate Functions · AVG with NULL",
            "question": "A column `Score` in table `MATCHES` contains the values `(10, NULL, 20, 30)`. What will `SELECT AVG(Score) FROM MATCHES;` return?",
            "options": [
              "20",
              "15",
              "17.5",
              "NULL"
            ],
            "answerIndex": 0,
            "rubric": "1 mark for 20: AVG ignores NULL in both sum and count, so (10+20+30)/3 = 20."
          },
          {
            "id": "q7",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Aggregate · DISTINCT",
            "question": "A column `City` has values `('Delhi', 'Mumbai', 'Delhi', NULL, 'Pune', 'Mumbai')`. What is the output of `SELECT COUNT(DISTINCT City) FROM EMP;`?",
            "options": [
              "6",
              "5",
              "3",
              "4"
            ],
            "answerIndex": 2,
            "rubric": "1 mark for 3: unique non-NULL values are Delhi, Mumbai, Pune."
          },
          {
            "id": "q8",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Math Functions · MOD zero",
            "question": "What is the output of `SELECT MOD(15, 0);` in MySQL?",
            "options": [
              "0",
              "NULL",
              "15",
              "Syntax Error"
            ],
            "answerIndex": 1,
            "rubric": "1 mark for NULL (division/modulo by zero returns NULL in MySQL)."
          },
          {
            "id": "q9",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Text Functions · Nested",
            "question": "Find the output of:\n```sql\nSELECT LENGTH(TRIM('  Python  '));\n```",
            "options": [
              "10",
              "6",
              "8",
              "7"
            ],
            "answerIndex": 1,
            "rubric": "1 mark for 6 (TRIM removes both leading and trailing spaces leaving 'Python')."
          },
          {
            "id": "q10",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "GROUP BY Rule",
            "question": "Which of the following queries will raise an error in MySQL strict mode (`ONLY_FULL_GROUP_BY`)?",
            "options": [
              "SELECT EName, Dept, SUM(Salary) FROM EMP GROUP BY Dept;",
              "SELECT Dept, MAX(Salary) FROM EMP GROUP BY Dept;",
              "SELECT Dept, COUNT(*) FROM EMP GROUP BY Dept;",
              "SELECT COUNT(*), AVG(Salary) FROM EMP;"
            ],
            "answerIndex": 0,
            "rubric": "1 mark for A: EName is neither aggregated nor listed in GROUP BY."
          },
          {
            "id": "q11",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Joins · Natural Join",
            "question": "In a `NATURAL JOIN` between two tables sharing one common column `DeptID`, how many times does `DeptID` appear in the resulting table?",
            "options": [
              "0 times",
              "1 time",
              "2 times",
              "Depends on row count"
            ],
            "answerIndex": 1,
            "rubric": "1 mark for 1 time (unlike Equi-Join with SELECT *, NATURAL JOIN merges the common column)."
          },
          {
            "id": "q12",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Math Functions · Negative MOD",
            "question": "What is the result of `SELECT MOD(-17, 5);` in MySQL?",
            "options": [
              "-2",
              "2",
              "3",
              "-3"
            ],
            "answerIndex": 0,
            "rubric": "1 mark for -2 (in MySQL, MOD retains the sign of the dividend)."
          },
          {
            "id": "q13",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "SQL Pattern · Clause Order",
            "question": "Which is the correct syntactic order of clauses in a MySQL `SELECT` statement?",
            "options": [
              "SELECT → GROUP BY → WHERE → HAVING → ORDER BY",
              "SELECT → WHERE → HAVING → GROUP BY → ORDER BY",
              "SELECT → WHERE → GROUP BY → HAVING → ORDER BY",
              "SELECT → ORDER BY → WHERE → GROUP BY → HAVING"
            ],
            "answerIndex": 2,
            "rubric": "1 mark for C: SELECT, FROM, WHERE, GROUP BY, HAVING, ORDER BY."
          },
          {
            "id": "q14",
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Assertion-Reason · COUNT",
            "question": "**Assertion (A):** For a table with 10 rows where 2 rows have `NULL` in `Bonus`, `COUNT(*)` returns 10 while `COUNT(Bonus)` returns 8.\n**Reason (R):** `COUNT(*)` counts total tuples whereas `COUNT(column_name)` ignores `NULL` values.",
            "options": [
              "Both A and R are true and R is the correct explanation of A.",
              "Both A and R are true but R is not the correct explanation of A.",
              "A is true but R is false.",
              "A is false but R is true."
            ],
            "answerIndex": 0,
            "rubric": "1 mark for A: Both A and R are true and R accurately explains A."
          },
          {
            "id": "q15",
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Assertion-Reason · HAVING without GROUP BY",
            "question": "**Assertion (A):** In MySQL, `SELECT * FROM EMP WHERE AVG(Salary) > 50000;` is invalid.\n**Reason (R):** Aggregate functions cannot be used in the `WHERE` clause.",
            "options": [
              "Both A and R are true and R is the correct explanation of A.",
              "Both A and R are true but R is not the correct explanation of A.",
              "A is true but R is false.",
              "A is false but R is true."
            ],
            "answerIndex": 0,
            "rubric": "1 mark for A: Both are true and R is the exact reason A is invalid."
          },
          {
            "id": "q16",
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Debugging SQL Query",
            "question": "A student wrote the following query to list subjects whose average score exceeds 75, sorted by average score descending, but it gives errors. Rewrite the corrected query and underline/list the two errors fixed.\n```sql\nSELECT Subject, AVG(Marks)\nFROM RESULT\nWHERE AVG(Marks) > 75\nSORT BY AVG(Marks) DESC\nGROUP BY Subject;\n```",
            "hint": "Check aggregate filtering clause and placement of sorting clause.",
            "rubric": "1 mark for corrected query; 0.5 mark for each identified error (at least 2 of: WHERE→HAVING, SORT BY→ORDER BY, ORDER BY placed after GROUP BY).",
            "modelAnswer": "**Errors fixed:**\n1. `WHERE AVG(Marks) > 75` is invalid because aggregate functions cannot be used in `WHERE`; replaced with `HAVING`.\n2. `SORT BY` is not a valid MySQL keyword; replaced with `ORDER BY`.\n3. `ORDER BY` must appear **after** `GROUP BY` and `HAVING`.\n\n**Corrected query:**\n```sql\nSELECT Subject, AVG(Marks)\nFROM RESULT\nGROUP BY Subject\nHAVING AVG(Marks) > 75\nORDER BY AVG(Marks) DESC;\n```"
          },
          {
            "id": "q17",
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Text Functions · Email Extraction",
            "question": "A table `USERS` stores email IDs in column `Email` (e.g., `'rohan@cbse.in'`). Write a MySQL query to display:\n(a) the username part before `'@'` using `LEFT()` and `INSTR()`, and\n(b) the position of `'@'` in each email.",
            "hint": "Subtract 1 from `INSTR(Email, '@')` to exclude the `'@'` character.",
            "rubric": "1 mark for correct username extraction; 1 mark for INSTR position.",
            "modelAnswer": "```sql\nSELECT\n  LEFT(Email, INSTR(Email, '@') - 1) AS Username,\n  INSTR(Email, '@') AS AtPosition\nFROM USERS;\n```\nFor `'rohan@cbse.in'`, `INSTR` returns `6`, so `LEFT(..., 5)` returns `'rohan'`."
          },
          {
            "id": "q18",
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Joins · Equi vs Natural",
            "question": "Distinguish between **Equi-Join** and **Natural Join** in MySQL with respect to (i) join condition syntax and (ii) duplicate common columns.",
            "hint": "Does NATURAL JOIN require a WHERE condition?",
            "rubric": "1 mark for condition syntax difference; 1 mark for duplicate column difference.",
            "modelAnswer": "1. **Join Condition:**\n   - **Equi-Join** explicitly specifies the equality condition using `WHERE` (or `ON`), e.g. `FROM A, B WHERE A.ID = B.ID`.\n   - **Natural Join** automatically joins tables on all identically named columns without needing a `WHERE` condition (`FROM A NATURAL JOIN B`).\n2. **Duplicate Columns:**\n   - **Equi-Join** keeps the common column from **both** tables when using `SELECT *`.\n   - **Natural Join** eliminates the duplicate column so it appears only **once** in the output."
          },
          {
            "id": "q19",
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Output Tracing · String Pipeline",
            "question": "Find the output of the following MySQL queries:\n```sql\n(a) SELECT LCASE(MID('DataScience', 5, 3));\n(b) SELECT CONCAT(LEFT('Board', 2), RIGHT('2027', 2));\n(c) SELECT ROUND(POWER(1.5, 2), 1);\n```",
            "hint": "Compute inner function first, then outer function. Note `1.5^2 = 2.25`.",
            "rubric": "1 mark for each exact output.",
            "modelAnswer": "(a) `'sci'` (`MID('DataScience', 5, 3)` → `'Sci'`; `LCASE('Sci')` → `'sci'`).\n(b) `'Bo27'` (`LEFT('Board', 2)` → `'Bo'`; `RIGHT('2027', 2)` → `'27'`).\n(c) `2.3` (`POWER(1.5, 2) = 2.25`; in MySQL IEEE-754/standard rounding for exact 2.25 rounds to `2.3` — Note: double check float precision: 1.5 is exact in binary `3/2`, so `2.25` is exact in binary, `ROUND(2.25, 1)` gives `2.3` in MySQL!)."
          },
          {
            "id": "q20",
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Aggregate & Grouping Output",
            "question": "Consider the table `SALES`:\n```text\nSID | Region | Amount\n----+--------+-------\n1   | North  | 1000\n2   | South  | 2000\n3   | North  | NULL\n4   | South  | 1000\n5   | East   | 1500\n```\nWrite the output of each query:\n```sql\n(a) SELECT COUNT(*), COUNT(Amount), AVG(Amount) FROM SALES;\n(b) SELECT Region, SUM(Amount) FROM SALES GROUP BY Region HAVING SUM(Amount) >= 1500;\n(c) SELECT COUNT(DISTINCT Region) FROM SALES;\n```",
            "hint": "Carefully ignore NULL in `COUNT(Amount)` and `AVG(Amount)`.",
            "rubric": "1 mark for each query's exact output.",
            "modelAnswer": "(a) `5 | 4 | 1375.0000` (Sum = 1000+2000+1000+1500 = 5500; non-NULL count = 4; 5500/4 = 1375).\n(b)\n```text\nRegion | SUM(Amount)\n-------+------------\nSouth  | 3000\nEast   | 1500\n```\n(North has SUM = 1000, excluded by HAVING >= 1500.)\n(c) `3` (North, South, East)."
          },
          {
            "id": "q21",
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "SQL Queries · Date Functions",
            "question": "Given `EVENTS(EventID, EName, EDate, Budget)`, write MySQL queries to:\n(a) Display events happening in the month of **December**.\n(b) Display event name and weekday name (`Monday`, `Tuesday`, etc.) for all events held in **2027**.\n(c) Display events whose `EDate` is today's date.",
            "hint": "Use `MONTH()`, `MONTHNAME()`, `DAYNAME()`, `YEAR()`, and `DATE(NOW())`.",
            "rubric": "1 mark for each correct query.",
            "modelAnswer": "(a)\n```sql\nSELECT * FROM EVENTS\nWHERE MONTH(EDate) = 12;\n```\n(or `WHERE MONTHNAME(EDate) = 'December';`)\n\n(b)\n```sql\nSELECT EName, DAYNAME(EDate)\nFROM EVENTS\nWHERE YEAR(EDate) = 2027;\n```\n\n(c)\n```sql\nSELECT * FROM EVENTS\nWHERE EDate = DATE(NOW());\n```"
          },
          {
            "id": "q22",
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "Case Study · Library DB",
            "question": "Consider the table `BOOKS`:\n```text\nBookID | Title              | Author      | Genre   | Price | PubDate\n-------+--------------------+-------------+---------+-------+-----------\nB101   | Python Basics      | S. Verma    | CS      | 450   | 2023-05-12\nB102   | Mastering SQL      | R. Nair     | CS      | 550   | 2024-01-20\nB103   | World History      | A. Rao      | History | 320   | 2022-11-08\nB104   | Data Viz Guide     | S. Verma    | CS      | 600   | 2024-06-15\nB105   | Indian Economy     | M. Das      | Econ    | 400   | 2023-08-30\nB106   | Modern Economics   | M. Das      | Econ    | NULL  | 2024-03-10\n```\nWrite MySQL queries to:\n(a) Display genre-wise average price, excluding books without a price.\n(b) Display authors who have written more than 1 book along with their book count.\n(c) Display the first 6 characters of each book title in uppercase for books priced above 400.\n(d) Display book title and price rounded to the nearest hundred (`ROUND` with `-2`).\n(e) Display all books published in 2024, sorted by `Price` ascending.",
            "hint": "Note `AVG()` automatically ignores NULL, or you can also add `WHERE Price IS NOT NULL`.",
            "rubric": "1 mark for each correct query (5 × 1 = 5 marks).",
            "modelAnswer": "(a)\n```sql\nSELECT Genre, AVG(Price) AS AvgPrice\nFROM BOOKS\nGROUP BY Genre;\n```\n(b)\n```sql\nSELECT Author, COUNT(*) AS BookCount\nFROM BOOKS\nGROUP BY Author\nHAVING COUNT(*) > 1;\n```\n(c)\n```sql\nSELECT UCASE(LEFT(Title, 6))\nFROM BOOKS\nWHERE Price > 400;\n```\n(d)\n```sql\nSELECT Title, ROUND(Price, -2) AS RoundedPrice\nFROM BOOKS;\n```\n(e)\n```sql\nSELECT * FROM BOOKS\nWHERE YEAR(PubDate) = 2024\nORDER BY Price ASC;\n```"
          },
          {
            "id": "q23",
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "Case Study · Multi-Table Hospital Join",
            "question": "Consider the two tables `DOCTOR` and `PATIENT`:\n```text\nDOCTOR:                               PATIENT:\nDocID | DName     | Dept              PatID | PName  | DocID | Fees\n------+-----------+----------         ------+--------+-------+-----\nD1    | Dr. Sen   | Cardio            P1    | Rahul  | D1    | 1500\nD2    | Dr. Iyer  | Neuro             P2    | Priya  | D2    | 2000\nD3    | Dr. Khan  | Cardio            P3    | Amit   | D1    | 1500\n                                      P4    | Sneha  | D3    | 1800\n```\nWrite MySQL queries (a)–(c) and outputs (d)–(e):\n(a) Display patient name, doctor name, and department for all patients using an Equi-Join.\n(b) Display total fees collected per department.\n(c) Display names of patients treated by `'Cardio'` doctors.\n(d) State the degree and cardinality of `DOCTOR NATURAL JOIN PATIENT`.\n(e) Write the output of:\n```sql\nSELECT D.Dept, COUNT(P.PatID)\nFROM DOCTOR D, PATIENT P\nWHERE D.DocID = P.DocID\nGROUP BY D.Dept\nHAVING COUNT(P.PatID) > 1;\n```",
            "hint": "Qualify `DocID` with alias in joins; count unique columns in NATURAL JOIN.",
            "rubric": "1 mark for each subpart (5 × 1 = 5 marks).",
            "modelAnswer": "(a)\n```sql\nSELECT P.PName, D.DName, D.Dept\nFROM DOCTOR D, PATIENT P\nWHERE D.DocID = P.DocID;\n```\n(b)\n```sql\nSELECT D.Dept, SUM(P.Fees) AS TotalFees\nFROM DOCTOR D, PATIENT P\nWHERE D.DocID = P.DocID\nGROUP BY D.Dept;\n```\n(c)\n```sql\nSELECT P.PName\nFROM DOCTOR D, PATIENT P\nWHERE D.DocID = P.DocID AND D.Dept = 'Cardio';\n```\n(d) Common column `DocID` merges once:\n- **Degree** = (3 + 4) − 1 = **6** (`DocID, DName, Dept, PatID, PName, Fees`)\n- **Cardinality** = **4** (all 4 patients match a doctor).\n\n(e) Output:\n```text\nDept   | COUNT(P.PatID)\n-------+---------------\nCardio | 2\n```"
          }
        ]
      },
      {
        "id": "ip-ch01-t3",
        "title": "SQL HOTS & Output Tracing — Mastery",
        "level": 3,
        "levelLabel": "Mastery / Tough",
        "durationMins": 90,
        "totalMarks": 40,
        "sourceTag": "HOTS, Query/Output Tracing (2026-27)",
        "questions": [
          {
            "id": "q1",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "HOTS · ROUND Edge Case",
            "question": "Predict the exact output of:\n```sql\nSELECT ROUND(99.5, -1) + ROUND(4.49, 0);\n```",
            "options": [
              "103",
              "105",
              "94",
              "104"
            ],
            "answerIndex": 3,
            "rubric": "1 mark for 104: ROUND(99.5, -1) = 100 and ROUND(4.49, 0) = 4, sum = 104."
          },
          {
            "id": "q2",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "HOTS · Nested MID & INSTR",
            "question": "What will be returned by:\n```sql\nSELECT MID('A-123-XYZ', INSTR('A-123-XYZ', '-') + 1, 3);\n```",
            "options": [
              "'-12'",
              "'23-'",
              "'XYZ'",
              "'123'"
            ],
            "answerIndex": 3,
            "rubric": "1 mark for '123' (first '-' is at position 2; 2+1 = 3; 3 chars from index 3 = '123')."
          },
          {
            "id": "q3",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "HOTS · Case Insensitivity of INSTR",
            "question": "Under MySQL's default case-insensitive collation, what does this query return?\n```sql\nSELECT INSTR('Informatics Practices', 'MAT');\n```",
            "options": [
              "0",
              "6",
              "5",
              "7"
            ],
            "answerIndex": 1,
            "rubric": "1 mark for 6 (I=1,n=2,f=3,o=4,r=5,m=6,a=7,t=8)."
          },
          {
            "id": "q4",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "HOTS · COUNT vs SUM with All NULLs",
            "question": "If ALL 5 rows of table `BONUS` have `NULL` in column `Amt`, what does `SELECT COUNT(Amt), SUM(Amt) FROM BONUS;` return?",
            "options": [
              "0, 0",
              "5, NULL",
              "0, NULL",
              "NULL, NULL"
            ],
            "answerIndex": 2,
            "rubric": "1 mark for (0, NULL): COUNT returns 0 when no non-NULL rows exist; SUM/AVG/MIN/MAX return NULL."
          },
          {
            "id": "q5",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "HOTS · MOD with POWER",
            "question": "What is the output of:\n```sql\nSELECT MOD(POWER(2, 5), 6);\n```",
            "options": [
              "0",
              "2",
              "4",
              "1"
            ],
            "answerIndex": 1,
            "rubric": "1 mark for 2 (POWER(2,5) = 32; MOD(32, 6) = 2)."
          },
          {
            "id": "q6",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "HOTS · RIGHT length > string",
            "question": "What does `SELECT RIGHT('IP', 10);` return in MySQL?",
            "options": [
              "Error",
              "'IP        '",
              "NULL",
              "'IP'"
            ],
            "answerIndex": 3,
            "rubric": "1 mark for 'IP' (when n exceeds string length, RIGHT/LEFT return the full string without padding)."
          },
          {
            "id": "q7",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "HOTS · MID zero position",
            "question": "What is the output of `SELECT MID('PYTHON', 0, 3);` in MySQL?",
            "options": [
              "'PYT'",
              "Error",
              "NULL",
              "'' (empty string)"
            ],
            "answerIndex": 3,
            "rubric": "1 mark for empty string '' (MySQL MID/SUBSTR is 1-based; position 0 always returns empty string '')."
          },
          {
            "id": "q8",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "HOTS · NULL in WHERE",
            "question": "Which query correctly retrieves employees whose `Commission` is missing (`NULL`)?",
            "options": [
              "SELECT * FROM EMP WHERE Commission = NULL;",
              "SELECT * FROM EMP WHERE Commission IS NULL;",
              "SELECT * FROM EMP WHERE Commission == NULL;",
              "SELECT * FROM EMP WHERE Commission = 'NULL';"
            ],
            "answerIndex": 1,
            "rubric": "1 mark for B: NULL comparisons require IS NULL / IS NOT NULL."
          },
          {
            "id": "q9",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "HOTS · Multiple Columns GROUP BY",
            "question": "Table `MARKS` has 12 rows spanning 3 sections (`A, B, C`) and 2 genders (`M, F`), with every combination present. How many rows are returned by `SELECT Section, Gender, AVG(Score) FROM MARKS GROUP BY Section, Gender;`?",
            "options": [
              "3",
              "6",
              "2",
              "12"
            ],
            "answerIndex": 1,
            "rubric": "1 mark for 6 (3 sections × 2 genders = 6 unique group combinations)."
          },
          {
            "id": "q10",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "HOTS · Date Arithmetic Function",
            "question": "What is returned by:\n```sql\nSELECT MONTH('2027-01-31') + DAY('2027-01-31');\n```",
            "options": [
              "31",
              "'0131'",
              "2059",
              "32"
            ],
            "answerIndex": 3,
            "rubric": "1 mark for 32 (MONTH = 1, DAY = 31; 1 + 31 = 32)."
          },
          {
            "id": "q11",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "HOTS · Aggregate on Empty Set",
            "question": "A table `ORDERS` has 5 rows, none of which have `Status = 'Cancelled'`. What does `SELECT COUNT(*), MAX(Amt) FROM ORDERS WHERE Status = 'Cancelled';` return?",
            "options": [
              "No rows returned",
              "0, 0",
              "0, NULL",
              "NULL, NULL"
            ],
            "answerIndex": 2,
            "rubric": "1 mark for (0, NULL): aggregate query without GROUP BY always returns 1 row."
          },
          {
            "id": "q12",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "HOTS · LENGTH after RTRIM vs LTRIM",
            "question": "What is the output of:\n```sql\nSELECT LENGTH(LTRIM('  AB  ')) - LENGTH(RTRIM('  AB  '));\n```",
            "options": [
              "2",
              "-2",
              "4",
              "0"
            ],
            "answerIndex": 3,
            "rubric": "1 mark for 0: LTRIM gives 'AB  ' (len 4), RTRIM gives '  AB' (len 4), difference = 0."
          },
          {
            "id": "q13",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "HOTS · Equi-Join Row Count",
            "question": "Table `A(id)` has values `(1, 1, 2)` and table `B(id)` has values `(1, 2, 2, 3)`. How many rows does `SELECT * FROM A, B WHERE A.id = B.id;` return?",
            "options": [
              "2",
              "4",
              "3",
              "12"
            ],
            "answerIndex": 1,
            "rubric": "1 mark for 4: two 1s in A match one 1 in B (2×1=2) plus one 2 in A matches two 2s in B (1×2=2); total = 4."
          },
          {
            "id": "q14",
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Assertion-Reason · SUM vs AVG",
            "question": "**Assertion (A):** In SQL, `SUM(x) / COUNT(*)` and `AVG(x)` always return the exact same value.\n**Reason (R):** `COUNT(*)` counts rows including those where `x` is `NULL`, whereas `AVG(x)` divides only by the number of non-`NULL` values of `x`.",
            "options": [
              "Both A and R are true and R is the correct explanation of A.",
              "Both A and R are true but R is not the correct explanation of A.",
              "A is true but R is false.",
              "A is false but R is true."
            ],
            "answerIndex": 3,
            "rubric": "1 mark for D: A is false (they differ whenever x has NULLs), R is true."
          },
          {
            "id": "q15",
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Assertion-Reason · GROUP BY vs HAVING",
            "question": "**Assertion (A):** A `HAVING` clause can reference a non-aggregated column only if that column appears in the `GROUP BY` clause (under strict mode).\n**Reason (R):** `HAVING` filters groups after aggregation, so ungrouped non-aggregated columns do not have a single defined value per group.",
            "options": [
              "Both A and R are true and R is the correct explanation of A.",
              "Both A and R are true but R is not the correct explanation of A.",
              "A is true but R is false.",
              "A is false but R is true."
            ],
            "answerIndex": 0,
            "rubric": "1 mark for A: Both A and R are true and R correctly explains A."
          },
          {
            "id": "q16",
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "HOTS · Negative ROUND Analysis",
            "question": "Predict the exact output of the four MySQL expressions below:\n```sql\n(a) SELECT ROUND(249.5, -1);\n(b) SELECT ROUND(249.5, -2);\n(c) SELECT ROUND(250, -2);\n(d) SELECT ROUND(250, -3);\n```",
            "hint": "Look at the digit immediately to the right of the rounding position.",
            "rubric": "0.5 mark for each exact output.",
            "modelAnswer": "(a) `250` (units digit 9 >= 5 rounds tens 4 → 5).\n(b) `200` (tens digit 4 < 5 keeps hundreds at 2).\n(c) `300` (tens digit 5 >= 5 rounds hundreds 2 → 3).\n(d) `0` (hundreds digit 2 < 5 rounds thousands place to 0)."
          },
          {
            "id": "q17",
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "HOTS · Dynamic Code Parsing",
            "question": "A table `ITEMS` has `Code` formatted as `'CAT-2027-045'` (variable category length before the first hyphen). Write a single MySQL `SELECT` expression using `LEFT`, `RIGHT`, `MID`, and `INSTR` to extract:\n1. the category prefix (before first `'-'`), and\n2. the 3-digit serial number at the end.",
            "hint": "Use `INSTR(Code, '-') - 1` for category and `RIGHT(Code, 3)` for serial.",
            "rubric": "1 mark for category expression; 1 mark for serial expression.",
            "modelAnswer": "```sql\nSELECT\n  LEFT(Code, INSTR(Code, '-') - 1) AS Category,\n  RIGHT(Code, 3) AS SerialNo\nFROM ITEMS;\n```\nFor `'CAT-2027-045'`, `Category = 'CAT'` and `SerialNo = '045'`."
          },
          {
            "id": "q18",
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "HOTS · Difference in Joins with NULL",
            "question": "If table `EMP(EID, DeptID)` has row `(10, NULL)` and table `DEPT(DeptID, DName)` has row `(NULL, 'Temp')`, will `(10, NULL)` match `(NULL, 'Temp')` in an Equi-Join `WHERE EMP.DeptID = DEPT.DeptID`? Explain why.",
            "hint": "Think about SQL three-valued logic (`NULL = NULL`).",
            "rubric": "1 mark for stating 'No, it will NOT match'; 1 mark for explaining `NULL = NULL` evaluates to `UNKNOWN`, not `TRUE`.",
            "modelAnswer": "**No**, the two rows will **not** match in an Equi-Join.\n\n**Reason:** In SQL, `NULL` represents an unknown/missing value, not a concrete value. The comparison `NULL = NULL` evaluates to `UNKNOWN` (not `TRUE`), so the `WHERE EMP.DeptID = DEPT.DeptID` condition filters out that pair."
          },
          {
            "id": "q19",
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "HOTS · Output Prediction",
            "question": "Given table `STAFF`:\n```text\nID | Name   | Dept | Salary | Bonus\n---+--------+------+--------+------\n1  | Kunal  | IT   | 60000  | 5000\n2  | Ritu   | HR   | 45000  | NULL\n3  | Aman   | IT   | 50000  | 3000\n4  | Neha   | HR   | 55000  | 4000\n5  | Priya  | IT   | 70000  | NULL\n```\nPredict the EXACT output of:\n```sql\n(a) SELECT SUM(Salary) + SUM(Bonus) FROM STAFF WHERE Dept = 'IT';\n(b) SELECT Dept, ROUND(AVG(Bonus), 0) FROM STAFF GROUP BY Dept;\n(c) SELECT COUNT(Bonus), COUNT(*) FROM STAFF WHERE Bonus IS NULL;\n```",
            "hint": "Trace NULL exclusion separately for each aggregate function.",
            "rubric": "1 mark for each exact output.",
            "modelAnswer": "(a) `188000`\n- IT salaries: 60000 + 50000 + 70000 = `180000`\n- IT bonuses: 5000 + 3000 = `8000` (NULL ignored)\n- Total = `188000`\n\n(b)\n```text\nDept | ROUND(AVG(Bonus), 0)\n-----+---------------------\nIT   | 4000\nHR   | 4000\n```\n(IT avg: (5000+3000)/2 = 4000; HR avg: 4000/1 = 4000.)\n\n(c) `0 | 2` (2 rows match `Bonus IS NULL`; `COUNT(Bonus)` counts non-NULL values among them = 0; `COUNT(*)` counts matched rows = 2)."
          },
          {
            "id": "q20",
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "HOTS · Tricky Query Writing",
            "question": "Write MySQL queries on `STAFF(ID, Name, Dept, Salary, DOJ)` to:\n(a) Display the name and total annual CTC (`Salary * 12`) rounded to the nearest thousand for employees earning more than `45000`.\n(b) Display departments whose **average salary is between 50000 and 65000** (inclusive) and that have at least **2 employees**.\n(c) Display names of employees whose second letter is `'a'` (using `MID`, without `LIKE`).",
            "hint": "Use `BETWEEN ... AND ...` in `HAVING` and `MID(Name, 2, 1) = 'a'`.",
            "rubric": "1 mark for each valid query.",
            "modelAnswer": "(a)\n```sql\nSELECT Name, ROUND(Salary * 12, -3) AS AnnualCTC\nFROM STAFF\nWHERE Salary > 45000;\n```\n(b)\n```sql\nSELECT Dept, AVG(Salary)\nFROM STAFF\nGROUP BY Dept\nHAVING AVG(Salary) BETWEEN 50000 AND 65000 AND COUNT(*) >= 2;\n```\n(c)\n```sql\nSELECT Name\nFROM STAFF\nWHERE MID(Name, 2, 1) = 'a';\n```"
          },
          {
            "id": "q21",
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "HOTS · Complex Expression Debugging",
            "question": "Identify the exact output or error reason for each statement:\n```sql\n(a) SELECT Dept FROM EMP WHERE COUNT(*) > 2 GROUP BY Dept;\n(b) SELECT LEFT(RIGHT('INFORMATICS', 6), 3);\n(c) SELECT MOD(13.5, 4);\n```",
            "hint": "Check `RIGHT` first, then `LEFT`. MySQL `MOD` supports decimal operands!",
            "rubric": "1 mark for each correct answer/explanation.",
            "modelAnswer": "(a) **Error** (`Invalid use of group function`): aggregate function `COUNT(*)` cannot appear in the `WHERE` clause; it belongs in `HAVING COUNT(*) > 2` after `GROUP BY Dept`.\n(b) `'MAT'` (`RIGHT('INFORMATICS', 6)` = `'MATICS'`; `LEFT('MATICS', 3)` = `'MAT'`).\n(c) `1.5` (MySQL `MOD` works on floating/decimal numbers: `13.5 = 4 × 3 + 1.5`)."
          },
          {
            "id": "q22",
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "HOTS · E-Commerce Multi-Table Analytics",
            "question": "Consider three-column tables in an e-commerce database:\n- `CUSTOMERS(CustID, CName, City)`\n- `ORDERS(OrderID, CustID, ProdID, Qty, OrderDate)`\n- `PRODUCTS(ProdID, PName, Category, UnitPrice)`\n\nWrite MySQL queries for the following:\n(a) Display `CName`, `PName`, `Qty`, and total line value (`Qty * UnitPrice`) for all orders.\n(b) Display total revenue (`SUM(Qty * UnitPrice)`) generated by each `Category`, showing only categories earning more than `10000`.\n(c) Display customer names and order count for customers who placed at least 2 orders in **2026**.\n(d) Display products sold in the month of **February** in **any** year along with weekday name (`DAYNAME`).\n(e) Display the top-priced product per category using `GROUP BY` and `MAX(UnitPrice)`.",
            "hint": "Chain join conditions with `AND` in the `WHERE` clause.",
            "rubric": "1 mark for each accurate query (5 × 1 = 5 marks).",
            "modelAnswer": "(a)\n```sql\nSELECT C.CName, P.PName, O.Qty, (O.Qty * P.UnitPrice) AS LineTotal\nFROM CUSTOMERS C, ORDERS O, PRODUCTS P\nWHERE C.CustID = O.CustID AND O.ProdID = P.ProdID;\n```\n(b)\n```sql\nSELECT P.Category, SUM(O.Qty * P.UnitPrice) AS Revenue\nFROM ORDERS O, PRODUCTS P\nWHERE O.ProdID = P.ProdID\nGROUP BY P.Category\nHAVING SUM(O.Qty * P.UnitPrice) > 10000;\n```\n(c)\n```sql\nSELECT C.CName, COUNT(O.OrderID) AS TotalOrders\nFROM CUSTOMERS C, ORDERS O\nWHERE C.CustID = O.CustID AND YEAR(O.OrderDate) = 2026\nGROUP BY C.CustID, C.CName\nHAVING COUNT(O.OrderID) >= 2;\n```\n(d)\n```sql\nSELECT P.PName, DAYNAME(O.OrderDate) AS DayOfWeek\nFROM ORDERS O, PRODUCTS P\nWHERE O.ProdID = P.ProdID AND MONTH(O.OrderDate) = 2;\n```\n(e)\n```sql\nSELECT Category, MAX(UnitPrice) AS HighestPrice\nFROM PRODUCTS\nGROUP BY Category;\n```"
          },
          {
            "id": "q23",
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "HOTS · Full Output Tracing",
            "question": "Consider table `FLIGHTS`:\n```text\nFCode | Source | Dest  | Fare | DepDate    | Seats\n------+--------+-------+------+------------+------\nAI101 | DEL    | BOM   | 5500 | 2026-10-02 | 120\n6E204 | BOM    | BLR   | 4200 | 2026-10-05 | 150\nAI105 | DEL    | CCU   | 6000 | 2026-11-12 | NULL\nUK301 | DEL    | BOM   | 5800 | 2026-10-15 | 100\n6E208 | BLR    | DEL   | 4800 | 2026-11-20 | 180\n```\nPredict the EXACT output (including column rows & values) of all 5 queries:\n```sql\n(a) SELECT LEFT(FCode, 2) AS Airline, COUNT(*) FROM FLIGHTS GROUP BY LEFT(FCode, 2) ORDER BY COUNT(*) DESC, Airline ASC;\n(b) SELECT Source, SUM(Fare) FROM FLIGHTS WHERE MONTH(DepDate) = 10 GROUP BY Source;\n(c) SELECT AVG(Seats), COUNT(Seats) FROM FLIGHTS WHERE Source = 'DEL';\n(d) SELECT FCode, ROUND(Fare * 1.18, -2) AS FinalFare FROM FLIGHTS WHERE Dest = 'BOM';\n(e) SELECT UCASE(MID(FCode, 3, 3)) FROM FLIGHTS WHERE Fare MOD 1000 = 0;\n```",
            "hint": "Carefully compute: `5500*1.18 = 6490`, `5800*1.18 = 6844`, and `(120+100)/2 = 110`.",
            "rubric": "1 mark for each query's exact output (5 × 1 = 5 marks).",
            "modelAnswer": "(a)\n```text\nAirline | COUNT(*)\n--------+---------\n6E      | 2\nAI      | 2\nUK      | 1\n```\n(Tie between 6E and AI broken alphabetically: 6E < AI.)\n\n(b)\n```text\nSource | SUM(Fare)\n-------+----------\nDEL    | 11300\nBOM    | 4200\n```\n(Oct flights: AI101=5500, 6E204=4200, UK301=5800.)\n\n(c)\n```text\nAVG(Seats) | COUNT(Seats)\n-----------+-------------\n110.0000   | 2\n```\n(DEL flights have Seats: 120, NULL, 100 → sum 220 / 2 = 110.)\n\n(d)\n```text\nFCode | FinalFare\n------+----------\nAI101 | 6500\nUK301 | 6800\n```\n(`5500×1.18 = 6490 → 6500`; `5800×1.18 = 6844 → 6800`.)\n\n(e)\n```text\nUCASE(MID(FCode, 3, 3))\n-----------------------\n105\n```\n(Only `6000 MOD 1000 = 0` matches: flight `AI105` → `'105'`.)"
          }
        ]
      }
    ]
  },
  {
    "id": "ip-ch02",
    "number": 2,
    "title": "Data Handling Using Pandas – I",
    "unit": "Unit 1: Data Handling & Viz",
    "book": "NCERT IP Class 12",
    "weightage": 11,
    "keyTopics": [
      "Series creation (ndarray, dict, scalar), attributes, indexing & slicing",
      "Mathematical operations on Series (vectorized & aligned by index, add/sub/mul/div)",
      "DataFrame creation (dict of lists/Series, list of dicts), attributes & operations",
      "Row/Column selection (loc, iloc), Boolean indexing, adding/deleting/renaming",
      "head(), tail() and Importing/Exporting CSV files (read_csv, to_csv)"
    ],
    "deletedTopics": "No chapter-level deletion for 2026-27. Advanced Panel objects, MultiIndex, and binary/SQL I/O connectors beyond CSV (`read_csv`/`to_csv`) are excluded from Class 12 IP (065) theory syllabus.",
    "tests": [
      {
        "id": "ip-ch02-t1",
        "title": "Pandas Series & DataFrame — Foundation",
        "level": 1,
        "levelLabel": "Foundation",
        "durationMins": 60,
        "totalMarks": 40,
        "sourceTag": "NCERT Direct & Core (2026-27)",
        "questions": [
          {
            "id": "q1",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Pandas Basics · Dimensions",
            "question": "What are the dimensions of a Pandas `Series` and a Pandas `DataFrame`, respectively?",
            "options": [
              "1D and 1D",
              "2D and 3D",
              "2D and 1D",
              "1D and 2D"
            ],
            "answerIndex": 3,
            "rubric": "1 mark for 1D (Series) and 2D (DataFrame)."
          },
          {
            "id": "q2",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Series · Default Index",
            "question": "What is the default index generated when you run `pd.Series([10, 20, 30])`?",
            "options": [
              "1, 2, 3",
              "None",
              "'a', 'b', 'c'",
              "0, 1, 2"
            ],
            "answerIndex": 3,
            "rubric": "1 mark for RangeIndex starting at 0: 0, 1, 2."
          },
          {
            "id": "q3",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Series · Empty Series",
            "question": "Which command creates an empty Pandas `Series`?",
            "options": [
              "pd.Series(0)",
              "pd.emptySeries()",
              "pd.Series(None, dtype=int)",
              "pd.Series()"
            ],
            "answerIndex": 3,
            "rubric": "1 mark for pd.Series()."
          },
          {
            "id": "q4",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Series · Attributes",
            "question": "Which attribute returns the total number of elements (including `NaN`) in a Pandas `Series` `s`?",
            "options": [
              "s.count",
              "s.length",
              "s.shape()",
              "s.size"
            ],
            "answerIndex": 3,
            "rubric": "1 mark for s.size (property, not method)."
          },
          {
            "id": "q5",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Series · Scalar Creation",
            "question": "What is the output of:\n```python\nimport pandas as pd\ns = pd.Series(5, index=['a', 'b', 'c'])\nprint(s['b'])\n```",
            "options": [
              "0",
              "NaN",
              "5",
              "Error"
            ],
            "answerIndex": 2,
            "rubric": "1 mark for 5 (scalar value is broadcast across all index labels)."
          },
          {
            "id": "q6",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "head() Default",
            "question": "How many rows does `df.head()` display when no argument is passed?",
            "options": [
              "3",
              "10",
              "5",
              "All rows"
            ],
            "answerIndex": 2,
            "rubric": "1 mark for 5 (default n=5 for both head() and tail())."
          },
          {
            "id": "q7",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "DataFrame · Attribute shape",
            "question": "If DataFrame `df` has 4 rows and 3 columns, what does `df.shape` return?",
            "options": [
              "(3, 4)",
              "12",
              "(4, 3)",
              "[4, 3]"
            ],
            "answerIndex": 2,
            "rubric": "1 mark for (4, 3) tuple: (rows, columns)."
          },
          {
            "id": "q8",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "DataFrame · Mutability",
            "question": "Which statement correctly describes the mutability of a Pandas `Series`?",
            "options": [
              "Value immutable, size immutable",
              "Value mutable, size immutable",
              "Value immutable, size mutable",
              "Value mutable, size mutable"
            ],
            "answerIndex": 1,
            "rubric": "1 mark for B: Series is value-mutable and size-immutable (whereas DataFrame is both value- and size-mutable)."
          },
          {
            "id": "q9",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "loc vs iloc",
            "question": "Which accessor in Pandas is used for **label-based** indexing of rows and columns in a DataFrame?",
            "options": [
              "iloc",
              "atpos",
              "index",
              "loc"
            ],
            "answerIndex": 3,
            "rubric": "1 mark for loc (iloc is integer position-based)."
          },
          {
            "id": "q10",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "CSV · Read Function",
            "question": "Which Pandas function is used to load data from a CSV file into a DataFrame?",
            "options": [
              "pd.load_csv()",
              "pd.read_csv()",
              "pd.import_csv()",
              "pd.open_csv()"
            ],
            "answerIndex": 1,
            "rubric": "1 mark for pd.read_csv()."
          },
          {
            "id": "q11",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "CSV · Export Function",
            "question": "Which parameter prevents Pandas from writing the row index labels to a CSV file during `df.to_csv()`?",
            "options": [
              "header=False",
              "rows=False",
              "index=False",
              "drop_index=True"
            ],
            "answerIndex": 2,
            "rubric": "1 mark for index=False."
          },
          {
            "id": "q12",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Series · Data Type of Elements",
            "question": "A Pandas `Series` is fundamentally described as:",
            "options": [
              "Heterogeneous 1D array",
              "Homogeneous 3D tensor",
              "Heterogeneous 2D table",
              "Homogeneous 1D labeled array"
            ],
            "answerIndex": 3,
            "rubric": "1 mark for D (though object dtype can hold mixed items, NCERT defines Series as homogeneous 1D labeled array)."
          },
          {
            "id": "q13",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "DataFrame · Axis Deletion",
            "question": "To drop a column named `'Temp'` using `df.drop('Temp', axis=___)`, what value must replace the blank?",
            "options": [
              "0",
              "-1",
              "2",
              "1"
            ],
            "answerIndex": 3,
            "rubric": "1 mark for 1 (axis=0 is rows, axis=1 is columns)."
          },
          {
            "id": "q14",
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Assertion-Reason · NaN",
            "question": "**Assertion (A):** In Pandas, adding two `Series` objects with non-matching index labels produces `NaN` for unmatched labels.\n**Reason (R):** Pandas aligns operands by their index labels before performing element-wise arithmetic.",
            "options": [
              "Both A and R are true and R is the correct explanation of A.",
              "Both A and R are true but R is not the correct explanation of A.",
              "A is true but R is false.",
              "A is false but R is true."
            ],
            "answerIndex": 0,
            "rubric": "1 mark for A: Both true and R correctly explains A."
          },
          {
            "id": "q15",
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Assertion-Reason · Dictionary Keys",
            "question": "**Assertion (A):** When a DataFrame is created from a dictionary of equal-length lists, dictionary keys become row labels.\n**Reason (R):** Dictionary keys map each list to a column in a Pandas DataFrame.",
            "options": [
              "Both A and R are true and R is the correct explanation of A.",
              "Both A and R are true but R is not the correct explanation of A.",
              "A is true but R is false.",
              "A is false but R is true."
            ],
            "answerIndex": 3,
            "rubric": "1 mark for D: A is false (keys become column labels), R is true."
          },
          {
            "id": "q16",
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Series vs DataFrame",
            "question": "State any two key differences between a Pandas `Series` and a Pandas `DataFrame`.",
            "hint": "Compare dimensions, homogeneity, and size mutability.",
            "rubric": "1 mark for each valid point of difference (any 2).",
            "modelAnswer": "1. **Dimensions:** A `Series` is **1-dimensional** (single column of labeled data), whereas a `DataFrame` is **2-dimensional** (tabular structure with rows and columns).\n2. **Data type:** A `Series` is **homogeneous** (all elements share one dtype), whereas a `DataFrame` is **heterogeneous** (different columns can have different dtypes).\n3. **Size mutability:** A `Series` is **size-immutable** (cannot append/drop in place without returning a new object), whereas a `DataFrame` is **size-mutable**."
          },
          {
            "id": "q17",
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Series from Dictionary",
            "question": "Write Python code to create a Pandas `Series` named `capitals` from a dictionary mapping `'India' → 'New Delhi'`, `'Japan' → 'Tokyo'`, and `'France' → 'Paris'`. Then print the index labels and total number of elements.",
            "hint": "Use `capitals.index` and `capitals.size`.",
            "rubric": "1 mark for correct Series creation; 1 mark for printing `.index` and `.size`.",
            "modelAnswer": "```python\nimport pandas as pd\nd = {'India': 'New Delhi', 'Japan': 'Tokyo', 'France': 'Paris'}\ncapitals = pd.Series(d)\nprint(capitals.index)\nprint(capitals.size)\n```\nOutput:\n```text\nIndex(['India', 'Japan', 'France'], dtype='object')\n3\n```"
          },
          {
            "id": "q18",
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "loc vs iloc Difference",
            "question": "Explain two differences between `loc` and `iloc` in a Pandas DataFrame, especially regarding **slicing endpoint inclusivity**.",
            "hint": "Does `df.loc[0:2]` include label 2? Does `df.iloc[0:2]` include position 2?",
            "rubric": "1 mark for label vs integer position; 1 mark for inclusive vs exclusive stop index.",
            "modelAnswer": "1. **Addressing method:** `loc` accesses rows/columns using **labels** (names), while `iloc` uses **0-based integer positions**.\n2. **Slicing endpoint:** In `loc`, the end label is **inclusive** (e.g., `df.loc['a':'c']` returns `'a'`, `'b'`, and `'c'`). In `iloc`, the stop index is **exclusive** (e.g., `df.iloc[0:2]` returns positions `0` and `1` only)."
          },
          {
            "id": "q19",
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Series Output Tracing",
            "question": "Predict the exact output of the following Python code:\n```python\nimport pandas as pd\ns = pd.Series([12, 25, 38, 41, 56], index=['a', 'b', 'c', 'd', 'e'])\nprint(s['b':'d'])\nprint(s[s > 30])\nprint(s.tail(2))\n```",
            "hint": "Label slicing includes both `'b'` and `'d'`. Boolean filtering preserves matching index labels.",
            "rubric": "1 mark for each `print()` output.",
            "modelAnswer": "First `print(s['b':'d'])`:\n```text\nb    25\nc    38\nd    41\ndtype: int64\n```\nSecond `print(s[s > 30])`:\n```text\nc    38\nd    41\ne    56\ndtype: int64\n```\nThird `print(s.tail(2))`:\n```text\nd    41\ne    56\ndtype: int64\n```"
          },
          {
            "id": "q20",
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "DataFrame Creation & Attributes",
            "question": "Write a Python program to create a DataFrame `df` storing 3 students' `Name`, `Age`, and `Marks` using a dictionary of lists, with custom row indices `['S1', 'S2', 'S3']`. Then display:\n(a) its column names (`df.columns`),\n(b) its transpose (`df.T`), and\n(c) its data types (`df.dtypes`).",
            "hint": "Pass `index=['S1', 'S2', 'S3']` to `pd.DataFrame()`.",
            "rubric": "1.5 marks for DataFrame creation with custom index; 0.5 mark for each displayed attribute.",
            "modelAnswer": "```python\nimport pandas as pd\ndata = {\n    'Name': ['Riya', 'Kabir', 'Ansh'],\n    'Age': [17, 18, 17],\n    'Marks': [92, 85, 88]\n}\ndf = pd.DataFrame(data, index=['S1', 'S2', 'S3'])\nprint(df.columns)\nprint(df.T)\nprint(df.dtypes)\n```"
          },
          {
            "id": "q21",
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "CSV Operations",
            "question": "Write Python/Pandas statements to:\n(a) Read `'students.csv'` into DataFrame `df` skipping the first 2 rows.\n(b) Read `'students.csv'` using only the columns `'Name'` and `'Marks'`.\n(c) Export `df` to `'output.csv'` without row indices and using `';'` as delimiter.",
            "hint": "Use `skiprows`, `usecols`, `index=False`, and `sep=';'`.",
            "rubric": "1 mark for each correct Pandas statement.",
            "modelAnswer": "```python\nimport pandas as pd\n\n# (a)\ndf = pd.read_csv('students.csv', skiprows=2)\n\n# (b)\ndf_sub = pd.read_csv('students.csv', usecols=['Name', 'Marks'])\n\n# (c)\ndf.to_csv('output.csv', index=False, sep=';')\n```"
          },
          {
            "id": "q22",
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "DataFrame Manipulation · EMP",
            "question": "Consider the DataFrame `emp`:\n```text\n      Name    Dept  Salary\nE1   Aarav      IT   60000\nE2    Diya      HR   45000\nE3   Rohan      IT   70000\nE4   Meera   Sales   50000\n```\nWrite individual Python statements to:\n(a) Add a new column `'Bonus'` equal to 10% of `'Salary'`. (1M)\n(b) Add a new row `'E5'` with values `['Sana', 'HR', 48000, 4800]`. (1M)\n(c) Update `Diya`'s salary to `52000`. (1M)\n(d) Rename column `'Dept'` to `'Department'` in place. (1M)\n(e) Delete row `'E4'` and return/store the updated DataFrame. (1M)",
            "hint": "Use `emp['Bonus']`, `emp.loc['E5']`, `emp.loc['E2', 'Salary']`, `emp.rename(..., inplace=True)`, and `emp.drop('E4', axis=0)`.",
            "rubric": "1 mark for each accurate statement (5 × 1 = 5 marks).",
            "modelAnswer": "```python\n# (a) Add column Bonus\nemp['Bonus'] = emp['Salary'] * 0.10\n\n# (b) Add row E5\nemp.loc['E5'] = ['Sana', 'HR', 48000, 4800]\n\n# (c) Update Diya's salary\nemp.loc['E2', 'Salary'] = 52000\n\n# (d) Rename column Dept -> Department\nemp.rename(columns={'Dept': 'Department'}, inplace=True)\n\n# (e) Delete row E4\nemp = emp.drop('E4', axis=0)\n```"
          },
          {
            "id": "q23",
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "Series Operations & Alignment",
            "question": "Given two Pandas `Series` objects:\n```python\nimport pandas as pd\ns1 = pd.Series([10, 20, 30], index=['a', 'b', 'c'])\ns2 = pd.Series([5, 15, 25], index=['b', 'c', 'd'])\n```\nPredict the exact output of:\n(a) `print(s1 + s2)` (1.5M)\n(b) `print(s1.add(s2, fill_value=0))` (1.5M)\n(c) `print(s1 * 2)` (1M)\n(d) `print(s1.sub(s2, fill_value=10))` (1M)",
            "hint": "Without `fill_value`, unmatched keys yield `NaN` (float). With `fill_value`, missing entries are substituted before the operation.",
            "rubric": "(a) 1.5M exact float values & NaN; (b) 1.5M exact float values with fill_value=0; (c) 1M int64; (d) 1M exact float values.",
            "modelAnswer": "(a) `s1 + s2`:\n```text\na     NaN\nb    25.0\nc    45.0\nd     NaN\ndtype: float64\n```\n(b) `s1.add(s2, fill_value=0)`:\n```text\na    10.0\nb    25.0\nc    45.0\nd    25.0\ndtype: float64\n```\n(c) `s1 * 2`:\n```text\na    20\nb    40\nc    60\ndtype: int64\n```\n(d) `s1.sub(s2, fill_value=10)`:\n```text\na     0.0\nb    15.0\nc    15.0\nd   -15.0\ndtype: float64\n```\n(For `'a'`: `10 - 10 = 0.0`; for `'d'`: `10 - 25 = -15.0`.)"
          }
        ]
      },
      {
        "id": "ip-ch02-t2",
        "title": "Pandas I — Board Standard",
        "level": 2,
        "levelLabel": "Board Standard",
        "durationMins": 75,
        "totalMarks": 40,
        "sourceTag": "Sample Paper 2026-27 Style",
        "questions": [
          {
            "id": "q1",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Series · Negative Positional Slice",
            "question": "What is the output of:\n```python\nimport pandas as pd\ns = pd.Series([10, 20, 30, 40, 50])\nprint(s[-2:].values)\n```",
            "options": [
              "[40 50]",
              "[30 40 50]",
              "[10 20]",
              "Error"
            ],
            "answerIndex": 0,
            "rubric": "1 mark for [40 50] (last 2 elements)."
          },
          {
            "id": "q2",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Series · Dict with Extra Index",
            "question": "What will be the value at label `'d'` in `s`?\n```python\nimport pandas as pd\ns = pd.Series({'a': 1, 'b': 2, 'c': 3}, index=['b', 'c', 'd'])\n```",
            "options": [
              "0",
              "None",
              "NaN",
              "KeyError"
            ],
            "answerIndex": 2,
            "rubric": "1 mark for NaN (label 'd' is missing from dictionary)."
          },
          {
            "id": "q3",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Series · hasans / hasnans",
            "question": "Which attribute returns `True` if a Series `s` contains at least one `NaN` value?",
            "options": [
              "s.empty",
              "s.hasnans",
              "s.isnull",
              "s.nans"
            ],
            "answerIndex": 1,
            "rubric": "1 mark for s.hasnans."
          },
          {
            "id": "q4",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "DataFrame · List of Dictionaries",
            "question": "When creating a DataFrame from `[{'a': 1, 'b': 2}, {'b': 3, 'c': 4}]`, what value appears at row `0`, column `'c'`?",
            "options": [
              "0",
              "NaN",
              "4",
              "Error"
            ],
            "answerIndex": 1,
            "rubric": "1 mark for NaN (key 'c' is absent in first dictionary)."
          },
          {
            "id": "q5",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "DataFrame · Single Column Type",
            "question": "If `df` is a DataFrame, what is `type(df['Name'])`?",
            "options": [
              "pandas.core.series.Series",
              "dict",
              "list",
              "pandas.core.frame.DataFrame"
            ],
            "answerIndex": 0,
            "rubric": "1 mark for Series (single bracket with single column name returns a Series)."
          },
          {
            "id": "q6",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "DataFrame · Double Brackets",
            "question": "What is `type(df[['Name']])` for a DataFrame `df`?",
            "options": [
              "Series",
              "ndarray",
              "DataFrame",
              "tuple"
            ],
            "answerIndex": 2,
            "rubric": "1 mark for DataFrame (passing a list of column names always returns a DataFrame)."
          },
          {
            "id": "q7",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "CSV · Custom Header",
            "question": "Which parameter in `pd.read_csv()` tells Pandas that the CSV file has **no header row**?",
            "options": [
              "header=None",
              "header=0",
              "names=False",
              "no_header=True"
            ],
            "answerIndex": 0,
            "rubric": "1 mark for header=None."
          },
          {
            "id": "q8",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Series · Reversed Step",
            "question": "Predict the output of `list(pd.Series([10, 20, 30, 40])[::-1])`:",
            "options": [
              "[10, 20, 30, 40]",
              "Error",
              "[40, 20]",
              "[40, 30, 20, 10]"
            ],
            "answerIndex": 3,
            "rubric": "1 mark for [40, 30, 20, 10]."
          },
          {
            "id": "q9",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "DataFrame · drop Default",
            "question": "By default, `df.drop('R1')` assumes what values for `axis` and `inplace`?",
            "options": [
              "axis=1, inplace=False",
              "axis=0, inplace=True",
              "axis=0, inplace=False",
              "axis=1, inplace=True"
            ],
            "answerIndex": 2,
            "rubric": "1 mark for C: axis=0 (row) and inplace=False (returns a new DataFrame)."
          },
          {
            "id": "q10",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "DataFrame · len()",
            "question": "If `df` has 6 rows and 4 columns, what does `len(df)` return?",
            "options": [
              "4",
              "24",
              "10",
              "6"
            ],
            "answerIndex": 3,
            "rubric": "1 mark for 6 (len() returns number of rows; df.size returns 24)."
          },
          {
            "id": "q11",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "DataFrame · iloc Selection",
            "question": "For a 4×4 DataFrame `df`, what shape does `df.iloc[1:3, 0:2]` have?",
            "options": [
              "(3, 3)",
              "(3, 2)",
              "(2, 2)",
              "(2, 3)"
            ],
            "answerIndex": 2,
            "rubric": "1 mark for (2, 2) because iloc excludes stop positions 3 and 2."
          },
          {
            "id": "q12",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "DataFrame · Boolean Indexing",
            "question": "Which syntax correctly selects rows where `Age >= 18` AND `City == 'Delhi'`?",
            "options": [
              "df[df['Age'] >= 18 and df['City'] == 'Delhi']",
              "df[(df['Age'] >= 18) && (df['City'] == 'Delhi')]",
              "df[(df['Age'] >= 18) & (df['City'] == 'Delhi')]",
              "df[df['Age'] >= 18, df['City'] == 'Delhi']"
            ],
            "answerIndex": 2,
            "rubric": "1 mark for C: Pandas requires bitwise `&` with parentheses around each condition."
          },
          {
            "id": "q13",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Series · nbytes / ndim",
            "question": "What does `df.ndim` return for any Pandas `DataFrame` `df`?",
            "options": [
              "2",
              "1",
              "(rows, cols)",
              "Depends on column count"
            ],
            "answerIndex": 0,
            "rubric": "1 mark for 2."
          },
          {
            "id": "q14",
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Assertion-Reason · del vs pop",
            "question": "**Assertion (A):** `df.drop('col', axis=1)` removes `'col'` from the original DataFrame `df` even without reassignment.\n**Reason (R):** The default value of `inplace` in `df.drop()` is `False`.",
            "options": [
              "Both A and R are true and R is the correct explanation of A.",
              "Both A and R are true but R is not the correct explanation of A.",
              "A is true but R is false.",
              "A is false but R is true."
            ],
            "answerIndex": 3,
            "rubric": "1 mark for D: A is false (it returns a new DataFrame without modifying df), R is true."
          },
          {
            "id": "q15",
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Assertion-Reason · read_csv",
            "question": "**Assertion (A):** A CSV file stores tabular data as plain text separated by a delimiter (usually a comma).\n**Reason (R):** `pd.read_csv()` can only read files delimited by commas and fails on tab-separated files.",
            "options": [
              "Both A and R are true and R is the correct explanation of A.",
              "Both A and R are true but R is not the correct explanation of A.",
              "A is true but R is false.",
              "A is false but R is true."
            ],
            "answerIndex": 2,
            "rubric": "1 mark for C: A is true, R is false because `sep='\\t'` allows reading tab-separated files."
          },
          {
            "id": "q16",
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Series · Output with Label vs Position",
            "question": "Predict the output of:\n```python\nimport pandas as pd\ns = pd.Series([100, 200, 300, 400], index=[2, 4, 6, 8])\nprint(s.loc[2:6])\nprint(s.iloc[1:3])\n```",
            "hint": "Look carefully at custom integer labels vs 0-based positions.",
            "rubric": "1 mark for `s.loc[2:6]`; 1 mark for `s.iloc[1:3]`.",
            "modelAnswer": "First `print(s.loc[2:6])` (label-based, inclusive):\n```text\n2    100\n4    200\n6    300\ndtype: int64\n```\nSecond `print(s.iloc[1:3])` (position-based, stop excluded):\n```text\n4    200\n6    300\ndtype: int64\n```"
          },
          {
            "id": "q17",
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "DataFrame · del vs drop vs pop",
            "question": "Briefly distinguish between `del df['Col']` and `df.pop('Col')` in Pandas.",
            "hint": "Think about whether they return the removed column.",
            "rubric": "1 mark for explaining `del`; 1 mark for explaining `pop` (both modify in place; `pop` returns the deleted Series).",
            "modelAnswer": "- **`del df['Col']`:** Deletes the specified column **in place** directly from `df` and returns **nothing** (`None`).\n- **`df.pop('Col')`:** Removes the specified column **in place** from `df` AND **returns** the deleted column as a Pandas `Series` (which can be stored in a variable)."
          },
          {
            "id": "q18",
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Series · Boolean Filtering Code",
            "question": "Given a Series `temps` storing daily temperatures in °C indexed by weekday names (`'Mon'` to `'Sun'`), write Pandas statements to:\n(a) display days with temperature strictly above `35°C`,\n(b) increase temperatures below `20°C` by `2°C`.",
            "hint": "Use boolean mask `temps[temps > 35]` and `temps[temps < 20] += 2`.",
            "rubric": "1 mark for each correct statement.",
            "modelAnswer": "```python\n# (a) Days with temperature > 35\nprint(temps[temps > 35])\n\n# (b) Increase temperatures < 20 by 2\ntemps[temps < 20] = temps[temps < 20] + 2\n```"
          },
          {
            "id": "q19",
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "DataFrame Creation · List of Dicts",
            "question": "Predict the exact DataFrame printed by the following code:\n```python\nimport pandas as pd\nrows = [\n    {'Item': 'Pen', 'Qty': 10, 'Price': 20},\n    {'Item': 'Book', 'Qty': 5},\n    {'Item': 'Pencil', 'Price': 10}\n]\ndf = pd.DataFrame(rows, index=['I1', 'I2', 'I3'])\nprint(df)\n```",
            "hint": "Missing dictionary keys become `NaN`, turning integer columns into `float64`.",
            "rubric": "1 mark for row/column labels; 1 mark for exact values; 1 mark for `NaN` and decimal float formatting.",
            "modelAnswer": "```text\n      Item   Qty  Price\nI1     Pen  10.0   20.0\nI2    Book   5.0    NaN\nI3  Pencil   NaN   10.0\n```\nBecause `NaN` is a floating-point representation in Pandas/NumPy, both `Qty` and `Price` are automatically promoted to `float64`."
          },
          {
            "id": "q20",
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "DataFrame · Rename & Reorder",
            "question": "Given `df` with columns `['A', 'B', 'C']` and rows `['r1', 'r2', 'r3']`, write single statements for:\n(a) Renaming row `'r1'` to `'row1'` and `'r2'` to `'row2'`.\n(b) Changing the order of columns to `['C', 'A', 'B']`.\n(c) Printing rows `'r1'` and `'r3'` with only columns `'A'` and `'C'`.",
            "hint": "Use `df.rename(index=...)`, `df[['C', 'A', 'B']]`, and `df.loc[['r1', 'r3'], ['A', 'C']]`.",
            "rubric": "1 mark for each correct statement.",
            "modelAnswer": "```python\n# (a)\ndf = df.rename(index={'r1': 'row1', 'r2': 'row2'})\n\n# (b)\ndf = df[['C', 'A', 'B']]\n\n# (c)\nprint(df.loc[['r1', 'r3'], ['A', 'C']])\n```"
          },
          {
            "id": "q21",
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Series · Creation from NumPy",
            "question": "Write a Python program using `numpy` and `pandas` to:\n(a) Create a NumPy array of even numbers from `2` to `10` (inclusive).\n(b) Convert it into a Pandas `Series` `s` with index `['p', 'q', 'r', 's', 't']`.\n(c) Print the square of every element whose value is at least `6`.",
            "hint": "Use `np.arange(2, 11, 2)` and `s[s >= 6] ** 2`.",
            "rubric": "1 mark for each part.",
            "modelAnswer": "```python\nimport numpy as np\nimport pandas as pd\n\n# (a)\narr = np.arange(2, 11, 2)\n\n# (b)\ns = pd.Series(arr, index=['p', 'q', 'r', 's', 't'])\n\n# (c)\nprint(s[s >= 6] ** 2)\n```\nOutput of (c):\n```text\nr     36\ns     64\nt    100\ndtype: int64\n```"
          },
          {
            "id": "q22",
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "Case Study · School Result DataFrame",
            "question": "A school stores exam marks in DataFrame `result`:\n```text\n      Name  Maths  IP  English\n101  Aarav     90  95       88\n102   Diya     78  82       91\n103  Kabir     85  92       80\n104  Meera     60  70       75\n105  Rohan     94  98       92\n```\nWrite Pandas statements for:\n(a) Add a column `'Total'` holding the sum of Maths, IP, and English. (1M)\n(b) Add a column `'Pct'` = `Total / 3`. (1M)\n(c) Display rows where `IP >= 90` and `Maths >= 85`. (1M)\n(d) Display the `Name` and `IP` score of the last 2 students using `tail()`. (1M)\n(e) Export only rows where `Pct >= 85` to `'merit.csv'` without index. (1M)",
            "hint": "Use column arithmetic, bitwise `&`, `tail(2)`, and `to_csv(..., index=False)`.",
            "rubric": "1 mark for each correct statement (5 × 1 = 5 marks).",
            "modelAnswer": "```python\n# (a)\nresult['Total'] = result['Maths'] + result['IP'] + result['English']\n\n# (b)\nresult['Pct'] = result['Total'] / 3\n\n# (c)\nprint(result[(result['IP'] >= 90) & (result['Maths'] >= 85)])\n\n# (d)\nprint(result[['Name', 'IP']].tail(2))\n\n# (e)\nresult[result['Pct'] >= 85].to_csv('merit.csv', index=False)\n```"
          },
          {
            "id": "q23",
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "Output Tracing · loc / iloc / drop",
            "question": "Trace the following program carefully and write the EXACT output for each `print()` call:\n```python\nimport pandas as pd\nd = {'A': [10, 20, 30, 40], 'B': [5, 15, 25, 35], 'C': [2, 4, 6, 8]}\ndf = pd.DataFrame(d, index=['w', 'x', 'y', 'z'])\n\nprint(df.loc['x':'y', 'A':'B'])\nprint(df.iloc[[0, 3], [0, 2]])\nprint(df.shape)\ndf2 = df.drop('y')\nprint(df2.index.tolist())\nprint(df.loc['z', 'B'] + df.iloc[1, 2])\n```",
            "hint": "Pay attention to `df.loc['z', 'B'] = 35` and `df.iloc[1, 2] = 4`.",
            "rubric": "1 mark for each of the 5 `print()` outputs.",
            "modelAnswer": "1. `df.loc['x':'y', 'A':'B']`:\n```text\n    A   B\nx  20  15\ny  30  25\n```\n2. `df.iloc[[0, 3], [0, 2]]`:\n```text\n    A  C\nw  10  2\nz  40  8\n```\n3. `df.shape`:\n```text\n(4, 3)\n```\n4. `df2.index.tolist()`:\n```text\n['w', 'x', 'z']\n```\n5. `df.loc['z', 'B'] + df.iloc[1, 2]` = `35 + 4` = `39`"
          }
        ]
      },
      {
        "id": "ip-ch02-t3",
        "title": "Pandas I HOTS & Edge Cases — Mastery",
        "level": 3,
        "levelLabel": "Mastery / Tough",
        "durationMins": 90,
        "totalMarks": 40,
        "sourceTag": "HOTS, Query/Output Tracing (2026-27)",
        "questions": [
          {
            "id": "q1",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "HOTS · Series Multiplication",
            "question": "What is the dtype of `pd.Series([1, 2], index=['a', 'b']) * pd.Series([3, 4], index=['b', 'c'])`?",
            "options": [
              "int64",
              "bool",
              "object",
              "float64"
            ],
            "answerIndex": 3,
            "rubric": "1 mark for float64 (NaN forces promotion from int64 to float64)."
          },
          {
            "id": "q2",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "HOTS · Integer Label Slice Trap",
            "question": "If `s = pd.Series([10, 20, 30, 40], index=[1, 2, 3, 4])`, what does `s[1:3]` return?",
            "options": [
              "Values 20, 30",
              "Values 10, 20, 30",
              "Values 20, 30, 40",
              "Values 10, 20"
            ],
            "answerIndex": 0,
            "rubric": "1 mark for A: In Pandas, plain slicing `s[1:3]` on integer-indexed Series uses positional indexing (positions 1 and 2 → values 20, 30)."
          },
          {
            "id": "q3",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "HOTS · Integer Label Single Lookup Trap",
            "question": "For the SAME Series `s = pd.Series([10, 20, 30, 40], index=[1, 2, 3, 4])`, what does `s[1]` return?",
            "options": [
              "10",
              "20",
              "30",
              "KeyError"
            ],
            "answerIndex": 0,
            "rubric": "1 mark for 10: single integer key lookup `s[1]` matches **label** 1, NOT position 1."
          },
          {
            "id": "q4",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "HOTS · read_csv names vs header",
            "question": "When a CSV has NO header row and you want to assign column names `['ID', 'Score']`, which call is correct?",
            "options": [
              "pd.read_csv('f.csv', header=['ID', 'Score'])",
              "pd.read_csv('f.csv', columns=['ID', 'Score'])",
              "pd.read_csv('f.csv', names=['ID', 'Score'])",
              "pd.read_csv('f.csv', labels=['ID', 'Score'])"
            ],
            "answerIndex": 2,
            "rubric": "1 mark for C: `names=...` assigns column labels when no header is present."
          },
          {
            "id": "q5",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "HOTS · DataFrame dict of Series",
            "question": "Two Series `s1 = pd.Series([1, 2], index=['a', 'b'])` and `s2 = pd.Series([3, 4], index=['b', 'c'])` form `df = pd.DataFrame({'X': s1, 'Y': s2})`. What is `df.shape`?",
            "options": [
              "(3, 2)",
              "(2, 2)",
              "(2, 3)",
              "(4, 2)"
            ],
            "answerIndex": 0,
            "rubric": "1 mark for (3, 2): union of indices is `['a', 'b', 'c']` (3 rows) × 2 columns."
          },
          {
            "id": "q6",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "HOTS · Boolean Series Arithmetic",
            "question": "If `s = pd.Series([10, 25, 30, 15, 40])`, what does `(s > 20).sum()` return?",
            "options": [
              "3",
              "95",
              "2",
              "True"
            ],
            "answerIndex": 0,
            "rubric": "1 mark for 3 (True=1, False=0; 25, 30, 40 satisfy > 20)."
          },
          {
            "id": "q7",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "HOTS · Negative head()/tail()",
            "question": "If DataFrame `df` has 5 rows, how many rows does `df.head(-2)` return?",
            "options": [
              "2",
              "Error",
              "5",
              "3"
            ],
            "answerIndex": 3,
            "rubric": "1 mark for 3 (head(-n) returns all rows EXCEPT the last n rows: 5 − 2 = 3)."
          },
          {
            "id": "q8",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "HOTS · Chained Drop Error",
            "question": "What happens when you execute `df.drop('Marks')` where `'Marks'` is a column name (not a row label)?",
            "options": [
              "Deletes column 'Marks'",
              "Deletes nothing silently",
              "Raises KeyError because axis defaults to 0",
              "Raises SyntaxError"
            ],
            "answerIndex": 2,
            "rubric": "1 mark for C: axis=0 searches the row index, so a missing row label triggers KeyError."
          },
          {
            "id": "q9",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "HOTS · Empty DataFrame",
            "question": "What is `pd.DataFrame().empty` and `pd.DataFrame().shape`?",
            "options": [
              "True and None",
              "False and (0, 0)",
              "True and (0, 0)",
              "True and (0,)"
            ],
            "answerIndex": 2,
            "rubric": "1 mark for C: True and (0, 0)."
          },
          {
            "id": "q10",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "HOTS · Copy vs Aliasing",
            "question": "In Pandas, if you assign `df2 = df` and execute `df2.loc[0, 'A'] = 99`, what happens to `df.loc[0, 'A']`?",
            "options": [
              "Remains unchanged",
              "Raises ValueError",
              "Becomes NaN",
              "Changes to 99"
            ],
            "answerIndex": 3,
            "rubric": "1 mark for D: assignment creates a reference to the same object, not a deep copy."
          },
          {
            "id": "q11",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "HOTS · Duplicate Index Label",
            "question": "If `s = pd.Series([10, 20, 30], index=['a', 'a', 'b'])`, what is `type(s['a'])`?",
            "options": [
              "Series",
              "int",
              "list",
              "Error"
            ],
            "answerIndex": 0,
            "rubric": "1 mark for Series (duplicate labels return a Series slice containing both entries)."
          },
          {
            "id": "q12",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "HOTS · df.axes",
            "question": "What does `df.axes` return for a Pandas DataFrame `df`?",
            "options": [
              "Only row index labels",
              "A list `[row_index, column_index]`",
              "Only column labels",
              "Tuple of `(rows, cols)` counts"
            ],
            "answerIndex": 1,
            "rubric": "1 mark for B: list containing row Index at [0] and column Index at [1]."
          },
          {
            "id": "q13",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "HOTS · Transpose dtype",
            "question": "A DataFrame `df` has column `A` (`int64`) and column `B` (`float64`). After `df_t = df.T`, what is the dtype of columns in `df_t`?",
            "options": [
              "float64",
              "int64",
              "object",
              "bool"
            ],
            "answerIndex": 0,
            "rubric": "1 mark for float64 (int + float upcasts to float64 per column)."
          },
          {
            "id": "q14",
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Assertion-Reason · head(-n) vs tail(-n)",
            "question": "**Assertion (A):** For a 5-row DataFrame `df`, `df.tail(-2)` returns the last 3 rows.\n**Reason (R):** `tail(-n)` excludes the first `n` rows from the top of the DataFrame.",
            "options": [
              "Both A and R are true and R is the correct explanation of A.",
              "Both A and R are true but R is not the correct explanation of A.",
              "A is true but R is false.",
              "A is false but R is true."
            ],
            "answerIndex": 0,
            "rubric": "1 mark for A: Both true and R accurately explains A (5 − 2 = 3 bottom rows)."
          },
          {
            "id": "q15",
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Assertion-Reason · loc with bool",
            "question": "**Assertion (A):** `df.loc[df['Marks'] > 80, 'Name']` raises a `TypeError` because `loc` cannot accept boolean Series.\n**Reason (R):** `loc` accepts labels, lists of labels, slices, and boolean arrays aligned with the index.",
            "options": [
              "Both A and R are true and R is the correct explanation of A.",
              "Both A and R are true but R is not the correct explanation of A.",
              "A is true but R is false.",
              "A is false but R is true."
            ],
            "answerIndex": 3,
            "rubric": "1 mark for D: A is false, R is true."
          },
          {
            "id": "q16",
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "HOTS · Debugging Pandas Snippet",
            "question": "Find and fix the TWO errors in the following code intended to display students scoring above 80 in Physics AND Chemistry:\n```python\nimport pandas as pd\ndf = pd.DataFrame({'Phy': [85, 70, 90], 'Chem': [88, 92, 75]})\nres = df[df['Phy'] > 80 and df['Chem'] > 80]\nres.drop('Chem', inplace=True)\n```",
            "hint": "Check logical operator in Pandas boolean mask and `axis` in `drop()`.",
            "rubric": "1 mark for fixing `and` → `&` with parentheses; 1 mark for adding `axis=1` in `drop()`.",
            "modelAnswer": "**Two errors:**\n1. Python's `and` causes `ValueError: truth value of a Series is ambiguous`; use bitwise `&` with parentheses around each condition.\n2. `res.drop('Chem', inplace=True)` defaults to `axis=0` (row label), raising `KeyError`; pass `axis=1` to drop a column.\n\n**Corrected code:**\n```python\nres = df[(df['Phy'] > 80) & (df['Chem'] > 80)].copy()\nres.drop('Chem', axis=1, inplace=True)\n```"
          },
          {
            "id": "q17",
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "HOTS · Division with fill_value",
            "question": "Predict the exact output of:\n```python\nimport pandas as pd\na = pd.Series([10, 20], index=['x', 'y'])\nb = pd.Series([2, 5], index=['y', 'z'])\nprint(a.div(b, fill_value=1))\n```",
            "hint": "Missing entry in `a` (`'z'`) becomes `1`; missing entry in `b` (`'x'`) becomes `1`.",
            "rubric": "0.5 mark for `'x'`, 0.5 mark for `'y'`, 0.5 mark for `'z'`, 0.5 mark for `float64` dtype.",
            "modelAnswer": "```text\nx    10.0\ny     4.0\nz     0.2\ndtype: float64\n```\n(`'x'`: `10 / 1 = 10.0`; `'y'`: `20 / 5 = 4.0`; `'z'`: `1 / 5 = 0.2`.)"
          },
          {
            "id": "q18",
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "HOTS · Series Reversal & Arithmetic",
            "question": "Predict the output of:\n```python\nimport pandas as pd\ns = pd.Series([5, 10, 15, 20], index=['a', 'b', 'c', 'd'])\nprint(s + s[::-1])\n```",
            "hint": "Remember: Pandas aligns by INDEX LABEL even after reversing!",
            "rubric": "1 mark for realizing index alignment keeps `'a'+'a'`, not `'a'+'d'`; 1 mark for exact output.",
            "modelAnswer": "Because Pandas aligns both operands by **index label** (not position), `'a'` still adds to `'a'`, `'b'` to `'b'`, etc.:\n```text\na    10\nb    20\nc    30\nd    40\ndtype: int64\n```"
          },
          {
            "id": "q19",
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "HOTS · DataFrame Output Trace",
            "question": "Trace carefully and give the exact output of:\n```python\nimport pandas as pd\ns1 = pd.Series({'M1': 80, 'M2': 90})\ns2 = pd.Series({'M2': 70, 'M3': 60})\ndf = pd.DataFrame({'Mid': s1, 'End': s2})\ndf['Avg'] = (df['Mid'].add(df['End'], fill_value=0)) / 2\nprint(df)\nprint(df.count())\n```",
            "hint": "`count()` ignores `NaN` values column-wise.",
            "rubric": "2 marks for exact `df` output; 1 mark for exact `df.count()` output.",
            "modelAnswer": "`print(df)`:\n```text\n     Mid   End   Avg\nM1  80.0   NaN  40.0\nM2  90.0  70.0  80.0\nM3   NaN  60.0  30.0\n```\n`print(df.count())`:\n```text\nMid    2\nEnd    2\nAvg    3\ndtype: int64\n```"
          },
          {
            "id": "q20",
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "HOTS · CSV Edge Cases",
            "question": "Explain the purpose of these three `pd.read_csv()` parameters with a brief code example for each:\n(a) `nrows`\n(b) `na_values`\n(c) `index_col`",
            "hint": "Think about limiting imported rows, custom missing-value markers like `'NA'`/`'?'`, and choosing an ID column as index.",
            "rubric": "1 mark for each parameter's explanation + valid code snippet.",
            "modelAnswer": "(a) **`nrows`**: Reads only the first *n* rows from the CSV (useful for previewing large files).\n```python\ndf = pd.read_csv('big.csv', nrows=10)\n```\n(b) **`na_values`**: Treats specified custom strings (e.g., `'?'`, `'missing'`, `'-'`) as `NaN`.\n```python\ndf = pd.read_csv('data.csv', na_values=['?', 'missing'])\n```\n(c) **`index_col`**: Uses the specified column (name or 0-based position) as the DataFrame's row index.\n```python\ndf = pd.read_csv('emp.csv', index_col='EmpID')\n```"
          },
          {
            "id": "q21",
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "HOTS · Nested Conditional Update",
            "question": "Given DataFrame `sales(Product, Region, Units, UnitPrice)`, write Pandas statements to:\n(a) Compute column `'Revenue' = Units * UnitPrice`.\n(b) Apply a 15% discount to `'Revenue'` **only** for rows where `Region == 'East'` AND `Units >= 50`.\n(c) Display only `Product` and `Revenue` for rows where final `Revenue` is between `5000` and `15000` (inclusive) using `loc`.",
            "hint": "Use `sales.loc[condition, 'Revenue'] *= 0.85` to update safely without SettingWithCopyWarning.",
            "rubric": "1 mark for each correct statement.",
            "modelAnswer": "```python\n# (a)\nsales['Revenue'] = sales['Units'] * sales['UnitPrice']\n\n# (b)\nmask = (sales['Region'] == 'East') & (sales['Units'] >= 50)\nsales.loc[mask, 'Revenue'] = sales.loc[mask, 'Revenue'] * 0.85\n\n# (c)\nrev_mask = (sales['Revenue'] >= 5000) & (sales['Revenue'] <= 15000)\nprint(sales.loc[rev_mask, ['Product', 'Revenue']])\n```"
          },
          {
            "id": "q22",
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "HOTS · Complete Data Pipeline",
            "question": "Write a complete Python program using Pandas to process a store inventory CSV file `'inventory.csv'` with columns `['PID', 'Item', 'Category', 'Stock', 'Price']`:\n(a) Load the CSV using `'PID'` as the row index and treating `'--'` as missing (`NaN`). (1M)\n(b) Display the first 3 and last 2 rows. (1M)\n(c) Add a column `'Value'` = `Stock * Price`. (1M)\n(d) Display all `'Electronics'` items with `Stock < 10`. (1M)\n(e) Remove the column `'Stock'` from a copy and export it to `'valuation.csv'` using `'|'` as separator while retaining the `'PID'` index. (1M)",
            "hint": "Set `index_col='PID'`, `na_values=['--']`, `sep='|'`, `index=True`.",
            "rubric": "1 mark for each part (5 × 1 = 5 marks).",
            "modelAnswer": "```python\nimport pandas as pd\n\n# (a) Load CSV with PID index and '--' as NaN\ninv = pd.read_csv('inventory.csv', index_col='PID', na_values=['--'])\n\n# (b) First 3 and last 2 rows\nprint(inv.head(3))\nprint(inv.tail(2))\n\n# (c) Add Value column\ninv['Value'] = inv['Stock'] * inv['Price']\n\n# (d) Low-stock Electronics\nprint(inv[(inv['Category'] == 'Electronics') & (inv['Stock'] < 10)])\n\n# (e) Drop Stock and export with '|' delimiter keeping PID index\nval_df = inv.drop('Stock', axis=1)\nval_df.to_csv('valuation.csv', sep='|', index=True)\n```"
          },
          {
            "id": "q23",
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "HOTS · Multi-Step Output Tracing",
            "question": "Trace every line carefully and write the exact output of all five `print()` statements:\n```python\nimport pandas as pd\ndf = pd.DataFrame({\n    'P': [2, 4, 6, 8, 10],\n    'Q': [10, 20, 30, 40, 50]\n}, index=[10, 20, 30, 40, 50])\n\ndf['R'] = df['Q'] // df['P']\nprint(df.loc[20:40, ['P', 'R']])\nprint(df.iloc[1:3, -1])\nprint(df.head(-3).shape)\ndf.loc[60] = [12, 60, 5]\nprint(df.tail(2)['R'].tolist())\nprint(df.loc[df['Q'] > 30, 'P'].sum())\n```",
            "hint": "Check `df['R']`: `[5, 5, 5, 5, 5]`. Notice integer-label `loc[20:40]` vs positional `iloc[1:3]`.",
            "rubric": "1 mark for each exact `print()` output (5 × 1 = 5 marks).",
            "modelAnswer": "1. `df.loc[20:40, ['P', 'R']]`:\n```text\n    P  R\n20  4  5\n30  6  5\n40  8  5\n```\n2. `df.iloc[1:3, -1]`:\n```text\n20    5\n30    5\nName: R, dtype: int64\n```\n3. `df.head(-3).shape` (5 − 3 = 2 rows, 3 columns):\n```text\n(2, 3)\n```\n4. `df.tail(2)['R'].tolist()` (rows 50 and 60):\n```text\n[5, 5]\n```\n5. `df.loc[df['Q'] > 30, 'P'].sum()` (rows with Q = 40, 50, 60 → P = 8 + 10 + 12):\n```text\n30\n```"
          }
        ]
      }
    ]
  },
  {
    "id": "ip-ch03",
    "number": 3,
    "title": "Data Handling Using Pandas – II",
    "unit": "Unit 1: Data Handling & Viz",
    "book": "NCERT IP Class 12",
    "weightage": 8,
    "keyTopics": [
      "Descriptive Statistics: min, max, count, sum, mean, median, mode, std, var, quantile",
      "Sorting DataFrames: sort_values(), sort_index(), ascending, na_position",
      "Grouping & Aggregation: groupby() with single/multiple columns & agg()",
      "Handling Missing Values: isnull/isna, notnull, dropna(), fillna(), axis & thresh",
      "Altering Index (set_index, reset_index) & Combining DataFrames (concat, merge)"
    ],
    "deletedTopics": "No chapter-level deletion for 2026-27. Note: Pivot tables, advanced window/rolling functions, and regex text pipelines are outside core Class 12 IP (065) theory exam scope; focus on descriptive stats, sorting, groupby, missing data handling, and basic merge/concat.",
    "tests": [
      {
        "id": "ip-ch03-t1",
        "title": "Descriptive Stats & Missing Data — Foundation",
        "level": 1,
        "levelLabel": "Foundation",
        "durationMins": 60,
        "totalMarks": 40,
        "sourceTag": "NCERT Direct & Core (2026-27)",
        "questions": [
          {
            "id": "q1",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Descriptive Stats · mean",
            "question": "Which Pandas method calculates the arithmetic average of numeric values in a DataFrame column?",
            "options": [
              "df.avg()",
              "df.average()",
              "df.mean()",
              "df.mid()"
            ],
            "answerIndex": 2,
            "rubric": "1 mark for df.mean()."
          },
          {
            "id": "q2",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Descriptive Stats · median",
            "question": "What is the median of the Series `pd.Series([12, 5, 20, 8, 15])`?",
            "options": [
              "12",
              "20",
              "15",
              "10"
            ],
            "answerIndex": 0,
            "rubric": "1 mark for 12 (sorted: [5, 8, 12, 15, 20]; middle value is 12)."
          },
          {
            "id": "q3",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Descriptive Stats · mode",
            "question": "What does `df['Grade'].mode()` return?",
            "options": [
              "A Pandas Series containing the most frequent value(s)",
              "A single scalar always",
              "A dictionary of counts",
              "A NumPy tuple"
            ],
            "answerIndex": 0,
            "rubric": "1 mark for A: mode() always returns a Series because ties are possible."
          },
          {
            "id": "q4",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Descriptive Stats · std",
            "question": "Which function computes the **standard deviation** of a numeric DataFrame column in Pandas?",
            "options": [
              "df.std()",
              "df.stdev()",
              "df.sd()",
              "df.var()"
            ],
            "answerIndex": 0,
            "rubric": "1 mark for df.std()."
          },
          {
            "id": "q5",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Descriptive Stats · quantile",
            "question": "What does `s.quantile(0.5)` equal for any numeric Pandas `Series` `s`?",
            "options": [
              "s.mean()",
              "s.mode()",
              "s.median()",
              "s.std()"
            ],
            "answerIndex": 2,
            "rubric": "1 mark for s.median() (50th percentile)."
          },
          {
            "id": "q6",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Sorting · Method",
            "question": "Which method sorts a DataFrame by the values of a specific column `'Marks'`?",
            "options": [
              "df.sort_values(by='Marks')",
              "df.sort_index('Marks')",
              "df.sort('Marks')",
              "df.order_by('Marks')"
            ],
            "answerIndex": 0,
            "rubric": "1 mark for df.sort_values(by='Marks')."
          },
          {
            "id": "q7",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Missing Data · Detect",
            "question": "Which method returns a Boolean DataFrame indicating `True` wherever a value is missing (`NaN` / `None`)?",
            "options": [
              "df.hasnan()",
              "df.dropna()",
              "df.isnull()",
              "df.fillna()"
            ],
            "answerIndex": 2,
            "rubric": "1 mark for df.isnull() (alias df.isna())."
          },
          {
            "id": "q8",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Missing Data · Remove",
            "question": "Which Pandas method removes rows or columns containing `NaN` values?",
            "options": [
              "df.remove_na()",
              "df.delna()",
              "df.fillna()",
              "df.dropna()"
            ],
            "answerIndex": 3,
            "rubric": "1 mark for df.dropna()."
          },
          {
            "id": "q9",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Missing Data · Replace",
            "question": "Which call replaces all missing (`NaN`) values in `df` with `0`?",
            "options": [
              "df.fillna(0)",
              "df.replace_na(0)",
              "df.dropna(0)",
              "df.setna(0)"
            ],
            "answerIndex": 0,
            "rubric": "1 mark for df.fillna(0)."
          },
          {
            "id": "q10",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Grouping · Method",
            "question": "In Pandas, which method performs SQL-style splitting of data into groups before applying aggregate functions?",
            "options": [
              "df.group()",
              "df.split()",
              "df.groupby()",
              "df.aggregate_by()"
            ],
            "answerIndex": 2,
            "rubric": "1 mark for df.groupby()."
          },
          {
            "id": "q11",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Descriptive Stats · count",
            "question": "Does `df.count()` include `NaN` values in its counts?",
            "options": [
              "No, it counts only non-null values",
              "Yes, always",
              "Only for numeric columns",
              "Raises TypeError"
            ],
            "answerIndex": 0,
            "rubric": "1 mark for A: count() counts only non-NaN entries."
          },
          {
            "id": "q12",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Index Management · reset_index",
            "question": "Which method restores the default integer `RangeIndex (0, 1, 2, ...)` on a DataFrame?",
            "options": [
              "df.reset_index()",
              "df.set_index()",
              "df.reindex_zero()",
              "df.clear_index()"
            ],
            "answerIndex": 0,
            "rubric": "1 mark for df.reset_index()."
          },
          {
            "id": "q13",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Combining · concat",
            "question": "Which Pandas function stacks two DataFrames vertically (row-wise) by default?",
            "options": [
              "pd.merge([df1, df2])",
              "pd.join([df1, df2])",
              "pd.concat([df1, df2])",
              "pd.stack([df1, df2])"
            ],
            "answerIndex": 2,
            "rubric": "1 mark for pd.concat([df1, df2]) (default axis=0)."
          },
          {
            "id": "q14",
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Assertion-Reason · dropna default",
            "question": "**Assertion (A):** Calling `df.dropna()` without arguments drops any **column** that contains a `NaN` value.\n**Reason (R):** The default `axis` parameter of `df.dropna()` is `0` (rows).",
            "options": [
              "Both A and R are true and R is the correct explanation of A.",
              "Both A and R are true but R is not the correct explanation of A.",
              "A is true but R is false.",
              "A is false but R is true."
            ],
            "answerIndex": 3,
            "rubric": "1 mark for D: A is false (it drops rows, not columns), R is true."
          },
          {
            "id": "q15",
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Assertion-Reason · sort_values",
            "question": "**Assertion (A):** `df.sort_values(by='Price')` sorts rows in descending order by default.\n**Reason (R):** In `sort_values()`, `ascending` defaults to `True`.",
            "options": [
              "Both A and R are true and R is the correct explanation of A.",
              "Both A and R are true but R is not the correct explanation of A.",
              "A is true but R is false.",
              "A is false but R is true."
            ],
            "answerIndex": 3,
            "rubric": "1 mark for D: A is false (default is ascending), R is true."
          },
          {
            "id": "q16",
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Descriptive Stats · mean vs median vs mode",
            "question": "Briefly define `mean()`, `median()`, and `mode()` in Pandas and state which one is **least affected by extreme outliers**.",
            "hint": "Think about a dataset `[10, 12, 11, 13, 1000]`.",
            "rubric": "1.5 marks for defining all 3; 0.5 mark for identifying median (or mode for categorical).",
            "modelAnswer": "- **`mean()`:** Arithmetic average (sum ÷ count of non-null values).\n- **`median()`:** Middle value when data is sorted (average of two middle values for even count).\n- **`mode()`:** Most frequently occurring value(s) in the column/Series.\n\n**Outlier resistance:** `median()` is least affected by extreme outliers (e.g., in `[10, 12, 11, 13, 1000]`, the mean jumps to `209.2` while the median remains `12`)."
          },
          {
            "id": "q17",
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Handling Missing Data · Two Strategies",
            "question": "Write two different ways to handle missing values (`NaN`) in a DataFrame `df` using Pandas methods, with one example statement each.",
            "hint": "Deletion (`dropna`) vs Imputation (`fillna`).",
            "rubric": "1 mark for deletion strategy + code; 1 mark for imputation strategy + code.",
            "modelAnswer": "1. **Deleting missing data (`dropna()`):** Remove rows containing any `NaN` values.\n```python\ndf_clean = df.dropna()\n```\n2. **Imputing/Filling missing data (`fillna()`):** Replace missing values with a constant or column statistic such as mean/median.\n```python\ndf['Marks'] = df['Marks'].fillna(df['Marks'].mean())\n```"
          },
          {
            "id": "q18",
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Sorting · sort_values vs sort_index",
            "question": "Differentiate between `sort_values()` and `sort_index()` in Pandas with one short code example of each.",
            "hint": "Data values inside columns vs row/column index labels.",
            "rubric": "1 mark for difference; 1 mark for valid examples.",
            "modelAnswer": "- **`sort_values()`** arranges rows based on the **data values** in one or more specified columns.\n```python\ndf.sort_values(by='Marks', ascending=False)\n```\n- **`sort_index()`** arranges rows (or columns with `axis=1`) based on the **index labels**.\n```python\ndf.sort_index(ascending=True)\n```"
          },
          {
            "id": "q19",
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Output Tracing · Descriptive Stats",
            "question": "Given `s = pd.Series([10, 20, 20, 30, 40])`, calculate the exact output of:\n(a) `print(s.sum(), s.mean())`\n(b) `print(s.median())`\n(c) `print(s.mode().tolist())`\n(d) `print(s.max() - s.min())`",
            "hint": "Sum = 120, n = 5. Check sorted order for median.",
            "rubric": "0.75 mark each (or 1M for mean/sum, 1M median/mode, 1M range).",
            "modelAnswer": "(a) `120 24.0` (sum = 10+20+20+30+40 = 120; mean = 120/5 = 24.0)\n(b) `20.0` (middle value of `[10, 20, 20, 30, 40]`)\n(c) `[20]` (appears twice, highest frequency)\n(d) `30` (`40 - 10 = 30`)"
          },
          {
            "id": "q20",
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "groupby · Code Writing",
            "question": "Consider DataFrame `emp(EmpID, Dept, City, Salary)`. Write Pandas statements using `groupby()` to:\n(a) Display total salary paid in each department.\n(b) Display average salary for each `(Dept, City)` combination.\n(c) Display minimum, maximum, and count of employees per department in a single statement using `.agg()`.",
            "hint": "Pass a list of columns `['Dept', 'City']` to `groupby()` and `['min', 'max', 'count']` to `.agg()`.",
            "rubric": "1 mark for each correct statement.",
            "modelAnswer": "```python\n# (a)\nprint(emp.groupby('Dept')['Salary'].sum())\n\n# (b)\nprint(emp.groupby(['Dept', 'City'])['Salary'].mean())\n\n# (c)\nprint(emp.groupby('Dept')['Salary'].agg(['min', 'max', 'count']))\n```"
          },
          {
            "id": "q21",
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "set_index & reset_index",
            "question": "Explain what each of the following statements does to a DataFrame `df` having columns `['Roll', 'Name', 'Marks']`:\n```python\n(a) df1 = df.set_index('Roll')\n(b) df2 = df1.reset_index()\n(c) df3 = df1.reset_index(drop=True)\n```",
            "hint": "Does `drop=True` keep `'Roll'` as a column or discard it?",
            "rubric": "1 mark for each clearly explained statement.",
            "modelAnswer": "(a) **`df.set_index('Roll')`:** Makes the `'Roll'` column the row index of `df1` (removing it from regular data columns).\n(b) **`df1.reset_index()`:** Restores the default integer index (`0, 1, 2, ...`) and moves `'Roll'` **back into** `df2` as a regular column.\n(c) **`df1.reset_index(drop=True)`:** Restores the default integer index (`0, 1, 2, ...`) and **discards** the old index `'Roll'` completely so it does not become a column in `df3`."
          },
          {
            "id": "q22",
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "Case Study · Missing Values & Cleaning",
            "question": "Consider DataFrame `weather`:\n```text\n     City  Temp  Humidity\n0   Delhi  38.0      45.0\n1  Mumbai   NaN      82.0\n2    Pune  30.0       NaN\n3  Jaipur  41.0      25.0\n4  Shimla   NaN       NaN\n```\nWrite Pandas statements (a)–(c) and exact outputs (d)–(e):\n(a) Count the number of missing (`NaN`) values in each column. (1M)\n(b) Drop rows where **both** `Temp` and `Humidity` are missing (using `subset` and `how='all'`). (1M)\n(c) Fill missing `Temp` with the column mean and missing `Humidity` with `0`. (1M)\n(d) What is the shape of `weather.dropna()`? (1M)\n(e) What is the output of `weather['Temp'].sum()` and `weather['Temp'].count()` on the original DataFrame? (1M)",
            "hint": "Use `isnull().sum()`, `dropna(subset=[...], how='all')`, `fillna()`, and count non-null entries.",
            "rubric": "1 mark for each subpart (5 × 1 = 5 marks).",
            "modelAnswer": "```python\n# (a) Missing values per column\nprint(weather.isnull().sum())\n\n# (b) Drop rows where BOTH Temp and Humidity are NaN\nw_clean = weather.dropna(subset=['Temp', 'Humidity'], how='all')\n\n# (c) Impute Temp with mean and Humidity with 0\nweather['Temp'] = weather['Temp'].fillna(weather['Temp'].mean())\nweather['Humidity'] = weather['Humidity'].fillna(0)\n```\n(d) `weather.dropna()` keeps only complete rows (Delhi and Jaipur → rows 0 and 3), so its shape is **`(2, 3)`**.\n\n(e) On the original DataFrame:\n- `weather['Temp'].sum()` = `38.0 + 30.0 + 41.0` = **`109.0`**\n- `weather['Temp'].count()` = **`3`** (excludes the two `NaN` values)."
          },
          {
            "id": "q23",
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "Case Study · Sales Analytics",
            "question": "A retail chain maintains a DataFrame `sales`:\n```text\n     Store Region  Quarter  Revenue\n0       S1  North       Q1    12000\n1       S2  South       Q1    15000\n2       S3  North       Q2    18000\n3       S4  South       Q2    11000\n4       S5   East       Q1     9000\n5       S6  North       Q1    16000\n```\nWrite Pandas code for (a)–(c) and exact outputs for (d)–(e):\n(a) Sort `sales` by `Region` ascending and then by `Revenue` descending. (1M)\n(b) Compute the total `Revenue` per `Region`. (1M)\n(c) Compute the average `Revenue` per `Quarter` sorted highest first. (1M)\n(d) Output of `sales.groupby('Region')['Revenue'].sum()`. (1M)\n(e) Output of `sales['Revenue'].quantile(0.5)` and `sales.sort_values('Revenue', ascending=False).iloc[0]['Store']`. (1M)",
            "hint": "Pass lists to `by` and `ascending` in `sort_values`. For 6 sorted revenues: `[9000, 11000, 12000, 15000, 16000, 18000]`.",
            "rubric": "1 mark for each subpart (5 × 1 = 5 marks).",
            "modelAnswer": "```python\n# (a)\nsales_sorted = sales.sort_values(by=['Region', 'Revenue'], ascending=[True, False])\n\n# (b)\nprint(sales.groupby('Region')['Revenue'].sum())\n\n# (c)\nprint(sales.groupby('Quarter')['Revenue'].mean().sort_values(ascending=False))\n```\n(d) Output:\n```text\nRegion\nEast      9000\nNorth    46000\nSouth    26000\nName: Revenue, dtype: int64\n```\n(e)\n- Sorted revenues: `[9000, 11000, 12000, 15000, 16000, 18000]` → median (`quantile(0.5)`) = `(12000 + 15000) / 2` = **`13500.0`**.\n- Highest revenue store (`18000`): **`'S3'`**."
          }
        ]
      },
      {
        "id": "ip-ch03-t2",
        "title": "Pandas II Aggregation & Joins — Board Standard",
        "level": 2,
        "levelLabel": "Board Standard",
        "durationMins": 75,
        "totalMarks": 40,
        "sourceTag": "Sample Paper 2026-27 Style",
        "questions": [
          {
            "id": "q1",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Descriptive Stats · variance vs std",
            "question": "If the variance (`var()`) of a numeric Series is `16.0`, what is its standard deviation (`std()`)?",
            "options": [
              "256.0",
              "8.0",
              "2.0",
              "4.0"
            ],
            "answerIndex": 3,
            "rubric": "1 mark for 4.0 (std = sqrt(var))."
          },
          {
            "id": "q2",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "fillna · Method ffill",
            "question": "What does `s.ffill()` (forward fill) do to a Series `pd.Series([10, np.nan, np.nan, 40])`?",
            "options": [
              "[10, 40, 40, 40]",
              "[10, 10, 10, 40]",
              "[10, 0, 0, 40]",
              "[10, 25, 25, 40]"
            ],
            "answerIndex": 1,
            "rubric": "1 mark for B: propagates the last valid value (10) forward."
          },
          {
            "id": "q3",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "fillna · Method bfill",
            "question": "What does `s.bfill()` (backward fill) produce on `pd.Series([10, np.nan, np.nan, 40])`?",
            "options": [
              "[10, 10, 10, 40]",
              "[10, 20, 30, 40]",
              "[40, 40, 40, 40]",
              "[10, 40, 40, 40]"
            ],
            "answerIndex": 3,
            "rubric": "1 mark for D: pulls the next valid value (40) backward."
          },
          {
            "id": "q4",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "dropna · how='all'",
            "question": "What does `df.dropna(how='all')` do?",
            "options": [
              "Drops rows with at least one NaN",
              "Drops rows where EVERY value is NaN",
              "Drops all columns",
              "Replaces all NaN with 0"
            ],
            "answerIndex": 1,
            "rubric": "1 mark for B."
          },
          {
            "id": "q5",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Sorting · na_position",
            "question": "In `df.sort_values(by='Score', na_position='first')`, where are `NaN` values placed?",
            "options": [
              "Dropped",
              "At the beginning",
              "At the end",
              "Replaced with 0"
            ],
            "answerIndex": 1,
            "rubric": "1 mark for B (default is `'last'`)."
          },
          {
            "id": "q6",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "merge · Default join type",
            "question": "What is the default value of the `how` parameter in `pd.merge(df1, df2, on='ID')`?",
            "options": [
              "'outer'",
              "'left'",
              "'right'",
              "'inner'"
            ],
            "answerIndex": 3,
            "rubric": "1 mark for `'inner'`."
          },
          {
            "id": "q7",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "concat · ignore_index",
            "question": "Which parameter in `pd.concat([df1, df2], ...)` avoids duplicate row index labels like `0, 1, 0, 1`?",
            "options": [
              "reset=True",
              "ignore_index=True",
              "reindex=True",
              "drop_index=True"
            ],
            "answerIndex": 1,
            "rubric": "1 mark for ignore_index=True."
          },
          {
            "id": "q8",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "groupby · size vs count",
            "question": "What is the key difference between `df.groupby('Dept').size()` and `df.groupby('Dept')['Bonus'].count()`?",
            "options": [
              "size() returns bytes; count() returns rows",
              "count() includes NaN; size() ignores NaN",
              "size() includes NaN rows; count() ignores NaN in 'Bonus'",
              "They are always identical"
            ],
            "answerIndex": 2,
            "rubric": "1 mark for C (similar to SQL COUNT(*) vs COUNT(col))."
          },
          {
            "id": "q9",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Descriptive Stats · describe()",
            "question": "Which of the following is NOT included in the default output of `df.describe()` for numeric columns?",
            "options": [
              "mode",
              "std",
              "50%",
              "mean"
            ],
            "answerIndex": 0,
            "rubric": "1 mark for mode (describe outputs count, mean, std, min, 25%, 50%, 75%, max)."
          },
          {
            "id": "q10",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "dropna · thresh",
            "question": "If a DataFrame has 4 columns, what does `df.dropna(thresh=3)` keep?",
            "options": [
              "Rows with at least 3 NaN values",
              "Only the first 3 rows",
              "Rows with at most 3 non-NaN values",
              "Rows with at least 3 non-NaN values"
            ],
            "answerIndex": 3,
            "rubric": "1 mark for D (thresh specifies minimum required non-NA values)."
          },
          {
            "id": "q11",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "concat · Horizontal",
            "question": "To place DataFrame `df2` side-by-side next to `df1` (column-wise), which call is correct?",
            "options": [
              "pd.concat([df1, df2], axis=0)",
              "pd.concat([df1, df2], axis=1)",
              "pd.concat(df1, df2, axis=1)",
              "pd.append([df1, df2], axis=1)"
            ],
            "answerIndex": 1,
            "rubric": "1 mark for B (axis=1 stacks columns horizontally inside a list)."
          },
          {
            "id": "q12",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Axis in mean()",
            "question": "In a DataFrame `marks` with students as rows and subjects as columns, what computes **each student's** average score?",
            "options": [
              "marks.mean(axis=0)",
              "marks.avg(axis=1)",
              "marks.mean()",
              "marks.mean(axis=1)"
            ],
            "answerIndex": 3,
            "rubric": "1 mark for D (axis=1 averages across columns for every row/student)."
          },
          {
            "id": "q13",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "idxmax()",
            "question": "What does `df['Score'].idxmax()` return?",
            "options": [
              "The row index label of the maximum value",
              "The maximum value in 'Score'",
              "The column name",
              "The count of maximum values"
            ],
            "answerIndex": 0,
            "rubric": "1 mark for A."
          },
          {
            "id": "q14",
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Assertion-Reason · mean with skipna",
            "question": "**Assertion (A):** By default, `df['Salary'].mean()` excludes `NaN` entries from both the numerator and denominator.\n**Reason (R):** The parameter `skipna` defaults to `True` in Pandas statistical reductions.",
            "options": [
              "Both A and R are true and R is the correct explanation of A.",
              "Both A and R are true but R is not the correct explanation of A.",
              "A is true but R is false.",
              "A is false but R is true."
            ],
            "answerIndex": 0,
            "rubric": "1 mark for A: Both true and R explains A."
          },
          {
            "id": "q15",
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Assertion-Reason · pd.merge",
            "question": "**Assertion (A):** `pd.merge(df1, df2, on='ID', how='outer')` discards rows whose `ID` appears in only one DataFrame.\n**Reason (R):** An outer join retains all keys from both DataFrames, filling unmatched entries with `NaN`.",
            "options": [
              "Both A and R are true and R is the correct explanation of A.",
              "Both A and R are true but R is not the correct explanation of A.",
              "A is true but R is false.",
              "A is false but R is true."
            ],
            "answerIndex": 3,
            "rubric": "1 mark for D: A is false, R is true."
          },
          {
            "id": "q16",
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "dropna vs fillna",
            "question": "Compare `df.dropna()` and `df.fillna()` on two aspects: (i) effect on dataset size/rows, and (ii) typical use case.",
            "hint": "When is dropping rows risky compared to imputing values?",
            "rubric": "1 mark for row-count impact; 1 mark for valid use cases.",
            "modelAnswer": "1. **Dataset size:** `dropna()` **reduces** the number of rows (or columns), which can cause data loss if many rows have missing values. `fillna()` **preserves** all rows/columns by replacing `NaN` with chosen values.\n2. **Use case:** Use `dropna()` when missing records are few and unusable (e.g., missing primary key/ID). Use `fillna()` when you want to retain rows and substitute sensible defaults (e.g., `0` for absent bonus, or mean/median for missing sensor reading)."
          },
          {
            "id": "q17",
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Output · concat axis=0 vs axis=1",
            "question": "Given:\n```python\ndf1 = pd.DataFrame({'A': [1, 2]}, index=[0, 1])\ndf2 = pd.DataFrame({'B': [3, 4]}, index=[1, 2])\n```\nWrite the exact `shape` and row indices of:\n(a) `pd.concat([df1, df2], axis=0)`\n(b) `pd.concat([df1, df2], axis=1)`",
            "hint": "Align by column names for `axis=0` and by row index for `axis=1`.",
            "rubric": "1 mark for each shape + index list.",
            "modelAnswer": "(a) `axis=0`: shape = **`(4, 2)`**, indices = **`[0, 1, 1, 2]`**, columns = `['A', 'B']` (unmatched cells filled with `NaN`).\n(b) `axis=1`: shape = **`(3, 2)`**, indices = **`[0, 1, 2]`**, columns = `['A', 'B']` (outer-aligned on index)."
          },
          {
            "id": "q18",
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "SQL to Pandas Translation",
            "question": "Translate the following SQL query into an equivalent Pandas statement assuming table `EMP` is loaded in DataFrame `emp`:\n```sql\nSELECT Dept, AVG(Salary) FROM EMP GROUP BY Dept ORDER BY AVG(Salary) DESC;\n```",
            "hint": "Chain `groupby()`, `mean()`, and `sort_values(ascending=False)`.",
            "rubric": "1 mark for groupby+mean; 1 mark for descending sort.",
            "modelAnswer": "```python\nemp.groupby('Dept')['Salary'].mean().sort_values(ascending=False)\n```"
          },
          {
            "id": "q19",
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Output Tracing · fillna & dropna",
            "question": "Predict the exact output of:\n```python\nimport pandas as pd\nimport numpy as np\ndf = pd.DataFrame({\n    'X': [10, np.nan, 30, np.nan],\n    'Y': [1.0, 2.0, np.nan, np.nan]\n})\nprint(df.dropna(how='all').shape)\nprint(df['X'].fillna(df['X'].mean()).tolist())\nprint(df.dropna(thresh=2).shape)\n```",
            "hint": "Mean of `X` is `(10 + 30) / 2 = 20.0`. Row 3 is all NaN; only row 0 has 2 non-null values.",
            "rubric": "1 mark for each `print()` output.",
            "modelAnswer": "1. `df.dropna(how='all').shape` → **`(3, 2)`** (only row 3 has both values as `NaN`).\n2. `df['X'].fillna(df['X'].mean()).tolist()` → **`[10.0, 20.0, 30.0, 20.0]`** (mean of `[10, 30]` is `20.0`).\n3. `df.dropna(thresh=2).shape` → **`(1, 2)`** (only row 0 has 2 non-`NaN` entries)."
          },
          {
            "id": "q20",
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "pd.merge Types",
            "question": "Given:\n```python\nleft = pd.DataFrame({'ID': [1, 2, 3], 'Name': ['A', 'B', 'C']})\nright = pd.DataFrame({'ID': [2, 3, 4], 'Score': [80, 90, 70]})\n```\nState the row count AND `ID` values returned by `pd.merge(left, right, on='ID', how=...)` for:\n(a) `how='inner'`\n(b) `how='left'`\n(c) `how='outer'`",
            "hint": "Match common keys `{2, 3}`, keep left `{1, 2, 3}`, or union `{1, 2, 3, 4}`.",
            "rubric": "1 mark for each join type (count + exact IDs).",
            "modelAnswer": "(a) **`how='inner'`:** **2 rows**, IDs = `[2, 3]` (only matching keys).\n(b) **`how='left'`:** **3 rows**, IDs = `[1, 2, 3]` (`ID=1` gets `Score=NaN`).\n(c) **`how='outer'`:** **4 rows**, IDs = `[1, 2, 3, 4]` (`ID=1` has `Score=NaN`; `ID=4` has `Name=NaN`)."
          },
          {
            "id": "q21",
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Descriptive Stats · Axis Comparison",
            "question": "Consider DataFrame `scores`:\n```text\n     T1  T2  T3\nAar  10  20  30\nDiya 20  30  40\n```\nPredict the exact output of:\n(a) `print(scores.mean(axis=0).to_dict())`\n(b) `print(scores.mean(axis=1).to_dict())`\n(c) `print(scores.sum(axis=1).max())`",
            "hint": "Row-wise vs column-wise aggregation.",
            "rubric": "1 mark for each exact output.",
            "modelAnswer": "(a) `{'T1': 15.0, 'T2': 25.0, 'T3': 35.0}` (column averages across students).\n(b) `{'Aar': 20.0, 'Diya': 30.0}` (row averages across tests).\n(c) `90` (Aar sum = 60, Diya sum = 90 → max = 90)."
          },
          {
            "id": "q22",
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "Case Study · Student & Marks Merge",
            "question": "Two DataFrames are loaded:\n- `students(Roll, Name, Class)`\n- `marks(Roll, Subject, Score)` (where some `Score` values may be `NaN`)\n\nWrite Pandas code to:\n(a) Merge both DataFrames on `'Roll'` keeping ALL students even if they have no marks yet. (1M)\n(b) Fill missing `Score` values with `0`. (1M)\n(c) Compute each student's total score across subjects using `groupby`. (1M)\n(d) Find the class-wise highest and average `Score` using `.agg()`. (1M)\n(e) Sort the final merged DataFrame by `Class` ascending and `Score` descending, resetting the index cleanly without keeping the old index. (1M)",
            "hint": "Use `how='left'`, `fillna(0)`, `groupby()`, `.agg(['max', 'mean'])`, and `reset_index(drop=True)`.",
            "rubric": "1 mark for each accurate statement (5 × 1 = 5 marks).",
            "modelAnswer": "```python\n# (a) Left merge to keep all students\nmerged = pd.merge(students, marks, on='Roll', how='left')\n\n# (b) Fill missing Score with 0\nmerged['Score'] = merged['Score'].fillna(0)\n\n# (c) Total score per student\nprint(merged.groupby(['Roll', 'Name'])['Score'].sum())\n\n# (d) Class-wise max and average Score\nprint(merged.groupby('Class')['Score'].agg(['max', 'mean']))\n\n# (e) Multi-column sort & clean index reset\nfinal_df = merged.sort_values(\n    by=['Class', 'Score'], ascending=[True, False]\n).reset_index(drop=True)\n```"
          },
          {
            "id": "q23",
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "Output Tracing · groupby + Stats",
            "question": "Given DataFrame `orders`:\n```text\n   OID Category  Amt\n0    1     Book  200\n1    2      Pen   50\n2    3     Book  300\n3    4      Pen  NaN\n4    5     Book  100\n5    6      Pen  150\n```\nWrite the EXACT output of:\n(a) `print(orders.groupby('Category')['Amt'].count())` (1M)\n(b) `print(orders.groupby('Category').size())` (1M)\n(c) `print(orders.groupby('Category')['Amt'].mean())` (1M)\n(d) `print(orders['Amt'].median())` (1M)\n(e) `print(orders.sort_values('Amt', na_position='first').iloc[0]['OID'])` (1M)",
            "hint": "Pen non-null Amts are `[50, 150]` (mean 100); Book Amts are `[200, 300, 100]` (mean 200). All 5 non-null sorted Amts: `[50, 100, 150, 200, 300]`.",
            "rubric": "1 mark for each exact output (5 × 1 = 5 marks).",
            "modelAnswer": "(a)\n```text\nCategory\nBook    3\nPen     2\nName: Amt, dtype: int64\n```\n(b)\n```text\nCategory\nBook    3\nPen     3\ndtype: int64\n```\n(c)\n```text\nCategory\nBook    200.0\nPen     100.0\nName: Amt, dtype: float64\n```\n(d) `150.0` (non-null sorted values: `[50, 100, 150, 200, 300]`).\n(e) `4` (`OID=4` has `Amt=NaN`, placed first when `na_position='first'`)."
          }
        ]
      },
      {
        "id": "ip-ch03-t3",
        "title": "Pandas II HOTS & Data Wrangling — Mastery",
        "level": 3,
        "levelLabel": "Mastery / Tough",
        "durationMins": 90,
        "totalMarks": 40,
        "sourceTag": "HOTS, Query/Output Tracing (2026-27)",
        "questions": [
          {
            "id": "q1",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "HOTS · groupby dropna",
            "question": "If column `'City'` has a `NaN` value, does `df.groupby('City')['Sales'].sum()` include the `NaN` group by default?",
            "options": [
              "Yes, as a separate NaN row",
              "No, dropna defaults to True in groupby",
              "Raises ValueError",
              "Merges NaN into the first group"
            ],
            "answerIndex": 1,
            "rubric": "1 mark for B (pass dropna=False to keep NaN group)."
          },
          {
            "id": "q2",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "HOTS · std ddof",
            "question": "By default, Pandas `s.std()` uses what degrees-of-freedom divisor (`ddof`)?",
            "options": [
              "ddof=1 (sample N-1)",
              "ddof=0 (population N)",
              "ddof=2",
              "No divisor"
            ],
            "answerIndex": 0,
            "rubric": "1 mark for A (Pandas uses Bessel's correction N-1 by default, unlike NumPy's ddof=0)."
          },
          {
            "id": "q3",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "HOTS · quantile([0.25, 0.75])",
            "question": "For `s = pd.Series([10, 20, 30, 40, 50])`, what is the interquartile range `s.quantile(0.75) - s.quantile(0.25)`?",
            "options": [
              "10.0",
              "30.0",
              "20.0",
              "40.0"
            ],
            "answerIndex": 2,
            "rubric": "1 mark for 20.0 (Q3=40.0, Q1=20.0 → IQR=20.0)."
          },
          {
            "id": "q4",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "HOTS · merge duplicate keys",
            "question": "Table `A` has `ID=[1, 1, 2]` and table `B` has `ID=[1, 2, 2]`. How many rows are in `pd.merge(A, B, on='ID', how='inner')`?",
            "options": [
              "2",
              "3",
              "6",
              "4"
            ],
            "answerIndex": 3,
            "rubric": "1 mark for 4: key 1 gives 2×1=2 rows; key 2 gives 1×2=2 rows; total = 4."
          },
          {
            "id": "q5",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "HOTS · fillna with dict",
            "question": "What happens when you call `df.fillna({'A': 0, 'B': -1})`?",
            "options": [
              "Raises TypeError",
              "Replaces all values in A and B",
              "Replaces NaN in column A with 0 and NaN in column B with -1",
              "Drops columns A and B"
            ],
            "answerIndex": 2,
            "rubric": "1 mark for C."
          },
          {
            "id": "q6",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "HOTS · sort_index axis=1",
            "question": "What does `df.sort_index(axis=1)` sort?",
            "options": [
              "Rows by first column values",
              "Columns alphabetically by column label",
              "Rows by index label",
              "Throws AxisError"
            ],
            "answerIndex": 1,
            "rubric": "1 mark for B."
          },
          {
            "id": "q7",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "HOTS · isnull() vs any()",
            "question": "What expression evaluates to a single Boolean `True` if ANY cell in the entire DataFrame `df` is `NaN`?",
            "options": [
              "df.isnull().any().any()",
              "df.isnull().any()",
              "df.isnull().sum()",
              "df.any().isnull()"
            ],
            "answerIndex": 0,
            "rubric": "1 mark for A: first `.any()` returns per-column bool Series; second `.any()` collapses to a scalar bool."
          },
          {
            "id": "q8",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "HOTS · concat join='inner'",
            "question": "If `df1` has columns `['A', 'B']` and `df2` has columns `['B', 'C']`, what columns appear in `pd.concat([df1, df2], join='inner')`?",
            "options": [
              "['A', 'B', 'C']",
              "['B']",
              "['A', 'C']",
              "[]"
            ],
            "answerIndex": 1,
            "rubric": "1 mark for ['B'] (intersection of column sets)."
          },
          {
            "id": "q9",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "HOTS · merge suffixes",
            "question": "If `df1` and `df2` share `'ID'` (join key) AND both also have a non-key column `'Name'`, what column names appear after `pd.merge(df1, df2, on='ID')`?",
            "options": [
              "['ID', 'Name']",
              "Raises MergeError",
              "['ID', 'Name_1', 'Name_2']",
              "['ID', 'Name_x', 'Name_y']"
            ],
            "answerIndex": 3,
            "rubric": "1 mark for D (default suffixes=('_x', '_y'))."
          },
          {
            "id": "q10",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "HOTS · Mode with Ties",
            "question": "What does `pd.Series([1, 2, 2, 3, 3]).mode().tolist()` return?",
            "options": [
              "[2]",
              "[3]",
              "2.5",
              "[2, 3]"
            ],
            "answerIndex": 3,
            "rubric": "1 mark for [2, 3] (bimodal distribution returns both values in sorted order)."
          },
          {
            "id": "q11",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "HOTS · All-NaN Column Sum",
            "question": "What does `pd.Series([np.nan, np.nan]).sum()` return in Pandas by default (`min_count=0`)?",
            "options": [
              "NaN",
              "0.0",
              "None",
              "Error"
            ],
            "answerIndex": 1,
            "rubric": "1 mark for 0.0 (unlike SQL SUM returning NULL, Pandas sum() of all-NaN returns 0.0 unless min_count >= 1)."
          },
          {
            "id": "q12",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "HOTS · set_index drop=False",
            "question": "What happens when you execute `df.set_index('ID', drop=False)`?",
            "options": [
              "Sets 'ID' as row index AND keeps 'ID' as a column too",
              "Drops 'ID' column permanently",
              "Throws KeyError",
              "Resets index to integers"
            ],
            "answerIndex": 0,
            "rubric": "1 mark for A."
          },
          {
            "id": "q13",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "HOTS · groupby filter equivalent",
            "question": "To simulate SQL's `HAVING SUM(Qty) > 10` in Pandas on `g = df.groupby('Item')['Qty'].sum()`, which expression works?",
            "options": [
              "g[g > 10]",
              "g.having(g > 10)",
              "g.where_group(10)",
              "df[df['Qty'] > 10]"
            ],
            "answerIndex": 0,
            "rubric": "1 mark for A (boolean filtering on the aggregated Series)."
          },
          {
            "id": "q14",
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Assertion-Reason · Mean vs Sum/Len",
            "question": "**Assertion (A):** For a Series `s` containing `NaN`, `s.sum() / len(s)` is always equal to `s.mean()`.\n**Reason (R):** `len(s)` counts `NaN` entries, whereas `s.mean()` divides only by `s.count()` (non-`NaN` values).",
            "options": [
              "Both A and R are true and R is the correct explanation of A.",
              "Both A and R are true but R is not the correct explanation of A.",
              "A is true but R is false.",
              "A is false but R is true."
            ],
            "answerIndex": 3,
            "rubric": "1 mark for D: A is false, R is true."
          },
          {
            "id": "q15",
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Assertion-Reason · dropna axis=1",
            "question": "**Assertion (A):** `df.dropna(axis=1)` removes any column that has at least one `NaN`.\n**Reason (R):** `axis=1` operates along columns and the default value of `how` is `'any'`.",
            "options": [
              "Both A and R are true and R is the correct explanation of A.",
              "Both A and R are true but R is not the correct explanation of A.",
              "A is true but R is false.",
              "A is false but R is true."
            ],
            "answerIndex": 0,
            "rubric": "1 mark for A: Both true and R explains A."
          },
          {
            "id": "q16",
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "HOTS · SQL HAVING Equivalent",
            "question": "Write a Pandas equivalent for the SQL query below (assuming DataFrame `sales`):\n```sql\nSELECT Region, COUNT(*) AS Orders, SUM(Amount) AS Total\nFROM SALES\nWHERE Year = 2026\nGROUP BY Region\nHAVING SUM(Amount) > 50000\nORDER BY Total DESC;\n```",
            "hint": "Filter first (`sales[sales['Year']==2026]`), then `groupby().agg()`, then filter `Total > 50000`, then `sort_values()`.",
            "rubric": "0.5 mark for WHERE filter; 0.5 mark for groupby+agg; 0.5 mark for HAVING filter; 0.5 mark for sort_values DESC.",
            "modelAnswer": "```python\ns26 = sales[sales['Year'] == 2026]\ngrp = s26.groupby('Region')['Amount'].agg(Orders='count', Total='sum')\nres = grp[grp['Total'] > 50000].sort_values(by='Total', ascending=False)\nprint(res)\n```"
          },
          {
            "id": "q17",
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "HOTS · Variance/Std Hand Calculation",
            "question": "Given `s = pd.Series([2, 4, 6])`, manually calculate `s.mean()`, `s.var()` (sample variance with `ddof=1`), and `s.std()`.",
            "hint": "Squared deviations from mean 4 are `4, 0, 4`.",
            "rubric": "0.5 mark mean; 1 mark var (8/2 = 4.0); 0.5 mark std (sqrt(4) = 2.0).",
            "modelAnswer": "- **`s.mean()`** = `(2 + 4 + 6) / 3` = **`4.0`**\n- Deviations from mean: `-2, 0, +2` → squared deviations: `4, 0, 4` → sum = `8`\n- **`s.var()`** (`ddof=1`, divisor `n - 1 = 2`) = `8 / 2` = **`4.0`**\n- **`s.std()`** = `√4.0` = **`2.0`**"
          },
          {
            "id": "q18",
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "HOTS · Group-wise Imputation",
            "question": "Suppose `emp` has columns `['Dept', 'Salary']` with missing salaries. Explain conceptually (or write code) why filling missing `Salary` with the **department-wise mean** is better than filling with a global `0`.",
            "hint": "Consider bias introduced in IT vs Intern/Support salaries.",
            "rubric": "1 mark for explaining statistical accuracy/no artificial drop; 1 mark for valid explanation or code snippet.",
            "modelAnswer": "Filling missing salaries with `0` artificially drags down averages and creates unrealistic outliers. Filling with the **overall mean** blurs differences between high-paying (e.g., IT) and lower-paying departments. Imputing with the **department-wise mean** preserves each department's distribution:\n```python\nemp['Salary'] = emp['Salary'].fillna(\n    emp.groupby('Dept')['Salary'].transform('mean')\n)\n```"
          },
          {
            "id": "q19",
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "HOTS · Output Tracing merge + fillna",
            "question": "Trace and write the exact output of:\n```python\nimport pandas as pd\na = pd.DataFrame({'ID': [1, 2, 3], 'V1': [10, 20, 30]})\nb = pd.DataFrame({'ID': [2, 3, 4], 'V2': [5, 15, 25]})\nm = pd.merge(a, b, on='ID', how='outer').fillna(0)\nm['Sum'] = m['V1'] + m['V2']\nprint(m.sort_values('Sum', ascending=False).head(2))\n```",
            "hint": "Sum values: ID1=10, ID2=25, ID3=45, ID4=25. `fillna(0)` turns float NaNs to `0.0`.",
            "rubric": "1 mark for correct outer merge + fillna; 1 mark for Sum values; 1 mark for top-2 sorted output.",
            "modelAnswer": "Merged & filled values:\n- ID 1: `V1=10.0, V2=0.0, Sum=10.0`\n- ID 2: `V1=20.0, V2=5.0, Sum=25.0`\n- ID 3: `V1=30.0, V2=15.0, Sum=45.0`\n- ID 4: `V1=0.0, V2=25.0, Sum=25.0`\n\nOutput of top 2 rows sorted descending by `Sum`:\n```text\n   ID    V1    V2   Sum\n2   3  30.0  15.0  45.0\n1   2  20.0   5.0  25.0\n```"
          },
          {
            "id": "q20",
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "HOTS · Missing Data Debugging",
            "question": "Trace the exact shapes after EACH operation on this 4×3 DataFrame `df`:\n```text\n     A    B    C\n0  1.0  NaN  3.0\n1  NaN  NaN  NaN\n2  4.0  5.0  6.0\n3  7.0  NaN  NaN\n```\n(a) `df.dropna(axis=0, how='any').shape`\n(b) `df.dropna(axis=1, thresh=2).shape`\n(c) `df.dropna(axis=0, subset=['A', 'C']).shape`",
            "hint": "Count non-NaN values per column for (b): A has 3, B has 1, C has 2.",
            "rubric": "1 mark for each exact shape tuple.",
            "modelAnswer": "(a) **`(1, 3)`** — only row `2` has no `NaN` values.\n(b) **`(4, 2)`** — column non-null counts: `A=3, B=1, C=2`; only `A` and `C` meet `thresh=2`.\n(c) **`(2, 3)`** — checking only columns `A` and `C`, rows `0` and `2` have both non-null."
          },
          {
            "id": "q21",
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "HOTS · Multi-Index Concat vs Merge",
            "question": "Explain three clear differences between `pd.concat()` and `pd.merge()` in Pandas.",
            "hint": "Compare alignment axis/key, number of DataFrames combined, and duplicate column behavior.",
            "rubric": "1 mark for each valid distinction (3 × 1 = 3 marks).",
            "modelAnswer": "1. **Alignment basis:** `pd.concat()` stacks DataFrames along an axis (`axis=0` rows or `axis=1` columns) using **index/column labels**. `pd.merge()` combines DataFrames based on **matching column values** (SQL-style join).\n2. **Number of inputs:** `pd.concat()` accepts a **list of 2 or more** DataFrames/Series at once; `pd.merge()` joins **two** DataFrames per call.\n3. **Join control:** `pd.merge()` supports `inner`, `left`, `right`, and `outer` joins with `on=`/`left_on=`/`right_on=`; `pd.concat()` only supports `outer` (default) and `inner` axis alignment."
          },
          {
            "id": "q22",
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "HOTS · Hospital Analytics Pipeline",
            "question": "Two CSVs are given:\n- `patients.csv`: `PatID, Name, Dept, Age`\n- `bills.csv`: `PatID, BillAmt, PaidStatus` (some `BillAmt` cells contain `NaN`)\n\nWrite a complete Pandas script that:\n(a) Loads both files and merges them using an inner join on `'PatID'`. (1M)\n(b) Drops rows where `BillAmt` is missing AND prints how many rows were dropped. (1M)\n(c) Prints the department-wise `mean`, `median`, and `sum` of `BillAmt`. (1M)\n(d) Displays only departments whose total `BillAmt` exceeds `25000`. (1M)\n(e) Saves the sorted (by `BillAmt` descending) unpaid bills (`PaidStatus == 'No'`) to `'pending_bills.csv'` without index. (1M)",
            "hint": "Store `before = len(df)` before `dropna(subset=['BillAmt'])`.",
            "rubric": "1 mark for each part (5 × 1 = 5 marks).",
            "modelAnswer": "```python\nimport pandas as pd\n\n# (a) Load and inner-merge\npat = pd.read_csv('patients.csv')\nbills = pd.read_csv('bills.csv')\ndf = pd.merge(pat, bills, on='PatID', how='inner')\n\n# (b) Drop missing BillAmt and report count\nbefore = len(df)\ndf = df.dropna(subset=['BillAmt'])\nprint('Rows dropped:', before - len(df))\n\n# (c) Dept-wise mean, median, sum\ndept_stats = df.groupby('Dept')['BillAmt'].agg(['mean', 'median', 'sum'])\nprint(dept_stats)\n\n# (d) Departments with total > 25000\nprint(dept_stats[dept_stats['sum'] > 25000])\n\n# (e) Export unpaid bills sorted descending\npending = df[df['PaidStatus'] == 'No'].sort_values(by='BillAmt', ascending=False)\npending.to_csv('pending_bills.csv', index=False)\n```"
          },
          {
            "id": "q23",
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "HOTS · Full Trace & Edge Cases",
            "question": "Trace carefully and give the EXACT output of all 5 `print()` statements:\n```python\nimport pandas as pd\nimport numpy as np\ndf = pd.DataFrame({\n    'Team': ['A', 'B', 'A', 'B', 'A'],\n    'Score': [10, 30, np.nan, 50, 20]\n})\n\nprint(df['Score'].quantile([0.25, 0.5, 0.75]).tolist())\nprint(df.groupby('Team')['Score'].agg(['count', 'sum']))\ndf2 = df.copy()\ndf2['Score'] = df2['Score'].ffill()\nprint(df2['Score'].tolist())\nprint(df2.groupby('Team')['Score'].mean().to_dict())\nprint(df.isnull().any().any())\n```",
            "hint": "Non-null scores sorted: `[10, 20, 30, 50]` (n=4). Linear interpolation for Q1 at pos `0.25×3 = 0.75`, Q2 at `1.5`, Q3 at `2.25`!",
            "rubric": "1 mark for each exact output (5 × 1 = 5 marks).",
            "modelAnswer": "1. `df['Score'].quantile([0.25, 0.5, 0.75]).tolist()`\n   Sorted non-null: `[10, 20, 30, 50]` (indices 0, 1, 2, 3):\n   - `0.25`: pos `0.75` → `10 + 0.75*(20-10) = 17.5`\n   - `0.50`: pos `1.50` → `20 + 0.50*(30-20) = 25.0`\n   - `0.75`: pos `2.25` → `30 + 0.25*(50-30) = 35.0`\n   Output: **`[17.5, 25.0, 35.0]`**\n\n2. `df.groupby('Team')['Score'].agg(['count', 'sum'])`:\n```text\n      count   sum\nTeam             \nA         2  30.0\nB         2  80.0\n```\n\n3. `df2['Score'].tolist()` (`ffill` replaces row 2 `NaN` with `30.0`):\n   **`[10.0, 30.0, 30.0, 50.0, 20.0]`**\n\n4. `df2.groupby('Team')['Score'].mean().to_dict()`:\n   - Team A: `(10 + 30 + 20) / 3 = 20.0`\n   - Team B: `(30 + 50) / 2 = 40.0`\n   Output: **`{'A': 20.0, 'B': 40.0}`**\n\n5. `df.isnull().any().any()`:\n   **`True`** (row 2 has `NaN` in original `df`)."
          }
        ]
      }
    ]
  },
  {
    "id": "ip-ch04",
    "number": 4,
    "title": "Plotting Data Using Matplotlib",
    "unit": "Unit 1: Data Handling & Viz",
    "book": "NCERT IP Class 12",
    "weightage": 6,
    "keyTopics": [
      "Purpose of Data Visualization & importing matplotlib.pyplot as plt",
      "Line plot (plt.plot): color, linestyle, linewidth, marker, markersize",
      "Bar chart (plt.bar / plt.barh): width, height, color, multiple bars",
      "Histogram (plt.hist): bins, cumulative, histtype, orientation, edgecolor",
      "Customizing plots: title, xlabel, ylabel, xticks/yticks, legend, grid, savefig, show"
    ],
    "deletedTopics": "No chapter-level deletion for 2026-27. CBSE Class 12 IP (065) focuses on Line Plot, Bar Graph (vertical/horizontal), and Histogram with customizations; Pie Chart, Scatter Plot, Boxplot, and 3D plots are not explicitly mandated in core theory.",
    "tests": [
      {
        "id": "ip-ch04-t1",
        "title": "Matplotlib Basics — Foundation",
        "level": 1,
        "levelLabel": "Foundation",
        "durationMins": 60,
        "totalMarks": 40,
        "sourceTag": "NCERT Direct & Core (2026-27)",
        "questions": [
          {
            "id": "q1",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Import Statement",
            "question": "Which statement correctly imports the pyplot interface of Matplotlib with its standard alias?",
            "options": [
              "import matplotlib as plt",
              "import plt.matplotlib",
              "from pyplot import matplotlib as plt",
              "import matplotlib.pyplot as plt"
            ],
            "answerIndex": 3,
            "rubric": "1 mark for import matplotlib.pyplot as plt."
          },
          {
            "id": "q2",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Line Plot",
            "question": "Which function creates a **line chart** in Matplotlib?",
            "options": [
              "plt.plot()",
              "plt.line()",
              "plt.bar()",
              "plt.hist()"
            ],
            "answerIndex": 0,
            "rubric": "1 mark for plt.plot()."
          },
          {
            "id": "q3",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Bar Chart",
            "question": "Which function creates a **horizontal** bar chart in Matplotlib?",
            "options": [
              "plt.bar(h=True)",
              "plt.hbar()",
              "plt.barh()",
              "plt.bar_horizontal()"
            ],
            "answerIndex": 2,
            "rubric": "1 mark for plt.barh()."
          },
          {
            "id": "q4",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Histogram",
            "question": "Which plot type is best suited to display the **frequency distribution** of a continuous numeric variable divided into intervals?",
            "options": [
              "Histogram",
              "Bar chart",
              "Line plot",
              "Legend"
            ],
            "answerIndex": 0,
            "rubric": "1 mark for Histogram."
          },
          {
            "id": "q5",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Axis Labels",
            "question": "Which function sets the label for the horizontal (X) axis?",
            "options": [
              "plt.xtitle()",
              "plt.labelx()",
              "plt.xlabel()",
              "plt.titlex()"
            ],
            "answerIndex": 2,
            "rubric": "1 mark for plt.xlabel()."
          },
          {
            "id": "q6",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Plot Title",
            "question": "Which function sets the main heading displayed at the top of a Matplotlib chart?",
            "options": [
              "plt.header()",
              "plt.heading()",
              "plt.name()",
              "plt.title()"
            ],
            "answerIndex": 3,
            "rubric": "1 mark for plt.title()."
          },
          {
            "id": "q7",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Display Plot",
            "question": "Which function displays the generated plot window on screen?",
            "options": [
              "plt.display()",
              "plt.show()",
              "plt.render()",
              "plt.print()"
            ],
            "answerIndex": 1,
            "rubric": "1 mark for plt.show()."
          },
          {
            "id": "q8",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Save Plot",
            "question": "Which function saves the current figure to an image file such as `'chart.png'`?",
            "options": [
              "plt.save('chart.png')",
              "plt.export('chart.png')",
              "plt.savefig('chart.png')",
              "plt.to_png('chart.png')"
            ],
            "answerIndex": 2,
            "rubric": "1 mark for plt.savefig()."
          },
          {
            "id": "q9",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Legend",
            "question": "To display a legend box on a plot, you must first pass the `label=` argument to the plotting function and then call:",
            "options": [
              "plt.show_label()",
              "plt.legend()",
              "plt.labels()",
              "plt.key()"
            ],
            "answerIndex": 1,
            "rubric": "1 mark for plt.legend()."
          },
          {
            "id": "q10",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Line Color Code",
            "question": "In Matplotlib shorthand color codes, which character represents **green**?",
            "options": [
              "'r'",
              "'b'",
              "'g'",
              "'k'"
            ],
            "answerIndex": 2,
            "rubric": "1 mark for 'g' ('k' is black, 'r' is red, 'b' is blue)."
          },
          {
            "id": "q11",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Histogram Bins",
            "question": "What is the default number of bins in `plt.hist(data)` if `bins` is not specified?",
            "options": [
              "10",
              "5",
              "20",
              "100"
            ],
            "answerIndex": 0,
            "rubric": "1 mark for 10."
          },
          {
            "id": "q12",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Grid",
            "question": "Which statement enables background grid lines on a Matplotlib plot?",
            "options": [
              "plt.lines(True)",
              "plt.grid(True)",
              "plt.mesh(True)",
              "plt.background('grid')"
            ],
            "answerIndex": 1,
            "rubric": "1 mark for plt.grid(True)."
          },
          {
            "id": "q13",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Format String",
            "question": "In `plt.plot(x, y, 'r--o')`, what does `'--'` specify?",
            "options": [
              "Solid line",
              "Circle marker",
              "Dotted line",
              "Dashed line"
            ],
            "answerIndex": 3,
            "rubric": "1 mark for Dashed line (`:` is dotted, `-` is solid, `-.` is dash-dot)."
          },
          {
            "id": "q14",
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Assertion-Reason · Bar vs Histogram",
            "question": "**Assertion (A):** In a bar chart, gaps are kept between bars representing discrete categories.\n**Reason (R):** A histogram displays frequency over continuous numeric intervals (bins), so adjacent bars normally touch each other.",
            "options": [
              "Both A and R are true and R is the correct explanation of A.",
              "Both A and R are true but R is not the correct explanation of A.",
              "A is true but R is false.",
              "A is false but R is true."
            ],
            "answerIndex": 1,
            "rubric": "1 mark for B: Both statements are true, though R describes histograms rather than directly explaining why categorical bars are spaced."
          },
          {
            "id": "q15",
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Assertion-Reason · savefig before show",
            "question": "**Assertion (A):** `plt.savefig('plot.png')` should be called **after** `plt.show()` to save the drawn chart properly.\n**Reason (R):** Calling `plt.show()` displays the figure and clears the active figure buffer in many backends, leaving a blank image if saved afterward.",
            "options": [
              "Both A and R are true and R is the correct explanation of A.",
              "Both A and R are true but R is not the correct explanation of A.",
              "A is true but R is false.",
              "A is false but R is true."
            ],
            "answerIndex": 3,
            "rubric": "1 mark for D: A is false (savefig MUST be called BEFORE show), R is true."
          },
          {
            "id": "q16",
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Purpose of Data Visualization",
            "question": "State any two purposes/advantages of **Data Visualization** in data analysis.",
            "hint": "Think about spotting trends, outliers, and communicating findings quickly.",
            "rubric": "1 mark for each valid advantage (any 2).",
            "modelAnswer": "1. **Quick pattern & trend recognition:** Visual charts (like line plots) make upward/downward trends, seasonality, and correlations immediately obvious compared to raw tables.\n2. **Outlier & anomaly detection:** Histograms and plots help quickly spot unusual spikes, gaps, or errors in large datasets.\n3. **Effective communication:** Charts convey complex analytical insights clearly to both technical and non-technical audiences."
          },
          {
            "id": "q17",
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Bar Chart vs Histogram",
            "question": "List two clear differences between a **Bar Graph** and a **Histogram**.",
            "hint": "Compare data type (categorical vs continuous) and spacing/reordering.",
            "rubric": "1 mark for each valid difference.",
            "modelAnswer": "1. **Type of data:** A **Bar Graph** compares **categorical/discrete** variables (e.g., subjects, cities), while a **Histogram** shows the frequency distribution of **continuous numerical** data grouped into bins.\n2. **Gaps & bar order:** Bar graphs typically have **gaps** between bars and bars can be reordered freely; histograms have **no gaps** between adjacent bins and bins must stay in numerical order."
          },
          {
            "id": "q18",
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Simple Line Plot Code",
            "question": "Write Python code using Matplotlib to plot a line chart of temperature `temps = [22, 25, 27, 24, 21]` over `days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri']` with title `'Weekly Temp'`, X-label `'Day'`, and Y-label `'°C'`.",
            "hint": "Import `matplotlib.pyplot as plt`, call `plot()`, set labels/title, then `show()`.",
            "rubric": "0.5M import, 0.5M plt.plot, 0.5M labels/title, 0.5M plt.show().",
            "modelAnswer": "```python\nimport matplotlib.pyplot as plt\n\ndays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri']\ntemps = [22, 25, 27, 24, 21]\n\nplt.plot(days, temps)\nplt.title('Weekly Temp')\nplt.xlabel('Day')\nplt.ylabel('°C')\nplt.show()\n```"
          },
          {
            "id": "q19",
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Line Plot Customization Parameters",
            "question": "Explain the purpose of the following three parameters of `plt.plot()` with valid example values:\n(a) `linestyle`\n(b) `marker`\n(c) `linewidth`",
            "hint": "Give concrete values like `'--'`, `'^'`, `2.5`.",
            "rubric": "1 mark for each parameter's purpose + example value.",
            "modelAnswer": "(a) **`linestyle` (or `ls`):** Controls the pattern of the connecting line (e.g., `'-'` solid, `'--'` dashed, `':'` dotted, `'-.'` dash-dot).\n(b) **`marker`:** Specifies the symbol drawn at each individual data point (e.g., `'o'` circle, `'s'` square, `'^'` triangle, `'*'` star).\n(c) **`linewidth` (or `lw`):** Controls the thickness of the line in points (e.g., `linewidth=2.5`)."
          },
          {
            "id": "q20",
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Histogram Code",
            "question": "Write a Python program to plot a histogram for student marks:\n`marks = [45, 52, 58, 63, 67, 71, 74, 78, 82, 85, 91, 96]`\nwith explicit bin edges `[40, 50, 60, 70, 80, 90, 100]`, skyblue bar color, black edges (`edgecolor`), proper title and axis labels, and save it as `'marks_hist.png'`.",
            "hint": "Call `plt.savefig()` BEFORE `plt.show()`.",
            "rubric": "1M `plt.hist` with bins/color/edgecolor; 1M title/labels; 1M `savefig` before `show`.",
            "modelAnswer": "```python\nimport matplotlib.pyplot as plt\n\nmarks = [45, 52, 58, 63, 67, 71, 74, 78, 82, 85, 91, 96]\nbins = [40, 50, 60, 70, 80, 90, 100]\n\nplt.hist(marks, bins=bins, color='skyblue', edgecolor='black')\nplt.title('Distribution of Student Marks')\nplt.xlabel('Marks Range')\nplt.ylabel('Number of Students')\nplt.savefig('marks_hist.png')\nplt.show()\n```"
          },
          {
            "id": "q21",
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Bar Chart with Custom Color",
            "question": "Write a Python program to plot a **horizontal bar chart** showing medals won by four houses:\n- Houses: `['Red', 'Blue', 'Green', 'Yellow']`\n- Medals: `[14, 19, 12, 16]`\nSet matching bar colors, title `'Sports Day Medals'`, and appropriate axis labels.",
            "hint": "Remember for `plt.barh()`, the categorical labels are on the **Y-axis** and counts are on the **X-axis**!",
            "rubric": "1.5M `plt.barh` with colors; 1M correct X/Y labels + title; 0.5M `plt.show()`.",
            "modelAnswer": "```python\nimport matplotlib.pyplot as plt\n\nhouses = ['Red', 'Blue', 'Green', 'Yellow']\nmedals = [14, 19, 12, 16]\n\nplt.barh(houses, medals, color=['red', 'blue', 'green', 'gold'])\nplt.title('Sports Day Medals')\nplt.xlabel('Number of Medals')\nplt.ylabel('House')\nplt.show()\n```"
          },
          {
            "id": "q22",
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "Case Study · Multi-Line Comparison Chart",
            "question": "Write a complete Matplotlib program to compare monthly sales (in ₹ lakhs) of two branches across `['Jan', 'Feb', 'Mar', 'Apr', 'May']`:\n- `branch_a = [20, 25, 22, 30, 35]`\n- `branch_b = [18, 28, 26, 29, 32]`\n\nRequirements:\n1. Plot Branch A with a solid blue line and circle markers (`label='Branch A'`). (1M)\n2. Plot Branch B with a dashed red line and square markers (`label='Branch B'`). (1M)\n3. Add title `'Monthly Sales Comparison'`, X-label `'Month'`, and Y-label `'Sales (₹ Lakhs)'`. (1M)\n4. Enable grid lines and display the legend in the `'upper left'` corner. (1M)\n5. Save the chart as `'sales_cmp.png'` and then display it. (1M)",
            "hint": "Use `loc='upper left'` in `plt.legend()`.",
            "rubric": "1 mark for each requirement met (5 × 1 = 5 marks).",
            "modelAnswer": "```python\nimport matplotlib.pyplot as plt\n\nmonths = ['Jan', 'Feb', 'Mar', 'Apr', 'May']\nbranch_a = [20, 25, 22, 30, 35]\nbranch_b = [18, 28, 26, 29, 32]\n\nplt.plot(months, branch_a, color='blue', linestyle='-', marker='o', label='Branch A')\nplt.plot(months, branch_b, color='red', linestyle='--', marker='s', label='Branch B')\n\nplt.title('Monthly Sales Comparison')\nplt.xlabel('Month')\nplt.ylabel('Sales (₹ Lakhs)')\nplt.grid(True)\nplt.legend(loc='upper left')\nplt.savefig('sales_cmp.png')\nplt.show()\n```"
          },
          {
            "id": "q23",
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "Case Study · Pandas DataFrame to Bar Chart",
            "question": "A Pandas DataFrame `df` stores pass percentages:\n```text\n   Year  Sci  Hum\n0  2023   88   82\n1  2024   91   85\n2  2025   90   89\n3  2026   94   92\n```\nWrite a Python program to create a **grouped (side-by-side) vertical bar chart** comparing `'Sci'` and `'Hum'` pass percentages across years using `numpy` positions (`np.arange(len(df))`) and bar width `0.35`, with:\n- Distinct colors and legend labels (`'Science'`, `'Humanities'`),\n- Year labels centered under each pair via `plt.xticks()`,\n- Title, axis labels, and Y-axis range `70` to `100` (`plt.ylim(70, 100)`).",
            "hint": "Shift the second bar series by `+ width` and place ticks at `x + width/2`.",
            "rubric": "1M position array; 1.5M two shifted `plt.bar` calls; 1M `xticks` centering; 1M title/labels/`ylim`; 0.5M legend+show.",
            "modelAnswer": "```python\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\n\ndf = pd.DataFrame({\n    'Year': [2023, 2024, 2025, 2026],\n    'Sci': [88, 91, 90, 94],\n    'Hum': [82, 85, 89, 92]\n})\n\nx = np.arange(len(df['Year']))\nw = 0.35\n\nplt.bar(x, df['Sci'], width=w, color='teal', label='Science')\nplt.bar(x + w, df['Hum'], width=w, color='orange', label='Humanities')\n\nplt.xticks(x + w / 2, df['Year'])\nplt.ylim(70, 100)\nplt.title('Stream-wise Pass Percentage (2023-2026)')\nplt.xlabel('Year')\nplt.ylabel('Pass %')\nplt.legend()\nplt.show()\n```"
          }
        ]
      },
      {
        "id": "ip-ch04-t2",
        "title": "Matplotlib Customization — Board Standard",
        "level": 2,
        "levelLabel": "Board Standard",
        "durationMins": 75,
        "totalMarks": 40,
        "sourceTag": "Sample Paper 2026-27 Style",
        "questions": [
          {
            "id": "q1",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Format String · Color 'k'",
            "question": "In Matplotlib, what color does the single-character shorthand `'k'` represent?",
            "options": [
              "Khaki",
              "Black",
              "Cyan",
              "Magenta"
            ],
            "answerIndex": 1,
            "rubric": "1 mark for Black ('c' is cyan, 'm' is magenta, 'b' is blue)."
          },
          {
            "id": "q2",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Markers · Diamond",
            "question": "Which marker code draws a **diamond** marker on a line plot?",
            "options": [
              "'s'",
              "'^'",
              "'D'",
              "'*'"
            ],
            "answerIndex": 2,
            "rubric": "1 mark for 'D' ('s' square, '^' triangle up, '*' star)."
          },
          {
            "id": "q3",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Bar Width Default",
            "question": "What is the default bar `width` in `plt.bar()`?",
            "options": [
              "0.8",
              "0.5",
              "1.0",
              "0.35"
            ],
            "answerIndex": 0,
            "rubric": "1 mark for 0.8 (leaving 0.2 gap between consecutive integer positions)."
          },
          {
            "id": "q4",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Histogram histtype",
            "question": "Which `histtype` draws an **unfilled outline** histogram without filled bars?",
            "options": [
              "'bar'",
              "'line'",
              "'outline'",
              "'step'"
            ],
            "answerIndex": 3,
            "rubric": "1 mark for 'step' ('stepfilled' draws filled outline without inner edges)."
          },
          {
            "id": "q5",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Horizontal Bar Thickness",
            "question": "To change the thickness of bars in a **horizontal** bar chart `plt.barh()`, which parameter is used?",
            "options": [
              "width",
              "thickness",
              "size",
              "height"
            ],
            "answerIndex": 3,
            "rubric": "1 mark for height (width is for vertical plt.bar)."
          },
          {
            "id": "q6",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Cumulative Histogram",
            "question": "Setting which parameter to `True` in `plt.hist()` draws a cumulative frequency histogram?",
            "options": [
              "running=True",
              "cumulative=True",
              "total=True",
              "stacked=True"
            ],
            "answerIndex": 1,
            "rubric": "1 mark for cumulative=True."
          },
          {
            "id": "q7",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "DataFrame.plot()",
            "question": "Which `kind` argument in `df.plot(kind=...)` plots a vertical bar chart directly from a Pandas DataFrame?",
            "options": [
              "'column'",
              "'bar'",
              "'bars'",
              "'vbar'"
            ],
            "answerIndex": 1,
            "rubric": "1 mark for 'bar' ('barh' is horizontal, 'line' is default, 'hist' is histogram)."
          },
          {
            "id": "q8",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Single Sequence plot()",
            "question": "If you run `plt.plot([10, 20, 30])` with only ONE list passed, what values are automatically used for the X-axis?",
            "options": [
              "[1, 2, 3]",
              "[10, 20, 30]",
              "[0, 1, 2]",
              "Raises TypeError"
            ],
            "answerIndex": 2,
            "rubric": "1 mark for [0, 1, 2] (0-based integer indices)."
          },
          {
            "id": "q9",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Axis Limits",
            "question": "Which function restricts the visible Y-axis range from `0` to `100`?",
            "options": [
              "plt.yrange(0, 100)",
              "plt.ylim(0, 100)",
              "plt.yticks(0, 100)",
              "plt.axis_y(0, 100)"
            ],
            "answerIndex": 1,
            "rubric": "1 mark for plt.ylim(0, 100)."
          },
          {
            "id": "q10",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Legend Location",
            "question": "What does `loc='best'` (or `loc=0`) do inside `plt.legend()`?",
            "options": [
              "Always puts legend at top-right",
              "Places legend outside the figure",
              "Hides the legend if crowded",
              "Automatically chooses a position with minimal overlap over data"
            ],
            "answerIndex": 3,
            "rubric": "1 mark for D."
          },
          {
            "id": "q11",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Marker Size & Edge",
            "question": "Which parameter controls the size of point markers in `plt.plot()`?",
            "options": [
              "msize",
              "width",
              "pointsize",
              "markersize"
            ],
            "answerIndex": 3,
            "rubric": "1 mark for markersize (short alias: `ms`)."
          },
          {
            "id": "q12",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Rotate X-tick Labels",
            "question": "Which statement rotates X-axis tick labels by `45` degrees to prevent overlapping text?",
            "options": [
              "plt.xlabel(rotation=45)",
              "plt.rotate_x(45)",
              "plt.xticks(rotation=45)",
              "plt.xaxis(angle=45)"
            ],
            "answerIndex": 2,
            "rubric": "1 mark for plt.xticks(rotation=45)."
          },
          {
            "id": "q13",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Histogram Orientation",
            "question": "Which argument turns `plt.hist()` bars horizontal?",
            "options": [
              "horizontal=True",
              "kind='barh'",
              "axis=1",
              "orientation='horizontal'"
            ],
            "answerIndex": 3,
            "rubric": "1 mark for orientation='horizontal'."
          },
          {
            "id": "q14",
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Assertion-Reason · Multiple Calls",
            "question": "**Assertion (A):** Calling `plt.plot(x, y1)` and then `plt.plot(x, y2)` before `plt.show()` overlays both lines on the same chart.\n**Reason (R):** Pyplot maintains a single active axes/figure until `plt.show()` or `plt.figure()` is called.",
            "options": [
              "Both A and R are true and R is the correct explanation of A.",
              "Both A and R are true but R is not the correct explanation of A.",
              "A is true but R is false.",
              "A is false but R is true."
            ],
            "answerIndex": 0,
            "rubric": "1 mark for A: Both true and R accurately explains A."
          },
          {
            "id": "q15",
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Assertion-Reason · Legend without Labels",
            "question": "**Assertion (A):** Calling `plt.legend()` automatically reads labels from `plt.title()` if no `label=` argument was provided in `plt.plot()`.\n**Reason (R):** A legend displays handles and labels defined via the `label=` parameter of plotted artists.",
            "options": [
              "Both A and R are true and R is the correct explanation of A.",
              "Both A and R are true but R is not the correct explanation of A.",
              "A is true but R is false.",
              "A is false but R is true."
            ],
            "answerIndex": 3,
            "rubric": "1 mark for D: A is false (triggers warning 'No artists with labels found'), R is true."
          },
          {
            "id": "q16",
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Debugging Matplotlib Code",
            "question": "Identify and fix the **two errors** in the code below:\n```python\nimport matplotlib as plt\nplt.bar(['A', 'B', 'C'], [10, 20, 30], height=0.5)\nplt.xlabel('Category')\nplt.show()\n```",
            "hint": "Check the import module and parameter valid for vertical `plt.bar()`.",
            "rubric": "1 mark for fixing import to `matplotlib.pyplot as plt`; 1 mark for replacing `height=0.5` with `width=0.5`.",
            "modelAnswer": "**Errors fixed:**\n1. `import matplotlib as plt` imports the top-level package, not `pyplot` (no `bar`/`xlabel`/`show` methods). Change to `import matplotlib.pyplot as plt`.\n2. Vertical `plt.bar()` uses `width=0.5`, NOT `height=0.5` (`height` is for `plt.barh()`).\n\n**Corrected code:**\n```python\nimport matplotlib.pyplot as plt\nplt.bar(['A', 'B', 'C'], [10, 20, 30], width=0.5)\nplt.xlabel('Category')\nplt.show()\n```"
          },
          {
            "id": "q17",
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Plot Choosing Justification",
            "question": "Recommend the most suitable chart type (Line / Bar / Histogram) for each scenario and justify briefly:\n(a) Showing daily closing stock price over 30 days.\n(b) Showing the age distribution (0–10, 10–20, ..., 60–70) of 500 citizens.",
            "hint": "Time trend vs continuous frequency bins.",
            "rubric": "1 mark for each correct chart + reason.",
            "modelAnswer": "(a) **Line Plot (`plt.plot`)** — best for showing **continuous trends over time** (daily stock price changes).\n(b) **Histogram (`plt.hist`)** — best for displaying the **frequency distribution** of continuous numeric data grouped into equal intervals (age bins)."
          },
          {
            "id": "q18",
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "xticks & yticks",
            "question": "Explain how `plt.xticks(pos, labels)` customizes a Matplotlib chart, giving a concise example replacing numeric ticks `[1, 2, 3]` with `['Q1', 'Q2', 'Q3']`.",
            "hint": "First argument = tick positions; second argument = displayed text labels.",
            "rubric": "1 mark for explanation; 1 mark for valid example.",
            "modelAnswer": "`plt.xticks(pos, labels)` places tick marks at numeric positions `pos` on the X-axis and prints the corresponding text strings from `labels`.\n```python\nplt.xticks([1, 2, 3], ['Q1', 'Q2', 'Q3'])\n```"
          },
          {
            "id": "q19",
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Reading Histogram Bin Counts",
            "question": "Consider the following code:\n```python\nimport matplotlib.pyplot as plt\ndata = [12, 15, 19, 20, 22, 28, 30, 35, 39, 40]\nplt.hist(data, bins=[10, 20, 30, 40])\nplt.show()\n```\nDetermine the exact **frequency (bar height)** of each bin: `[10, 20)`, `[20, 30)`, and `[30, 40]`. Remember Matplotlib's rightmost bin rule!",
            "hint": "In Matplotlib histograms, every bin is half-open `[a, b)` EXCEPT the **last bin**, which is closed `[c, d]`!",
            "rubric": "1 mark for each exact bin count.",
            "modelAnswer": "- Bin 1 **`[10, 20)`**: values `12, 15, 19` → frequency = **`3`**\n- Bin 2 **`[20, 30)`**: values `20, 22, 28` → frequency = **`3`**\n- Bin 3 **`[30, 40]`** *(inclusive on both ends)*: values `30, 35, 39, 40` → frequency = **`4`**"
          },
          {
            "id": "q20",
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Plotting Directly from Pandas Series",
            "question": "Given a Pandas Series `s = pd.Series([35, 42, 50, 48], index=['CS', 'IP', 'Maths', 'Phy'])`, write Python code to plot a vertical bar chart directly using `s.plot()` with custom title `'Enrollment'`, teal bar color, Y-label `'Students'`, and rotated horizontal X-tick labels (`rotation=0`).",
            "hint": "Pass `kind='bar', color='teal', rot=0` to `s.plot()`.",
            "rubric": "1.5M `s.plot(kind='bar', ...)`; 1M title/ylabel; 0.5M `plt.show()`.",
            "modelAnswer": "```python\nimport pandas as pd\nimport matplotlib.pyplot as plt\n\ns = pd.Series([35, 42, 50, 48], index=['CS', 'IP', 'Maths', 'Phy'])\ns.plot(kind='bar', color='teal', rot=0, title='Enrollment')\nplt.xlabel('Subject')\nplt.ylabel('Students')\nplt.show()\n```"
          },
          {
            "id": "q21",
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Code Fill-in-the-Blanks",
            "question": "Fill in the 3 missing statements/parameters to produce a dashed green line with triangle markers, a legend, and saved PDF file `'out.pdf'`:\n```python\nimport matplotlib.pyplot as plt\nx = [1, 2, 3, 4]\ny = [10, 20, 15, 25]\nplt.plot(x, y, _________, label='Trend')   # Statement 1\n_________                                  # Statement 2 (show legend)\n_________                                  # Statement 3 (save as out.pdf)\nplt.show()\n```",
            "hint": "Format string `'g--^'`, `plt.legend()`, `plt.savefig('out.pdf')`.",
            "rubric": "1 mark for each correct blank.",
            "modelAnswer": "- **Statement 1:** `'g--^'` *(or `color='green', linestyle='--', marker='^'`)*\n- **Statement 2:** `plt.legend()`\n- **Statement 3:** `plt.savefig('out.pdf')`"
          },
          {
            "id": "q22",
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "Case Study · CSV to Line & Bar Charts",
            "question": "A CSV file `'rainfall.csv'` has columns `Month` (`Jan`–`Jun`) and `Rain_mm`. Write a Python script using Pandas and Matplotlib to:\n(a) Read `'rainfall.csv'` into a DataFrame `rf`. (1M)\n(b) Plot a **line chart** of `Rain_mm` against `Month` with magenta dash-dot line, star markers of size `10`, and `linewidth=2`. (1.5M)\n(c) Add title `'First-Half Rainfall 2026'`, X-label `'Month'`, Y-label `'Rainfall (mm)'`, and grid. (1M)\n(d) Save the chart as `'rain_line.png'` before displaying it. (1M)\n(e) Briefly explain why `plt.figure()` would be needed if you wanted to draw a **second separate** bar chart in the same script. (0.5M)",
            "hint": "Use `color='m'`, `linestyle='-.'`, `marker='*'`, `markersize=10`.",
            "rubric": "(a) 1M, (b) 1.5M, (c) 1M, (d) 1M, (e) 0.5M.",
            "modelAnswer": "```python\nimport pandas as pd\nimport matplotlib.pyplot as plt\n\n# (a) Load CSV\nrf = pd.read_csv('rainfall.csv')\n\n# (b) Line plot\nplt.plot(\n    rf['Month'], rf['Rain_mm'],\n    color='m', linestyle='-.', marker='*', markersize=10, linewidth=2\n)\n\n# (c) Labels, title, grid\nplt.title('First-Half Rainfall 2026')\nplt.xlabel('Month')\nplt.ylabel('Rainfall (mm)')\nplt.grid(True)\n\n# (d) Save before show\nplt.savefig('rain_line.png')\nplt.show()\n```\n(e) Without calling `plt.figure()` (after or before), Matplotlib plots the second chart on the **same axes** instead of opening a fresh blank canvas."
          },
          {
            "id": "q23",
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "Case Study · Stacked vs Grouped Bar & Histogram",
            "question": "A teacher collected test scores for two sections:\n- `sec_a = [55, 62, 68, 70, 72, 75, 81, 88, 92, 95]`\n- `sec_b = [48, 54, 60, 65, 69, 71, 77, 80, 84, 90]`\n\nWrite a Python program to:\n1. Plot **overlapping/side-by-side histograms** of `sec_a` and `sec_b` on the same axes with explicit bins `[40, 50, 60, 70, 80, 90, 100]` and labels `'Section A'`, `'Section B'`. (2M)\n2. Set `alpha=0.6` (transparency) so overlapping regions remain visible, plus black edges. (1M)\n3. Add title `'Score Distribution: Sec A vs Sec B'`, axis labels, and legend. (1M)\n4. Add a vertical reference line or explain **one** key advantage of `histtype='step'` over filled bars for comparing two distributions. (1M)",
            "hint": "Call `plt.hist()` twice with the same `bins` list, or pass `[sec_a, sec_b]` as a list!",
            "rubric": "2M two hist calls with bins & labels; 1M alpha + edgecolor; 1M title/labels/legend; 1M valid advantage of `histtype='step'`.",
            "modelAnswer": "```python\nimport matplotlib.pyplot as plt\n\nsec_a = [55, 62, 68, 70, 72, 75, 81, 88, 92, 95]\nsec_b = [48, 54, 60, 65, 69, 71, 77, 80, 84, 90]\nbins = [40, 50, 60, 70, 80, 90, 100]\n\nplt.hist(sec_a, bins=bins, alpha=0.6, edgecolor='black', label='Section A')\nplt.hist(sec_b, bins=bins, alpha=0.6, edgecolor='black', label='Section B')\n\nplt.title('Score Distribution: Sec A vs Sec B')\nplt.xlabel('Score Range')\nplt.ylabel('Frequency')\nplt.legend()\nplt.show()\n```\n**Advantage of `histtype='step'`:** Because it draws unfilled outline step-lines instead of solid colored rectangles, neither distribution obscures the other even when frequencies overlap completely."
          }
        ]
      },
      {
        "id": "ip-ch04-t3",
        "title": "Matplotlib HOTS & Output Analysis — Mastery",
        "level": 3,
        "levelLabel": "Mastery / Tough",
        "durationMins": 90,
        "totalMarks": 40,
        "sourceTag": "HOTS, Query/Output Tracing (2026-27)",
        "questions": [
          {
            "id": "q1",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "HOTS · Mismatched Array Lengths",
            "question": "What happens when you execute `plt.plot([1, 2, 3], [10, 20])`?",
            "options": [
              "Plots 2 points ignoring 3",
              "Raises ValueError (x and y must have same first dimension)",
              "Fills missing y with 0",
              "Draws horizontal line"
            ],
            "answerIndex": 1,
            "rubric": "1 mark for B."
          },
          {
            "id": "q2",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "HOTS · Histogram Bin Edge Inclusivity",
            "question": "For `bins=[0, 10, 20]` and `data=[0, 10, 20]`, what are the frequencies of the two bins `[0, 10)` and `[10, 20]`?",
            "options": [
              "[1, 2]",
              "[2, 1]",
              "[1, 1]",
              "[2, 2]"
            ],
            "answerIndex": 0,
            "rubric": "1 mark for [1, 2]: 0 is in [0, 10); 10 and 20 are both in final closed bin [10, 20]."
          },
          {
            "id": "q3",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "HOTS · savefig dpi",
            "question": "Which parameter in `plt.savefig('fig.png', ...)` increases image resolution (dots per inch)?",
            "options": [
              "res=300",
              "quality=300",
              "dpi=300",
              "size=300"
            ],
            "answerIndex": 2,
            "rubric": "1 mark for dpi=300."
          },
          {
            "id": "q4",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "HOTS · markeredgecolor & markerfacecolor",
            "question": "In `plt.plot(x, y, marker='o', mfc='yellow', mec='red')`, how does each circular marker appear?",
            "options": [
              "Yellow fill with red border",
              "Red fill with yellow border",
              "Solid yellow line",
              "Solid red line"
            ],
            "answerIndex": 0,
            "rubric": "1 mark for A (`mfc` = markerfacecolor, `mec` = markeredgecolor)."
          },
          {
            "id": "q5",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "HOTS · Only Markers (No Line)",
            "question": "Which format string draws **only** blue circle markers with NO connecting line in `plt.plot(x, y, ...)`?",
            "options": [
              "'b-o'",
              "'bo'",
              "'b--'",
              "'b:o'"
            ],
            "answerIndex": 1,
            "rubric": "1 mark for 'bo' (omitting line-style character disables the connecting line)."
          },
          {
            "id": "q6",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "HOTS · Stacked Bar Chart",
            "question": "To stack bar series `y2` directly on top of `y1` in `plt.bar()`, which parameter is passed for `y2`?",
            "options": [
              "top=y1",
              "stack=y1",
              "offset=y1",
              "bottom=y1"
            ],
            "answerIndex": 3,
            "rubric": "1 mark for bottom=y1 (for horizontal `plt.barh()`, it is `left=y1`)."
          },
          {
            "id": "q7",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "HOTS · plt.bar with same x",
            "question": "Calling `plt.bar(x, y1)` followed by `plt.bar(x, y2)` with identical `x` and NO `bottom=` or X-offset results in:",
            "options": [
              "Grouped side-by-side bars",
              "Stacked bars",
              "Overlapping bars where y2 covers y1",
              "SyntaxError"
            ],
            "answerIndex": 2,
            "rubric": "1 mark for C."
          },
          {
            "id": "q8",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "HOTS · Histogram Return Value",
            "question": "What does `plt.hist(data, bins=5)` return as a 3-tuple `(n, bins, patches)`?",
            "options": [
              "Mean, median, mode",
              "Bin counts array, bin edges array (len 6), list of bar patches",
              "X ticks, Y ticks, legend",
              "None"
            ],
            "answerIndex": 1,
            "rubric": "1 mark for B (5 bins require 6 boundary edges)."
          },
          {
            "id": "q9",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "HOTS · Side-by-Side Histograms",
            "question": "Passing a list of two datasets `plt.hist([a, b], bins=5)` draws:",
            "options": [
              "Only dataset a",
              "Side-by-side bars inside each bin by default",
              "Stacked histogram by default",
              "TypeError"
            ],
            "answerIndex": 1,
            "rubric": "1 mark for B (stacked defaults to False)."
          },
          {
            "id": "q10",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "HOTS · Bar edgecolor",
            "question": "Which parameter sets the width of the outline border around bars in `plt.bar()`?",
            "options": [
              "borderwidth",
              "linewidth",
              "edgewidth",
              "stroke"
            ],
            "answerIndex": 1,
            "rubric": "1 mark for linewidth (combined with edgecolor)."
          },
          {
            "id": "q11",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "HOTS · Reverse Axis Limits",
            "question": "What is the visual effect of calling `plt.ylim(100, 0)`?",
            "options": [
              "Raises ValueError",
              "Inverts the Y-axis so 100 is at bottom and 0 is at top",
              "Ignores it and plots 0 to 100",
              "Hides Y-axis"
            ],
            "answerIndex": 1,
            "rubric": "1 mark for B."
          },
          {
            "id": "q12",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "HOTS · Multi-line df.plot()",
            "question": "By default, when you call `df.plot()` on a DataFrame with 3 numeric columns and a string index, what is plotted?",
            "options": [
              "A bar chart of column sums",
              "3 separate windows",
              "3 overlaid line plots sharing the DataFrame index as X-axis, with an automatic legend",
              "A histogram"
            ],
            "answerIndex": 2,
            "rubric": "1 mark for C."
          },
          {
            "id": "q13",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "HOTS · Color Cycling",
            "question": "When plotting two bars `plt.bar(x, y, color=['r', 'g'])` where `len(x) == 4`, what colors do the 3rd and 4th bars get?",
            "options": [
              "Repeated red and green",
              "Default blue",
              "Error",
              "Black"
            ],
            "answerIndex": 0,
            "rubric": "1 mark for A (Matplotlib cycles through the provided color list)."
          },
          {
            "id": "q14",
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Assertion-Reason · Hist density",
            "question": "**Assertion (A):** In `plt.hist(data, bins=5)`, the number of bin edge values is always 6.\n**Reason (R):** Every interval bin requires a left boundary and a right boundary, with adjacent bins sharing interior edges (`k` bins need `k + 1` edges).",
            "options": [
              "Both A and R are true and R is the correct explanation of A.",
              "Both A and R are true but R is not the correct explanation of A.",
              "A is true but R is false.",
              "A is false but R is true."
            ],
            "answerIndex": 0,
            "rubric": "1 mark for A: Both true and R explains A."
          },
          {
            "id": "q15",
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Assertion-Reason · Bar Chart for Time Series?",
            "question": "**Assertion (A):** To display the percentage of **discrete** categorical sales across 5 store branches, a histogram is strictly preferred over a bar chart.\n**Reason (R):** Histograms group continuous quantitative data into numeric interval bins.",
            "options": [
              "Both A and R are true and R is the correct explanation of A.",
              "Both A and R are true but R is not the correct explanation of A.",
              "A is true but R is false.",
              "A is false but R is true."
            ],
            "answerIndex": 3,
            "rubric": "1 mark for D: A is false (bar chart is preferred for discrete categories), R is true."
          },
          {
            "id": "q16",
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "HOTS · Output of plt.hist Tuple",
            "question": "Predict the values of `counts` and `edges` returned by:\n```python\nimport matplotlib.pyplot as plt\nmarks = [5, 10, 15, 20, 20, 25, 30]\ncounts, edges, _ = plt.hist(marks, bins=[0, 10, 20, 30])\n```\nAlso state the sum of `counts`.",
            "hint": "Check boundary values `10`, `20`, and `30` carefully!",
            "rubric": "1 mark for counts array; 0.5 mark for edges; 0.5 mark for sum=7.",
            "modelAnswer": "- Bin `[0, 10)`: `{5}` → `1`\n- Bin `[10, 20)`: `{10, 15}` → `2`\n- Bin `[20, 30]` *(closed on right)*: `{20, 20, 25, 30}` → `4`\n\nOutput:\n- **`counts`** = `[1. 2. 4.]`\n- **`edges`** = `[0. 10. 20. 30.]`\n- **Sum** = `1 + 2 + 4 = 7` (matches `len(marks)`)."
          },
          {
            "id": "q17",
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "HOTS · Stacked Bar Code",
            "question": "Write Matplotlib statements to plot a **stacked** vertical bar chart showing `boys = [20, 25, 18]` and `girls = [22, 19, 24]` for `classes = ['X', 'XI', 'XII']`, with a legend.",
            "hint": "Use `bottom=boys` on the second `plt.bar()` call.",
            "rubric": "1 mark for bottom bar; 1 mark for stacked top bar + legend.",
            "modelAnswer": "```python\nimport matplotlib.pyplot as plt\n\nclasses = ['X', 'XI', 'XII']\nboys = [20, 25, 18]\ngirls = [22, 19, 24]\n\nplt.bar(classes, boys, label='Boys', color='royalblue')\nplt.bar(classes, girls, bottom=boys, label='Girls', color='coral')\nplt.ylabel('Students')\nplt.title('Class Strength')\nplt.legend()\nplt.show()\n```"
          },
          {
            "id": "q18",
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "HOTS · Triple Grouped Bar Offset Math",
            "question": "Suppose you plot **3** side-by-side bars per category with `w = 0.25` and base positions `x = np.arange(n)` at offsets `x`, `x + w`, and `x + 2*w`. What position formula centers the X-axis tick label directly beneath the middle bar? What total width does each 3-bar cluster occupy (and gap left)?",
            "hint": "The middle bar is centered at `x + w`.",
            "rubric": "1 mark for tick position `x + w`; 1 mark for cluster width `0.75` (gap `0.25`).",
            "modelAnswer": "- **Tick center:** **`x + w`** (the exact center of the 2nd / middle bar out of the 3 bars).\n- **Cluster width:** `3 × 0.25` = **`0.75`** units, leaving a clean **`0.25`** unit gap between adjacent clusters (since categories are spaced 1.0 unit apart)."
          },
          {
            "id": "q19",
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "HOTS · Debug Complex Plot Script",
            "question": "A student wrote this script to save a customized chart, but gets wrong/blank/error output. Identify **three** distinct problems and write the corrected script:\n```python\nimport matplotlib.pyplot as plt\nx = ['A', 'B', 'C']\ny = [10, 20]\nplt.plot(x, y, style='--', label='Demo')\nplt.show()\nplt.savefig('demo.png')\n```",
            "hint": "Check list lengths, keyword name `linestyle`, and call order of `show()` vs `savefig()`.",
            "rubric": "1 mark for each identified error + fix (3 × 1 = 3 marks).",
            "modelAnswer": "**Three errors:**\n1. **Length mismatch:** `x` has 3 items while `y` has 2 (`ValueError`). Add the missing value or match lengths.\n2. **Invalid keyword:** `style='--'` is not valid in `plt.plot()`; use `linestyle='--'` (or `ls='--'`).\n3. **Wrong call order:** `plt.savefig('demo.png')` is called **after** `plt.show()`, which saves a blank image. Place `savefig()` **before** `show()`.\n\n**Corrected script:**\n```python\nimport matplotlib.pyplot as plt\nx = ['A', 'B', 'C']\ny = [10, 20, 30]\nplt.plot(x, y, linestyle='--', label='Demo')\nplt.legend()\nplt.savefig('demo.png')\nplt.show()\n```"
          },
          {
            "id": "q20",
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "HOTS · Reverse-Engineer Plot Code",
            "question": "Describe the exact visual chart produced by the following code (plot type, number of series, styling, ticks, legend, and saved filename):\n```python\nimport matplotlib.pyplot as plt\nimport numpy as np\nx = np.array([1, 2, 3, 4])\nplt.plot(x, x**2, 'r--s', markersize=8, label='Square')\nplt.plot(x, x**3, 'b:o', linewidth=2, label='Cube')\nplt.xticks(x, ['One', 'Two', 'Three', 'Four'], rotation=30)\nplt.grid(axis='y')\nplt.legend()\nplt.savefig('growth.png', dpi=200)\n```",
            "hint": "Mention every visual attribute precisely including which gridlines appear.",
            "rubric": "0.5M plot type/series; 0.5M red dashed square line; 0.5M blue dotted circle line; 0.5M rotated ticks; 0.5M horizontal grid only; 0.5M legend + saved PNG at 200 DPI.",
            "modelAnswer": "- **Type & Series:** A **line chart** overlaying **2 curves**: `y = x²` (`1, 4, 9, 16`) and `y = x³` (`1, 8, 27, 64`).\n- **Series 1 (`Square`):** **Red** (`r`), **dashed** line (`--`), **square** markers (`s`) of size `8`.\n- **Series 2 (`Cube`):** **Blue** (`b`), **dotted** line (`:`), **circle** markers (`o`), line thickness `2`.\n- **X-axis ticks:** Positions `1, 2, 3, 4` labeled `'One', 'Two', 'Three', 'Four'`, rotated **30°**.\n- **Grid & Legend:** Only **horizontal** gridlines (`axis='y'`); legend showing `'Square'` and `'Cube'`.\n- **Output file:** Saved silently as `'growth.png'` at **200 DPI** (no on-screen display since `plt.show()` is omitted)."
          },
          {
            "id": "q21",
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "HOTS · Cumulative Histogram Calculation",
            "question": "Given `scores = [5, 12, 18, 22, 27, 29, 34]` and `plt.hist(scores, bins=[0, 10, 20, 30, 40], cumulative=True)`:\nCompute the exact **cumulative bar heights** for all 4 bins.",
            "hint": "Compute regular counts first, then running total!",
            "rubric": "1.5M individual bin counts; 1.5M cumulative heights `[1, 3, 6, 7]`.",
            "modelAnswer": "Regular bin counts:\n- `[0, 10)`: `{5}` → `1`\n- `[10, 20)`: `{12, 18}` → `2`\n- `[20, 30)`: `{22, 27, 29}` → `3`\n- `[30, 40]`: `{34}` → `1`\n\n**Cumulative bar heights:**\n- Bin 1 `[0, 10)`: **`1`**\n- Bin 2 `[10, 20)`: `1 + 2` = **`3`**\n- Bin 3 `[20, 30)`: `3 + 3` = **`6`**\n- Bin 4 `[30, 40]`: `6 + 1` = **`7`**"
          },
          {
            "id": "q22",
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "HOTS · Complete Data-to-Viz Workflow",
            "question": "A school exports test data in DataFrame `df(Student, Section, IP_Marks)` containing rows for sections `'A'`, `'B'`, and `'C'` (with a few `NaN` marks). Write a complete Python script that:\n(a) Replaces missing `IP_Marks` with the overall median. (1M)\n(b) Computes the section-wise average `IP_Marks` using `groupby()`. (1M)\n(c) Plots a **vertical bar chart** of section-wise average marks with distinct colors `['#4F46E5', '#059669', '#D97706']`, bar width `0.5`, and black borders. (1M)\n(d) Displays exact numeric average labels (rounded to 1 decimal) centered above each bar using `plt.text()` in a loop. (1M)\n(e) Adds title, labels, `ylim(0, 100)`, saves as `'section_avg.png'` at `300 dpi`, and displays it. (1M)",
            "hint": "Iterate `for i, val in enumerate(avg): plt.text(i, val + 1.5, f'{val:.1f}', ha='center')`.",
            "rubric": "1 mark for each part (5 × 1 = 5 marks).",
            "modelAnswer": "```python\nimport pandas as pd\nimport matplotlib.pyplot as plt\n\n# (a) Impute missing IP_Marks with median\ndf['IP_Marks'] = df['IP_Marks'].fillna(df['IP_Marks'].median())\n\n# (b) Section-wise average\navg = df.groupby('Section')['IP_Marks'].mean()\n\n# (c) Vertical bar chart\nplt.bar(\n    avg.index, avg.values,\n    width=0.5,\n    color=['#4F46E5', '#059669', '#D97706'],\n    edgecolor='black'\n)\n\n# (d) Annotate values above bars\nfor i, v in enumerate(avg.values):\n    plt.text(i, v + 2, f'{v:.1f}', ha='center', fontweight='bold')\n\n# (e) Formatting, savefig (300 dpi), show\nplt.title('Section-wise Average IP Marks')\nplt.xlabel('Section')\nplt.ylabel('Average Marks')\nplt.ylim(0, 100)\nplt.savefig('section_avg.png', dpi=300)\nplt.show()\n```"
          },
          {
            "id": "q23",
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "HOTS · Board Case Study Design & Analysis",
            "question": "An analyst runs the code below to compare quarterly profit (in ₹ Cr) across two products:\n```python\nimport matplotlib.pyplot as plt\nimport numpy as np\nq = np.arange(4)\np1 = [12, 18, 15, 24]\np2 = [10, 14, 20, 22]\nw = 0.4\nplt.bar(q - w/2, p1, width=w, color='navy', label='Alpha')\nplt.bar(q + w/2, p2, width=w, color='teal', label='Beta')\nplt.xticks(q, ['Q1', 'Q2', 'Q3', 'Q4'])\nplt.axhline(y=15, color='red', linestyle='--', label='Target')\nplt.legend()\nplt.show()\n```\nAnswer all five questions:\n(a) Explain why `q - w/2` and `q + w/2` automatically center each pair directly over `q = [0, 1, 2, 3]`. (1M)\n(b) What is the exact gap width between `Q1`'s `Beta` bar and `Q2`'s `Alpha` bar? (1M)\n(c) What does `plt.axhline(y=15, ...)` draw on the chart? (1M)\n(d) In which quarters does **Product Beta** beat the Target (`15`)? (1M)\n(e) How would you modify ONLY the `p1`/`p2` lines to convert this into a **horizontal stacked** bar chart with `Alpha` on the left? (1M)",
            "hint": "Pair spans `[q - 0.4, q + 0.4]`. Check edge of Q1 pair (`0 + 0.4`) vs start of Q2 pair (`1 - 0.4`).",
            "rubric": "1 mark for each subpart (5 × 1 = 5 marks).",
            "modelAnswer": "(a) The `Alpha` bar is centered at `q - 0.2` (spanning `[q - 0.4, q]`) and the `Beta` bar is centered at `q + 0.2` (spanning `[q, q + 0.4]`). They meet right at `q`, centering the pair symmetrically around each tick mark `q`.\n\n(b) `Q1 Beta` ends at `0 + 0.4 = 0.4`; `Q2 Alpha` begins at `1 - 0.4 = 0.6`. Gap = `0.6 - 0.4` = **`0.2` units**.\n\n(c) Draws a **horizontal red dashed reference line** spanning the entire width of the plot at `y = 15`, labeled `'Target'`.\n\n(d) Product Beta values are `[10, 14, 20, 22]`, so Beta strictly beats `15` in **`Q3` (20) and `Q4` (22)**.\n\n(e) Replace the two `plt.bar()` lines with `plt.barh()` using `height=w` and `left=p1`:\n```python\nplt.barh(q, p1, height=w, color='navy', label='Alpha')\nplt.barh(q, p2, left=p1, height=w, color='teal', label='Beta')\n```"
          }
        ]
      }
    ]
  },
  {
    "id": "ip-ch05",
    "number": 5,
    "title": "Internet and Web",
    "unit": "Unit 3: Computer Networks",
    "book": "NCERT IP Class 12",
    "weightage": 10,
    "keyTopics": [
      "Types of Networks (PAN, LAN, MAN, WAN) & Topologies (Bus, Star, Ring, Tree, Mesh)",
      "Network Devices: Modem, Hub, Switch, Repeater, Router, Gateway, RJ-45, Wi-Fi card",
      "Internet vs WWW, URL, Domain Name, DNS, Website (Static vs Dynamic), Web Server, Hosting",
      "Web Browsers, Add-ons, Plug-ins, Cookies & Email/VoIP/Chat services",
      "Network Layout & Topology 5-mark Case Studies (server, switch, repeater, cable layout)"
    ],
    "deletedTopics": "No chapter-level deletion for 2026-27. Deep physical-layer modulation, packet-header binary layouts, and BGP/OSPF routing algorithms are outside Class 12 IP (065) theory scope; focus on network types, devices, topologies, web fundamentals, cookies, and school/campus network design case studies.",
    "tests": [
      {
        "id": "ip-ch05-t1",
        "title": "Computer Networks & Web — Foundation",
        "level": 1,
        "levelLabel": "Foundation",
        "durationMins": 60,
        "totalMarks": 40,
        "sourceTag": "NCERT Direct & Core (2026-27)",
        "questions": [
          {
            "id": "q1",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Network Types · PAN",
            "question": "Connecting a smartphone to wireless Bluetooth earbuds within a range of ~10 metres forms which type of network?",
            "options": [
              "LAN",
              "MAN",
              "PAN",
              "WAN"
            ],
            "answerIndex": 2,
            "rubric": "1 mark for PAN (Personal Area Network)."
          },
          {
            "id": "q2",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Network Types · WAN",
            "question": "Which type of network spans across countries and continents, with the Internet being its largest example?",
            "options": [
              "PAN",
              "LAN",
              "MAN",
              "WAN"
            ],
            "answerIndex": 3,
            "rubric": "1 mark for WAN (Wide Area Network)."
          },
          {
            "id": "q3",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Topologies · Central Node",
            "question": "In which network topology is every computer directly connected to a central hub or switch?",
            "options": [
              "Star",
              "Bus",
              "Ring",
              "Linear"
            ],
            "answerIndex": 0,
            "rubric": "1 mark for Star topology."
          },
          {
            "id": "q4",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Network Devices · Repeater",
            "question": "Which device regenerates/amplifies weak electrical or optical signals to extend cable transmission distance?",
            "options": [
              "Repeater",
              "Modem",
              "Router",
              "Gateway"
            ],
            "answerIndex": 0,
            "rubric": "1 mark for Repeater."
          },
          {
            "id": "q5",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Network Devices · Modem",
            "question": "What does **MODEM** stand for?",
            "options": [
              "Modulator-Demodulator",
              "Modular Demodulator",
              "Modern Device Manager",
              "Mode Demultiplexer"
            ],
            "answerIndex": 0,
            "rubric": "1 mark for Modulator-Demodulator."
          },
          {
            "id": "q6",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Network Devices · Gateway",
            "question": "Which network device connects **two dissimilar networks** using different communication protocols?",
            "options": [
              "Gateway",
              "Repeater",
              "Hub",
              "Switch"
            ],
            "answerIndex": 0,
            "rubric": "1 mark for Gateway."
          },
          {
            "id": "q7",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Web Fundamentals · URL",
            "question": "What is the full form of **URL**?",
            "options": [
              "Uniform Resource Locator",
              "Universal Resource Link",
              "Unified Reference Location",
              "Unique Routing Link"
            ],
            "answerIndex": 0,
            "rubric": "1 mark for Uniform Resource Locator."
          },
          {
            "id": "q8",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Web Fundamentals · DNS",
            "question": "Which service translates human-readable domain names (like `cbse.gov.in`) into IP addresses?",
            "options": [
              "HTTP",
              "SMTP",
              "DNS",
              "FTP"
            ],
            "answerIndex": 2,
            "rubric": "1 mark for DNS (Domain Name System)."
          },
          {
            "id": "q9",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Web Fundamentals · Cookies",
            "question": "What is a **cookie** in the context of web browsers?",
            "options": [
              "A virus that deletes hard drives",
              "A small text file stored on the user's device by a website to remember preferences/sessions",
              "A hardware connector for Ethernet",
              "An encryption chip on the router"
            ],
            "answerIndex": 1,
            "rubric": "1 mark for B."
          },
          {
            "id": "q10",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "VoIP",
            "question": "What does **VoIP** stand for?",
            "options": [
              "Video over Internet Protocol",
              "Voice on Internal Port",
              "Virtual Office IP",
              "Voice over Internet Protocol"
            ],
            "answerIndex": 3,
            "rubric": "1 mark for Voice over Internet Protocol."
          },
          {
            "id": "q11",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Web Protocols · HTTPS",
            "question": "What does the extra `'S'` in **HTTPS** stand for?",
            "options": [
              "Simple",
              "Server",
              "Standard",
              "Secure"
            ],
            "answerIndex": 3,
            "rubric": "1 mark for Secure (encrypted via SSL/TLS)."
          },
          {
            "id": "q12",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Web Fundamentals · Hosting",
            "question": "The service that rents server storage space to make a website publicly accessible on the Internet is called:",
            "options": [
              "Web Browsing",
              "DNS Caching",
              "Data Mining",
              "Web Hosting"
            ],
            "answerIndex": 3,
            "rubric": "1 mark for Web Hosting."
          },
          {
            "id": "q13",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Email Protocols · Sending",
            "question": "Which protocol is primarily used to **send** emails from a client to a mail server?",
            "options": [
              "SMTP",
              "IMAP",
              "POP3",
              "HTTP"
            ],
            "answerIndex": 0,
            "rubric": "1 mark for SMTP (Simple Mail Transfer Protocol)."
          },
          {
            "id": "q14",
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Assertion-Reason · Internet vs WWW",
            "question": "**Assertion (A):** The Internet and the World Wide Web (WWW) are identical terms referring to the same thing.\n**Reason (R):** The Internet is a global network of interconnected computers, whereas WWW is a collection of web pages/resources accessed over the Internet.",
            "options": [
              "Both A and R are true and R is the correct explanation of A.",
              "Both A and R are true but R is not the correct explanation of A.",
              "A is true but R is false.",
              "A is false but R is true."
            ],
            "answerIndex": 3,
            "rubric": "1 mark for D: A is false, R is true."
          },
          {
            "id": "q15",
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Assertion-Reason · Hub vs Switch",
            "question": "**Assertion (A):** A Switch is considered more intelligent and secure than a Hub.\n**Reason (R):** A Switch forwards data packets only to the intended destination device using its MAC address, whereas a Hub broadcasts to all connected devices.",
            "options": [
              "Both A and R are true and R is the correct explanation of A.",
              "Both A and R are true but R is not the correct explanation of A.",
              "A is true but R is false.",
              "A is false but R is true."
            ],
            "answerIndex": 0,
            "rubric": "1 mark for A: Both true and R accurately explains A."
          },
          {
            "id": "q16",
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Static vs Dynamic Webpage",
            "question": "Differentiate between a **Static Webpage** and a **Dynamic Webpage** with one example of each.",
            "hint": "Compare server-side generation, content updates, and technologies (HTML vs Python/PHP/JS + DB).",
            "rubric": "1 mark for clear difference; 1 mark for one valid example of each.",
            "modelAnswer": "- **Static Webpage:** Content stays the same for every visitor until the developer manually edits the HTML file. Fast to load and simple to host. *Example:* A small personal portfolio or company brochure page (pure HTML/CSS).\n- **Dynamic Webpage:** Content is generated **on the fly** based on user input, login session, time, or database queries. *Example:* CBSE result portal, e-commerce cart, or social media feed."
          },
          {
            "id": "q17",
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Add-on vs Plug-in",
            "question": "Distinguish between a browser **Add-on (Extension)** and a **Plug-in**.",
            "hint": "Think about modifying browser features vs rendering external media formats.",
            "rubric": "1 mark for defining Add-on/Extension; 1 mark for defining Plug-in.",
            "modelAnswer": "- **Add-on (Extension):** A small software module that adds extra **functionality or UI features** directly to the browser (e.g., ad blocker, grammar checker, dark-mode toggle). Typically specific to one browser.\n- **Plug-in:** A complete external software component installed to let a browser **display/process specific media or file formats** it cannot handle natively (e.g., a PDF viewer or legacy Flash/Java player)."
          },
          {
            "id": "q18",
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Parts of a URL",
            "question": "Identify the **four main components** of the URL below:\n`https://www.cbse.gov.in:443/results/class12.html`",
            "hint": "Break into protocol, domain/host, port, and path/resource.",
            "rubric": "0.5 mark for each correctly labeled component.",
            "modelAnswer": "1. **Protocol (Scheme):** `https://`\n2. **Domain Name (Host):** `www.cbse.gov.in`\n3. **Port Number:** `443`\n4. **Path / Resource:** `/results/class12.html`"
          },
          {
            "id": "q19",
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Network Types Comparison",
            "question": "Compare **LAN**, **MAN**, and **WAN** on the basis of (i) geographical coverage, (ii) typical ownership, and (iii) one real-world example each.",
            "hint": "Building → City → Country/Globe.",
            "rubric": "1 mark for each network type covering all 3 criteria.",
            "modelAnswer": "| Feature | LAN | MAN | WAN |\n|---|---|---|---|\n| **Coverage** | Single room, building, or campus (~up to 1–2 km) | Entire city or metropolitan area (~5–50 km) | Countries, continents, or globe |\n| **Ownership** | Private (school, office) | Private/Public (ISP, municipality) | Distributed / Telecom providers |\n| **Example** | School computer lab network | City-wide cable TV broadband | The Internet / Global bank ATM network |"
          },
          {
            "id": "q20",
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Topologies · Star vs Bus vs Mesh",
            "question": "State one major **advantage** and one major **disadvantage** of each topology:\n(a) Star Topology\n(b) Bus Topology\n(c) Mesh Topology",
            "hint": "Focus on fault isolation, cable cost, and redundancy.",
            "rubric": "1 mark for each topology (0.5M advantage + 0.5M disadvantage).",
            "modelAnswer": "(a) **Star Topology:**\n- *Advantage:* Easy to troubleshoot; failure of one node/cable does not affect the rest.\n- *Disadvantage:* Central switch/hub is a single point of failure; requires more cable than Bus.\n\n(b) **Bus Topology:**\n- *Advantage:* Very inexpensive and uses minimal cable length.\n- *Disadvantage:* A break in the main backbone cable brings down the **entire** network.\n\n(c) **Mesh Topology:**\n- *Advantage:* Extremely reliable with redundant paths (no single point of failure).\n- *Disadvantage:* Very high cabling cost and complex installation (`n(n-1)/2` links)."
          },
          {
            "id": "q21",
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Web Browser & Cookies",
            "question": "Explain:\n(a) Two functions of a **Web Browser**.\n(b) Two types of **Cookies** (e.g., Session vs Persistent) OR one benefit and one privacy concern of cookies.",
            "hint": "Mention rendering HTML/HTTP requests, login persistence, and third-party tracking.",
            "rubric": "1.5 marks for browser functions; 1.5 marks for cookies explanation.",
            "modelAnswer": "(a) **Functions of a Web Browser:**\n1. Sends HTTP/HTTPS requests to web servers and **renders** HTML/CSS/JS responses as visual webpages.\n2. Manages bookmarks, history, tabs, downloads, and enforces security warnings (e.g., invalid SSL certificates).\n\n(b) **Cookies:**\n- **Session cookies** are temporary and deleted when the browser closes (e.g., active shopping cart).\n- **Persistent cookies** stay on disk until their expiry date (e.g., 'Remember Me' login preferences).\n- *Privacy concern:* Third-party cookies can track browsing habits across websites for targeted advertising."
          },
          {
            "id": "q22",
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "Case Study · School Campus Network Design",
            "question": "**Bright Future Academy** is setting up a campus network connecting 4 blocks:\n- **Distances between blocks:**\n  - Admin ↔ Academic: `60 m`\n  - Admin ↔ Science: `120 m`\n  - Admin ↔ Hostel: `90 m`\n  - Academic ↔ Science: `80 m`\n  - Science ↔ Hostel: `140 m`\n  - Academic ↔ Hostel: `110 m`\n- **Number of computers:**\n  - Admin: `15`, Academic: `40`, Science: `110`, Hostel: `25`\n\nAnswer the following with clear justification:\n(a) Suggest the **most suitable block** to house the main **Server**. (1M)\n(b) Suggest an optimal **cable layout** (Star or Minimum Spanning Tree) connecting all 4 blocks to minimize cable length. Calculate total cable length. (1M)\n(c) Where should **Switches/Hubs** be placed? (1M)\n(d) Where should **Repeaters** be installed (assume Ethernet max unboosted span = `100 m`)? (1M)\n(e) The school wants to connect its campus to a regional office `500 km` away. Suggest the network type (**LAN/MAN/WAN**) and a cost-effective high-speed device/link. (1M)",
            "hint": "80-20 rule puts server in block with most computers (Science = 110). Check edges > 100 m for repeaters.",
            "rubric": "1 mark for each subpart with proper justification (5 × 1 = 5 marks).",
            "modelAnswer": "(a) **Server placement:** **Science Block** — it has the **maximum number of computers (110)**, following the 80-20 traffic rule so most network traffic remains local and fast.\n\n(b) **Minimum cable layout:** Connect using minimum distances:\n- Admin ↔ Academic (`60 m`)\n- Academic ↔ Science (`80 m`)\n- Admin ↔ Hostel (`90 m`)\nTotal cable length = `60 + 80 + 90` = **`230 m`** *(tree/bus-style shortest path)*.\n*(Alternative Star from Science: `120 + 80 + 140 = 340 m` — shorter tree saves 110 m.)*\n\n(c) **Switches:** Install **one Switch in every block** (Admin, Academic, Science, Hostel) to interconnect multiple computers within each block.\n\n(d) **Repeaters:** Using the `230 m` minimum layout, **no repeater is strictly required** because every segment (`60 m, 80 m, 90 m`) is under `100 m`. *(If a direct `120 m` Admin–Science or `140 m` Science–Hostel link is laid, place a repeater on that link.)*\n\n(e) **WAN** (Wide Area Network) using broadband/optical fiber leased line or VPN through a **Router**."
          },
          {
            "id": "q23",
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "Internet Services & Architecture",
            "question": "Write short, crisp notes explaining how each of the following works together when a student attends an online class or opens a website:\n(a) **DNS Resolution** (1M)\n(b) **Web Server vs Web Browser** (1M)\n(c) **Email Protocols: SMTP vs IMAP/POP3** (1M)\n(d) **Router vs Gateway** (1M)\n(e) **VoIP** with one advantage over traditional PSTN calling (1M)",
            "hint": "Keep each subpart direct, accurate, and keyword-rich for board marking.",
            "rubric": "1 mark for each accurately explained subpart (5 × 1 = 5 marks).",
            "modelAnswer": "(a) **DNS Resolution:** When you type `www.example.com`, the browser queries a DNS server to translate the domain name into its numeric IP address (e.g., `93.184.216.34`) so packets can be routed.\n\n(b) **Web Server vs Web Browser:** The **Web Server** stores website files/databases and responds to HTTP/HTTPS requests; the **Web Browser** (client) sends requests and renders received HTML/CSS/JS visually.\n\n(c) **SMTP vs IMAP/POP3:** **SMTP** *sends/forwards* outgoing mail between clients and servers; **IMAP** synchronizes mail across multiple devices keeping copies on the server, while **POP3** downloads mail locally (often removing server copies).\n\n(d) **Router vs Gateway:** A **Router** forwards IP packets between networks using the **same protocol** (e.g., two IP LANs) choosing the best path; a **Gateway** translates between **dissimilar networks/protocols**.\n\n(e) **VoIP:** Transmits digitized voice packets over IP networks (Internet) instead of dedicated telephone lines. *Advantage:* Significantly lower cost (especially for international calls) and supports video/screen sharing in the same session."
          }
        ]
      },
      {
        "id": "ip-ch05-t2",
        "title": "Networks, Devices & Web — Board Standard",
        "level": 2,
        "levelLabel": "Board Standard",
        "durationMins": 75,
        "totalMarks": 40,
        "sourceTag": "Sample Paper 2026-27 Style",
        "questions": [
          {
            "id": "q1",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Connector Type",
            "question": "Which standard 8-pin connector is used at the ends of twisted-pair Ethernet cables in a LAN?",
            "options": [
              "HDMI",
              "RJ-11",
              "RJ-45",
              "VGA"
            ],
            "answerIndex": 2,
            "rubric": "1 mark for RJ-45 (RJ-11 is telephone cable)."
          },
          {
            "id": "q2",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Network Address · MAC",
            "question": "How many bits long is a standard **MAC (physical)** address assigned to a Network Interface Card (NIC)?",
            "options": [
              "32 bits",
              "64 bits",
              "48 bits",
              "128 bits"
            ],
            "answerIndex": 2,
            "rubric": "1 mark for 48 bits (6 hex pairs, e.g. 00:1A:2B:3C:4D:5E)."
          },
          {
            "id": "q3",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "IPv4 vs IPv6",
            "question": "What are the bit lengths of **IPv4** and **IPv6** addresses, respectively?",
            "options": [
              "16 bits and 32 bits",
              "32 bits and 128 bits",
              "32 bits and 64 bits",
              "48 bits and 128 bits"
            ],
            "answerIndex": 1,
            "rubric": "1 mark for 32 bits (IPv4) and 128 bits (IPv6)."
          },
          {
            "id": "q4",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Mesh Links Formula",
            "question": "How many dedicated cable links are required to form a **fully connected Mesh topology** with `6` computers?",
            "options": [
              "6",
              "15",
              "12",
              "30"
            ],
            "answerIndex": 1,
            "rubric": "1 mark for 15: n(n−1)/2 = 6×5/2 = 15."
          },
          {
            "id": "q5",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Protocol · File Transfer",
            "question": "Which protocol is specifically designed for uploading and downloading files between a client and a remote server?",
            "options": [
              "SMTP",
              "VoIP",
              "FTP",
              "DHCP"
            ],
            "answerIndex": 2,
            "rubric": "1 mark for FTP (File Transfer Protocol)."
          },
          {
            "id": "q6",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Top-Level Domain",
            "question": "In `https://www.ncert.nic.in`, what does `.in` represent?",
            "options": [
              "Country-code top-level domain (India)",
              "Internal network",
              "Internet protocol",
              "Subdomain"
            ],
            "answerIndex": 0,
            "rubric": "1 mark for A."
          },
          {
            "id": "q7",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Device Placement · Modem",
            "question": "Which device converts **digital signals** from a computer into **analog signals** for transmission over telephone lines and vice versa?",
            "options": [
              "Repeater",
              "Modem",
              "Switch",
              "NIC"
            ],
            "answerIndex": 1,
            "rubric": "1 mark for Modem."
          },
          {
            "id": "q8",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Topology · Tree",
            "question": "A **Tree topology** is best described as a hierarchical combination of which two topologies?",
            "options": [
              "Bus and Star",
              "Ring and Mesh",
              "Mesh and Point-to-Point",
              "Ring and Bus"
            ],
            "answerIndex": 0,
            "rubric": "1 mark for Bus and Star (multiple star groups linked along a central bus backbone)."
          },
          {
            "id": "q9",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Network Types · MAN",
            "question": "A bank interconnecting all its 25 branches located across **Mumbai city** creates a:",
            "options": [
              "MAN",
              "LAN",
              "PAN",
              "Bluetooth Piconet"
            ],
            "answerIndex": 0,
            "rubric": "1 mark for MAN (Metropolitan Area Network)."
          },
          {
            "id": "q10",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Web Caching vs Cookies",
            "question": "Why are **third-party cookies** commonly considered a privacy concern?",
            "options": [
              "They slow down Ethernet cables",
              "They corrupt the browser binary",
              "They allow external advertisers to track a user across multiple websites",
              "They replace IP addresses"
            ],
            "answerIndex": 2,
            "rubric": "1 mark for C."
          },
          {
            "id": "q11",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Transmission Media · Fastest",
            "question": "Which guided transmission medium offers the **highest bandwidth**, lowest signal attenuation, and total immunity to electromagnetic interference (EMI)?",
            "options": [
              "Optical fiber cable",
              "Coaxial cable",
              "Twisted-pair cable",
              "Telephone wire"
            ],
            "answerIndex": 0,
            "rubric": "1 mark for Optical fiber cable."
          },
          {
            "id": "q12",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Wireless · Wi-Fi",
            "question": "Which device allows wireless laptops and phones to join an existing wired LAN?",
            "options": [
              "Repeater",
              "RJ-45 coupler",
              "Wireless Access Point / Wi-Fi Router",
              "Bridge rectifier"
            ],
            "answerIndex": 2,
            "rubric": "1 mark for C."
          },
          {
            "id": "q13",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Web Client",
            "question": "Which of the following is NOT a web browser?",
            "options": [
              "Mozilla Firefox",
              "Apache HTTP Server",
              "Google Chrome",
              "Microsoft Edge"
            ],
            "answerIndex": 1,
            "rubric": "1 mark for Apache HTTP Server (it is web server software, not a browser)."
          },
          {
            "id": "q14",
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Assertion-Reason · Optical Fiber",
            "question": "**Assertion (A):** Optical fiber cables are preferred for long-distance high-speed Internet backbones.\n**Reason (R):** They transmit data as pulses of light using total internal reflection, offering very high speed and minimal signal loss.",
            "options": [
              "Both A and R are true and R is the correct explanation of A.",
              "Both A and R are true but R is not the correct explanation of A.",
              "A is true but R is false.",
              "A is false but R is true."
            ],
            "answerIndex": 0,
            "rubric": "1 mark for A: Both true and R accurately explains A."
          },
          {
            "id": "q15",
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Assertion-Reason · Repeater vs Router",
            "question": "**Assertion (A):** A Repeater examines IP addresses to decide the shortest path between two countries.\n**Reason (R):** A Repeater works purely at the physical signal level to regenerate weakened signals without inspecting packet addresses.",
            "options": [
              "Both A and R are true and R is the correct explanation of A.",
              "Both A and R are true but R is not the correct explanation of A.",
              "A is true but R is false.",
              "A is false but R is true."
            ],
            "answerIndex": 3,
            "rubric": "1 mark for D: A is false (that is a Router's job), R is true."
          },
          {
            "id": "q16",
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Router vs Switch",
            "question": "Give two clear differences between a **Switch** and a **Router**.",
            "hint": "Compare address used (MAC vs IP) and scope (within LAN vs across networks).",
            "rubric": "1 mark for each valid difference.",
            "modelAnswer": "1. **Scope:** A **Switch** connects devices **within the same LAN**; a **Router** connects **two or more distinct networks** (e.g., LAN to Internet).\n2. **Addressing:** A **Switch** forwards frames using **MAC (physical) addresses**; a **Router** routes packets using **IP (logical) addresses** and routing tables."
          },
          {
            "id": "q17",
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "IP Address vs MAC Address",
            "question": "Differentiate between an **IP address** and a **MAC address** on two points.",
            "hint": "Static hardware-burned vs dynamic ISP-assigned; bit lengths.",
            "rubric": "1 mark for each valid difference.",
            "modelAnswer": "1. **Nature & Permanence:** A **MAC address** is a permanent hardware address burned into the NIC by the manufacturer. An **IP address** is a logical address assigned by a network/ISP that changes when you join a different network.\n2. **Format/Length:** MAC is **48-bit** hexadecimal (e.g., `3C:22:FB:10:4A:99`); IPv4 is **32-bit** dotted decimal (e.g., `192.168.1.10`) and IPv6 is **128-bit**."
          },
          {
            "id": "q18",
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Domain Name vs URL vs Webpage",
            "question": "Briefly distinguish between a **Website**, a **Webpage**, and a **Home Page**.",
            "hint": "Collection vs single HTML document vs default entry page.",
            "rubric": "1 mark for Webpage vs Website; 1 mark for Home Page.",
            "modelAnswer": "- **Webpage:** A single HTML document viewable in a browser (e.g., `about.html`).\n- **Website:** A collection of related interconnected webpages hosted under a common domain name (e.g., `cbse.gov.in`).\n- **Home Page:** The default main/first webpage (`index.html`) displayed when visiting a website's root URL."
          },
          {
            "id": "q19",
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Guided vs Unguided Media",
            "question": "Classify the following transmission media into **Guided (Wired)** and **Unguided (Wireless)** and state **one** key property of each named type:\n- Optical Fiber\n- Radio Waves (Wi-Fi)\n- Twisted-Pair (Ethernet)\n- Infrared\n- Satellite Link\n- Coaxial Cable",
            "hint": "Physical cables vs electromagnetic waves through free space.",
            "rubric": "0.5 mark for each medium correctly classified with a brief property.",
            "modelAnswer": "**Guided (Wired):**\n1. **Optical Fiber** — light pulses, highest bandwidth, immune to EMI.\n2. **Twisted-Pair** — inexpensive copper pairs used in most LANs (RJ-45).\n3. **Coaxial Cable** — shielded central copper core, used in cable TV/broadband.\n\n**Unguided (Wireless):**\n4. **Radio Waves (Wi-Fi)** — omnidirectional, penetrates walls, LAN wireless connectivity.\n5. **Infrared** — short-range line-of-sight only (e.g., TV remote).\n6. **Satellite Link** — wide global coverage across oceans/mountains; higher latency."
          },
          {
            "id": "q20",
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Types of Web Hosting",
            "question": "Explain **three** common types of **Web Hosting** services briefly: (i) Shared Hosting, (ii) VPS Hosting, and (iii) Dedicated Hosting.",
            "hint": "Compare resource sharing, cost, and performance control.",
            "rubric": "1 mark for each hosting type.",
            "modelAnswer": "1. **Shared Hosting:** Multiple websites share a single physical server's CPU, RAM, and storage. *Cheapest*, best for small static/beginner sites, though traffic spikes on neighbor sites can slow performance.\n2. **VPS (Virtual Private Server) Hosting:** One physical server is partitioned into isolated virtual servers with guaranteed resources. Balanced cost, security, and root-level control.\n3. **Dedicated Hosting:** An entire physical server is leased exclusively to one organization. *Most expensive*, offering maximum speed, security, and custom configuration for high-traffic portals."
          },
          {
            "id": "q21",
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Cookies Types & Safe Management",
            "question": "Name and explain **three** types of HTTP cookies and state one way a user can manage/limit cookies in a browser.",
            "hint": "Session, Persistent, and Third-Party cookies.",
            "rubric": "0.75M each cookie type (2.25M) + 0.75M management method.",
            "modelAnswer": "1. **Session Cookies:** Temporary; exist only during an active browsing session and vanish when the browser closes.\n2. **Persistent Cookies:** Stored on the hard drive with an expiry date to remember login tokens, theme, or language across visits.\n3. **Third-Party Cookies:** Set by external domains (ads/analytics) embedded inside the visited page to track activity across multiple websites.\n\n**Management:** Clear cookies in browser privacy settings, block third-party cookies, or browse in Incognito/Private mode."
          },
          {
            "id": "q22",
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "Case Study · Tech Park Network Layout",
            "question": "**NovaTech Solutions** has 4 offices in a Bengaluru campus:\n- **Distances:**\n  - `Reception` ↔ `Dev` : `50 m`\n  - `Dev` ↔ `QA` : `70 m`\n  - `Reception` ↔ `HR` : `130 m`\n  - `HR` ↔ `QA` : `110 m`\n  - `Dev` ↔ `HR` : `150 m`\n  - `Reception` ↔ `QA` : `95 m`\n- **Computers:**\n  - `Reception`: `10`, `Dev`: `140`, `QA`: `50`, `HR`: `20`\n\nAnswer all 5 subparts:\n(a) Suggest the **best building** to place the central Server and explain why. (1M)\n(b) Suggest the **minimum-cable layout** connecting all 4 offices (and total length in metres). (1M)\n(c) Suggest where **Repeaters** must be placed (assuming Cat-6 max segment = `100 m`). (1M)\n(d) Suggest a device to connect **all offices to the Internet** AND protect internal computers from unauthorized external access. (1M)\n(e) Which **cable medium** should link `Dev` and `QA` for gigabit speeds with zero electromagnetic interference? (1M)",
            "hint": "MST edges: `Reception-Dev (50)`, `Dev-QA (70)`, `QA-HR (110)`. Notice `110 > 100 m`!",
            "rubric": "1 mark for each subpart (5 × 1 = 5 marks).",
            "modelAnswer": "(a) **Server placement:** **`Dev`** — it contains the maximum number of computers (**140**), keeping majority of LAN traffic local (80-20 rule).\n\n(b) **Minimum cable layout (MST):**\n- `Reception ↔ Dev` (`50 m`)\n- `Dev ↔ QA` (`70 m`)\n- `QA ↔ HR` (`110 m`)\nTotal cable length = `50 + 70 + 110` = **`230 m`**.\n\n(c) **Repeater placement:** Install a **Repeater between `QA` and `HR`** because that segment is **`110 m`**, exceeding the `100 m` limit.\n\n(d) Install a **Router / Modem** (for Internet connectivity) combined with a **Firewall** (software or hardware) to block unauthorized access.\n\n(e) **Optical Fiber cable** — supports gigabit+ bandwidth with complete immunity to electromagnetic interference (EMI)."
          },
          {
            "id": "q23",
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "Case Study · Hospital WAN & Video Conferencing",
            "question": "**CarePlus Hospitals** runs a main hospital in Delhi and 3 rural clinics 150–400 km away. They plan to enable:\n1. Instant online appointment booking via a public portal.\n2. Live specialist consultations using voice & video calls over the Internet.\n3. Secure transmission of patient reports between doctors.\n\nSuggest and briefly justify the exact technology/protocol/device needed for each:\n(a) Network classification connecting Delhi hospital to the 3 rural clinics. (1M)\n(b) Protocol enabling live doctor–patient voice/video calls over IP networks. (1M)\n(c) Secure protocol prefix for the public appointment portal & why it matters. (1M)\n(d) Device inside each clinic to link its local PCs to the hospital broadband link. (1M)\n(e) Explain whether the online booking portal should use **Static** or **Dynamic** webpages and why. (1M)",
            "hint": "WAN, VoIP, HTTPS (SSL/TLS encryption), Switch + Router/Modem, Dynamic.",
            "rubric": "1 mark for each subpart (5 × 1 = 5 marks).",
            "modelAnswer": "(a) **WAN (Wide Area Network)** — distances of 150–400 km span multiple cities/regions far beyond LAN/MAN range.\n\n(b) **VoIP (Voice over Internet Protocol)** — carries digitized voice and video over standard IP connections cheaply and reliably.\n\n(c) **HTTPS** (HTTP Secure) — encrypts patient personal details, appointment info, and credentials using SSL/TLS to prevent eavesdropping.\n\n(d) A **Switch** connects local clinic PCs together in a LAN, and a **Router/Modem** forwards traffic from the clinic LAN to the broadband WAN link.\n\n(e) **Dynamic webpages** — real-time slot availability, user logins, patient histories, and instant booking confirmations must be generated dynamically from a live database."
          }
        ]
      },
      {
        "id": "ip-ch05-t3",
        "title": "Network Design & Protocols — Mastery",
        "level": 3,
        "levelLabel": "Mastery / Tough",
        "durationMins": 90,
        "totalMarks": 40,
        "sourceTag": "HOTS, Query/Output Tracing (2026-27)",
        "questions": [
          {
            "id": "q1",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "HOTS · Valid IPv4 Address",
            "question": "Which of the following is a **VALID** IPv4 address?",
            "options": [
              "192.168.300.1",
              "172.16.0.256",
              "192.168.1",
              "10.0.254.1"
            ],
            "answerIndex": 3,
            "rubric": "1 mark for 10.0.254.1 (4 octets, each strictly in 0..255)."
          },
          {
            "id": "q2",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "HOTS · Broadcast Domain",
            "question": "A 16-port **Hub** vs a 16-port **Switch** under heavy simultaneous traffic between 8 pairs of PCs: which delivers far higher effective throughput?",
            "options": [
              "Hub, because it is simpler",
              "Switch, because each port gets dedicated bandwidth without colliding broadcasts",
              "Both are identical",
              "Hub, because it reads MAC tables"
            ],
            "answerIndex": 1,
            "rubric": "1 mark for B."
          },
          {
            "id": "q3",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "HOTS · Mesh Link Scaling",
            "question": "If a fully connected Mesh network grows from **5** nodes to **7** nodes, how many **additional** cables must be added?",
            "options": [
              "11",
              "6",
              "2",
              "21"
            ],
            "answerIndex": 0,
            "rubric": "1 mark for 11: 5 nodes = 5×4/2 = 10; 7 nodes = 7×6/2 = 21; added = 21 − 10 = 11."
          },
          {
            "id": "q4",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "HOTS · IMAP vs POP3",
            "question": "Riya reads her email on her laptop, phone, and tablet and wants read/unread status and folders synchronized everywhere. Which protocol should she choose?",
            "options": [
              "SMTP",
              "POP3",
              "IMAP",
              "FTP"
            ],
            "answerIndex": 2,
            "rubric": "1 mark for IMAP (Internet Message Access Protocol)."
          },
          {
            "id": "q5",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "HOTS · Default Web Ports",
            "question": "Which standard TCP ports are used by **HTTP** and **HTTPS**, respectively?",
            "options": [
              "21 and 22",
              "80 and 443",
              "25 and 110",
              "53 and 8080"
            ],
            "answerIndex": 1,
            "rubric": "1 mark for 80 (HTTP) and 443 (HTTPS)."
          },
          {
            "id": "q6",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "HOTS · DNS Record Failure",
            "question": "If a computer can successfully ping `8.8.8.8` but fails to open `https://www.google.com` by name, which component is most likely misconfigured?",
            "options": [
              "Ethernet cable",
              "DNS server configuration",
              "MAC address",
              "Mouse driver"
            ],
            "answerIndex": 1,
            "rubric": "1 mark for B (IP routing works, name-to-IP resolution does not)."
          },
          {
            "id": "q7",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "HOTS · Tree vs Star Failure",
            "question": "In a **Tree topology** connecting 3 Star labs via one backbone bus, if the switch of **Lab 2** fails, what happens?",
            "options": [
              "All 3 labs lose connectivity completely",
              "The backbone automatically switches to Ring",
              "Only 1 PC in Lab 2 disconnects",
              "Only Lab 2's nodes lose connectivity; Lab 1 and Lab 3 continue working"
            ],
            "answerIndex": 3,
            "rubric": "1 mark for D."
          },
          {
            "id": "q8",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "HOTS · Repeater Placement Rule",
            "question": "Connecting two buildings `280 m` apart using twisted-pair cable rated for max `100 m` per segment requires at least how many **Repeaters** along the cable?",
            "options": [
              "2",
              "1",
              "3",
              "4"
            ],
            "answerIndex": 0,
            "rubric": "1 mark for 2 repeaters (splits 280 m into 3 segments each <= 100 m, e.g. 95+95+90)."
          },
          {
            "id": "q9",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "HOTS · Super-cookie / Incognito",
            "question": "Which statement about **Incognito / Private Browsing** mode is **TRUE**?",
            "options": [
              "It makes you completely invisible to your ISP and school network admin",
              "It disables HTTPS encryption",
              "It replaces your IP address automatically like a VPN",
              "It deletes local history, cookies, and form data after closing all private windows"
            ],
            "answerIndex": 3,
            "rubric": "1 mark for D."
          },
          {
            "id": "q10",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "HOTS · Subdomain Parsing",
            "question": "In the URL `https://portal.exams.cbse.gov.in/2027/home`, what is `portal.exams`?",
            "options": [
              "Protocol",
              "File path",
              "Query string",
              "Subdomains"
            ],
            "answerIndex": 3,
            "rubric": "1 mark for Subdomains."
          },
          {
            "id": "q11",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "HOTS · Network Throughput Unit",
            "question": "Approximately how long does it take to download a **10 MB** file (assume 1 MB = 8 Mb) over an ideal **16 Mbps** connection?",
            "options": [
              "0.625 s",
              "16 s",
              "10 s",
              "5 s"
            ],
            "answerIndex": 3,
            "rubric": "1 mark for 5 s: (10 × 8) Mb / 16 Mbps = 80 / 16 = 5 seconds."
          },
          {
            "id": "q12",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "HOTS · Static vs Dynamic Caching",
            "question": "Why do **static websites** generally handle sudden traffic spikes with less server CPU load than dynamic database-backed websites?",
            "options": [
              "They skip DNS lookups",
              "They do not use IP addresses",
              "They ignore TCP",
              "Files are pre-built and served directly without executing server-side code or SQL queries per request"
            ],
            "answerIndex": 3,
            "rubric": "1 mark for D."
          },
          {
            "id": "q13",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "HOTS · Gateway Role",
            "question": "A smart-home hub translating Zigbee sensor traffic into standard IPv4 Wi-Fi packets acts primarily as a:",
            "options": [
              "Gateway",
              "Passive Hub",
              "Repeater",
              "RJ-45 splitter"
            ],
            "answerIndex": 0,
            "rubric": "1 mark for Gateway (bridges two different protocols)."
          },
          {
            "id": "q14",
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Assertion-Reason · IPv6 Adoption",
            "question": "**Assertion (A):** IPv6 was introduced mainly because the 32-bit IPv4 address space (~4.3 billion addresses) ran short due to rapid growth in Internet-connected devices.\n**Reason (R):** IPv6 uses 128-bit addressing, providing astronomically more unique addresses than IPv4.",
            "options": [
              "Both A and R are true and R is the correct explanation of A.",
              "Both A and R are true but R is not the correct explanation of A.",
              "A is true but R is false.",
              "A is false but R is true."
            ],
            "answerIndex": 0,
            "rubric": "1 mark for A: Both true and R accurately explains A."
          },
          {
            "id": "q15",
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Assertion-Reason · VoIP vs Bandwidth",
            "question": "**Assertion (A):** A VoIP video call experiences zero lag or jitter even on an extremely congested, high-latency satellite connection.\n**Reason (R):** VoIP splits audio/video into IP packets that arrive in real time and suffer from packet delay/loss when networks are congested.",
            "options": [
              "Both A and R are true and R is the correct explanation of A.",
              "Both A and R are true but R is not the correct explanation of A.",
              "A is true but R is false.",
              "A is false but R is true."
            ],
            "answerIndex": 3,
            "rubric": "1 mark for D: A is false, R is true."
          },
          {
            "id": "q16",
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "HOTS · Repeater Placement Calculation",
            "question": "Two buildings are **340 m** apart and connected via copper Ethernet cable (max single span = `100 m`). What is the **minimum** number of Repeaters required? Show one valid placement (distances from Building A).",
            "hint": "Split 340 m into segments each <= 100 m (`ceil(340/100) - 1`).",
            "rubric": "1 mark for minimum count = 3; 1 mark for valid distances.",
            "modelAnswer": "- Maximum span per segment = `100 m`.\n- Segments needed = `⌈340 / 100⌉ = 4` segments.\n- **Minimum Repeaters needed** = `4 − 1` = **`3` repeaters**.\n- *Example placement:* at **`85 m`**, **`170 m`**, and **`255 m`** from Building A (4 equal segments of `85 m` each)."
          },
          {
            "id": "q17",
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "HOTS · File Download Time Calculation",
            "question": "Compute the theoretical minimum time to download a **25 MB** video over a **40 Mbps** broadband link (taking `1 Byte = 8 bits`, decimal MB = `10^6` bytes).",
            "hint": "Convert MB → Megabits (`× 8`) before dividing by Mbps.",
            "rubric": "1 mark for bit conversion (`200 Mb`); 1 mark for exact answer `5 seconds`.",
            "modelAnswer": "- File size in megabits = `25 MB × 8 bits/byte` = **`200 Mb`**\n- Bandwidth = **`40 Mbps`**\n- Download time = `200 / 40` = **`5 seconds`**"
          },
          {
            "id": "q18",
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "HOTS · Valid vs Invalid IPv4/URL",
            "question": "State whether each item is **Valid** or **Invalid**, with a 1-line reason:\n(a) IPv4 address: `255.128.0.257`\n(b) URL: `http://school.edu.in/index.html`",
            "hint": "Each IPv4 octet ranges from `0` to `255`.",
            "rubric": "1 mark for each correct judgment + reason.",
            "modelAnswer": "(a) **Invalid** — the fourth octet (`257`) exceeds the maximum allowed 8-bit value of `255`.\n(b) **Valid** — it contains a valid protocol (`http://`), domain (`school.edu.in`), and resource path (`/index.html`)."
          },
          {
            "id": "q19",
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "HOTS · Trace an HTTP Request Step-by-Step",
            "question": "When a user types `https://www.apex.in` in a browser and presses Enter, trace **six crisp steps** covering DNS, TCP/TLS handshake, HTTP request, server response, and browser rendering.",
            "hint": "Follow chronological order from URL entry to visible webpage.",
            "rubric": "0.5 mark per logically ordered step (6 × 0.5 = 3 marks).",
            "modelAnswer": "1. **DNS Lookup:** Browser queries DNS to resolve `www.apex.in` to its server IP address.\n2. **TCP Connection:** Browser establishes a reliable TCP connection with the server on port `443`.\n3. **TLS Handshake:** Server sends its SSL/TLS certificate; encrypted session keys are negotiated.\n4. **HTTP Request:** Browser sends an encrypted `GET / HTTP` request along with relevant cookies.\n5. **Server Response:** Web server processes the request (fetching static files or running backend code) and sends back `200 OK` with HTML/CSS/JS.\n6. **Rendering:** Browser parses the HTML/CSS/JS and displays the webpage on screen."
          },
          {
            "id": "q20",
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "HOTS · Choosing Optimal Topology",
            "question": "Recommend the **best network topology** for each requirement and justify in 1–2 lines:\n(a) A defense command center where **no single cable cut or node failure** may disrupt communication.\n(b) A budget cyber-café with 10 PCs in a straight row needing minimal cabling cost.\n(c) A modern 50-PC computer lab requiring easy fault isolation and central management.",
            "hint": "Mesh, Bus, Star.",
            "rubric": "1 mark for each correct topology + justification.",
            "modelAnswer": "(a) **Mesh Topology** — multiple redundant point-to-point links ensure traffic reroutes automatically if any link or node fails.\n(b) **Bus Topology** — requires only a single backbone cable, minimizing hardware and installation cost (acceptable for small temporary setups).\n(c) **Star Topology** — each PC has its own cable to a central switch, making troubleshooting and adding/removing machines straightforward without affecting neighbors."
          },
          {
            "id": "q21",
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "HOTS · Troubleshooting Connectivity",
            "question": "Diagnose the **single most likely failing network component** in each case:\n(a) Every PC in a lab works locally with the lab server, but **none** can open external websites.\n(b) Computers 1–20 connect cleanly, except PC #14 shows `'Cable unplugged'` despite a working switch port.\n(c) A long hallway Ethernet link (`160 m`) drops packets constantly even though the switch works fine.",
            "hint": "Router/ISP Modem/Gateway, Patch cable/RJ-45/NIC, Repeater/Optical Fiber.",
            "rubric": "1 mark for each accurate diagnosis.",
            "modelAnswer": "(a) **Router / Modem / ISP Gateway** (or Firewall/DNS blocking outbound WAN traffic), since the internal LAN switch is functioning.\n(b) **Ethernet patch cable, RJ-45 connector, or PC #14's NIC** (physical link defect specific to that single machine).\n(c) **Missing Repeater** (signal attenuation past `100 m` copper limit) — fix by inserting a **Repeater** midpoint or replacing with **Optical Fiber**."
          },
          {
            "id": "q22",
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "HOTS · 5-Block University Layout Case Study",
            "question": "**Horizon University** connects 5 campus blocks:\n- **Pairwise Distances:**\n  - `Admin–CS`: `40 m`\n  - `CS–Library`: `55 m`\n  - `Library–Hostel`: `135 m`\n  - `Admin–MBA`: `60 m`\n  - `CS–MBA`: `75 m`\n  - `MBA–Library`: `95 m`\n  - `MBA–Hostel`: `180 m`\n  - `Admin–Hostel`: `210 m`\n  - `CS–Hostel`: `160 m`\n  - `Admin–Library`: `105 m`\n- **Computers:** `Admin: 25`, `CS: 160`, `Library: 40`, `MBA: 80`, `Hostel: 30`\n\nAnswer all 5 parts rigorously:\n(a) Which block should house the main **Server**? State the percentage of total campus computers inside it. (1M)\n(b) Compute the **minimum spanning tree (MST)** cable layout and total cable length. (1.5M)\n(c) Compare your MST total length with a **pure Star layout centered at CS** (show arithmetic). (1M)\n(d) Identify every edge in your MST that requires a **Repeater** (limit = `100 m`). (1M)\n(e) Suggest the **best wireless technology** inside the Hostel block for student laptops and the **best cable** for the `Library–Hostel` link. (0.5M)",
            "hint": "Sort edges ascending: 40, 55, 60, 75(cycle!), 95(cycle!), 105(cycle!), 135. Total PCs = 335.",
            "rubric": "(a) 1M (CS + ~47.8%); (b) 1.5M MST = 290 m; (c) 1M Star from CS = 330 m; (d) 1M Repeater on Library-Hostel; (e) 0.5M Wi-Fi + Optical Fiber.",
            "modelAnswer": "(a) **Server placement:** **`CS` Block** (maximum PCs = `160`). Total PCs = `25+160+40+80+30 = 335` → `CS` holds **`47.76%`** (`160/335`) of all campus computers.\n\n(b) **Minimum Spanning Tree (Kruskal's order, avoiding cycles):**\n1. `Admin–CS` (`40 m`)\n2. `CS–Library` (`55 m`)\n3. `Admin–MBA` (`60 m`)\n4. `Library–Hostel` (`135 m`)\n**Total MST length** = `40 + 55 + 60 + 135` = **`290 m`**.\n\n(c) **Pure Star centered at `CS`:**\n`CS–Admin (40) + CS–Library (55) + CS–MBA (75) + CS–Hostel (160)` = **`330 m`**.\nThe MST saves `330 − 290` = **`40 m`** of cabling.\n\n(d) In the MST, only **`Library–Hostel` (`135 m`)** exceeds `100 m`, so place **1 Repeater** near its midpoint *(or use fiber)*.\n\n(e) **Wi-Fi (Wireless Access Points)** inside Hostel for mobile student laptops, and **Optical Fiber** for the `135 m` `Library–Hostel` backbone (zero attenuation/EMI issues)."
          },
          {
            "id": "q23",
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "HOTS · Security, Protocols & Architecture Design",
            "question": "A startup is launching an e-learning portal **`learn.edustart.in`** expected to serve **50,000 concurrent students** across India, featuring recorded HD videos, live interactive quizzes, email OTP verification, and PDF downloads.\n\nJustify **one concise architectural decision** for each requirement:\n(a) **Web Hosting type** (Shared vs VPS vs Dedicated/Cloud) and why. (1M)\n(b) **Static vs Dynamic** separation — give one page/asset that should be static and one dynamic. (1M)\n(c) **Protocol** for delivering OTP emails from the backend server vs **Protocol** securing student login pages. (1M)\n(d) Role of **Cookies** vs **Browser Cache** in improving student UX and server speed. (1M)\n(e) Why the DNS system and a **Load Balancer / Router** prevent a single server failure from taking the site offline. (1M)",
            "hint": "Keep each answer concise, technical, and mapped straight to NCERT IP Ch 5 terms.",
            "rubric": "1 mark for each well-justified decision (5 × 1 = 5 marks).",
            "modelAnswer": "(a) **Dedicated / Cloud Hosting** — 50,000 concurrent users require guaranteed high CPU, RAM, and scalable bandwidth; Shared hosting would crash immediately.\n\n(b) **Static:** Recorded thumbnails, CSS stylesheets, logos, downloadable PDFs (fast, cacheable). **Dynamic:** Live quiz leaderboard, personalized student dashboard, quiz submission scoring.\n\n(c) **SMTP** for sending automated OTP emails from the backend server; **HTTPS** (SSL/TLS) to encrypt passwords and quiz traffic between student browsers and the server.\n\n(d) **Cookies** store small user-specific session tokens/preferences (keeping the student logged in); **Browser Cache** stores heavy static files (images/CSS/JS) locally so repeat visits load faster with less server load.\n\n(e) **DNS** can resolve the domain to multiple redundant server IP addresses (or a **Router/Load Balancer** fronting healthy web servers), seamlessly shifting traffic away if any single server goes down."
          }
        ]
      }
    ]
  },
  {
    "id": "ip-ch06",
    "number": 6,
    "title": "Societal Impacts",
    "unit": "Unit 4: Societal Impacts",
    "book": "NCERT IP Class 12",
    "weightage": 10,
    "keyTopics": [
      "Digital Footprints (Active & Passive), Net Etiquettes & Communication Etiquettes",
      "Data Protection, IPR (Copyright, Patent, Trademark), Plagiarism & Violation",
      "Licensing & Open Source: FOSS, GPL, Apache, Creative Commons (CC)",
      "Cybercrime & Safety: Hacking, Phishing, Ransomware, Cyberbullying, Identity Theft, IT Act 2000",
      "E-Waste Management (Hazards, Recycling) & Awareness about Ergonomic Health Issues"
    ],
    "deletedTopics": "No chapter-level deletion for 2026-27. All NCERT Ch 6 themes are active; focus on Digital Footprints, Netiquettes, IPR/Licensing (GPL, CC, Apache), Plagiarism, Cybercrime, IT Act 2000, E-Waste, and Health/Ergonomics. (Note: Chapter 7 — Project Based Learning — is evaluated solely in the 30-mark Practical component.)",
    "tests": [
      {
        "id": "ip-ch06-t1",
        "title": "Digital Ethics & Cyber Safety — Foundation",
        "level": 1,
        "levelLabel": "Foundation",
        "durationMins": 60,
        "totalMarks": 40,
        "sourceTag": "NCERT Direct & Core (2026-27)",
        "questions": [
          {
            "id": "q1",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Digital Footprints · Active",
            "question": "Posting a comment on a public blog or uploading a photo on social media creates which type of digital footprint?",
            "options": [
              "Passive",
              "Hardware",
              "Invisible",
              "Active"
            ],
            "answerIndex": 3,
            "rubric": "1 mark for Active (intentionally shared by the user)."
          },
          {
            "id": "q2",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "IPR · Full Form",
            "question": "What does **IPR** stand for?",
            "options": [
              "Internet Protocol Routing",
              "Indian Patent Registry",
              "Internal Privacy Regulation",
              "Intellectual Property Rights"
            ],
            "answerIndex": 3,
            "rubric": "1 mark for Intellectual Property Rights."
          },
          {
            "id": "q3",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "IPR · Copyright",
            "question": "Which type of IPR automatically protects original literary works, music, photographs, and software source code?",
            "options": [
              "Copyright",
              "Trademark",
              "Patent",
              "Domain Name"
            ],
            "answerIndex": 0,
            "rubric": "1 mark for Copyright."
          },
          {
            "id": "q4",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "IPR · Trademark",
            "question": "A distinctive brand logo, slogan, or symbol identifying a company's goods is protected by a:",
            "options": [
              "Patent",
              "Copyright",
              "GPL license",
              "Trademark"
            ],
            "answerIndex": 3,
            "rubric": "1 mark for Trademark."
          },
          {
            "id": "q5",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Plagiarism",
            "question": "Presenting someone else's ideas, text, or code as your own original work without giving proper credit is called:",
            "options": [
              "Phishing",
              "Caching",
              "Plagiarism",
              "Indexing"
            ],
            "answerIndex": 2,
            "rubric": "1 mark for Plagiarism."
          },
          {
            "id": "q6",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "FOSS Full Form",
            "question": "What does **FOSS** stand for?",
            "options": [
              "Fast Open System Software",
              "Fully Owned Shared Software",
              "File Oriented Secure System",
              "Free and Open Source Software"
            ],
            "answerIndex": 3,
            "rubric": "1 mark for Free and Open Source Software."
          },
          {
            "id": "q7",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Cybercrime · Phishing",
            "question": "Sending a fake email disguised as a bank alert asking a user to enter their password on a spoofed website is called:",
            "options": [
              "Cyberbullying",
              "Spamming",
              "Plagiarism",
              "Phishing"
            ],
            "answerIndex": 3,
            "rubric": "1 mark for Phishing."
          },
          {
            "id": "q8",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Cybercrime · Ransomware",
            "question": "Malware that encrypts a victim's files and demands payment to restore access is known as:",
            "options": [
              "Adware",
              "Spyware",
              "Cookie",
              "Ransomware"
            ],
            "answerIndex": 3,
            "rubric": "1 mark for Ransomware."
          },
          {
            "id": "q9",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Cyber Law · India",
            "question": "Which primary Indian law addresses cybercrime, electronic signatures, and digital commerce?",
            "options": [
              "Indian Copyright Act, 1957",
              "Motor Vehicles Act, 1988",
              "Information Technology (IT) Act, 2000",
              "Telecom Act, 1995"
            ],
            "answerIndex": 2,
            "rubric": "1 mark for Information Technology (IT) Act, 2000."
          },
          {
            "id": "q10",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "E-Waste Hazards",
            "question": "Which toxic heavy metal commonly found in old CRT monitors and solder can cause severe neurological damage if e-waste is dumped improperly?",
            "options": [
              "Iron",
              "Aluminium",
              "Nitrogen",
              "Lead"
            ],
            "answerIndex": 3,
            "rubric": "1 mark for Lead (also mercury, cadmium, beryllium)."
          },
          {
            "id": "q11",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Health · Ergonomics",
            "question": "The scientific discipline of designing workspaces, chairs, and monitor heights to reduce physical strain is called:",
            "options": [
              "Biometrics",
              "Phishing",
              "Robotics",
              "Ergonomics"
            ],
            "answerIndex": 3,
            "rubric": "1 mark for Ergonomics."
          },
          {
            "id": "q12",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Netiquette",
            "question": "In online messaging and emails, typing an entire sentence in **ALL CAPITAL LETTERS** is generally considered:",
            "options": [
              "Polite emphasis",
              "Shouting / rude",
              "Mandatory encryption",
              "Good SEO"
            ],
            "answerIndex": 1,
            "rubric": "1 mark for B."
          },
          {
            "id": "q13",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Creative Commons",
            "question": "Which licensing framework lets creators grant free public permission to share, reuse, or remix their creative work under chosen conditions (e.g., attribution)?",
            "options": [
              "Creative Commons (CC)",
              "Proprietary EULA",
              "Patent Pool",
              "Firewall"
            ],
            "answerIndex": 0,
            "rubric": "1 mark for Creative Commons (CC)."
          },
          {
            "id": "q14",
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Assertion-Reason · Free Software",
            "question": "**Assertion (A):** 'Free Software' in FOSS means the user is always guaranteed zero monetary price only, and never access to source code.\n**Reason (R):** 'Free' in FOSS refers to **freedom** to run, study, modify, and redistribute the software with access to its source code.",
            "options": [
              "Both A and R are true and R is the correct explanation of A.",
              "Both A and R are true but R is not the correct explanation of A.",
              "A is true but R is false.",
              "A is false but R is true."
            ],
            "answerIndex": 3,
            "rubric": "1 mark for D: A is false, R is true."
          },
          {
            "id": "q15",
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Assertion-Reason · Digital Footprint",
            "question": "**Assertion (A):** Visiting websites leaves a **passive** digital footprint even when a user does not post or comment anything.\n**Reason (R):** Browsers, servers, and trackers automatically log IP addresses, timestamps, browsing history, and cookies.",
            "options": [
              "Both A and R are true and R is the correct explanation of A.",
              "Both A and R are true but R is not the correct explanation of A.",
              "A is true but R is false.",
              "A is false but R is true."
            ],
            "answerIndex": 0,
            "rubric": "1 mark for A: Both true and R accurately explains A."
          },
          {
            "id": "q16",
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Active vs Passive Digital Footprints",
            "question": "Differentiate between **Active** and **Passive** digital footprints with one example of each.",
            "hint": "Intentional sharing vs automatic background logging.",
            "rubric": "1 mark for each type (definition + example).",
            "modelAnswer": "- **Active Digital Footprint:** Data trail created **intentionally** by a user knowingly sharing information online. *Example:* Posting a photo on Instagram, submitting an online form, or commenting on a forum.\n- **Passive Digital Footprint:** Data trail collected **unintentionally/automatically** without the user actively posting it. *Example:* Websites recording IP address, browser type, search history, or location via cookies."
          },
          {
            "id": "q17",
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Copyright vs Patent vs Trademark",
            "question": "Name the appropriate **IPR protection** for each item below:\n(a) A newly invented solar-powered water purifier.\n(b) A novel written by an Indian author.\n(c) The Nike swoosh logo.\n(d) An original music composition.",
            "hint": "Inventions → Patent; creative works → Copyright; brand identifiers → Trademark.",
            "rubric": "0.5 mark for each correct IPR type.",
            "modelAnswer": "(a) **Patent**\n(b) **Copyright**\n(c) **Trademark**\n(d) **Copyright**"
          },
          {
            "id": "q18",
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Net Etiquettes",
            "question": "State any **four** important net etiquettes or communication etiquettes to follow while participating in online classes or forums.",
            "hint": "Think respect, privacy, clarity, and academic honesty.",
            "rubric": "0.5 mark for each relevant etiquette (4 × 0.5 = 2 marks).",
            "modelAnswer": "1. Be respectful and polite — avoid abusive language, trolling, or cyberbullying.\n2. Do not type messages in ALL CAPS (perceived as shouting).\n3. Respect others' privacy — never share classmates' photos or phone numbers without consent.\n4. Avoid spamming/forwarding unverified rumors or fake news; cite sources when sharing others' content."
          },
          {
            "id": "q19",
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Types of Cybercrime",
            "question": "Briefly explain each of the following cybercrimes:\n(a) **Hacking**\n(b) **Cyberbullying**\n(c) **Identity Theft**",
            "hint": "Define clearly and mention one real-world example for each.",
            "rubric": "1 mark for each cybercrime.",
            "modelAnswer": "(a) **Hacking:** Unauthorized access to a computer system or network to steal, alter, or disrupt data (malicious/black-hat hacking is a punishable offense under the IT Act).\n(b) **Cyberbullying:** Repeatedly harassing, threatening, embarrassing, or spreading rumors about someone using digital platforms (social media, chats, emails).\n(c) **Identity Theft:** Stealing someone's personal credentials (Aadhaar, PAN, bank card, login ID) to impersonate them financially or socially."
          },
          {
            "id": "q20",
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "E-Waste Management · 3 Rs",
            "question": "What is **E-Waste**? List two harmful environmental/health hazards of improper e-waste disposal, and explain two responsible disposal/management methods (e.g., Reduce, Reuse, Recycle).",
            "hint": "Mention toxic metals (lead, mercury, cadmium) and authorized e-waste recyclers.",
            "rubric": "1M definition, 1M hazards, 1M responsible disposal methods.",
            "modelAnswer": "**E-Waste (Electronic Waste):** Discarded, obsolete, or broken electrical/electronic devices such as old smartphones, laptops, batteries, and CRT monitors.\n\n**Hazards:**\n1. Heavy metals like **lead, mercury, and cadmium** leach into soil and groundwater, poisoning ecosystems.\n2. Burning e-waste releases toxic fumes causing respiratory disorders and neurological damage.\n\n**Responsible Management:**\n1. **Reuse & Refurbish:** Donate working old laptops/phones or repair parts instead of throwing them away.\n2. **Authorized Recycling:** Hand over dead gadgets only to **government-certified e-waste recyclers** or manufacturer take-back programs."
          },
          {
            "id": "q21",
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Ergonomic Health Issues",
            "question": "Explain **three** health issues caused by prolonged, improper computer/smartphone usage, and give **one** preventive tip for each.",
            "hint": "Eyes (CVS), posture/back/neck, wrists (RSI/Carpal Tunnel), or sleep disruption.",
            "rubric": "1 mark for each issue + preventive measure.",
            "modelAnswer": "1. **Computer Vision Syndrome / Digital Eye Strain:** Dryness, blurred vision, headaches. *Prevention:* Follow the **20-20-20 rule** (every 20 min, look 20 ft away for 20 s) and adjust screen brightness.\n2. **Back, Neck & Shoulder Pain (Poor Posture):** Slouching over low laptops/phones. *Prevention:* Keep the monitor top at **eye level**, sit upright with lumbar support, and feet flat on the floor.\n3. **Repetitive Strain Injury (RSI) / Carpal Tunnel Syndrome:** Wrist pain/numbness from awkward typing/mouse grip. *Prevention:* Keep wrists neutral/straight, use ergonomic keyboard/mouse, and take short stretching breaks."
          },
          {
            "id": "q22",
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "Case Study · Open Source & Software Licensing",
            "question": "A school robotics club builds an open-source attendance dashboard and wants to release it legally while preventing commercial misuse.\nAnswer the following:\n(a) Differentiate between **Proprietary Software** and **FOSS** with one example each. (1M)\n(b) What is the key **copyleft** rule of the **GNU GPL (General Public License)**? (1M)\n(c) How does the **Apache License** differ from **GPL** regarding derivative works? (1M)\n(d) Explain the meaning of **CC BY-NC** under **Creative Commons** licensing. (1M)\n(e) Explain why using pirated/cracked software violates **Copyright Law** and exposes the school to security risks. (1M)",
            "hint": "GPL requires derivatives to stay open under GPL; Apache is permissive; CC BY = Attribution, NC = Non-Commercial.",
            "rubric": "1 mark for each subpart (5 × 1 = 5 marks).",
            "modelAnswer": "(a) **Proprietary vs FOSS:**\n- *Proprietary:* Closed source code, restricted copying/modification, licensed by owner (e.g., Microsoft Windows, Adobe Photoshop).\n- *FOSS:* Source code is openly available to run, study, modify, and redistribute (e.g., Linux, Python, LibreOffice).\n\n(b) **GNU GPL (Copyleft):** Any modified or derivative software distributed based on GPL code **must also be released open-source under the same GPL license**.\n\n(c) **Apache vs GPL:** **Apache License** is *permissive* — derivatives may be closed-source/proprietary as long as attribution, license notice, and stated changes are preserved; **GPL** forbids making distributed derivatives closed-source.\n\n(d) **`CC BY-NC`:** Others may copy, share, and remix the work **only if** they give proper credit (`BY` = Attribution) and use it strictly for **non-commercial** purposes (`NC`).\n\n(e) Pirated software constitutes **copyright infringement** (illegal copying bypassing license fees) and cracked installers frequently bundle **malware, spyware, or ransomware** with zero official security patches."
          },
          {
            "id": "q23",
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "Case Study · Cybercrime Incident Response",
            "question": "Rohan receives an SMS claiming his bank KYC has expired with a shortened link (`bit.ly/kyc-fast`). He clicks it, enters his debit card number and OTP, and immediately notices ₹18,000 debited. Later, an unknown person also uses Rohan's stolen photos to create a fake social media account mocking him.\n\nAnswer all 5 questions:\n(a) Name the **two distinct cybercrimes** committed against Rohan. (1M)\n(b) Suggest **two immediate actions** Rohan should take within the first hour. (1M)\n(c) Which **Indian law** protects Rohan, and name the **official national cybercrime reporting portal/helpline** in India. (1M)\n(d) Mention **two preventive safety rules** to avoid phishing attacks in future. (1M)\n(e) Why should Rohan avoid deleting screenshots/chat logs before filing his complaint? (1M)",
            "hint": "Phishing/Financial Fraud + Identity Theft/Impersonation/Cyberbullying. Helpline `1930` & `cybercrime.gov.in`.",
            "rubric": "1 mark for each subpart (5 × 1 = 5 marks).",
            "modelAnswer": "(a) 1. **Phishing** (leading to financial fraud via spoofed KYC link).\n2. **Identity Theft / Impersonation** (and **Cyberbullying/Harassment** via the fake account).\n\n(b) 1. Immediately **block the debit card / freeze bank account** via official bank helpline or app.\n2. Change passwords for banking/email/social accounts and enable **2FA (Two-Factor Authentication)**; report the fake profile.\n\n(c) **Information Technology (IT) Act, 2000** (amended 2008). Official Indian portal: **`cybercrime.gov.in`** and financial fraud helpline **`1930`**.\n\n(d) 1. Never click unknown/shortened KYC links; always type the bank's official URL manually.\n2. Never share **OTP, PIN, or CVV** with anyone — genuine banks never ask for them over SMS/calls.\n\n(e) Screenshots, transaction IDs, SMS links, and URLs serve as **digital evidence** needed by cyber police to trace perpetrators, freeze beneficiary accounts, and build a legal case."
          }
        ]
      },
      {
        "id": "ip-ch06-t2",
        "title": "IPR, Cyber Law & E-Waste — Board Standard",
        "level": 2,
        "levelLabel": "Board Standard",
        "durationMins": 75,
        "totalMarks": 40,
        "sourceTag": "Sample Paper 2026-27 Style",
        "questions": [
          {
            "id": "q1",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "CC License Symbol",
            "question": "What does the **`SA` (ShareAlike)** condition mean in a Creative Commons license like `CC BY-SA`?",
            "options": [
              "Stop Access completely",
              "Source Anonymous",
              "Sell Always allowed",
              "Derivative works must be licensed under the same or compatible terms"
            ],
            "answerIndex": 3,
            "rubric": "1 mark for D."
          },
          {
            "id": "q2",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "CC License · ND",
            "question": "Under a **`CC BY-ND`** license, what is **NOT permitted**?",
            "options": [
              "Sharing the original work with credit",
              "Downloading the original file",
              "Viewing the work for free",
              "Distributing modified/remixed derivative versions"
            ],
            "answerIndex": 3,
            "rubric": "1 mark for D (`ND` = NoDerivatives)."
          },
          {
            "id": "q3",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Patent Duration",
            "question": "Typically, a granted **patent** in India protects an invention for how many years from the date of filing?",
            "options": [
              "5 years",
              "20 years",
              "10 years",
              "Lifetime + 60 years"
            ],
            "answerIndex": 1,
            "rubric": "1 mark for 20 years (copyright is lifetime + 60 years in India)."
          },
          {
            "id": "q4",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Ethical vs Unethical Hacker",
            "question": "A cybersecurity specialist hired by a company **with written permission** to find and fix system vulnerabilities is called a:",
            "options": [
              "Black-hat hacker",
              "Cracker",
              "Phisher",
              "White-hat / Ethical hacker"
            ],
            "answerIndex": 3,
            "rubric": "1 mark for White-hat / Ethical hacker."
          },
          {
            "id": "q5",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "E-Waste Symbol & Act",
            "question": "Which Indian rules regulate the safe collection, dismantling, and recycling of electronic waste through **Extended Producer Responsibility (EPR)**?",
            "options": [
              "IT Act, 2000",
              "Digital Payment Rules",
              "Copyright Rules, 2013",
              "E-Waste (Management) Rules"
            ],
            "answerIndex": 3,
            "rubric": "1 mark for E-Waste (Management) Rules (CPCB)."
          },
          {
            "id": "q6",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Open Source License · Copyleft",
            "question": "Which of the following is a **strict copyleft** open-source license?",
            "options": [
              "GNU GPL",
              "Apache License 2.0",
              "MIT License",
              "Proprietary EULA"
            ],
            "answerIndex": 0,
            "rubric": "1 mark for GNU GPL."
          },
          {
            "id": "q7",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Plagiarism Type",
            "question": "Copying paragraphs verbatim from three different websites and stitching them together without citation is an example of:",
            "options": [
              "Ethical citation",
              "Plagiarism",
              "Fair use",
              "Open sourcing"
            ],
            "answerIndex": 1,
            "rubric": "1 mark for Plagiarism (mosaic/patchwork plagiarism)."
          },
          {
            "id": "q8",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Eavesdropping vs Phishing",
            "question": "Secretly intercepting unencrypted messages or packets traveling across a public Wi-Fi network is called:",
            "options": [
              "Defamation",
              "Plagiarism",
              "Eavesdropping / Sniffing",
              "Trolling"
            ],
            "answerIndex": 2,
            "rubric": "1 mark for Eavesdropping / Sniffing."
          },
          {
            "id": "q9",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "RSI Condition",
            "question": "Pain, tingling, and numbness in the fingers/wrist caused by prolonged awkward keyboard/mouse posture is commonly known as:",
            "options": [
              "Cataract",
              "Asthma",
              "Carpal Tunnel Syndrome",
              "Tinnitus"
            ],
            "answerIndex": 2,
            "rubric": "1 mark for Carpal Tunnel Syndrome."
          },
          {
            "id": "q10",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Freeware vs Open Source",
            "question": "Software that is free to download and use (`₹0`), **without** giving access to its source code (e.g., proprietary free PDF readers), is called:",
            "options": [
              "Freeware",
              "FOSS",
              "Copyleft",
              "Public Domain"
            ],
            "answerIndex": 0,
            "rubric": "1 mark for Freeware."
          },
          {
            "id": "q11",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Cyber Law · Digital Signature",
            "question": "Under the IT Act 2000, an electronic equivalent of a handwritten signature ensuring authenticity and integrity of a document is a:",
            "options": [
              "Digital Signature",
              "Password",
              "Cookie",
              "IP Address"
            ],
            "answerIndex": 0,
            "rubric": "1 mark for Digital Signature."
          },
          {
            "id": "q12",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Cyber Safety · 2FA",
            "question": "Which combination represents true **Two-Factor Authentication (2FA)**?",
            "options": [
              "Password (something you know) + OTP on phone (something you have)",
              "Password + Security Question",
              "Username + Password",
              "Two different passwords"
            ],
            "answerIndex": 0,
            "rubric": "1 mark for A (two distinct authentication factor categories)."
          },
          {
            "id": "q13",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "Digital Gender/Disability Inclusion",
            "question": "Providing **screen readers** and **alt-text descriptions** on educational websites primarily promotes:",
            "options": [
              "Piracy",
              "Data mining",
              "Phishing",
              "Digital Accessibility & Inclusion"
            ],
            "answerIndex": 3,
            "rubric": "1 mark for Digital Accessibility & Inclusion."
          },
          {
            "id": "q14",
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Assertion-Reason · Copyright vs Plagiarism",
            "question": "**Assertion (A):** Using an open-licensed (CC BY) paragraph without crediting the author is still **plagiarism**, even if it does not violate copyright.\n**Reason (R):** Plagiarism is an ethical failure of presenting another's work as your own, whereas copyright infringement is a legal violation of the owner's exclusive rights.",
            "options": [
              "Both A and R are true and R is the correct explanation of A.",
              "Both A and R are true but R is not the correct explanation of A.",
              "A is true but R is false.",
              "A is false but R is true."
            ],
            "answerIndex": 0,
            "rubric": "1 mark for A: Both true and R accurately explains A."
          },
          {
            "id": "q15",
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Assertion-Reason · E-Waste Landfill",
            "question": "**Assertion (A):** Throwing spent lithium-ion batteries and circuit boards into regular household dustbins is environmentally safe.\n**Reason (R):** Electronic components contain toxic heavy metals and flame retardants that leach into soil and water from landfills.",
            "options": [
              "Both A and R are true and R is the correct explanation of A.",
              "Both A and R are true but R is not the correct explanation of A.",
              "A is true but R is false.",
              "A is false but R is true."
            ],
            "answerIndex": 3,
            "rubric": "1 mark for D: A is false, R is true."
          },
          {
            "id": "q16",
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Freeware vs Shareware",
            "question": "Differentiate between **Freeware** and **Shareware** with one clear example or feature of each.",
            "hint": "Completely free proprietary vs trial period before purchase.",
            "rubric": "1 mark for Freeware; 1 mark for Shareware.",
            "modelAnswer": "- **Freeware:** Proprietary software distributed **free of cost** for unlimited use, though source code stays closed and modification is prohibited. *Example:* Adobe Acrobat Reader, Skype.\n- **Shareware:** Proprietary software distributed free for a **limited trial period** or with restricted features; users must pay to continue/unlock full functionality. *Example:* WinRAR (40-day trial), trial antivirus tools."
          },
          {
            "id": "q17",
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Copyright Infringement vs Plagiarism",
            "question": "Distinguish between **Plagiarism** and **Copyright Infringement** on two points.",
            "hint": "Ethical offense vs legal offense; attribution vs permission.",
            "rubric": "1 mark for each valid point of distinction.",
            "modelAnswer": "1. **Nature:** **Plagiarism** is an **ethical/academic** offense (dishonest credit); **Copyright Infringement** is a **legal** offense violating statutory rights.\n2. **Remedy/Consent:** Proper citation avoids **plagiarism**, even without explicit permission; avoiding **copyright infringement** requires **permission/license** from the copyright holder (or falling under fair use)."
          },
          {
            "id": "q18",
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "Sensitive Personal Data Protection",
            "question": "Name **two** examples of **Sensitive Personal Data** and state **two** precautions users should take to protect their data online.",
            "hint": "Biometrics, bank info, medical records, passwords.",
            "rubric": "1 mark for 2 examples; 1 mark for 2 precautions.",
            "modelAnswer": "**Examples:** Bank/card numbers, passwords, biometric data (fingerprints/iris), Aadhaar/PAN details, medical records.\n\n**Precautions:**\n1. Use strong, unique passwords with **Two-Factor Authentication (2FA)**.\n2. Avoid logging into banking/sensitive accounts over **unsecured public Wi-Fi** and verify **`https://`** before entering credentials."
          },
          {
            "id": "q19",
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "IT Act 2000 · Key Objectives",
            "question": "State **three** key provisions or objectives of the **Information Technology (IT) Act, 2000** in India.",
            "hint": "E-commerce legality, digital signatures, cybercrime penalties.",
            "rubric": "1 mark for each accurate provision/objective.",
            "modelAnswer": "1. **Legal recognition of electronic records & e-commerce:** Makes digital contracts, emails, and online transactions legally valid in court.\n2. **Digital & electronic signatures:** Provides legal framework for authenticating electronic documents.\n3. **Penalties for cybercrimes:** Defines offenses and punishments for hacking, identity theft, phishing, data theft, publishing obscene content, and cyber terrorism."
          },
          {
            "id": "q20",
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Creative Commons Licenses Decoding",
            "question": "Explain what a user IS and IS NOT allowed to do under each license:\n(a) `CC BY`\n(b) `CC BY-NC-ND`\n(c) `CC BY-SA`",
            "hint": "Break down each tag: `BY` = credit, `NC` = non-commercial, `ND` = no changes, `SA` = same license.",
            "rubric": "1 mark for each license accurately decoded.",
            "modelAnswer": "(a) **`CC BY`:** Free to copy, distribute, modify, **and use commercially**, as long as proper **attribution (credit)** is given to the original creator.\n(b) **`CC BY-NC-ND`:** May share/download with **credit** only; **cannot** use commercially (`NC`) and **cannot** alter/remix the work (`ND`).\n(c) **`CC BY-SA`:** May copy, remix, and use commercially with **credit**, provided any derivative work is shared under the **exact same `CC BY-SA` license** (`SA`)."
          },
          {
            "id": "q21",
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "Digital Footprint Management",
            "question": "How can a teenager's **digital footprint** affect future college admissions or job opportunities? List **two** steps to maintain a **positive** digital footprint.",
            "hint": "Employers/universities check public profiles. Mention privacy settings and thoughtful posting.",
            "rubric": "1 mark for real-world impact; 2 marks for 2 actionable steps.",
            "modelAnswer": "**Impact:** Universities and employers routinely review public social media profiles, posts, and search results. Offensive comments, cyberbullying, or irresponsible photos can damage reputation and lead to lost opportunities — whereas projects, blogs, and positive contributions strengthen a candidate's profile.\n\n**Steps to maintain a positive footprint:**\n1. **Think before posting:** Avoid sharing hateful content, sensitive personal details, or embarrassing photos — remember screenshots last forever.\n2. **Audit privacy & showcase strengths:** Tighten social privacy settings, Google your own name periodically, and share constructive achievements (e.g., GitHub projects, coding blogs)."
          },
          {
            "id": "q22",
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "Case Study · School IT Lab E-Waste & Ergonomics",
            "question": "A senior secondary school is upgrading **40 old desktop computers** (with CRT monitors, keyboards, and UPS batteries) to modern slim monitors and laptops.\n\nAnswer all 5 questions:\n(a) Explain **why** throwing the old CRT monitors and UPS batteries into municipal garbage is dangerous (name 2 toxic chemicals). (1M)\n(b) What is **Extended Producer Responsibility (EPR)** in the context of e-waste? (1M)\n(c) Suggest **two** ways the school can responsibly handle the 40 old systems instead of dumping them. (1M)\n(d) List **two** ergonomic setup rules the school should follow when installing the new workstations for students. (1M)\n(e) Briefly explain the **Data Wiping / Formatting** step needed *before* donating or recycling the old hard drives. (1M)",
            "hint": "Lead/Mercury/Acid; manufacturer take-back; donate/authorized recycler; eye-level screen + chair height; permanently sanitize school/student data.",
            "rubric": "1 mark for each subpart (5 × 1 = 5 marks).",
            "modelAnswer": "(a) CRT glass contains **lead** and **barium/phosphors**, and UPS batteries contain **lead and sulfuric acid** (other e-waste contains mercury/cadmium). In landfills, these toxics seep into soil and groundwater, endangering human health and ecosystems.\n\n(b) **EPR (Extended Producer Responsibility):** A policy requiring electronics manufacturers to take back, safely collect, and recycle their products at the end of their useful life.\n\n(c) 1. **Refurbish & Reuse:** Donate still-working desktops to rural schools/NGOs.\n2. **Authorized Recycling:** Hand over non-working hardware and batteries exclusively to **CPCB-certified e-waste recyclers** or vendor buy-back programs.\n\n(d) 1. Position monitor tops at or slightly below **eye level**, about an arm's length (`50–70 cm`) away.\n2. Provide height-adjustable chairs with **lumbar back support**, keeping elbows at `~90°` and feet flat on the floor.\n\n(e) Simple file deletion does **not** erase disk data permanently. Hard drives must be securely **wiped/sanitized** (multi-pass overwrite or physical destruction if defective) so student/school confidential records cannot be recovered by third parties."
          },
          {
            "id": "q23",
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "Case Study · Classify the Scenario",
            "question": "Identify the **exact IT/cyber ethics term** illustrated in each of the 5 independent scenarios below (and give a 1-line justification for each):\n(a) Meera buys one license of a commercial antivirus and installs it on 15 friends' laptops. (1M)\n(b) A script secretly encrypts all files in a clinic's server and displays a popup demanding 0.5 Bitcoin for the decryption key. (1M)\n(c) Arjun downloads an MIT-licensed Python script from GitHub, keeps the copyright notice, integrates it into his commercial app, and sells the app. (1M)\n(d) A classmate creates an anonymous account to post humiliating memes about a student daily. (1M)\n(e) Kabir copies a classmate's entire Class 12 IP project report, changes only the name on the cover page, and submits it as his own. (1M)",
            "hint": "Software Piracy, Ransomware, Legal open-source reuse, Cyberbullying, Plagiarism.",
            "rubric": "1 mark for each correct term + brief justification (5 × 1 = 5 marks).",
            "modelAnswer": "(a) **Software Piracy (Copyright Infringement)** — illegally duplicating and distributing licensed proprietary software beyond permitted seats.\n(b) **Ransomware** — malicious extortion software that locks/encrypts victim data demanding payment.\n(c) **Legal Open-Source Reuse (Permissive License Compliance)** — MIT/Apache-style permissive licenses legally allow commercial use provided original copyright notice/attribution is retained.\n(d) **Cyberbullying / Online Harassment** — repeated intentional humiliation/targeting of an individual over digital media.\n(e) **Plagiarism** — submitting someone else's entire work as one's own without acknowledgment."
          }
        ]
      },
      {
        "id": "ip-ch06-t3",
        "title": "Ethics, Licensing & Cyber Forensics — Mastery",
        "level": 3,
        "levelLabel": "Mastery / Tough",
        "durationMins": 90,
        "totalMarks": 40,
        "sourceTag": "HOTS, Query/Output Tracing (2026-27)",
        "questions": [
          {
            "id": "q1",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "HOTS · License Compatibility",
            "question": "A developer mixes a **`GNU GPL`** module into a closed-source commercial desktop product and distributes the binary to customers without sharing source code. This violates:",
            "options": [
              "Only Creative Commons",
              "The copyleft condition of the GNU GPL",
              "Fair use policy",
              "E-waste rules"
            ],
            "answerIndex": 1,
            "rubric": "1 mark for B."
          },
          {
            "id": "q2",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "HOTS · CC License Commercial Remix",
            "question": "Which Creative Commons license **DISALLOWS** a YouTuber from monetizing a remixed video using your song?",
            "options": [
              "CC BY",
              "CC BY-NC",
              "CC BY-SA",
              "CC0 (Public Domain)"
            ],
            "answerIndex": 1,
            "rubric": "1 mark for CC BY-NC (Non-Commercial forbids monetized/commercial exploitation)."
          },
          {
            "id": "q3",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "HOTS · Spear Phishing",
            "question": "A highly targeted phishing email crafted using a company CEO's real name and schedule to trick the finance clerk into wiring funds is called:",
            "options": [
              "Adware",
              "Spear Phishing",
              "Flooding",
              "Trolling"
            ],
            "answerIndex": 1,
            "rubric": "1 mark for Spear Phishing."
          },
          {
            "id": "q4",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "HOTS · Digital Divide",
            "question": "The economic and social gap between people/regions who have reliable access to modern ICT/Internet and those who do not is termed:",
            "options": [
              "Digital Footprint",
              "Cyberbullying",
              "Digital Divide",
              "Data Breach"
            ],
            "answerIndex": 2,
            "rubric": "1 mark for Digital Divide."
          },
          {
            "id": "q5",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "HOTS · IPR Selection for Algorithm/Product",
            "question": "A startup designs a **novel foldable smartphone hinge mechanism**. Which IPR prevents competitors from manufacturing or selling that mechanism?",
            "options": [
              "Copyright",
              "Trademark",
              "Patent",
              "Creative Commons"
            ],
            "answerIndex": 2,
            "rubric": "1 mark for Patent (protects functional technical inventions)."
          },
          {
            "id": "q6",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "HOTS · Safe Data Sanitization",
            "question": "Before reselling a used smartphone, which action best protects previous personal photos and banking data?",
            "options": [
              "Simply deleting gallery photos",
              "Logging out of accounts + full encrypted Factory Reset",
              "Clearing browser history only",
              "Removing the screen protector"
            ],
            "answerIndex": 1,
            "rubric": "1 mark for B."
          },
          {
            "id": "q7",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "HOTS · Cybercrime · Keylogger",
            "question": "Stealth spyware that silently records every keystroke typed by a victim (capturing passwords and card PINs) is a:",
            "options": [
              "Keylogger",
              "Firewall",
              "Repeater",
              "Compiler"
            ],
            "answerIndex": 0,
            "rubric": "1 mark for Keylogger."
          },
          {
            "id": "q8",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "HOTS · Self-Plagiarism",
            "question": "Re-submitting your own previously graded English essay for a new History assignment without disclosure or instructor permission is known as:",
            "options": [
              "Copyright theft",
              "Fair use",
              "Self-plagiarism",
              "OSS contribution"
            ],
            "answerIndex": 2,
            "rubric": "1 mark for Self-plagiarism."
          },
          {
            "id": "q9",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "HOTS · Trademark vs Copyright",
            "question": "A beverage company wants to protect its unique **brand name `'FizzNova'`** indefinitely while actively using it in commerce. Which IPR applies?",
            "options": [
              "Trademark",
              "Copyright",
              "Patent",
              "GPL"
            ],
            "answerIndex": 0,
            "rubric": "1 mark for Trademark (renewable indefinitely as long as actively used)."
          },
          {
            "id": "q10",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "HOTS · Public Domain (CC0)",
            "question": "What does a **`CC0` (Public Domain Dedication)** license signify?",
            "options": [
              "Creator waives copyright to the maximum extent allowed by law, allowing unrestricted use",
              "All rights strictly reserved",
              "Only Indian citizens may view it",
              "Commercial use requires royalty fees"
            ],
            "answerIndex": 0,
            "rubric": "1 mark for A."
          },
          {
            "id": "q11",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "HOTS · E-Waste Heavy Metal Match",
            "question": "Which toxic substance found in rechargeable batteries (Ni-Cd) causes kidney and bone damage?",
            "options": [
              "Oxygen",
              "Cadmium",
              "Calcium",
              "Helium"
            ],
            "answerIndex": 1,
            "rubric": "1 mark for Cadmium."
          },
          {
            "id": "q12",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "HOTS · Password Entropy Principle",
            "question": "Which password practice offers the **strongest** defense against brute-force and dictionary attacks?",
            "options": [
              "Using your birth date with your name (`Aarav2009`)",
              "Long unique passphrase combining uppercase, lowercase, digits, and symbols per site",
              "Reusing one 10-character password across every site",
              "Writing `password123` on a sticky note"
            ],
            "answerIndex": 1,
            "rubric": "1 mark for B."
          },
          {
            "id": "q13",
            "section": "A",
            "type": "mcq",
            "marks": 1,
            "tag": "HOTS · Social Engineering",
            "question": "Convincing an IT helpdesk over the phone to reset a coworker's password by pretending to be them exemplifies:",
            "options": [
              "Social Engineering",
              "E-waste dumping",
              "Plagiarism",
              "DNS spoofing"
            ],
            "answerIndex": 0,
            "rubric": "1 mark for Social Engineering (manipulating people rather than exploiting code)."
          },
          {
            "id": "q14",
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Assertion-Reason · Permissive vs Copyleft",
            "question": "**Assertion (A):** Software released under the **Apache License 2.0** cannot be used inside commercial products.\n**Reason (R):** Apache 2.0 is a permissive open-source license allowing commercial use and proprietary modifications with proper notice/attribution.",
            "options": [
              "Both A and R are true and R is the correct explanation of A.",
              "Both A and R are true but R is not the correct explanation of A.",
              "A is true but R is false.",
              "A is false but R is true."
            ],
            "answerIndex": 3,
            "rubric": "1 mark for D: A is false, R is true."
          },
          {
            "id": "q15",
            "section": "A",
            "type": "assertion-reason",
            "marks": 1,
            "tag": "Assertion-Reason · Deleting Posts",
            "question": "**Assertion (A):** Deleting an offensive post 10 minutes after publishing guarantees that no trace of it exists online.\n**Reason (R):** Digital content can be cached by search engines, archived, or screenshotted by others almost instantly.",
            "options": [
              "Both A and R are true and R is the correct explanation of A.",
              "Both A and R are true but R is not the correct explanation of A.",
              "A is true but R is false.",
              "A is false but R is true."
            ],
            "answerIndex": 3,
            "rubric": "1 mark for D: A is false, R is true."
          },
          {
            "id": "q16",
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "HOTS · GNU GPL vs Apache License",
            "question": "A startup asks whether to license its Python library under **GNU GPL** or **Apache 2.0**. Explain **one** situation where **GPL** is better and **one** where **Apache 2.0** is better.",
            "hint": "Think strict open-source ecosystem vs maximum corporate/commercial adoption.",
            "rubric": "1 mark for GPL scenario; 1 mark for Apache 2.0 scenario.",
            "modelAnswer": "- **Choose GNU GPL** when the goal is to guarantee that **all future improvements and forks remain open-source forever** (copyleft protection prevents proprietary lock-in).\n- **Choose Apache 2.0** when the goal is **maximum adoption** — including by enterprises that want to embed the library inside commercial/closed-source software (with proper attribution and patent grant protection)."
          },
          {
            "id": "q17",
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "HOTS · Spotting a Phishing Email",
            "question": "List **four** concrete red flags that expose a fake bank phishing email claiming `'URGENT: Account Suspended in 2 Hours!'`.",
            "hint": "Sender domain, urgency pressure, mismatched hyperlink hover URL, greeting/typos, OTP/password request.",
            "rubric": "0.5 mark for each valid red flag (4 × 0.5 = 2 marks).",
            "modelAnswer": "1. **Spoofed sender domain** (e.g., `alerts@sb1-secure-verify.xyz` instead of official bank domain).\n2. **False urgency / fear tactic** threatening immediate account closure within hours.\n3. **Mismatched link URL** on hover (pointing to an unfamiliar/non-HTTPS domain or URL shortener).\n4. **Request for sensitive info** (password, PIN, OTP, CVV) or generic greeting (`'Dear Customer'`) with spelling/grammar errors."
          },
          {
            "id": "q18",
            "section": "B",
            "type": "short",
            "marks": 2,
            "tag": "HOTS · Digital Divide Solutions",
            "question": "What is the **Digital Divide**? Suggest **two** practical government or school-level measures to bridge it in India.",
            "hint": "Connectivity + affordable devices + digital literacy / regional languages.",
            "rubric": "1 mark for clear definition; 1 mark for 2 concrete measures.",
            "modelAnswer": "**Digital Divide:** The inequality between individuals/regions that have affordable access to digital devices, high-speed Internet, and digital skills versus those excluded from them.\n\n**Measures to bridge it:**\n1. Expanding rural broadband & community Wi-Fi hotspots (e.g., BharatNet / public libraries).\n2. Providing affordable student devices, regional-language e-learning portals (e.g., DIKSHA), and digital literacy workshops."
          },
          {
            "id": "q19",
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "HOTS · Gender & Disability Issues Online",
            "question": "Describe **two gender-related challenges** and **one disability-related barrier** students face while learning online, and give one practical solution for each.",
            "hint": "Device priority/online harassment for gender; lack of captions/screen-reader accessibility for disabilities.",
            "rubric": "1 mark for each challenge + solution (3 × 1 = 3 marks).",
            "modelAnswer": "1. **Gender — Online harassment/doxxing:** Female students face disproportionate trolling and privacy breaches. *Solution:* Strong platform moderation, strict anti-harassment policies, and easy reporting tools.\n2. **Gender — Unequal device access:** In resource-constrained homes, shared smartphones/laptops may be prioritized away from girls. *Solution:* Equitable school lab access and targeted device scholarships.\n3. **Disability — Inaccessible content:** Videos without captions or scanned PDFs without alt-text exclude hearing- or visually-impaired learners. *Solution:* Follow accessibility guidelines — add closed captions, transcripts, high-contrast UI, and screen-reader-friendly HTML/alt-text."
          },
          {
            "id": "q20",
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "HOTS · Complex IPR Edge Cases",
            "question": "Analyze whether each action is **Ethical/Legal** or **Unethical/Illegal**, justifying in 1–2 lines:\n(a) Quoting 2 lines of a published book in a school essay with exact author, title, and page citation.\n(b) Decompiling proprietary accounting software to copy its tax calculation logic into your own app.\n(c) Downloading a `CC BY-NC-SA` photograph, editing it, crediting the author, and selling printed posters of it.",
            "hint": "Fair use citation, Copyright infringement, `NC` violation.",
            "rubric": "1 mark for each accurate verdict + legal/ethical reason.",
            "modelAnswer": "(a) **Ethical & Legal** — brief quotation with proper attribution falls under academic **fair dealing / fair use** and avoids plagiarism.\n(b) **Illegal & Unethical** — reverse-engineering/copying proprietary source logic violates **copyright law** and software license terms (EULA).\n(c) **Illegal (License Violation)** — even with credit, selling posters is a **commercial use**, directly violating the **`NC` (Non-Commercial)** clause of `CC BY-NC-SA`."
          },
          {
            "id": "q21",
            "section": "C",
            "type": "short",
            "marks": 3,
            "tag": "HOTS · Defending Against Ransomware",
            "question": "A school server runs administrative payroll and student records. Recommend a **3-layer defense strategy** against **Ransomware** (covering prevention, backup, and incident response).",
            "hint": "Patching/awareness, 3-2-1 offline backups, never pay + isolate network.",
            "rubric": "1 mark for each defense layer (3 × 1 = 3 marks).",
            "modelAnswer": "1. **Prevention:** Keep OS/antivirus updated, enforce least-privilege user accounts, enable email attachment filtering, and train staff not to open suspicious macros/links.\n2. **Resilient Backup (3-2-1 Rule):** Maintain **3 copies** of critical data on **2 different media**, with **1 immutable/offline backup** disconnected from the network so ransomware cannot encrypt it.\n3. **Incident Response:** Immediately **disconnect** infected machines from the LAN/Wi-Fi to stop spread, **do not pay** the ransom (no guarantee of recovery), report to cyber authorities (`CERT-In` / `cybercrime.gov.in`), and restore from clean offline backups."
          },
          {
            "id": "q22",
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "HOTS · Comprehensive Ethics Audit",
            "question": "A student-run startup **`NoteShare`** lets Class 12 students upload and sell scanned PDF notes for ₹99 each. Within a month, three issues occur:\n1. Some students upload direct scans of copyrighted NCERT/commercial reference books.\n2. User emails and phone numbers leak because passwords were stored in plaintext.\n3. Competitors clone `NoteShare`'s name `'NoteShare'` with a nearly identical blue logo.\n\nDraft a **5-point remediation plan** addressing:\n(a) Copyright & takedown compliance for uploaded books. (1M)\n(b) Proper data protection & password handling practices. (1M)\n(c) Which **IPR** `NoteShare` should register to stop name/logo cloning. (1M)\n(d) A suitable **Creative Commons** license if `NoteShare` decides to make original student summaries free for non-commercial remixing with credit. (1M)\n(e) One key **IT Act 2000** / ethical responsibility of an online intermediary hosting user uploads. (1M)",
            "hint": "DMCA/notice-takedown, hashing+encryption+2FA, Trademark, `CC BY-NC` or `CC BY-NC-SA`, due diligence & breach notification.",
            "rubric": "1 mark for each accurate remediation point (5 × 1 = 5 marks).",
            "modelAnswer": "(a) **Copyright Compliance:** Prohibit uploading commercial/copyrighted scans in Terms of Service, add pre-upload originality declarations, and implement a prompt **notice-and-takedown** mechanism to remove infringing PDFs immediately.\n\n(b) **Data Protection:** Never store plaintext passwords — store **salted cryptographic hashes** (e.g., bcrypt/Argon2), enforce **HTTPS** encryption in transit, apply access controls, offer 2FA, and promptly notify affected users of the breach.\n\n(c) **Trademark Registration:** Register the brand name **`NoteShare`** and its blue logo as a **Trademark** to legally stop competitors from creating confusingly similar branding.\n\n(d) **Creative Commons License:** Apply **`CC BY-NC`** (or **`CC BY-NC-SA`** if remixes must also stay non-commercial and open under the same license), requiring attribution (`BY`) while blocking unauthorized selling (`NC`).\n\n(e) **Intermediary Responsibility:** Under India's **IT Act, 2000** (and Intermediary Rules), platforms must exercise **due diligence**, maintain a grievance officer, disable unlawful/infringing content upon notice, and safeguard sensitive personal data from negligent leaks."
          },
          {
            "id": "q23",
            "section": "D",
            "type": "long",
            "marks": 5,
            "tag": "HOTS · Board Synthesis Case Study",
            "question": "Ananya spends 9 hours daily on her laptop preparing for boards, leaves her location/cookies enabled everywhere, downloads cracked video editors for her YouTube channel, throws dead lithium batteries in the kitchen bin, and shares classmates' embarrassing group photos on Instagram without asking.\n\nEvaluate **all five distinct issues** in Ananya's behavior by naming the exact syllabus concept, explaining the risk, and prescribing one corrective action for each:\n(a) 9-hour continuous laptop usage. (1M)\n(b) Unrestricted cookies & location permissions. (1M)\n(c) Downloading cracked video editors. (1M)\n(d) Throwing dead lithium batteries in kitchen waste. (1M)\n(e) Sharing classmates' photos without consent. (1M)",
            "hint": "Map cleanly: (a) Health/Ergonomics, (b) Passive Digital Footprint/Privacy, (c) Software Piracy/Copyright/Malware, (d) E-Waste Hazard, (e) Netiquette/Privacy/Cyberbullying.",
            "rubric": "1 mark for each issue (concept + risk + corrective action).",
            "modelAnswer": "(a) **Health / Ergonomic Issues:** *Risk:* Eye strain (CVS), neck/back pain, RSI, disrupted sleep. *Action:* Follow the **20-20-20 rule**, use an ergonomic upright chair with eye-level screen, and take regular stretch breaks.\n\n(b) **Passive Digital Footprint & Data Privacy:** *Risk:* Continuous profiling, targeted ads, and exposure of real-world movements/location. *Action:* Review app permissions, block third-party cookies, and turn off location access when not needed.\n\n(c) **Software Piracy (Copyright Violation) & Malware:** *Risk:* Legal violation plus high chance of spyware/ransomware infecting her laptop. *Action:* Switch to legitimate **FOSS alternatives** (e.g., Shotcut, Kdenlive, DaVinci Resolve free tier) or licensed software.\n\n(d) **Improper E-Waste Disposal:** *Risk:* Toxic metals/chemicals leak into soil/water and lithium batteries can spark landfill fires. *Action:* Deposit dead batteries at **authorized e-waste collection centers** or certified recycling drop-off points.\n\n(e) **Netiquette Violation / Privacy Breach / Potential Cyberbullying:** *Risk:* Emotional harm to classmates, legal complaints under privacy/IT Act norms, and permanent damage to her own **active digital footprint**. *Action:* Delete the photos immediately, apologize, and always obtain **explicit consent** before posting anyone else's image."
          }
        ]
      }
    ]
  }
]);
