#!/usr/bin/env python3
"""
Deterministic catalog.json & compact topic-index.json builder for OpenPrep Mock Tests.

Single source of truth: derives ALL metadata straight from mock-tests/data/papers/*.json headers.
Usage:
    python tools/rebuild_index.py                      # Validate + rebuild catalog.json & topic-index.json
    python tools/rebuild_index.py --normalize-headers  # One-time normalize paper header hierarchy fields
    python tools/rebuild_index.py --check-only         # Validate only (no writes)
"""

from __future__ import annotations

import argparse
import datetime
import json
import os
import re
import sys
from pathlib import Path
from typing import Any

ROOT = Path(__file__).resolve().parent.parent  # mock-tests/
DATA_DIR = ROOT / "data"
PAPERS_DIR = DATA_DIR / "papers"
CATALOG_PATH = DATA_DIR / "catalog.json"
TOPIC_INDEX_PATH = DATA_DIR / "topic-index.json"
DEFAULT_TAXONOMY_PATH = Path(r"C:\Users\nashu\.gemini\config\skills\mtt-content-hub\references\taxonomy.json")

LATEX_CMD_RE = re.compile(r"\\(d?frac|tfrac|sqrt|times|cdot|quad|leq|geq|neq|pi|theta|binom|sum|int)\b|\$\$")

FAMILY_LABELS = {
    "cat": "CAT",
    "xat": "XAT",
    "snap": "SNAP",
    "nmat": "NMAT",
    "pgdba": "PGDBA",
    "sbi": "SBI",
    "ibps-rrb": "IBPS RRB",
    "ibps": "IBPS",
    "rbi": "RBI",
    "sebi": "SEBI",
    "nabard": "NABARD",
}
POST_LABELS = {
    "po": "PO",
    "clerk": "Clerk",
    "grade-a": "Grade A",
    "grade-b": "Grade B",
    "assistant": "Assistant",
    "combined": "Combined",
}
STAGE_ORDER = {"pre": 0, "mains": 1, "full": 2, "sectional": 3}


def derive_short_label(paper: dict[str, Any]) -> str:
    """Compact human label used in 'Also in ...' repeat badges."""
    pid = paper["id"]
    m = re.match(r"sbi-(po|clerk)-pet-(\d{4})-mock-0?(\d+)", pid)
    if m:
        post = "PO" if m.group(1) == "po" else "Clerk"
        return f"SBI {post} PET {m.group(2)} M{m.group(3)}"
    m = re.match(r"cat-full-(\d{4})-slot-(\d+)", pid)
    if m:
        return f"CAT {m.group(1)} S{m.group(2)}"
    m = re.match(r"xat-full-(\d{4})", pid)
    if m:
        return f"XAT {m.group(1)}"
    m = re.match(r"snap-full-(\d{4})-set-(\d+)", pid)
    if m:
        return f"SNAP {m.group(1)} Set {m.group(2)}"
    m = re.match(r"snap-full-mock-0?(\d+)", pid)
    if m:
        return f"SNAP Mock {m.group(1)}"
    m = re.match(r"snap-full-(\d{4})", pid)
    if m:
        return f"SNAP {m.group(1)}"
    m = re.match(r"sbi-clerk-(pre|mains)-(\d{4})(?:-\d{4}-shift-(\d+))?", pid)
    if m:
        st = "Pre" if m.group(1) == "pre" else "Mains"
        sh = f" S{m.group(3)}" if m.group(3) else ""
        return f"SBI Clerk {st} {m.group(2)}{sh}"
    m = re.match(r"sbi-po-(pre|mains)-(\d{4})", pid)
    if m:
        st = "Pre" if m.group(1) == "pre" else "Mains"
        return f"SBI PO {st} {m.group(2)}"
    m = re.match(r"ibps-rrb-(clerk|po)-(pre|mains)-(\d{4})(?:-\d{4}-shift-(\d+))?", pid)
    if m:
        post = "Clerk" if m.group(1) == "clerk" else "PO"
        st = "Pre" if m.group(2) == "pre" else "Mains"
        sh = f" S{m.group(4)}" if m.group(4) else ""
        return f"RRB {post} {st} {m.group(3)}{sh}"
    m = re.match(r"ibps-(clerk|po)-(pre|mains)-(\d{4})(?:-\d{4})?(?:-(?:shift|slot)-(\d+))?", pid)
    if m:
        post = "Clerk" if m.group(1) == "clerk" else "PO"
        st = "Pre" if m.group(2) == "pre" else "Mains"
        sh = f" S{m.group(4)}" if m.group(4) else ""
        return f"IBPS {post} {st} {m.group(3)}{sh}"
    m = re.match(r"rbi-grade-a-(\d{4})-mock-0?(\d+)", pid)
    if m:
        return f"RBI Gr A {m.group(1)} M{m.group(2)}"
    m = re.match(r"rbi-grade-b-(pre|mains)-(\d{4})(?:-\d{4})?(?:-(?:shift|slot)-(\d+))?", pid)
    if m:
        st = "Pre" if m.group(1) == "pre" else "Mains"
        sh = f" S{m.group(3)}" if m.group(3) else ""
        return f"RBI Gr B {st} {m.group(2)}{sh}"
    m = re.match(r"rbi-assistant-(pre|mains)-(\d{4})(?:-\d{4})?(?:-(?:shift|slot)-(\d+))?", pid)
    if m:
        st = "Pre" if m.group(1) == "pre" else "Mains"
        sh = f" S{m.group(3)}" if m.group(3) else ""
        return f"RBI Asst {st} {m.group(2)}{sh}"
    m = re.match(r"pgdba-full-(\d{4})", pid)
    if m:
        return f"PGDBA {m.group(1)}"
    m = re.match(r"sebi-grade-a-phase([12])-p([12])-(\d{4})(?:-\d{4}-slot-(\d+))?", pid)
    if m:
        sl = f" S{m.group(4)}" if m.group(4) else ""
        return f"SEBI Gr A P{m.group(1)}-P{m.group(2)} {m.group(3)}{sl}"
    return paper.get("title", pid)


