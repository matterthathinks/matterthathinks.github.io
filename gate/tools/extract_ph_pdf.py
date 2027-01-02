#!/usr/bin/env python3
"""Reusable GATE Physics PDF helper built on PyMuPDF (import pymupdf).

Subcommands:
  inspect       Quick page-by-page text/image/drawing audit.
  extract-text  Dump page-delimited text (plus optional Q-marker summary).
  parse-key     Parse official IIT/IISc GATE PH answer key tables into JSON.
  render-pages  Render selected (or all) pages to PNG for visual/OCR reading.
  crop          Crop a figure region from a page (PDF points or 0..1 fractions).

Examples:
  python extract_ph_pdf.py inspect PH2026.pdf
  python extract_ph_pdf.py extract-text PH2026.pdf --out scratch/ph2026.txt
  python extract_ph_pdf.py parse-key PH2026_Keys.pdf --out scratch/ph2026_key.json
  python extract_ph_pdf.py render-pages PH2016.pdf --pages 11-12 --dpi 180 --out-dir scratch/ph2016_png
  python extract_ph_pdf.py crop PH2026.pdf --page 12 --rect 0.1,0.2,0.9,0.55 --frac --out assets/ph-2026/q22.png
"""

from __future__ import annotations

import argparse
import json
import os
import re
import sys
from pathlib import Path
from typing import Dict, List, Optional, Tuple

import pymupdf


def parse_page_spec(spec: Optional[str], total_pages: int) -> List[int]:
    """Parse 1-indexed page spec like '1-3,11,40-41' into 0-indexed page list."""
    if not spec:
        return list(range(total_pages))
    pages: List[int] = []
    for part in spec.split(","):
        part = part.strip()
        if not part:
            continue
        if "-" in part:
            a_s, b_s = part.split("-", 1)
            a, b = int(a_s), int(b_s)
            pages.extend(range(max(1, a) - 1, min(total_pages, b)))
        else:
            p = int(part)
            if 1 <= p <= total_pages:
                pages.append(p - 1)
    # Deduplicate preserving order
    seen = set()
    out = []
    for p in pages:
        if p not in seen:
            seen.add(p)
            out.append(p)
    return out


def normalize_dash(text: str) -> str:
    return (
        text.replace("\u2010", "-")
        .replace("\u2011", "-")
        .replace("\u2012", "-")
        .replace("\u2013", "-")
        .replace("\u2014", "-")
        .replace("\u2212", "-")
        .replace("\xa0", " ")
    )


def key_token_to_answer(qtype: str, raw_key: str) -> Tuple[bool, object]:
    """Convert official key/range string to schema answer + isMTA flag."""
    k = normalize_dash(raw_key).strip()
    if re.search(r"\b(MTA|MARKS\s+TO\s+ALL)\b", k, re.I):
        return True, "MTA"

    qt = qtype.upper().strip()
    if qt == "MCQ":
        m = re.search(r"\b([A-D])\b", k.upper())
        if m:
            return False, ord(m.group(1)) - ord("A")
        return False, k

    if qt == "MSQ":
        letters = sorted(set(re.findall(r"[A-D]", k.upper())))
        if letters:
            return False, [ord(ch) - ord("A") for ch in letters]
        return False, k

    if qt == "NAT":
        # Match "a to b" or "a : b" or "a; b" or "a or b"
        nums = re.findall(r"[-+]?\d+(?:\.\d+)?(?:[eE][-+]?\d+)?", k)
        if len(nums) >= 2:
            lo, hi = float(nums[0]), float(nums[1])
            if lo > hi:
                lo, hi = hi, lo
            return False, [lo, hi]
        if len(nums) == 1:
            val = float(nums[0])
            return False, [val, val]
        return False, k

    return False, k


