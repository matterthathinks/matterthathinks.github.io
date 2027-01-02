#!/usr/bin/env python3
"""Strict schema, answer-bounds, taxonomy, asset & math validator for GATE Physics papers.

Usage:
  python validate_gate.py                       # Validates all gate/physics/data/papers/ph-*.json
  python validate_gate.py path/to/ph-2026.json  # Validates one or more specific paper JSON files
  python validate_gate.py --strict              # Treat warnings as failures
"""

from __future__ import annotations

import argparse
import glob
import json
import re
import sys
import xml.etree.ElementTree as ET
from pathlib import Path
from typing import Dict, List, Set, Tuple

ROOT = Path(__file__).resolve().parent.parent  # .../gate
DATA_DIR = ROOT / "physics" / "data"
PAPERS_DIR = DATA_DIR / "papers"
TAXONOMY_PATH = DATA_DIR / "taxonomy.json"

REQUIRED_PAPER_KEYS = {
    "id", "exam", "family", "paperCode", "year", "title",
    "durationMinutes", "totalMarks", "keySource", "sections",
}
VALID_KEY_SOURCES = {"official-final", "official-embedded", "coaching-verified", "needs-key"}
VALID_Q_TYPES = {"mcq", "msq", "nat"}
VALID_DIFFICULTIES = {"easy", "medium", "hard"}
REQUIRED_SOLUTION_PARTS = ("intuition", "derivation", "sanityCheck", "shortcut", "wrongOptions")


def load_taxonomy() -> Tuple[Dict[str, Set[str]], Set[str]]:
    if not TAXONOMY_PATH.exists():
        raise FileNotFoundError(f"Missing taxonomy.json at {TAXONOMY_PATH}")
    tax = json.loads(TAXONOMY_PATH.read_text(encoding="utf-8"))
    by_subj: Dict[str, Set[str]] = {}
    all_pairs: Set[str] = set()
    for subj in tax.get("subjects", []):
        slug = subj["slug"]
        subs = {st["slug"] for st in subj.get("subtopics", [])}
        by_subj[slug] = subs
        for st in subs:
            all_pairs.add(f"{slug}/{st}")
    return by_subj, all_pairs


def check_math_delimiters(text: str, ctx: str, errors: List[str], warnings: List[str]) -> None:
    if not isinstance(text, str) or not text:
        return
    # Ignore escaped dollars \$
    cleaned = text.replace(r"\$", "")
    dd_count = cleaned.count("$$")
    if dd_count % 2 != 0:
        errors.append(f"{ctx}: unbalanced '$$' display math delimiters (count={dd_count})")
    no_dd = cleaned.replace("$$", "")
    # Remove literal currency like "$50" only if obvious? No, Physics uses $...$ math exclusively.
    sd_count = no_dd.count("$")
    if sd_count % 2 != 0:
        errors.append(f"{ctx}: unbalanced '$' inline math delimiters (count={sd_count})")
    left_n = len(re.findall(r"\\left(?![a-zA-Z])", text))
    right_n = len(re.findall(r"\\right(?![a-zA-Z])", text))
    if left_n != right_n:
        warnings.append(f"{ctx}: mismatched \\left ({left_n}) vs \\right ({right_n})")


def check_svg(svg: str, ctx: str, errors: List[str]) -> None:
    if not isinstance(svg, str) or not svg.strip():
        return
    s = svg.strip()
    if not s.startswith("<svg"):
        errors.append(f"{ctx}: svg field does not start with '<svg'")
        return
    try:
        ET.fromstring(s)
    except ET.ParseError as exc:
        errors.append(f"{ctx}: invalid inline SVG XML ({exc})")