def infer_hierarchy(paper: dict[str, Any]) -> dict[str, Any]:
    """Derive canonical (family, post, stage, kind, exam, examType, slot) from paper ID/metadata."""
    pid = paper["id"]
    raw_slot = paper.get("slot")
    raw_shift = paper.get("shift")

    slot = None
    if isinstance(raw_slot, str) and raw_slot.strip():
        slot = raw_slot.strip()
    elif isinstance(raw_shift, str) and raw_shift.strip():
        slot = raw_shift.strip()
    elif isinstance(raw_shift, int):
        slot = f"shift-{raw_shift}"
    else:
        ms = re.search(r"(slot-\d+|shift-\d+|set-\d+)$", pid)
        if ms:
            slot = ms.group(1)

    if pid.startswith("cat-"):
        return {
            "family": "cat", "post": None, "stage": "full",
            "kind": "pyq", "exam": "cat", "examType": "CAT", "slot": slot,
        }
    if pid.startswith("xat-"):
        return {
            "family": "xat", "post": None, "stage": "full",
            "kind": "pyq", "exam": "xat", "examType": "XAT", "slot": slot,
        }
    if pid.startswith("snap-"):
        if "drill" in pid:
            return {
                "family": "snap", "post": None, "stage": "sectional",
                "kind": "drill", "exam": "snap", "examType": "SNAP", "slot": slot,
            }
        kind = "mock" if "mock" in pid else "pyq"
        return {
            "family": "snap", "post": None, "stage": "full",
            "kind": kind, "exam": "snap", "examType": "SNAP", "slot": slot,
        }
    if pid.startswith("sbi-clerk-"):
        stage = "pre" if "-pre-" in pid else "mains"
        kind = "ga-pack" if "ga-pack" in pid else ("mock" if "mock" in pid else "pyq")
        return {
            "family": "sbi", "post": "clerk", "stage": stage,
            "kind": kind, "exam": "sbi-clerk", "examType": "SBI Clerk", "slot": slot,
        }
    if pid.startswith("sbi-po-"):
        stage = "pre" if "-pre-" in pid else "mains"
        if "pet-" in pid:
            kind = "pet"
        elif "ga-pack" in pid:
            kind = "ga-pack"
        elif "mock" in pid:
            kind = "mock"
        else:
            kind = "pyq"
        return {
            "family": "sbi", "post": "po", "stage": stage,
            "kind": kind, "exam": "sbi-po", "examType": "SBI PO", "slot": slot,
        }
    if pid.startswith("ibps-rrb-clerk-"):
        stage = "pre" if "-pre-" in pid else "mains"
        kind = "ga-pack" if "ga-pack" in pid else ("mock" if "mock" in pid else "pyq")
        return {
            "family": "ibps-rrb", "post": "clerk", "stage": stage,
            "kind": kind, "exam": "ibps-rrb-clerk", "examType": "IBPS RRB Clerk", "slot": slot,
        }
    if pid.startswith("ibps-rrb-po-"):
        stage = "pre" if "-pre-" in pid else "mains"
        kind = "ga-pack" if "ga-pack" in pid else ("mock" if "mock" in pid else "pyq")
        return {
            "family": "ibps-rrb", "post": "po", "stage": stage,
            "kind": kind, "exam": "ibps-rrb-po", "examType": "IBPS RRB PO", "slot": slot,
        }
    if pid.startswith("ibps-rrb-"):
        stage = "pre" if "-pre-" in pid else "mains"
        kind = "ga-pack" if "ga-pack" in pid else ("mock" if "mock" in pid else "pyq")
        return {
            "family": "ibps-rrb", "post": "combined", "stage": stage,
            "kind": kind, "exam": "ibps-rrb", "examType": "IBPS RRB", "slot": slot,
        }
    if pid.startswith("ibps-clerk-"):
        stage = "pre" if "-pre-" in pid else "mains"
        kind = "mock" if "mock" in pid else "pyq"
        return {
            "family": "ibps", "post": "clerk", "stage": stage,
            "kind": kind, "exam": "ibps-clerk", "examType": "IBPS Clerk", "slot": slot,
        }
    if pid.startswith("ibps-po-"):
        stage = "pre" if "-pre-" in pid else "mains"
        kind = "mock" if "mock" in pid else "pyq"
        return {
            "family": "ibps", "post": "po", "stage": stage,
            "kind": kind, "exam": "ibps-po", "examType": "IBPS PO", "slot": slot,
        }
    if pid.startswith("pgdba-"):
        return {
            "family": "pgdba", "post": None, "stage": "full",
            "kind": "pyq", "exam": "pgdba", "examType": "PGDBA", "slot": slot,
        }
    if pid.startswith("rbi-grade-a-"):
        kind = "mock" if "mock" in pid else "pyq"
        return {
            "family": "rbi", "post": "grade-a", "stage": "pre",
            "kind": kind, "exam": "rbi-grade-a", "examType": "RBI Grade A", "slot": slot,
        }
    if pid.startswith("rbi-grade-b-"):
        stage = "pre" if "-pre-" in pid else "mains"
        kind = "mock" if "mock" in pid else "pyq"
        return {
            "family": "rbi", "post": "grade-b", "stage": stage,
            "kind": kind, "exam": "rbi-grade-b", "examType": "RBI Grade B", "slot": slot,
        }
    if pid.startswith("rbi-assistant-"):
        stage = "pre" if "-pre-" in pid else "mains"
        kind = "mock" if "mock" in pid else "pyq"
        return {
            "family": "rbi", "post": "assistant", "stage": stage,
            "kind": kind, "exam": "rbi-assistant", "examType": "RBI Assistant", "slot": slot,
        }
    if pid.startswith("sebi-grade-a-"):
        stage = "mains" if "-phase2-" in pid else "pre"
        kind = "mock" if "mock" in pid else "pyq"
        return {
            "family": "sebi", "post": "grade-a", "stage": stage,
            "kind": kind, "exam": "sebi-grade-a", "examType": "SEBI Grade A", "slot": slot,
        }
    raise ValueError(f"Unrecognized paper ID prefix for hierarchy inference: {pid}")