def cmd_inspect(args: argparse.Namespace) -> int:
    doc = pymupdf.open(args.pdf)
    total_chars = 0
    low_pages = []
    heavy_img_pages = []
    key_pages = []

    print(f"FILE: {args.pdf} ({len(doc)} pages)")
    print(f"{'Page':>4} {'Chars':>6} {'Imgs':>5} {'Draw':>6}  Preview")
    for i, page in enumerate(doc):
        txt = page.get_text("text") or ""
        c = len(txt.strip())
        imgs = len(page.get_images(full=False))
        draws = len(page.get_drawings())
        total_chars += c
        if c < 120:
            low_pages.append(i + 1)
        if imgs >= 10:
            heavy_img_pages.append((i + 1, imgs))
        tl = txt.lower()
        if any(tok in tl for tok in ("answer key", "key/range", "key / range", "marks to all")):
            key_pages.append(i + 1)
        preview = " ".join(txt.split())[:68]
        print(f"{i+1:>4} {c:>6} {imgs:>5} {draws:>6}  {preview}")

    avg = total_chars / max(len(doc), 1)
    status = "SCANNED/IMAGE" if (avg < 150 or len(low_pages) > len(doc) * 0.5) else ("MIXED" if low_pages else "SELECTABLE")
    print("-" * 78)
    print(f"STATUS={status}  AVG_CHARS={avg:.0f}  LOW_TXT_PAGES={low_pages}")
    print(f"KEY_HINT_PAGES={key_pages}  HEAVY_IMG_PAGES={heavy_img_pages[:15]}")
    doc.close()
    return 0


def cmd_extract_text(args: argparse.Namespace) -> int:
    doc = pymupdf.open(args.pdf)
    pages = parse_page_spec(args.pages, len(doc))
    chunks = []
    q_hits = set()
    for pno in pages:
        txt = normalize_dash(doc[pno].get_text("text") or "")
        chunks.append(f"\n===== PAGE {pno + 1} / {len(doc)} =====\n{txt}")
        for m in re.findall(r"\bQ\.\s*(\d{1,2})\b", txt):
            q_hits.add(int(m))
    doc.close()
    out_text = "\n".join(chunks)
    if args.out:
        Path(args.out).parent.mkdir(parents=True, exist_ok=True)
        Path(args.out).write_text(out_text, encoding="utf-8")
        print(f"Wrote {len(out_text)} chars ({len(pages)} pages) to {args.out}")
    else:
        sys.stdout.write(out_text)
    if q_hits:
        missing = sorted(set(range(min(q_hits), max(q_hits) + 1)) - q_hits)
        print(f"Q markers found: {len(q_hits)} ({min(q_hits)}..{max(q_hits)}), missing: {missing}", file=sys.stderr)
    return 0


