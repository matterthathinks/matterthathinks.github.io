#!/usr/bin/env python3
"""Deterministic index builder for GATE Physics (/gate/physics/).

Reads all gate/physics/data/papers/ph-*.json, validates them against taxonomy.json,
detects potential duplicate question stems via SHA-1 fingerprinting, and writes:
  - gate/physics/data/catalog.json
  - gate/physics/data/topic-index.json

Usage:
  python rebuild_gate_index.py              # Validate + write catalog.json & topic-index.json
  python rebuild_gate_index.py --check-only # Validate & report duplicate hints without writing
"""

from __future__ import annotations

import argparse
import glob
import hashlib
import json
import re
import sys
from collections import defaultdict
from datetime import datetime, timezone
from pathlib import Path
from typing import Dict, List

import validate_gate as vg

ROOT = Path(__file__).resolve().parent.parent  # .../gate
DATA_DIR = ROOT / "physics" / "data"
PAPERS_DIR = DATA_DIR / "papers"
CATALOG_OUT = DATA_DIR / "catalog.json"
TOPIC_INDEX_OUT = DATA_DIR / "topic-index.json"


def fingerprint(stem: str) -> str:
    norm = re.sub(r"\s+", " ", re.sub(r"[^a-z0-9]", " ", stem.lower())).strip()
    return hashlib.sha1(norm.encode("utf-8")).hexdigest()[:16]


