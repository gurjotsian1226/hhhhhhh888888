#!/usr/bin/env python3
"""Validate all CBSE Class 12 2026-27 question bank data files."""
import json
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA_DIR = os.path.join(ROOT, "data")

EXPECTED_FILES = {
    "maths.js": ("maths", 13),
    "physics.js": ("physics", 14),
    "chemistry.js": ("chemistry", 10),
    "english_flamingo.js": ("english", 13),
    "english_vistas.js": ("english", 6),
    "physical_edu.js": ("physical_edu", 10),
    "ip.js": ("ip", 6),
}

def extract_json_array(js_text):
    m = re.search(r'window\.BOARDPREP_REGISTER_SUBJECT\(\s*["\']([^"\']+)["\']\s*,\s*(\[[\s\S]*\])\s*\)\s*;?\s*$', js_text.strip())
    if not m:
        raise ValueError("Could not match BOARDPREP_REGISTER_SUBJECT('id', [...]); wrapper")
    return m.group(1), json.loads(m.group(2))

def main():
    total_chapters = 0
    total_tests = 0
    total_questions = 0
    errors = []

    for fname, (expected_sub, expected_count) in EXPECTED_FILES.items():
        path = os.path.join(DATA_DIR, fname)
        if not os.path.exists(path):
            errors.append(f"MISSING: {fname}")
            continue
        with open(path, "r", encoding="utf-8") as f:
            text = f.read()
        try:
            sub_id, chapters = extract_json_array(text)
        except Exception as e:
            errors.append(f"PARSE ERROR in {fname}: {e}")
            continue

        if sub_id != expected_sub:
            errors.append(f"{fname}: subject id '{sub_id}' != '{expected_sub}'")
        if len(chapters) != expected_count:
            errors.append(f"{fname}: {len(chapters)} chapters != expected {expected_count}")

        file_tests = 0
        file_qs = 0
        seen_test_ids = set()
        for ch in chapters:
            cid = ch.get("id", "?")
            tests = ch.get("tests", [])
            if len(tests) != 3:
                errors.append(f"{fname} [{cid}]: {len(tests)} tests != 3")
            for idx, t in enumerate(tests):
                tid = t.get("id", f"{cid}-t{idx+1}")
                if tid in seen_test_ids:
                    errors.append(f"{fname}: duplicate test id {tid}")
                seen_test_ids.add(tid)
                qs = t.get("questions", [])
                file_tests += 1
                file_qs += len(qs)
                if len(qs) != 23:
                    errors.append(f"{fname} [{tid}]: {len(qs)} questions != 23")
                marks_sum = sum(q.get("marks", 0) for q in qs)
                if marks_sum != 40:
                    errors.append(f"{fname} [{tid}]: marks sum = {marks_sum} != 40")
                if t.get("totalMarks") != 40:
                    errors.append(f"{fname} [{tid}]: totalMarks != 40")
                mcq_marks = sum(q.get("marks", 0) for q in qs if q.get("section") == "A")
                if mcq_marks != 15:
                    errors.append(f"{fname} [{tid}]: Sec A marks = {mcq_marks} != 15")
                for q in qs:
                    if q.get("section") == "A":
                        opts = q.get("options", [])
                        ai = q.get("answerIndex")
                        if not isinstance(opts, list) or len(opts) != 4:
                            errors.append(f"{fname} [{tid}/{q.get('id')}]: MCQ must have 4 options")
                        if not isinstance(ai, int) or ai not in (0, 1, 2, 3):
                            errors.append(f"{fname} [{tid}/{q.get('id')}]: invalid answerIndex {ai}")
                    else:
                        if not q.get("modelAnswer") and not q.get("rubric"):
                            errors.append(f"{fname} [{tid}/{q.get('id')}]: missing modelAnswer/rubric")
                    if not str(q.get("question", "")).strip():
                        errors.append(f"{fname} [{tid}/{q.get('id')}]: empty question")

        total_chapters += len(chapters)
        total_tests += file_tests
        total_questions += file_qs
        size_kb = os.path.getsize(path) / 1024
        print(f"OK  {fname:22s} | {len(chapters):2d} ch | {file_tests:2d} tests | {file_qs:3d} qs | {size_kb:6.1f} KB")

    print("-" * 72)
    print(f"TOTAL: {total_chapters} chapters | {total_tests} tests | {total_questions} questions")
    if errors:
        print(f"\nFOUND {len(errors)} ERROR(S):")
        for e in errors[:40]:
            print("  -", e)
        sys.exit(1)
    print("ALL CHECKS PASSED!")

if __name__ == "__main__":
    main()