def parse_modern_key_text(text: str) -> List[Dict]:
    """Parse IIT/IISc tabular keys like: QNo [Session] Type Section Key Marks."""
    norm = normalize_dash(text)
    # Token-by-token line-flattened parser handles both vertical-column and single-line PDF layouts
    lines = [ln.strip() for ln in norm.splitlines() if ln.strip()]
    entries: List[Dict] = []

    # Pattern A: Modern line-joined (e.g., '1 2 MCQ GA A 1' or '57 2 NAT PH 0.60 to 0.70 2')
    pat_modern = re.compile(
        r"^(\d{1,2})\s+(?:(\d)\s+)?(MCQ|MSQ|NAT)\s+(GA|PH)\s+(.+?)\s+([12])$",
        re.I,
    )
    # Pattern B: Legacy PH2014/PH2016/PH2017/PH2018 vertical tokens without session
    joined_lines = []
    buf = ""
    for ln in lines:
        if re.match(r"^(Page\s+\d+|Answer\s+Key|Final\s+Answer|Physics\s*\(PH\)|GATE\s+20\d\d|Q\.\s*No|Session|Question|MCQ/MSQ/NAT|Subject\s+Name|Type|Section|Key|Marks|Mark\s*\()", ln, re.I):
            if buf:
                joined_lines.append(buf)
                buf = ""
            continue
        m_sess_type = re.fullmatch(r"(\d)\s+(MCQ|MSQ|NAT)", ln, re.I)
        if m_sess_type:
            joined_lines.extend([m_sess_type.group(1), m_sess_type.group(2)])
        else:
            joined_lines.append(ln)

    # First pass: direct row regex
    for ln in joined_lines:
        m = pat_modern.match(ln)
        if m:
            qno = int(m.group(1))
            session = int(m.group(2)) if m.group(2) else None
            qtype = m.group(3).upper()
            section = m.group(4).upper()
            raw_key = m.group(5).strip()
            marks = int(m.group(6))
            is_mta, ans = key_token_to_answer(qtype, raw_key)
            entries.append({
                "qNo": qno,
                "session": session,
                "type": qtype.lower(),
                "section": section.lower(),
                "rawKey": raw_key,
                "marks": marks,
                "isMTA": is_mta,
                "answer": ans,
            })

    if len(entries) >= 50:
        return sorted(entries, key=lambda r: (r["section"] != "ga", r["qNo"]))

    # Second pass: flat token stream (handles column-per-line PDFs like PH2025/PH2026)
    entries = []
    tokens = joined_lines
    i = 0
    while i < len(tokens):
        if re.fullmatch(r"\d{1,2}", tokens[i]):
            qno = int(tokens[i])
            # Look ahead for [session?] TYPE SECTION KEY... MARKS
            j = i + 1
            session = None
            if j < len(tokens) and re.fullmatch(r"[1-9]", tokens[j]) and j + 1 < len(tokens) and tokens[j + 1].upper() in ("MCQ", "MSQ", "NAT"):
                session = int(tokens[j])
                j += 1
            if j + 1 < len(tokens) and tokens[j].upper() in ("MCQ", "MSQ", "NAT") and tokens[j + 1].upper() in ("GA", "PH"):
                qtype = tokens[j].upper()
                section = tokens[j + 1].upper()
                j += 2
                # Consume key tokens until marks ('1' or '2') followed by EOF or next qno pattern
                key_parts = []
                while j < len(tokens) and not (
                    tokens[j] in ("1", "2")
                    and (
                        j + 1 == len(tokens)
                        or re.fullmatch(r"\d{1,2}", tokens[j + 1])
                    )
                ):
                    key_parts.append(tokens[j])
                    j += 1
                    if len(key_parts) > 6:
                        break
                if key_parts and j < len(tokens) and tokens[j] in ("1", "2"):
                    raw_key = " ".join(key_parts)
                    marks = int(tokens[j])
                    is_mta, ans = key_token_to_answer(qtype, raw_key)
                    entries.append({
                        "qNo": qno,
                        "session": session,
                        "type": qtype.lower(),
                        "section": section.lower(),
                        "rawKey": raw_key,
                        "marks": marks,
                        "isMTA": is_mta,
                        "answer": ans,
                    })
                    i = j + 1
                    continue
        i += 1

    # Deduplicate by (section, qNo) preserving order
    seen = set()
    uniq = []
    for row in entries:
        k = (row["section"], row["qNo"])
        if k not in seen:
            seen.add(k)
            uniq.append(row)
    return uniq


def cmd_parse_key(args: argparse.Namespace) -> int:
    doc = pymupdf.open(args.pdf)
    pages = parse_page_spec(args.pages, len(doc))
    full = "\n".join(doc[p].get_text("text") or "" for p in pages)
    doc.close()

    rows = parse_modern_key_text(full)
    counts = {
        "total": len(rows),
        "mcq": sum(1 for r in rows if r["type"] == "mcq"),
        "msq": sum(1 for r in rows if r["type"] == "msq"),
        "nat": sum(1 for r in rows if r["type"] == "nat"),
        "mta": sum(1 for r in rows if r["isMTA"]),
    }
    payload = {
        "source": str(args.pdf),
        "pagesScanned": [p + 1 for p in pages],
        "counts": counts,
        "keys": rows,
    }
    out_str = json.dumps(payload, indent=2, ensure_ascii=False)
    if args.out:
        Path(args.out).parent.mkdir(parents=True, exist_ok=True)
        Path(args.out).write_text(out_str, encoding="utf-8")
        print(f"Parsed {counts} -> {args.out}")
    else:
        print(out_str)
    if counts["total"] == 0:
        print("WARNING: No key rows parsed — inspect PDF layout or pass --pages.", file=sys.stderr)
        return 1
    return 0