def main() -> int:
    ap = argparse.ArgumentParser(description="Rebuild GATE Physics catalog.json & topic-index.json")
    ap.add_argument("--check-only", action="store_true", help="Do not write JSON outputs")
    ap.add_argument("--allow-warnings", action="store_true", default=True)
    args = ap.parse_args()

    tax_by_subj, all_pairs = vg.load_taxonomy()
    tax_raw = json.loads(vg.TAXONOMY_PATH.read_text(encoding="utf-8"))
    subj_meta = {s["slug"]: s for s in tax_raw["subjects"]}

    paper_paths = sorted(Path(p) for p in glob.glob(str(PAPERS_DIR / "ph-*.json")))
    if not paper_paths:
        print(f"No papers found in {PAPERS_DIR}. Nothing to index.")
        return 0

    all_errors: List[str] = []
    all_warnings: List[str] = []
    seen_pids, seen_qids, dup_refs = set(), set(), []

    catalog_papers = []
    papers_lookup: Dict[str, Dict] = {}
    topics_map: Dict[str, List[Dict]] = defaultdict(list)
    by_subject_counts: Dict[str, Dict[str, int]] = defaultdict(lambda: {"total": 0, "unique": 0})
    by_type_counts = {"mcq": 0, "msq": 0, "nat": 0, "mta": 0}
    fp_seen: Dict[str, str] = {}
    fp_hints: List[str] = []

    total_qs = 0
    unique_qs = 0

    for p in paper_paths:
        errs, warns, _ = vg.validate_paper(p, tax_by_subj, all_pairs, seen_pids, seen_qids, dup_refs)
        all_errors.extend(errs)
        all_warnings.extend(warns)

        paper = json.loads(p.read_text(encoding="utf-8"))
        pid = paper["id"]
        rel_file = f"data/papers/{p.name}"
        papers_lookup[pid] = {
            "id": pid,
            "year": paper["year"],
            "title": paper["title"],
            "file": rel_file,
            "keySource": paper.get("keySource"),
        }

        p_total = 0
        p_unique = 0
        p_types = {"mcq": 0, "msq": 0, "nat": 0, "mta": 0}
        p_subjects: Dict[str, int] = defaultdict(int)

        for sec in paper.get("sections", []):
            for q in sec.get("questions", []):
                p_total += 1
                total_qs += 1
                is_dup = q.get("duplicateOf") is not None
                if not is_dup:
                    p_unique += 1
                    unique_qs += 1
                qt = q["type"]
                p_types[qt] += 1
                by_type_counts[qt] += 1
                if q.get("isMTA"):
                    p_types["mta"] += 1
                    by_type_counts["mta"] += 1

                subj = q["primaryTopic"]
                p_subjects[subj] += 1
                by_subject_counts[subj]["total"] += 1
                if not is_dup:
                    by_subject_counts[subj]["unique"] += 1

                # Fingerprint near-exact stem duplicates (ignore very short stems)
                fp = fingerprint(q.get("stem", ""))
                if len(q.get("stem", "")) >= 45:
                    if fp in fp_seen and not is_dup:
                        fp_hints.append(f"{q['id']} matches stem of {fp_seen[fp]}")
                    elif fp not in fp_seen:
                        fp_seen[fp] = q["id"]

                entry = {
                    "id": q["id"],
                    "paperId": pid,
                    "year": paper["year"],
                    "qNo": q["qNo"],
                    "type": qt,
                    "marks": q["marks"],
                    "isMTA": bool(q.get("isMTA", False)),
                    "difficulty": q.get("difficulty", "medium"),
                    "primaryTopic": subj,
                    "subtopic": q["subtopic"],
                    "duplicateOf": q.get("duplicateOf"),
                    "hasSvg": bool(q.get("svg")),
                    "hasImage": bool(q.get("image")),
                }
                for topic_slug in q.get("topics", []):
                    topics_map[topic_slug].append(entry)

        catalog_papers.append({
            "id": pid,
            "year": paper["year"],
            "session": paper.get("session"),
            "organizingInstitute": paper.get("organizingInstitute"),
            "title": paper["title"],
            "file": rel_file,
            "durationMinutes": paper.get("durationMinutes", 180),
            "totalMarks": paper.get("totalMarks", 100),
            "keySource": paper.get("keySource"),
            "questionCount": p_total,
            "uniqueCount": p_unique,
            "types": p_types,
            "subjects": dict(sorted(p_subjects.items())),
        })

    for ctx, ref in dup_refs:
        if ref not in seen_qids:
            all_errors.append(f"{ctx}: duplicateOf target '{ref}' does not exist")

    if all_errors:
        print(f"ABORTING: {len(all_errors)} validation error(s) found:", file=sys.stderr)
        for e in all_errors[:40]:
            print(f"  ERROR: {e}", file=sys.stderr)
        return 1

    # Sort papers newest-first in catalog
    catalog_papers.sort(key=lambda r: r["year"], reverse=True)
    generated_at = datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")

    subjects_summary = []
    for s in tax_raw["subjects"]:
        sl = s["slug"]
        cnt = by_subject_counts[sl]
        subjects_summary.append({
            "slug": sl,
            "name": s["name"],
            "syllabusSection": s["syllabusSection"],
            "total": cnt["total"],
            "unique": cnt["unique"],
            "subtopics": [
                {
                    "slug": st["slug"],
                    "name": st["name"],
                    "topicKey": f"{sl}/{st['slug']}",
                    "count": len(topics_map.get(f"{sl}/{st['slug']}", [])),
                    "uniqueCount": sum(1 for e in topics_map.get(f"{sl}/{st['slug']}", []) if not e["duplicateOf"]),
                }
                for st in s["subtopics"]
            ],
        })

    catalog = {
        "schemaVersion": "1.0",
        "exam": "gate-ph",
        "generatedAt": generated_at,
        "summary": {
            "paperCount": len(catalog_papers),
            "totalQuestions": total_qs,
            "uniqueQuestions": unique_qs,
            "duplicateQuestions": total_qs - unique_qs,
            "indexedTopics": sum(1 for v in topics_map.values() if v),
            "types": by_type_counts,
            "yearRange": [min(p["year"] for p in catalog_papers), max(p["year"] for p in catalog_papers)],
        },
        "subjects": subjects_summary,
        "papers": catalog_papers,
    }

    topic_index = {
        "schemaVersion": "1.0",
        "exam": "gate-ph",
        "generatedAt": generated_at,
        "papers": papers_lookup,
        "topics": {k: sorted(v, key=lambda e: (-e["year"], e["qNo"])) for k, v in sorted(topics_map.items())},
    }

    print(f"Validated {len(catalog_papers)} papers | {unique_qs} unique / {total_qs} total Qs | warnings={len(all_warnings)}")
    if fp_hints:
        print(f"Potential untagged duplicate stems ({len(fp_hints)}):")
        for h in fp_hints[:15]:
            print(f"  DUP-HINT: {h}")

    if args.check_only:
        print("--check-only: no files written.")
        return 0

    CATALOG_OUT.write_text(json.dumps(catalog, indent=2, ensure_ascii=False), encoding="utf-8")
    TOPIC_INDEX_OUT.write_text(json.dumps(topic_index, separators=(",", ":"), ensure_ascii=False), encoding="utf-8")
    print(f"Wrote {CATALOG_OUT} and {TOPIC_INDEX_OUT}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