def validate_paper(
    path: Path,
    tax_by_subj: Dict[str, Set[str]],
    all_pairs: Set[str],
    seen_paper_ids: Set[str],
    seen_q_ids: Set[str],
    duplicate_refs: List[Tuple[str, str]],
) -> Tuple[List[str], List[str], Dict[str, int]]:
    errors: List[str] = []
    warnings: List[str] = []
    stats = {"questions": 0, "mcq": 0, "msq": 0, "nat": 0, "mta": 0, "marks": 0}

    try:
        data = json.loads(path.read_text(encoding="utf-8"))
    except Exception as exc:
        return [f"{path.name}: invalid JSON ({exc})"], warnings, stats

    missing = REQUIRED_PAPER_KEYS - set(data.keys())
    if missing:
        errors.append(f"{path.name}: missing paper header keys: {sorted(missing)}")

    pid = data.get("id", path.stem)
    if pid in seen_paper_ids:
        errors.append(f"{path.name}: duplicate paper id '{pid}'")
    seen_paper_ids.add(pid)

    ks = data.get("keySource")
    if ks not in VALID_KEY_SOURCES:
        errors.append(f"{path.name}: invalid keySource '{ks}' (expected one of {sorted(VALID_KEY_SOURCES)})")
    elif ks == "needs-key":
        warnings.append(f"{path.name}: keySource is 'needs-key' (official key still missing)")

    # Validate commonData blocks
    cd_ids: Set[str] = set()
    for cd in data.get("commonData") or []:
        cid = cd.get("id")
        if not cid:
            errors.append(f"{path.name}: commonData entry missing id")
            continue
        cd_ids.add(cid)
        check_math_delimiters(cd.get("text", ""), f"{path.name}:commonData[{cid}]", errors, warnings)
        if cd.get("svg"):
            check_svg(cd["svg"], f"{path.name}:commonData[{cid}]", errors)
        if cd.get("image"):
            img_path = DATA_DIR / cd["image"]
            if not img_path.exists():
                errors.append(f"{path.name}:commonData[{cid}]: missing image asset '{cd['image']}'")

    sections = data.get("sections")
    if not isinstance(sections, list) or not sections:
        errors.append(f"{path.name}: 'sections' must be a non-empty array")
        return errors, warnings, stats

    seen_qnos: Set[int] = set()
    for sec in sections:
        sec_id = sec.get("id", "?")
        qs = sec.get("questions")
        if not isinstance(qs, list):
            errors.append(f"{path.name}: section '{sec_id}' questions must be an array")
            continue
        for q in qs:
            qid = q.get("id", "<missing-id>")
            ctx = f"{path.name}:{qid}"
            stats["questions"] += 1

            if qid == "<missing-id>":
                errors.append(f"{path.name}: question missing 'id'")
            elif qid in seen_q_ids:
                errors.append(f"{ctx}: duplicate question id across corpus")
            seen_q_ids.add(qid)

            qno = q.get("qNo")
            if not isinstance(qno, int) or qno <= 0:
                errors.append(f"{ctx}: invalid qNo '{qno}'")
            elif qno in seen_qnos:
                errors.append(f"{ctx}: duplicate qNo {qno} within paper")
            else:
                seen_qnos.add(qno)

            cd_ref = q.get("commonDataId")
            if cd_ref is not None and cd_ref not in cd_ids:
                errors.append(f"{ctx}: commonDataId '{cd_ref}' not defined in commonData[]")

            qtype = q.get("type")
            if qtype not in VALID_Q_TYPES:
                errors.append(f"{ctx}: invalid type '{qtype}'")
                continue
            stats[qtype] += 1

            marks = q.get("marks")
            if marks not in (1, 2):
                errors.append(f"{ctx}: marks must be 1 or 2 (got {marks!r})")
            else:
                stats["marks"] += marks

            neg = q.get("negMarks")
            is_mta = bool(q.get("isMTA", False))
            if is_mta:
                stats["mta"] += 1

            if not isinstance(neg, (int, float)) or neg < 0:
                errors.append(f"{ctx}: negMarks must be a non-negative number (got {neg!r})")
            elif qtype == "mcq" and not is_mta and marks in (1, 2):
                expected = marks / 3.0
                if abs(neg - expected) > 0.01:
                    warnings.append(f"{ctx}: MCQ {marks}-mark negMarks={neg} (expected ~{expected:.4f})")
            elif (qtype in ("msq", "nat") or is_mta) and neg != 0:
                errors.append(f"{ctx}: {qtype.upper()}/MTA must have negMarks=0 (got {neg})")

            options = q.get("options")
            ans = q.get("answer")
            if qtype in ("mcq", "msq"):
                if not isinstance(options, list) or len(options) != 4:
                    errors.append(f"{ctx}: {qtype.upper()} must have exactly 4 options")
                else:
                    for idx, opt in enumerate(options):
                        if not isinstance(opt, str) or not opt.strip():
                            errors.append(f"{ctx}: option[{idx}] is empty")
                        else:
                            check_math_delimiters(opt, f"{ctx}:opt[{idx}]", errors, warnings)
            else:
                if options not in (None, []):
                    warnings.append(f"{ctx}: NAT should have options=[] or null")

            if is_mta:
                if ans != "MTA":
                    errors.append(f"{ctx}: isMTA=true requires answer='MTA' (got {ans!r})")
            elif qtype == "mcq":
                if not isinstance(ans, int) or isinstance(ans, bool) or not (0 <= ans <= 3):
                    errors.append(f"{ctx}: MCQ answer must be int 0..3 (got {ans!r})")
            elif qtype == "msq":
                if (
                    not isinstance(ans, list)
                    or not ans
                    or any(not isinstance(x, int) or isinstance(x, bool) or not (0 <= x <= 3) for x in ans)
                    or ans != sorted(set(ans))
                ):
                    errors.append(f"{ctx}: MSQ answer must be sorted unique ints in 0..3 (got {ans!r})")
            elif qtype == "nat":
                if (
                    not isinstance(ans, list)
                    or len(ans) != 2
                    or not all(isinstance(x, (int, float)) and not isinstance(x, bool) for x in ans)
                    or ans[0] > ans[1]
                ):
                    errors.append(f"{ctx}: NAT answer must be [min, max] with min <= max (got {ans!r})")

            # Stem, math, SVG, image
            stem = q.get("stem", "")
            if not isinstance(stem, str) or not stem.strip():
                errors.append(f"{ctx}: empty stem")
            else:
                check_math_delimiters(stem, f"{ctx}:stem", errors, warnings)
            if q.get("svg"):
                check_svg(q["svg"], f"{ctx}:svg", errors)
            if q.get("image"):
                img_path = DATA_DIR / q["image"]
                if not img_path.exists():
                    errors.append(f"{ctx}: missing image asset '{q['image']}'")

            # Taxonomy
            subj = q.get("primaryTopic")
            sub = q.get("subtopic")
            if subj not in tax_by_subj:
                errors.append(f"{ctx}: unknown primaryTopic '{subj}'")
            elif sub not in tax_by_subj[subj]:
                errors.append(f"{ctx}: unknown subtopic '{sub}' under '{subj}'")

            topics = q.get("topics")
            if not isinstance(topics, list) or not topics:
                errors.append(f"{ctx}: topics[] must be a non-empty array")
            else:
                for t in topics:
                    if t not in all_pairs:
                        errors.append(f"{ctx}: invalid topic slug '{t}'")

            diff = q.get("difficulty")
            if diff not in VALID_DIFFICULTIES:
                warnings.append(f"{ctx}: unexpected difficulty '{diff}'")

            dup = q.get("duplicateOf")
            if dup is not None:
                duplicate_refs.append((ctx, dup))

            # 5-part solution check
            sol = q.get("solution")
            if not isinstance(sol, dict):
                warnings.append(f"{ctx}: missing solution object")
            else:
                for part in REQUIRED_SOLUTION_PARTS:
                    val = sol.get(part)
                    if not isinstance(val, str) or not val.strip():
                        warnings.append(f"{ctx}: missing solution.{part}")
                    else:
                        check_math_delimiters(val, f"{ctx}:solution.{part}", errors, warnings)

    if stats["marks"] != data.get("totalMarks"):
        warnings.append(f"{path.name}: sum(marks)={stats['marks']} != totalMarks={data.get('totalMarks')}")

    return errors, warnings, stats