def load_taxonomy(path: Path) -> tuple[dict[str, tuple[str, str]], dict[str, set[str]], dict[str, str]]:
    tax = json.loads(path.read_text(encoding="utf-8"))
    topic_loc: dict[str, tuple[str, str]] = {}
    topic_subs: dict[str, set[str]] = {}
    exams = tax.get("exams", {})
    for subj, sval in tax["subjects"].items():
        for chap, cval in sval["chapters"].items():
            for topic, subs in cval["topics"].items():
                topic_loc[topic] = (subj, chap)
                topic_subs[topic] = set(subs)
    return topic_loc, topic_subs, exams


def main() -> int:
    parser = argparse.ArgumentParser(description="Rebuild catalog.json and compact topic-index.json")
    parser.add_argument("--normalize-headers", action="store_true", help="Write normalized hierarchy fields into paper headers")
    parser.add_argument("--check-only", action="store_true", help="Run integrity checks without writing catalog/index")
    parser.add_argument("--taxonomy", type=Path, default=DEFAULT_TAXONOMY_PATH)
    args = parser.parse_args()

    topic_loc, topic_subs, valid_exams = load_taxonomy(args.taxonomy)
    paper_files = sorted(PAPERS_DIR.glob("*.json"))
    if not paper_files:
        print(f"No paper JSONs found in {PAPERS_DIR}", file=sys.stderr)
        return 1

    today = datetime.date.today().isoformat()
    papers_data: list[tuple[Path, dict[str, Any]]] = []
    headers_updated = 0

    for fp in paper_files:
        data = json.loads(fp.read_text(encoding="utf-8"))
        if args.normalize_headers:
            h = infer_hierarchy(data)
            changed = False
            for k, v in h.items():
                if k not in data or data[k] != v:
                    data[k] = v
                    changed = True
            if changed:
                # Keep header keys ordered nicely at the top of the JSON
                front_keys = ["id", "family", "post", "stage", "kind", "exam", "examType", "year", "date", "slot", "title"]
                ordered: dict[str, Any] = {}
                for k in front_keys:
                    if k in data:
                        ordered[k] = data[k]
                for k, v in data.items():
                    if k not in ordered:
                        ordered[k] = v
                fp.write_text(json.dumps(ordered, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
                data = ordered
                headers_updated += 1
        papers_data.append((fp, data))

    if args.normalize_headers:
        print(f"Normalized headers in {headers_updated} / {len(papers_data)} paper file(s).")

    # Pass 1: Integrity checks & duplicate mapping
    seen_paper_ids: set[str] = set()
    seen_qids: dict[str, tuple[str, int | None, str]] = {}
    dup_links: list[tuple[str, str, str, int | None, str]] = []

    issues = {
        "content_only": 0,
        "dangling": 0,
        "empty_p": 0,
        "bad_opts": 0,
        "bad_exam": 0,
        "raw_latex": 0,
        "unknown_topic": 0,
        "missing_hierarchy": 0,
        "dup_paper_ids": 0,
        "dup_qids": 0,
    }
    tax_drift_info = 0
    bad_examples: list[str] = []

    for fp, data in papers_data:
        pid = data.get("id", "")
        if not pid or pid in seen_paper_ids:
            issues["dup_paper_ids"] += 1
            bad_examples.append(f"dup/missing paper id: {fp.name} ({pid})")
        seen_paper_ids.add(pid)

        for req in ("family", "stage", "kind", "exam", "examType"):
            if not data.get(req):
                issues["missing_hierarchy"] += 1
                if len(bad_examples) < 15:
                    bad_examples.append(f"missing {req} in {fp.name}")
        if data.get("exam") and data["exam"] not in valid_exams:
            issues["bad_exam"] += 1
            if len(bad_examples) < 15:
                bad_examples.append(f"unknown exam '{data['exam']}' in {fp.name}")

        short_lbl = derive_short_label(data)
        yr = data.get("year")

        for sec in data.get("sections", []):
            pmap: dict[str, Any] = {}
            for p in sec.get("passages", []):
                pmap[p["id"]] = p
                if "content" in p and "text" not in p:
                    issues["content_only"] += 1
                if not (p.get("text") or p.get("image") or "").strip():
                    issues["empty_p"] += 1
            for q in sec.get("questions", []):
                qid = q.get("id", "")
                if not qid or qid in seen_qids:
                    issues["dup_qids"] += 1
                    bad_examples.append(f"dup/missing qid: {fp.name} ({qid})")
                seen_qids[qid] = (pid, yr, short_lbl)

                if q.get("duplicateOf"):
                    dup_links.append((qid, q["duplicateOf"], pid, yr, short_lbl))

                pass_id = q.get("passageId")
                if pass_id and pass_id not in pmap:
                    issues["dangling"] += 1
                    if len(bad_examples) < 15:
                        bad_examples.append(f"dangling passageId {pass_id} in {qid}")

                if q.get("type") == "tita":
                    if all(q.get(k) is None for k in ("correctValue", "answerText", "answer")):
                        issues["bad_opts"] += 1
                        if len(bad_examples) < 15:
                            bad_examples.append(f"tita missing answer in {qid}")
                else:
                    opts = q.get("options") or []
                    ci = q.get("correctIndex")
                    if len(opts) < 2 or not isinstance(ci, int) or ci < 0 or ci >= len(opts):
                        issues["bad_opts"] += 1
                        if len(bad_examples) < 15:
                            bad_examples.append(f"bad opts/correctIndex in {qid}")

                subj = q.get("subject")
                chap = q.get("chapter")
                pt = q.get("primaryTopic") or q.get("topic")
                if pt not in topic_loc:
                    issues["unknown_topic"] += 1
                    if len(bad_examples) < 15:
                        bad_examples.append(f"unknown topic in {qid}: {pt}")
                elif (subj or chap) and (subj, chap) != topic_loc[pt]:
                    tax_drift_info += 1

                blob = " ".join(
                    str(x) for x in [q.get("text", ""), *(q.get("options") or []), q.get("explanation", ""), q.get("shortcut", "")] if x
                )
                if LATEX_CMD_RE.search(blob):
                    issues["raw_latex"] += 1
                    if len(bad_examples) < 15:
                        bad_examples.append(f"raw latex cmd in {qid}")

    # Build canonical -> alsoIn / crossYear map
    also_in_map: dict[str, list[str]] = {}
    cross_year_set: set[str] = set()
    for qid, canon, pid, yr, short_lbl in dup_links:
        if canon not in seen_qids:
            bad_examples.append(f"broken duplicateOf target {canon} from {qid}")
            continue
        lst = also_in_map.setdefault(canon, [])
        if short_lbl not in lst:
            lst.append(short_lbl)
        canon_yr = seen_qids[canon][1]
        if yr is not None and canon_yr is not None and yr != canon_yr:
            cross_year_set.add(canon)

    # Pass 2: Build catalog.json & compact topic-index.json
    catalog_papers: list[dict[str, Any]] = []
    compact_papers: dict[str, dict[str, Any]] = {}
    topics_out: dict[str, dict[str, Any]] = {}

    total_q = 0
    dup_q = 0
    pillar_unique: dict[str, int] = {}

    for fp, data in papers_data:
        pid = data["id"]
        rel_file = f"data/papers/{fp.name}"
        secs = data.get("sections", [])
        qs_all = [q for s in secs for q in s.get("questions", [])]
        q_count = len(qs_all)
        if data.get("partDurations"):
            dur = sum(int(v or 0) for v in data["partDurations"].values())
        else:
            dur = sum(int(s.get("durationMinutes") or 0) for s in secs)
        has_exp = any(bool((q.get("explanation") or "").strip()) for q in qs_all)
        paper_topics = sorted({
            t for q in qs_all
            for t in ([q.get("primaryTopic") or q.get("topic")] + list(q.get("topics") or []))
            if t and t in topic_loc
        })

        entry = {
            "id": pid,
            "file": rel_file,
            "family": data.get("family"),
            "post": data.get("post"),
            "stage": data.get("stage"),
            "kind": data.get("kind"),
            "exam": data.get("exam"),
            "examType": data.get("examType"),
            "year": data.get("year"),
            "date": data.get("date"),
            "slot": data.get("slot"),
            "title": data.get("title"),
            "sections": len(secs),
            "questions": q_count,
            "durationMinutes": dur,
            "hasExplanations": has_exp,
            "topics": paper_topics,
        }
        catalog_papers.append(entry)

        # Compact paper dictionary for topic-index.json (avoids repeating metadata 5,384 times)
        compact_papers[pid] = {
            "f": rel_file,
            "fam": data.get("family"),
            "post": data.get("post"),
            "st": data.get("stage"),
            "k": data.get("kind"),
            "e": data.get("exam"),
            "et": data.get("examType"),
            "y": data.get("year"),
            "t": data.get("title"),
        }

        for s in secs:
            for q in s.get("questions", []):
                total_q += 1
                is_dup = bool(q.get("duplicateOf"))
                if is_dup:
                    dup_q += 1
                pt = q.get("primaryTopic") or q.get("topic")
                if not pt or pt not in topic_loc:
                    continue
                if not is_dup:
                    pil = topic_loc[pt][0]
                    pillar_unique[pil] = pillar_unique.get(pil, 0) + 1
                touched = [pt] + [t for t in (q.get("topics") or []) if t and t != pt and t in topic_loc]
                # Deduplicate while preserving order
                seen_t: set[str] = set()
                for slug in touched:
                    if slug in seen_t:
                        continue
                    seen_t.add(slug)
                    pil, chap = topic_loc[slug]
                    tobj = topics_out.get(slug)
                    if tobj is None:
                        tobj = {
                            "slug": slug,
                            "pillar": pil,
                            "chapter": chap,
                            "total": 0,
                            "unique": 0,
                            "repeated": 0,
                            "refs": [],
                        }
                        topics_out[slug] = tobj
                    tobj["total"] += 1
                    if not is_dup:
                        tobj["unique"] += 1
                    is_primary = slug == pt
                    ref: dict[str, Any] = {
                        "p": pid,
                        "q": q["id"],
                        "d": q.get("difficulty") or "",
                        "pr": 1 if is_primary else 0,
                        "dup": 1 if is_dup else 0,
                    }
                    if is_primary and q.get("subtopic"):
                        ref["s"] = q["subtopic"]
                    if q.get("passageId"):
                        ref["pid"] = q["passageId"]
                    qid = q["id"]
                    if qid in also_in_map:
                        ref["r"] = also_in_map[qid]
                        if qid in cross_year_set:
                            ref["xy"] = 1
                        tobj["repeated"] += 1
                    tobj["refs"].append(ref)

    # Sort catalog cleanly by family, post, stage, year desc, id asc
    catalog_papers.sort(key=lambda x: (
        x.get("family") or "",
        x.get("post") or "",
        STAGE_ORDER.get(x.get("stage") or "", 9),
        -(x.get("year") or 0),
        x["id"],
    ))
    topics_sorted = {k: topics_out[k] for k in sorted(topics_out.keys())}

    unique_q = total_q - dup_q
    summary = {
        "papers": len(catalog_papers),
        "totalQuestions": total_q,
        "uniqueQuestions": unique_q,
        "duplicates": dup_q,
        "repeatedQuestions": len(also_in_map),
        "crossYearRepeats": len(cross_year_set),
        "topicCount": len(topics_sorted),
        "pillarUnique": dict(sorted(pillar_unique.items())),
    }
    print("Corpus summary:", json.dumps(summary, ensure_ascii=False))
    print("Integrity issues:", json.dumps(issues), f"(informational: tax_secondary_or_override={tax_drift_info})")
    if bad_examples:
        print("Examples:")
        for ex in bad_examples:
            print("  -", ex)

    has_err = any(v > 0 for v in issues.values())
    if args.check_only:
        return 1 if has_err else 0

    catalog_obj = {
        "version": "2.0",
        "updatedAt": today,
        "papers": catalog_papers,
    }
    topic_index_obj = {
        "version": "2.0",
        "updatedAt": today,
        "totalQuestions": total_q,
        "uniqueQuestions": unique_q,
        "duplicates": dup_q,
        "repeatedQuestions": len(also_in_map),
        "crossYearRepeats": len(cross_year_set),
        "topicCount": len(topics_sorted),
        "papers": compact_papers,
        "topics": topics_sorted,
    }

    cat_txt = json.dumps(catalog_obj, ensure_ascii=False, separators=(",", ":"))
    ti_txt = json.dumps(topic_index_obj, ensure_ascii=False, separators=(",", ":"))
    CATALOG_PATH.write_text(cat_txt, encoding="utf-8")
    TOPIC_INDEX_PATH.write_text(ti_txt, encoding="utf-8")
    print(f"Wrote catalog.json ({len(cat_txt)/1024:.1f} KB) & topic-index.json ({len(ti_txt)/1024:.1f} KB)")
    return 1 if has_err else 0


if __name__ == "__main__":
    raise SystemExit(main())