def cmd_render_pages(args: argparse.Namespace) -> int:
    doc = pymupdf.open(args.pdf)
    pages = parse_page_spec(args.pages, len(doc))
    out_dir = Path(args.out_dir)
    out_dir.mkdir(parents=True, exist_ok=True)
    zoom = args.dpi / 72.0
    mat = pymupdf.Matrix(zoom, zoom)
    for pno in pages:
        pix = doc[pno].get_pixmap(matrix=mat, alpha=False)
        dest = out_dir / f"page_{pno + 1:02d}.png"
        pix.save(str(dest))
    doc.close()
    print(f"Rendered {len(pages)} pages at {args.dpi} DPI -> {out_dir}")
    return 0


def cmd_crop(args: argparse.Namespace) -> int:
    doc = pymupdf.open(args.pdf)
    pno = args.page - 1
    if not (0 <= pno < len(doc)):
        doc.close()
        print(f"ERROR: page {args.page} out of range (1..{len(doc)})", file=sys.stderr)
        return 1
    page = doc[pno]
    vals = [float(x) for x in args.rect.split(",")]
    if len(vals) != 4:
        doc.close()
        print("ERROR: --rect expects x0,y0,x1,y1", file=sys.stderr)
        return 1
    x0, y0, x1, y1 = vals
    if args.frac:
        r = page.rect
        clip = pymupdf.Rect(r.x0 + x0 * r.width, r.y0 + y0 * r.height, r.x0 + x1 * r.width, r.y0 + y1 * r.height)
    else:
        clip = pymupdf.Rect(x0, y0, x1, y1)
    zoom = args.dpi / 72.0
    pix = page.get_pixmap(matrix=pymupdf.Matrix(zoom, zoom), clip=clip, alpha=False)
    out_path = Path(args.out)
    out_path.parent.mkdir(parents=True, exist_ok=True)
    pix.save(str(out_path))
    doc.close()
    print(f"Cropped p.{args.page} -> {out_path} ({pix.width}x{pix.height}px)")
    return 0


def build_parser() -> argparse.ArgumentParser:
    p = argparse.ArgumentParser(description="GATE Physics PDF extraction helper (PyMuPDF)")
    sub = p.add_subparsers(dest="cmd", required=True)

    pi = sub.add_parser("inspect", help="Audit PDF page text, images, drawings, key hints")
    pi.add_argument("pdf")
    pi.set_defaults(func=cmd_inspect)

    pt = sub.add_parser("extract-text", help="Extract normalized page-delimited text")
    pt.add_argument("pdf")
    pt.add_argument("--pages", default=None, help="e.g. 1-5,12")
    pt.add_argument("--out", default=None)
    pt.set_defaults(func=cmd_extract_text)

    pk = sub.add_parser("parse-key", help="Parse official GATE PH key table to JSON")
    pk.add_argument("pdf")
    pk.add_argument("--pages", default=None, help="Key page(s), e.g. 40-41")
    pk.add_argument("--out", default=None)
    pk.set_defaults(func=cmd_parse_key)

    pr = sub.add_parser("render-pages", help="Render PDF pages to PNG")
    pr.add_argument("pdf")
    pr.add_argument("--pages", default=None)
    pr.add_argument("--dpi", type=int, default=150)
    pr.add_argument("--out-dir", required=True)
    pr.set_defaults(func=cmd_render_pages)

    pc = sub.add_parser("crop", help="Crop a figure rectangle to PNG")
    pc.add_argument("pdf")
    pc.add_argument("--page", type=int, required=True, help="1-indexed page number")
    pc.add_argument("--rect", required=True, help="x0,y0,x1,y1")
    pc.add_argument("--frac", action="store_true", help="Interpret --rect as 0..1 fractions of page")
    pc.add_argument("--dpi", type=int, default=200)
    pc.add_argument("--out", required=True)
    pc.set_defaults(func=cmd_crop)

    return p


def main() -> int:
    parser = build_parser()
    args = parser.parse_args()
    return args.func(args)


if __name__ == "__main__":
    raise SystemExit(main())