def main() -> int:
    ap = argparse.ArgumentParser(description="Validate GATE Physics paper JSON files")
    ap.add_argument("files", nargs="*", help="Specific paper JSON paths (default: all papers/ph-*.json)")
    ap.add_argument("--strict", action="store_true", help="Exit non-zero on warnings as well as errors")
    args = ap.parse_args()

    tax_by_subj, all_pairs = load_taxonomy()

    if args.files:
        paths = [Path(f).resolve() for f in args.files]
    else:
        paths = sorted(Path(p) for p in glob.glob(str(PAPERS_DIR / "ph-*.json")))

    if not paths:
        print(f"No paper JSON files found in {PAPERS_DIR} (nothing to validate yet).")
        return 0

    all_errors: List[str] = []
    all_warnings: List[str] = []
    seen_paper_ids: Set[str] = set()
    seen_q_ids: Set[str] = set()
    dup_refs: List[Tuple[str, str]] = []
    totals = {"papers": 0, "questions": 0, "mcq": 0, "msq": 0, "nat": 0, "mta": 0}

    for p in paths:
        errs, warns, st = validate_paper(p, tax_by_subj, all_pairs, seen_paper_ids, seen_q_ids, dup_refs)
        all_errors.extend(errs)
        all_warnings.extend(warns)
        totals["papers"] += 1
        for k in ("questions", "mcq", "msq", "nat", "mta"):
            totals[k] += st[k]
        flag = "FAIL" if errs else ("WARN" if warns else "OK")
        print(f"[{flag:4}] {p.name:<18} Qs={st['questions']:2d} (MCQ={st['mcq']:2d} MSQ={st['msq']:2d} NAT={st['nat']:2d} MTA={st['mta']}) marks={st['marks']}")

    # Only verify duplicateOf targets when validating the full corpus
    if not args.files:
        for ctx, ref in dup_refs:
            if ref not in seen_q_ids:
                all_errors.append(f"{ctx}: duplicateOf target '{ref}' does not exist in corpus")

    print("-" * 72)
    print(f"TOTALS: {totals}  |  ERRORS={len(all_errors)}  WARNINGS={len(all_warnings)}")
    for e in all_errors[:50]:
        print(f"  ERROR: {e}")
    if len(all_errors) > 50:
        print(f"  ... ({len(all_errors) - 50} more errors)")
    for w in all_warnings[:30]:
        print(f"  WARN:  {w}")
    if len(all_warnings) > 30:
        print(f"  ... ({len(all_warnings) - 30} more warnings)")

    if all_errors or (args.strict and all_warnings):
        return 1
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
