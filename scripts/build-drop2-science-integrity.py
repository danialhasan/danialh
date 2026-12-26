#!/usr/bin/env python3
"""
Builds the Open Scientific Integrity Ledger (/drops/science-integrity-ledger/) for danialh.com:
- Copies SHA-256 verified primary-source exports (ledger.jsonl, ledger.csv, receipt.schema.json,
  manifest.sha256.json) unmodified into public/drops/science-integrity-ledger/data/
- Emits drop2.json (compact metadata, stats, and published file digests)
- Emits index.md (machine-verifiable plain-Markdown mirror with all 192 Tier 1 rows)
- Emits SHA256SUMS.txt (detached shasum -a 256 -c manifest for all published files)
- Emits index.html with pixel-matched danialh.com Liquid Metal masthead, full static HTML rows
  for zero-JS crawlers, interactive filter/search controls, mobile card layout, and PostHog snippet
"""
import csv
import hashlib
import html
import json
import re
import shutil
import unicodedata
from datetime import date
from pathlib import Path
from urllib.parse import quote

SRC_DIR = Path("/Users/danialhasan/OpenResearch/science-integrity-ledger")
SRC_OUT = SRC_DIR / "outputs"
REPO_DIR = Path("/Users/danialhasan/dev/danialh-worktrees/hybrid-liquid-metal")
DROP_SLUG = "science-integrity-ledger"
DROP_PATH = f"/drops/{DROP_SLUG}/"
SITE_ORIGIN = "https://www.danialh.com"
CANONICAL_URL = f"{SITE_ORIGIN}{DROP_PATH}"

DROP_DIR = REPO_DIR / "public" / "drops" / DROP_SLUG
DATA_DIR = DROP_DIR / "data"
DATA_DIR.mkdir(parents=True, exist_ok=True)

TITLE = "Open Scientific Integrity Ledger"
CROSSREF_REF = "https://www.crossref.org/documentation/retrieve-metadata/retraction-watch/"
PMC_INFO = "https://pmc.ncbi.nlm.nih.gov/tools/openftlist/"
FEDERAL_REGISTER_API = "https://www.federalregister.gov/developers/documentation/api/v1"
NIH_REPORTER_API = "https://api.reporter.nih.gov/"
OPENALEX_API = "https://api.openalex.org/works"

METRICS = ("pre_retraction", "in_retraction_year", "post_retraction")
PERIODS = ("Before", "Same year", "After")

PROHIBITED_TERMS_RE = re.compile(
    r"\b(?:fraudsters?|scammers?|criminals?|con[\s-]+artists?|crooks?|hoaxers?|cheats?|"
    r"swindlers?|liars?|frauds?|forgers?|con[\s-]*m[ae]n)\b",
    re.I,
)
INTERNAL_LEAK_RE = re.compile(
    r"(?:\b(?:DAN|EPD|TOR)-\d+\b|Drop\s*#?0?2\b|/Users/danialhasan/|WEEKLY_LEARNINGS\.md|"
    r"danialhasan14@gmail\.com|danial@joinappear\.com|\b1Password\b)",
    re.I,
)


def sha256_file(p: Path) -> str:
    return hashlib.sha256(p.read_bytes()).hexdigest()


def esc(value) -> str:
    return html.escape(str(value or ""), quote=True)


def fmt_num(n) -> str:
    return f"{n:,}" if n is not None else "No bin"


def doi_url(doi: str) -> str:
    return "https://doi.org/" + quote(doi, safe="/():;")


def citation_tuple(row: dict):
    return tuple(row["citations"][k] for k in METRICS)


def md_esc(value: str) -> str:
    return (
        re.sub(r"([\\|\[\]*_`])", r"\\\1", str(value or "").replace("\n", " "))
        .replace("<", "&lt;")
        .replace(">", "&gt;")
    )


def md_link(url: str, text: str) -> str:
    return f"[{md_esc(text)}](<{url}>)"


def citation_bar_html(values) -> str:
    total = sum(n or 0 for n in values)
    widths = [100.0 * (n or 0) / max(1, total) for n in values]
    spans = "".join(f'<i style="width:{w:.5f}%"></i>' for w in widths)
    return f'<span class="track" aria-hidden="true">{spans}</span>'


def render_citation_cell(row: dict) -> str:
    c = row["citations"]
    values = citation_tuple(row)
    summary = "".join(
        f'<span><small>{label}</small>{fmt_num(n)}</span>'
        for label, n in zip(PERIODS, values)
    )
    by_year = ", ".join(
        f'{b["year"]} ({fmt_num(b["cited_by_count"])})'
        for b in sorted(c["counts_by_year"], key=lambda b: b["year"])
    )
    return (
        f'<div class="buckets">{summary}</div>'
        f"{citation_bar_html(values)}"
        f'<details class="row-details"><summary>Annual counts &amp; OpenAlex</summary>'
        f'<div class="detail-body">'
        f'<a class="ext" href="{esc(c["work_url"])}" target="_blank" rel="noopener noreferrer">OpenAlex record</a>'
        f'<span class="detail-meta">Reported yearly bins: {esc(by_year)}</span>'
        f'<span class="detail-meta mono">sha256: {esc(c["source_sha256"][:16])}</span>'
        f"</div></details>"
    )


def render_case_row(row: dict) -> str:
    key = row["case_id"]
    when = row["event_date"]
    doc = row["document_number"]
    rec = row["receipt"]
    evidence = rec.get("reason_evidence")
    grants = row["grants"]
    if doc:
        kind_label = "Finding"
        record_html = (
            f'<strong><a class="ext" href="{esc(rec["primary_url"])}" target="_blank" rel="noopener noreferrer">'
            f"Federal Register {esc(doc)}</a></strong>"
            f'<small class="sub">Office of Research Integrity (HHS)</small>'
        )
        source_html = (
            f'<a class="ext" href="{esc(rec["primary_url"])}" target="_blank" rel="noopener noreferrer">Read official notice</a>'
            f'<details class="row-details"><summary>Source receipt</summary>'
            f'<div class="detail-body">'
            f'<a class="ext" href="{esc(rec["source_url"])}" target="_blank" rel="noopener noreferrer">Federal Register XML</a>'
            f'<span class="detail-meta mono">sha256: {esc(rec["source_sha256"][:16])}</span>'
            f'<span class="detail-meta mono">retrieved: {esc(rec["retrieved_at"][:19])}Z</span>'
            f"</div></details>"
        )
        if grants:
            award_items = "".join(
                f'<li><a class="ext" href="{esc(g["primary_url"])}" target="_blank" rel="noopener noreferrer">'
                f'{esc(g["core_project_num"])}</a>'
                f'<small class="sub">FY{esc(g["fiscal_year"])} · {esc(g["project_title"] or "")}</small></li>'
                for g in grants
            )
            extra = f" and {len(grants) - 1} more" if len(grants) > 1 else ""
            match_word = "match" if len(grants) == 1 else "matches"
            context_html = (
                f'<details class="awards"><summary>{len(grants)} NIH {match_word}</summary>'
                f"<ul>{award_items}</ul></details>"
                f'<small class="sub mono">{esc(grants[0]["core_project_num"])}{extra}</small>'
            )
        else:
            context_html = '<span class="muted-cell">No exact grant match</span>'
    else:
        kind_label = "Retraction"
        record_html = (
            f'<strong>{esc(row["title"])}</strong>'
            f'<small class="sub">{esc(row["journal"])}</small>'
            f'<a class="ext mono-link" href="{esc(doi_url(row["doi"]))}" target="_blank" rel="noopener noreferrer">{esc(row["doi"])}</a>'
        )
        source_html = (
            f'Notice <a class="ext mono-link" href="{esc(rec["primary_url"])}" target="_blank" rel="noopener noreferrer">{esc(row["notice_doi"])}</a>'
            f'<details class="row-details"><summary>Source &amp; receipt</summary>'
            f'<div class="detail-body">'
            f'<a class="ext" href="{esc(evidence["primary_url"])}" target="_blank" rel="noopener noreferrer">{esc(evidence["pmcid"])}</a> · '
            f'{esc(evidence["credit"])} · '
            f'<a class="ext" href="{esc(evidence["license_url"])}" target="_blank" rel="noopener noreferrer">CC BY</a>'
            f'<span class="detail-meta">Retraction Watch record {esc(row["retraction_watch_id"])}</span>'
            f'<span class="detail-meta mono">notice sha256: {esc(evidence["source_sha256"][:16])}</span>'
            f'<span class="detail-meta mono">index sha256: {esc(rec["source_sha256"][:16])}</span>'
            f"</div></details>"
        )
        context_html = render_citation_cell(row)

    return (
        f'<tr id="{esc(key)}" data-case="{esc(key)}" data-kind="{esc(rec["adjudication_status"])}" '
        f'data-funded="{int(bool(grants))}">'
        f'<td><a class="kind" href="#{esc(key)}">{kind_label}</a>'
        f'<span class="case-id">{esc(key)}</span>'
        f'<time datetime="{esc(when)}">{esc(when)}</time></td>'
        f'<th scope="row">{record_html}</th>'
        f'<td><q>{esc(rec["official_reason"])}</q><div class="source">{source_html}</div></td>'
        f"<td>{context_html}</td></tr>"
    )


def render_case_markdown(row: dict) -> str:
    rec = row["receipt"]
    doc = row["document_number"]
    if doc:
        record = md_link(rec["primary_url"], "Federal Register " + doc)
        details = (
            ", ".join(md_link(g["primary_url"], g["core_project_num"]) for g in row["grants"])
            or "No exact grant match"
        )
    else:
        ref = rec["reason_evidence"]
        record = (
            f'{md_esc(row["title"])} · {md_esc(row["journal"])} · '
            f'{md_link(doi_url(row["doi"]), row["doi"])} · '
            f'Notice {md_link(rec["primary_url"], row["notice_doi"])} · '
            f'{md_link(ref["primary_url"], ref["pmcid"])} · '
            f'{md_esc(ref["credit"])} · {md_link(ref["license_url"], "CC BY")}'
        )
        details = (
            " / ".join(map(fmt_num, citation_tuple(row)))
            + " · "
            + md_link(row["citations"]["work_url"], "OpenAlex")
        )
    return f'| {row["case_id"]} | {row["event_date"]} | {record} | "{md_esc(rec["official_reason"])}" | {details} |'


def main():
    # 1. Copy verified unmodified primary dataset files into public/drops/science-integrity-ledger/data/
    raw_exports = [
        ("ledger.jsonl", "application/x-ndjson"),
        ("ledger.csv", "text/csv"),
        ("receipt.schema.json", "application/schema+json"),
        ("manifest.sha256.json", "application/json"),
    ]
    for fn, _mime in raw_exports:
        shutil.copyfile(SRC_OUT / fn, DATA_DIR / fn)

    # 2. Load verified records and manifest
    manifest = json.loads((DATA_DIR / "manifest.sha256.json").read_text(encoding="utf-8"))
    with (DATA_DIR / "ledger.jsonl").open(encoding="utf-8") as f:
        cases = [json.loads(line) for line in f]

    # Sort identical to upstream render.py: retractions by post-retraction citations descending, then findings newest first
    rows = sorted(
        cases,
        key=lambda r: (r["citations"] is None, -(r["receipt"]["zombie_citations"] or 0)),
    )

    papers = [r for r in rows if r["citations"]]
    findings = [r for r in rows if r["document_number"]]
    totals = [
        sum(n for n in col if n is not None)
        for col in zip(*(citation_tuple(r) for r in papers))
    ]
    pre_total, same_total, post_total = totals
    all_citations = pre_total + same_total + post_total
    post_pct = round(100.0 * post_total / max(1, all_citations), 1)
    years = [b["year"] for r in papers for b in r["citations"]["counts_by_year"]]
    mismatches = sum(
        sum(y["cited_by_count"] for y in r["citations"]["counts_by_year"])
        != r["citations"]["cited_by_count"]
        for r in papers
    )
    most = max(papers, key=lambda r: r["receipt"]["zombie_citations"] or 0)
    mc = most["citations"]
    my = mc["retraction_year"]

    coverage = manifest["coverage"]
    stamp = manifest["retrieved_at"]
    pub_date = stamp[:10]
    snapshot_human = date.fromisoformat(pub_date).strftime("%b %d, %Y")
    min_event_date = min(r["event_date"] for r in rows)
    max_event_date = max(r["event_date"] for r in rows)
    n_count = len(rows)
    n_papers = len(papers)
    n_findings = len(findings)
    n_funded = sum(bool(r["grants"]) for r in rows)
    n_distinct_grants = coverage["matched_grant_numbers"]
    n_grant_apps = coverage["matched_applications"]
    n_crossref_retractions = coverage["crossref_by_nature"]["Retraction"]
    n_crossref_total = sum(coverage["crossref_by_nature"].values())
    n_manifest_files = len(manifest["files"])

    scope_sentence = (
        f"{n_count:,} verified Tier 1 records cover {n_papers:,} journal retractions "
        f"and {n_findings:,} official Office of Research Integrity findings."
    )
    policy_sentence = (
        "Tier 1 records document formal public actions by journals and federal agencies. "
        "A journal retraction alone does not establish misconduct. "
        "An official finding does not imply an admission unless stated in the full Federal Register notice."
    )
    summary_text = (
        f"{n_count} verified Tier 1 records combining {n_papers} highly cited journal retractions "
        f"(with {post_total:,} post-retraction citations out of {all_citations:,} reported in OpenAlex) "
        f"and {n_findings} Federal Register Office of Research Integrity final-action findings matched to "
        f"{n_distinct_grants} distinct NIH RePORTER core project numbers, backed by SHA-256 source receipts."
    )

    example_steps = [
        ("Input", f"Take paper {most['doi']}. The journal retracted it in {my} ({most['event_date']})."),
        (
            "Step",
            f"Sum the OpenAlex annual counts through {my - 1}. Keep {my} separate. Sum the counts from {my + 1} onward.",
        ),
        (
            "Output",
            f"The paper received {fmt_num(mc['pre_retraction'])} citations before {my}, "
            f"{fmt_num(mc['in_retraction_year'])} in {my}, and {fmt_num(mc['post_retraction'])} after {my}, "
            "according to the reported annual bins.",
        ),
    ]

    methodology_notes = [
        (
            "Selection",
            f"The Crossref / Retraction Watch file contains {n_crossref_retractions:,} retraction rows "
            f"({n_crossref_total:,} total rows including corrections, expressions of concern, and reinstatements). "
            f"We selected {n_papers} highly cited papers published from 2015 through 2021 with open retraction notices "
            "and verified both original and notice DOIs against PubMed Central. Reinstated papers are excluded. "
            "This bounded cohort cannot estimate a rate across all published papers.",
        ),
        (
            "Official findings",
            "We checked Office of Research Integrity (ORI) notices in the Federal Register for a documented finding "
            "and final action. Correction notices and the records they amend stay outside this snapshot. "
            "Each row represents one public notice or retraction. Related notices can describe the same underlying work. "
            "Read the full Federal Register notice for the exact terms of any voluntary settlement or administrative action.",
        ),
        (
            "Citations",
            f"OpenAlex reports annual citation counts spanning {min(years)} to {max(years)} in this cohort. "
            "Coverage varies by paper, and the latest calendar year may be incomplete. We sum only reported annual bins "
            "and keep the retraction year separate because annual bins cannot show whether a citation arrived before or after "
            f"the notice date. The annual sum differs from OpenAlex's lifetime count for {mismatches} papers; we leave that "
            'difference unassigned. Some readers call later citations "zombie" citations, though a later citation can also '
            "challenge a paper or discuss its retraction.",
        ),
        (
            "NIH funding context",
            f"We matched {n_distinct_grants:,} distinct core project numbers across {n_funded:,} Federal Register notices "
            f"in the NIH RePORTER v2 database ({n_grant_apps:,} matching applications retained in normalized records). "
            "Each link opens the latest retrieved fiscal year for that core number. Notices can mention applications, "
            "training awards, or related work. A grant number match provides funding context only and does not establish "
            "a finding about the project, its staff, or its funding.",
        ),
        (
            "Cryptographic receipts",
            "Quotation marks identify verbatim contiguous excerpts from official notices after removing XML markup "
            "and normalizing whitespace. Retraction Watch reason codes stay in a separate field. Every record in "
            "ledger.jsonl carries a receipt validated by receipt.schema.json with primary URLs, UTC retrieval timestamps, "
            f"and SHA-256 digests across {n_manifest_files} tracked source and output files.",
        ),
    ]

    # 3. Compute published dataset file metadata first
    published_files = {}
    file_descriptions = {
        "ledger.jsonl": ("JSON Lines (NDJSON)", "192 Tier 1 records with full nested receipts, annual citations, and NIH grants", "application/x-ndjson", n_count),
        "ledger.csv": ("Flattened CSV", "192 rows ready for spreadsheets, SQL, and pandas", "text/csv", n_count),
        "receipt.schema.json": ("Receipt JSON Schema", "Draft 2020-12 schema validating every record receipt", "application/schema+json", 1),
        "manifest.sha256.json": ("Full Source Manifest", f"SHA-256 digests and UTC timestamps for all {n_manifest_files} primary files", "application/json", n_manifest_files),
    }
    for fn, _mime in raw_exports:
        p = DATA_DIR / fn
        label, desc, mime, row_count = file_descriptions[fn]
        published_files[fn] = {
            "label": label,
            "description": desc,
            "href": f"{DROP_PATH}data/{fn}",
            "url": f"{SITE_ORIGIN}{DROP_PATH}data/{fn}",
            "rel_path": f"data/{fn}",
            "encodingFormat": mime,
            "bytes": p.stat().st_size,
            "rows": row_count,
            "sha256": sha256_file(p),
        }

    # 4. Write clean machine-verifiable index.md
    md_lines = [
        f"# {TITLE}",
        f"> Canonical URL: {CANONICAL_URL}",
        f"> Snapshot Date: {pub_date} | Latest source retrieval: {stamp} | Official public registries only",
        "",
        f"{scope_sentence} {policy_sentence}",
        "",
        "## Key Verified Totals",
        f"- **Tier 1 Public Records:** {n_count:,} total ({n_papers:,} journal retractions + {n_findings:,} Federal Register ORI final-action findings, spanning {min_event_date} to {max_event_date})",
        f"- **Crossref / Retraction Watch Scanned:** {n_crossref_retractions:,} retraction rows ({n_crossref_total:,} total rows including corrections, expressions of concern, and reinstatements)",
        f"- **Reported OpenAlex Citations Across {n_papers} Retracted Papers:** {all_citations:,} total ({pre_total:,} before retraction year, {same_total:,} in retraction year, {post_total:,} strictly after retraction year / {post_pct}% post-retraction)",
        f"- **Matched NIH RePORTER v2 Core Grants:** {n_distinct_grants:,} distinct core project numbers across {n_funded:,} official ORI notices ({n_grant_apps:,} matching applications; funding context only)",
        f"- **Cryptographic Provenance:** {n_manifest_files:,} primary source and derived files indexed with SHA-256 digests and UTC retrieval timestamps",
        "",
        "## Citations Around Retraction",
        "",
        "| Papers | Before retraction year | Same year | Strictly after retraction year | Total reported |",
        "| ---: | ---: | ---: | ---: | ---: |",
        f"| {n_papers} | {fmt_num(pre_total)} | {fmt_num(same_total)} | {fmt_num(post_total)} ({post_pct}%) | {fmt_num(all_citations)} |",
        "",
        "## How To Read a Case",
        "",
        *[f"1. **{k}:** {v}" for k, v in example_steps],
        "",
        "## Methodology & Primary-Source Provenance",
        "",
        *[f"- **{k}:** {v}" for k, v in methodology_notes],
        "",
        "Primary source documentation:",
        f"- [Crossref / Retraction Watch field definitions]({CROSSREF_REF})",
        f"- [PubMed Central Open Access Subset]({PMC_INFO})",
        f"- [Federal Register API v1]({FEDERAL_REGISTER_API})",
        f"- [NIH RePORTER v2 API]({NIH_REPORTER_API})",
        f"- [OpenAlex Works API]({OPENALEX_API})",
        "",
        "## Machine-Readable Downloads, Schema & SHA-256 Checksums",
        "",
        "Verify all downloaded files locally with `shasum -a 256 -c SHA256SUMS.txt`:",
        "",
        f"- [JSON Lines (NDJSON) Feed (`data/ledger.jsonl`)]({published_files['ledger.jsonl']['url']}) ({published_files['ledger.jsonl']['bytes']:,} bytes, {n_count} records, SHA-256 `{published_files['ledger.jsonl']['sha256']}`)",
        f"- [Flattened CSV (`data/ledger.csv`)]({published_files['ledger.csv']['url']}) ({published_files['ledger.csv']['bytes']:,} bytes, {n_count} rows, SHA-256 `{published_files['ledger.csv']['sha256']}`)",
        f"- [Receipt JSON Schema (`data/receipt.schema.json`)]({published_files['receipt.schema.json']['url']}) ({published_files['receipt.schema.json']['bytes']:,} bytes, SHA-256 `{published_files['receipt.schema.json']['sha256']}`)",
        f"- [Full Provenance Manifest (`data/manifest.sha256.json`)]({published_files['manifest.sha256.json']['url']}) ({published_files['manifest.sha256.json']['bytes']:,} bytes, {n_manifest_files} files, SHA-256 `{published_files['manifest.sha256.json']['sha256']}`)",
        f"- [Detached Checksums (`SHA256SUMS.txt`)]({CANONICAL_URL}SHA256SUMS.txt)",
        "",
        "## Journal Retractions (40 Selected Highly Cited Open-Notice Cases)",
        "",
        "| Case | Date | Primary record | Notice excerpt | Citations before / same year / after |",
        "| --- | --- | --- | --- | --- |",
        *[render_case_markdown(r) for r in rows if not r["document_number"]],
        "",
        "## Official Federal Register Findings (152 Office of Research Integrity Final Actions)",
        "",
        "| Case | Date | Primary record | Notice excerpt | NIH core project numbers |",
        "| --- | --- | --- | --- | --- |",
        *[render_case_markdown(r) for r in rows if r["document_number"]],
        "",
    ]
    md_text = "\n".join(md_lines)
    md_path = DROP_DIR / "index.md"
    md_path.write_text(md_text, encoding="utf-8")

    # 5. Write compact drop2.json metadata (used by generate-agent-surface.mjs)
    drop2_meta = {
        "slug": DROP_SLUG,
        "title": TITLE,
        "date": pub_date,
        "retrieved_at": stamp,
        "temporal_coverage": f"{min_event_date}/{max_event_date}",
        "summary": summary_text,
        "policy": policy_sentence,
        "stats": {
            "total_records": n_count,
            "retractions_count": n_papers,
            "findings_count": n_findings,
            "findings_with_grants": n_funded,
            "distinct_nih_grants": n_distinct_grants,
            "matched_nih_applications": n_grant_apps,
            "crossref_retractions_scanned": n_crossref_retractions,
            "crossref_total_rows_scanned": n_crossref_total,
            "citations_pre": pre_total,
            "citations_same_year": same_total,
            "citations_post": post_total,
            "citations_total": all_citations,
            "citations_post_pct": post_pct,
            "manifest_files_count": n_manifest_files,
        },
        "files": {
            **published_files,
            "index.md": {
                "label": "Markdown Mirror",
                "description": "Plain-Markdown edition of all 192 Tier 1 records",
                "href": f"{DROP_PATH}index.md",
                "url": f"{CANONICAL_URL}index.md",
                "rel_path": "index.md",
                "encodingFormat": "text/markdown",
                "bytes": md_path.stat().st_size,
                "rows": n_count,
                "sha256": sha256_file(md_path),
            },
        },
    }
    drop2_json_path = DATA_DIR / "drop2.json"
    drop2_json_path.write_text(json.dumps(drop2_meta, indent=2) + "\n", encoding="utf-8")

    # 6. Write detached SHA256SUMS.txt covering all published data artifacts + index.md
    checksum_targets = [
        "data/ledger.jsonl",
        "data/ledger.csv",
        "data/receipt.schema.json",
        "data/manifest.sha256.json",
        "data/drop2.json",
        "index.md",
    ]
    sums_lines = [
        f"{sha256_file(DROP_DIR / rel)}  {rel}" for rel in checksum_targets
    ]
    sums_path = DROP_DIR / "SHA256SUMS.txt"
    sums_path.write_text("\n".join(sums_lines) + "\n", encoding="utf-8")
    sums_sha = sha256_file(sums_path)

    # 7. Build Schema.org Dataset JSON-LD with full canonical URLs
    json_ld = {
        "@context": "https://schema.org",
        "@type": "Dataset",
        "@id": f"{CANONICAL_URL}#dataset",
        "name": TITLE,
        "description": summary_text,
        "url": CANONICAL_URL,
        "version": stamp,
        "datePublished": pub_date,
        "dateModified": pub_date,
        "inLanguage": "en",
        "isAccessibleForFree": True,
        "temporalCoverage": f"{min_event_date}/{max_event_date}",
        "creator": {"@type": "Person", "name": "Danial Hasan", "url": f"{SITE_ORIGIN}/"},
        "isBasedOn": [
            CROSSREF_REF,
            FEDERAL_REGISTER_API,
            NIH_REPORTER_API,
            OPENALEX_API,
            PMC_INFO,
        ],
        "variableMeasured": [
            "Official notice date",
            "Official notice reason excerpt",
            "Reported citations before retraction year",
            "Reported citations in retraction year",
            "Reported citations strictly after retraction year",
            "Matched NIH RePORTER core project number",
        ],
        "distribution": [
            {
                "@type": "DataDownload",
                "name": "ledger.jsonl",
                "encodingFormat": "application/x-ndjson",
                "contentUrl": published_files["ledger.jsonl"]["url"],
            },
            {
                "@type": "DataDownload",
                "name": "ledger.csv",
                "encodingFormat": "text/csv",
                "contentUrl": published_files["ledger.csv"]["url"],
            },
            {
                "@type": "DataDownload",
                "name": "receipt.schema.json",
                "encodingFormat": "application/schema+json",
                "contentUrl": published_files["receipt.schema.json"]["url"],
            },
            {
                "@type": "DataDownload",
                "name": "manifest.sha256.json",
                "encodingFormat": "application/json",
                "contentUrl": published_files["manifest.sha256.json"]["url"],
            },
            {
                "@type": "DataDownload",
                "name": "SHA256SUMS.txt",
                "encodingFormat": "text/plain",
                "contentUrl": f"{CANONICAL_URL}SHA256SUMS.txt",
            },
        ],
    }
    json_ld_str = json.dumps(json_ld, ensure_ascii=False, indent=2).replace("<", "\\u003c")

    # 8. Emit standalone static HTML with pixel-matched danialh.com Liquid Metal masthead
    steps_html = "".join(
        f"<div><dt>{esc(k)}</dt><dd>{esc(v)}</dd></div>" for k, v in example_steps
    )
    notes_html = "".join(
        f"<div><dt>{esc(k)}</dt><dd>{esc(v)}</dd></div>" for k, v in methodology_notes
    )
    case_rows_html = "\n".join(render_case_row(r) for r in rows)

    page_html = f"""<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="dark">
<meta name="description" content="{esc(summary_text)}">
<title>{esc(TITLE)} | Danial Hasan</title>
<link rel="icon" href="/favicon.ico">
<link rel="icon" type="image/svg+xml" href="/platinum.svg">
<link rel="canonical" href="{CANONICAL_URL}">
<link rel="alternate" type="text/markdown" href="{CANONICAL_URL}index.md" title="{esc(TITLE)} (Markdown)">
<link rel="alternate" type="text/csv" href="{DROP_PATH}data/ledger.csv" title="{esc(TITLE)} (CSV)">
<link rel="alternate" type="application/x-ndjson" href="{DROP_PATH}data/ledger.jsonl" title="{esc(TITLE)} (JSON Lines)">
<script type="application/ld+json">
{json_ld_str}
</script>
<style>
@font-face{{
  font-family:'DM Sans Variable';
  font-style:normal;
  font-display:swap;
  font-weight:100 1000;
  src:url('/fonts/dm-sans-latin-wght-normal.woff2') format('woff2-variations');
}}
:root{{
  --bg:#07080b; --surface:#111318; --surface-2:#171a22; --line:#1e222b; --line-strong:#2b3140;
  --ink:#eef0f4; --muted:#8b93a1; --teal:#2dd4bf; --amber:#f59e0b; --copy:#c6cbd4;
  --mono:ui-monospace,"SFMono-Regular",Menlo,Consolas,"Liberation Mono",monospace;
  --sans:-apple-system,BlinkMacSystemFont,"Segoe UI",system-ui,sans-serif;
  --hdr-sans:'DM Sans Variable',-apple-system,BlinkMacSystemFont,"Segoe UI",system-ui,sans-serif;
}}
*{{box-sizing:border-box}}
html{{scroll-padding-top:16px}}
body{{margin:0;background:var(--bg);color:var(--ink);font:15px/1.55 var(--sans);font-variant-numeric:tabular-nums;-webkit-font-smoothing:antialiased}}
main,header,footer{{width:min(82%,1160px);margin-inline:auto;padding-inline:0}}
header,footer,nav{{display:flex;align-items:center}}
header,footer{{justify-content:space-between}}
header{{position:relative;z-index:20;height:84px;gap:clamp(32px,3vw,50px);font-family:var(--hdr-sans);font-size:15px;font-weight:450;line-height:1.5;letter-spacing:-.02em}}
a{{color:inherit;text-decoration:none;transition:color .16s ease,border-color .16s ease,background-color .16s ease}}
a:hover,a:focus-visible{{color:var(--teal)}}
button{{color:inherit;font:inherit;background:none;padding:0;border:0;cursor:pointer}}
:focus-visible{{outline:2px solid var(--teal);outline-offset:3px}}
[hidden]{{display:none!important}}
h1,h2,h3,p,dl,dd,figure{{margin:0}}
h1,h2,h3{{font-weight:590;line-height:1.15;text-wrap:balance}}
svg{{display:block;flex:none}}
.sr{{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}}
.skip{{position:absolute;left:16px;top:-120px;padding:10px 14px;background:var(--ink);color:var(--bg);border-radius:6px;z-index:30}}
.skip:focus{{top:16px}}

/* Global danialh.com Liquid Metal masthead (pixel-matched to /) */
.logo{{margin-right:auto;display:inline-flex;align-items:center}}
.logo img{{display:block;width:43px;height:auto}}
header nav{{gap:clamp(26px,2.5vw,40px);color:#c8d0de;font-size:15px}}
header nav a:hover{{color:#f4f6fa}}
.hdr-actions{{display:flex;align-items:center;gap:20px}}
.contact-pill{{display:inline-flex;align-items:center;gap:10px;padding:10px 18px;border-radius:99px;background:linear-gradient(177deg,#fff 18%,#d3d9e3);color:#07080b;font-weight:510;font-size:14px;line-height:1.5;letter-spacing:-.015em;white-space:nowrap}}
.contact-pill:hover{{background:#f4f6fa;color:#07080b}}
.contact-pill svg{{width:16px;height:16px;stroke-width:2;transition:transform .24s ease}}
.contact-pill:hover svg{{transform:translate(2px,-2px)}}
.hdr-menu-btn{{display:none;place-items:center;width:42px;height:42px;margin-right:-10px;color:#f4f6fa}}
.hdr-menu-btn svg{{width:22px;height:22px}}
.hdr-menu-btn .ico-close{{display:none}}
.hdr-menu-btn[aria-expanded="true"] .ico-menu{{display:none}}
.hdr-menu-btn[aria-expanded="true"] .ico-close{{display:block}}

.mono,code,time,.page-jumps,.eyebrow,.mono-link{{font-family:var(--mono)}}
.intro{{padding:28px 0 24px;border-bottom:1px solid var(--line)}}
.eyebrow{{font-size:11.5px;text-transform:uppercase;letter-spacing:.1em;color:var(--teal);margin-bottom:10px;display:block}}
h1{{font-size:clamp(32px,3.2vw,46px);letter-spacing:-.042em}}
.intro p{{max-width:920px;color:#a5adb9;margin-top:12px;font-size:16px;line-height:1.58}}
.page-jumps{{display:flex;align-items:center;flex-wrap:wrap;gap:12px 20px;margin-top:16px;font-size:12px;color:var(--muted)}}
.page-jumps a{{color:#b0b6c0}}
.page-jumps a:hover{{color:var(--teal)}}
.page-jumps time{{border-left:1px solid var(--line);padding-left:16px}}

.kpi-grid{{display:grid;grid-template-columns:repeat(4,1fr);gap:14px;margin:26px 0 20px}}
.kpi{{background:var(--surface);border:1px solid var(--line);border-radius:10px;padding:16px 18px}}
.kpi .lbl{{font-size:12px;color:var(--muted)}}
.kpi .val{{font-family:var(--mono);font-size:23px;font-weight:600;margin-top:5px;color:var(--ink)}}
.kpi .val.teal{{color:var(--teal)}}
.kpi .val.amber{{color:var(--amber)}}
.kpi .meta{{font-size:12px;color:#8e96a4;margin-top:4px}}

/* Citations around retraction breakdown bar */
.citation-card{{background:var(--surface);border:1px solid var(--line);border-radius:10px;padding:18px 20px;margin-bottom:24px}}
.citation-head{{display:flex;justify-content:space-between;align-items:baseline;gap:12px;flex-wrap:wrap;margin-bottom:12px}}
.citation-head h2{{font-size:17px;letter-spacing:-.02em}}
.citation-head span{{font-family:var(--mono);font-size:12px;color:var(--muted)}}
.track{{display:flex;gap:2px;overflow:hidden;border-radius:4px;height:8px;margin-top:8px;background:var(--surface-2)}}
.track i:nth-child(1){{background:var(--teal)}}
.track i:nth-child(2){{background:repeating-linear-gradient(120deg,#4a5568,#4a5568 3px,#2d3544 3px,#2d3544 6px)}}
.track i:nth-child(3){{background:var(--amber)}}
.citation-card .track{{height:22px;border-radius:5px;margin:0 0 14px}}
#totals{{width:100%;border-collapse:collapse;table-layout:fixed}}
#totals th{{text-align:left;font-size:11.5px;color:var(--muted);font-weight:500;text-transform:uppercase;letter-spacing:.04em;padding:0 0 4px;border:0;background:transparent}}
#totals td{{font-family:var(--mono);font-size:22px;font-weight:600;padding:0;border:0}}
#totals td:nth-child(1){{color:var(--teal)}}
#totals td:nth-child(2){{color:#b6becb}}
#totals td:nth-child(3){{color:var(--amber)}}
.citation-card figcaption{{color:var(--muted);font-size:13px;line-height:1.55;margin-top:12px}}

/* Methodology & worked example */
#methodology{{background:var(--surface);border:1px solid var(--line);border-radius:10px;padding:16px 20px;margin-bottom:28px}}
#methodology>summary{{display:flex;align-items:center;justify-content:space-between;cursor:pointer;font-size:15px;font-weight:580;color:var(--ink);list-style:none}}
#methodology>summary::-webkit-details-marker{{display:none}}
#methodology>summary:after{{content:'+';font-family:var(--mono);font-size:18px;color:var(--teal)}}
#methodology[open]>summary:after{{content:'-'}}
.method-lead{{color:var(--copy);font-size:14px;margin:14px 0 16px;max-width:860px}}
.example-grid{{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;background:var(--surface-2);border:1px solid var(--line-strong);border-radius:8px;padding:14px 16px;margin-bottom:14px}}
.example-grid dt{{font-family:var(--mono);font-size:11.5px;text-transform:uppercase;letter-spacing:.08em;color:var(--teal);margin-bottom:4px}}
.example-grid dd{{font-size:13.5px;color:var(--ink);line-height:1.5}}
.notes-grid{{display:grid;grid-template-columns:repeat(2,1fr);gap:16px 28px;margin:16px 0 14px}}
.notes-grid dt{{font-size:13.5px;font-weight:600;color:var(--ink);margin-bottom:4px}}
.notes-grid dd{{font-size:13px;color:var(--muted);line-height:1.55}}
.source-links{{display:flex;flex-wrap:wrap;gap:10px 18px;font-size:12.5px;font-family:var(--mono);padding-top:12px;border-top:1px solid var(--line)}}

/* Explorer controls & evidence table */
.panel-head{{display:flex;justify-content:space-between;align-items:baseline;gap:14px;margin-bottom:14px;flex-wrap:wrap}}
.panel-head h2{{font-size:22px;letter-spacing:-.025em}}
.panel-head span{{font-family:var(--mono);font-size:12px;color:var(--muted)}}
.controls{{display:flex;justify-content:space-between;align-items:center;gap:14px;margin-bottom:14px;flex-wrap:wrap}}
.tabs{{display:inline-flex;background:var(--surface);border:1px solid var(--line);border-radius:9px;padding:3px;gap:4px;flex-wrap:wrap}}
.tabs button{{color:var(--muted);font-size:12.5px;font-weight:500;padding:8px 13px;border-radius:6px}}
.tabs button span{{font-family:var(--mono);opacity:.8;margin-left:4px;font-size:11.5px}}
.tabs button:hover{{color:var(--ink)}}
.tabs button[aria-pressed="true"]{{background:var(--surface-2);color:var(--ink)}}
.search-box{{background:var(--surface);border:1px solid var(--line-strong);color:var(--ink);border-radius:8px;padding:9px 13px;font-size:13.5px;min-width:300px}}
.search-box::placeholder{{color:var(--muted)}}
.table-scroll{{background:var(--surface);border:1px solid var(--line);border-radius:10px;overflow-x:auto}}
#cases{{width:100%;border-collapse:collapse;font-size:13px;table-layout:fixed}}
#cases thead th{{text-align:left;padding:11px 14px;border-bottom:1px solid var(--line-strong);color:var(--muted);font-weight:500;background:var(--surface-2);font-size:11.5px;text-transform:uppercase;letter-spacing:.04em}}
#cases thead th:nth-child(1){{width:14%}}
#cases thead th:nth-child(2){{width:28%}}
#cases thead th:nth-child(3){{width:35%}}
#cases thead th:nth-child(4){{width:23%}}
#cases tbody th,#cases tbody td{{padding:13px 14px;border-bottom:1px solid var(--line);vertical-align:top;color:var(--copy);font-weight:400;text-align:left;overflow-wrap:anywhere}}
#cases tbody tr:last-child th,#cases tbody tr:last-child td{{border-bottom:none}}
#cases tbody tr:target{{background:#141b24}}
#cases tbody th strong{{display:block;color:var(--ink);font-weight:580;line-height:1.38}}
.kind{{display:inline-block;font-family:var(--mono);font-size:11.5px;font-weight:600;color:var(--teal);text-transform:uppercase;letter-spacing:.04em}}
[data-kind="official_finding"] .kind{{color:#9fb6ff}}
.case-id{{display:block;font-family:var(--mono);font-size:11.5px;color:var(--copy);margin-top:3px}}
#cases time{{display:block;font-size:11.5px;color:var(--muted);margin-top:2px}}
.sub{{display:block;font-size:12px;color:var(--muted);margin-top:3px;line-height:1.45}}
.mono-link{{display:inline-block;font-size:11.5px;margin-top:4px}}
q{{color:var(--ink);line-height:1.5;quotes:"\u201c" "\u201d" "\u2018" "\u2019"}}
.source{{margin-top:8px;font-size:12px;color:var(--muted)}}
a.ext{{color:var(--ink);text-decoration:underline;text-decoration-color:#3b4454;text-underline-offset:3px}}
a.ext:hover{{color:var(--teal);text-decoration-color:var(--teal)}}
.row-details,.awards{{margin-top:6px;font-size:12px;color:var(--muted)}}
.row-details summary,.awards summary{{cursor:pointer;color:#9fb6ff;width:fit-content;font-family:var(--mono);font-size:11.5px}}
.row-details summary:hover,.awards summary:hover{{color:var(--teal)}}
.detail-body{{margin-top:6px;padding:8px 10px;background:var(--surface-2);border:1px solid var(--line);border-radius:6px;line-height:1.55}}
.detail-meta{{display:block;margin-top:4px;font-size:11.5px;color:var(--muted)}}
.awards{{margin-top:0}}
.awards[open]+.sub{{display:none}}
.awards ul{{list-style:none;margin:6px 0 0;padding:0}}
.awards li{{padding-top:6px;margin-top:6px;border-top:1px solid var(--line)}}
.awards li:first-child{{border-top:0;padding-top:0;margin-top:0}}
.buckets{{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;text-align:center}}
.buckets span{{display:block;font-family:var(--mono);font-size:13.5px;font-weight:600}}
.buckets span:nth-child(1){{color:var(--teal)}}
.buckets span:nth-child(2){{color:#b6becb}}
.buckets span:nth-child(3){{color:var(--amber)}}
.buckets small{{display:block;font-family:var(--sans);font-size:10.5px;font-weight:500;color:var(--muted);margin-bottom:2px}}
.muted-cell{{font-size:12px;color:var(--muted)}}
#empty{{padding:22px 16px;color:var(--muted);font-size:14px}}
#empty button{{color:var(--teal);text-decoration:underline;margin-left:6px}}

/* Downloads & checksums */
.section{{padding-top:42px;border-top:1px solid var(--line);margin-top:42px}}
.section h2{{font-size:24px;letter-spacing:-.03em;margin-bottom:10px}}
.section p.lead{{color:#a5adb9;max-width:860px;margin-bottom:18px;font-size:14.5px}}
.dl-grid{{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}}
.dl-card{{background:var(--surface);border:1px solid var(--line);border-radius:10px;padding:15px 16px;display:block}}
.dl-card:hover{{border-color:var(--teal)}}
.dl-card strong{{display:block;font-size:13.5px;margin-bottom:4px;color:var(--ink)}}
.dl-card span{{display:block;font-size:12px;color:var(--muted);margin-bottom:8px;line-height:1.45}}
.dl-card code{{display:block;font-size:11px;color:var(--teal)}}
.verify-cmd{{margin-top:16px;padding:12px 14px;background:var(--surface);border:1px solid var(--line);border-radius:8px;font-family:var(--mono);font-size:12px;color:var(--copy);overflow-x:auto}}
footer{{border-top:1px solid var(--line);margin-top:56px;padding-block:24px 36px;color:var(--muted);font-size:13px;flex-wrap:wrap;gap:12px}}

@media(max-width:1040px){{
  .kpi-grid{{grid-template-columns:1fr 1fr}}
  .dl-grid{{grid-template-columns:1fr 1fr}}
}}
@media(max-width:1000px){{main,header,footer{{width:88%}}}}
@media(max-width:800px){{
  header{{height:74px;gap:12px}}
  header nav{{display:none}}
  header nav.expanded{{display:flex;flex-direction:column;align-items:stretch;gap:0;position:absolute;right:0;top:calc(100% - 12px);width:100%;padding:18px;background:#0e1015;border:1px solid rgb(255 255 255 / 14%);border-radius:12px;box-shadow:0 12px 40px #00000080}}
  header nav.expanded a{{padding:12px;font-size:19px}}
  .hdr-menu-btn{{display:grid}}
  .contact-pill{{gap:6px;padding:9px 13px}}
  .example-grid,.notes-grid{{grid-template-columns:1fr}}
}}
@media(max-width:760px){{
  .table-scroll{{background:transparent;border:0;border-radius:0;overflow:visible}}
  #cases,#cases tbody,#cases tr,#cases th,#cases td{{display:block;width:100%}}
  #cases thead{{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}}
  #cases tr{{background:var(--surface);border:1px solid var(--line);border-radius:10px;padding:14px;margin-bottom:12px;display:grid;gap:10px}}
  #cases tbody th,#cases tbody td{{padding:0;border:0}}
  #cases tbody td:first-child{{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap}}
  .case-id{{margin-top:0;margin-right:auto}}
  #cases time{{margin-top:0}}
  .tabs{{width:100%;display:grid;grid-template-columns:1fr 1fr}}
  .tabs button{{text-align:center;padding:8px 8px;font-size:12px}}
  .search-box{{width:100%;min-width:0}}
}}
@media(max-width:680px){{
  main,header,footer{{width:calc(100% - 44px)}}
  header{{gap:10px}}
  .hdr-actions{{gap:12px}}
  .contact-pill{{padding:9px 15px;font-size:14px}}
  .logo img{{width:38px}}
  .kpi-grid,.dl-grid{{grid-template-columns:1fr}}
  #totals td{{font-size:18px}}
}}
</style>
</head>
<body id="top">
<a class="skip" href="#records">Skip to records</a>
<header>
  <a class="logo" href="/" aria-label="Danial Hasan home"><img src="/platinum.svg" alt="" width="43" height="30"></a>
  <nav id="mainnav" aria-label="Main">
    <a href="/research">Research</a>
    <a href="/writing">Writing</a>
    <a href="/speaking">Speaking</a>
    <a href="/about">About</a>
  </nav>
  <div class="hdr-actions">
    <a class="contact-pill" href="/work">Work with me <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 19 19 5M5.5 5H19v13.5"/></svg></a>
    <button type="button" class="hdr-menu-btn" id="hdr-menu-btn" aria-label="Toggle navigation" aria-expanded="false" aria-controls="mainnav">
      <svg class="ico-menu" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M2 8h20M2 16h20"/></svg>
      <svg class="ico-close" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="m4 4 16 16M4 20 20 4"/></svg>
    </button>
  </div>
</header>
<main>
  <div class="intro">
    <span class="eyebrow">Open Data Drop · Official Public Notices Only</span>
    <h1>{esc(TITLE)}</h1>
    <p>{esc(scope_sentence)} Every row links directly to its primary notice in PubMed Central, Crossref, or the Federal Register, matched with OpenAlex citation counts and NIH RePORTER core project numbers under SHA-256 source receipts. A journal retraction alone does not establish misconduct, and an agency finding does not imply an admission.</p>
    <div class="page-jumps" aria-label="On this page">
      <a href="#records">Interactive ledger ({n_count})</a>
      <a href="#methodology">How to read a case</a>
      <a href="#downloads">Downloads &amp; SHA-256</a>
      <a href="{DROP_PATH}index.md">Markdown mirror</a>
      <a href="{DROP_PATH}SHA256SUMS.txt">SHA256SUMS.txt</a>
      <time datetime="{pub_date}">{pub_date}</time>
    </div>
  </div>

  <div class="kpi-grid">
    <div class="kpi">
      <div class="lbl">Verified Tier 1 Records</div>
      <div class="val teal">{n_count:,} cases</div>
      <div class="meta">{n_papers} journal retractions + {n_findings} Federal Register ORI findings</div>
    </div>
    <div class="kpi">
      <div class="lbl">Post-Retraction ("Zombie") Citations</div>
      <div class="val amber">{post_total:,}</div>
      <div class="meta">{post_pct}% of {all_citations:,} OpenAlex citations across {n_papers} papers</div>
    </div>
    <div class="kpi">
      <div class="lbl">Matched NIH Core Grants</div>
      <div class="val">{n_distinct_grants:,} grants</div>
      <div class="meta">Exact matches across {n_funded} ORI notices (context only)</div>
    </div>
    <div class="kpi">
      <div class="lbl">Cryptographic Source Receipts</div>
      <div class="val">{n_manifest_files:,} files</div>
      <div class="meta">Raw XML, CSV, and JSON responses hashed in SHA-256</div>
    </div>
  </div>

  <figure class="citation-card">
    <div class="citation-head">
      <h2>Citations around retraction ({n_papers} selected open-notice papers)</h2>
      <span>OpenAlex annual bins · {min(years)} to {max(years)}</span>
    </div>
    {citation_bar_html(totals)}
    <table id="totals">
      <caption class="sr">Reported citation totals for {n_papers} retracted papers</caption>
      <thead><tr><th scope="col">Before retraction year</th><th scope="col">Same calendar year</th><th scope="col">Strictly after retraction year</th></tr></thead>
      <tbody><tr><td>{fmt_num(pre_total)}</td><td>{fmt_num(same_total)}</td><td>{fmt_num(post_total)}</td></tr></tbody>
    </table>
    <figcaption>We keep the retraction year separate because annual OpenAlex bins cannot show whether a citation arrived before or after the notice date. Later citations can also challenge a paper or discuss its retraction.</figcaption>
  </figure>

  <details id="methodology">
    <summary>How to read and verify a record (worked example &amp; provenance rules)</summary>
    <p class="method-lead">{esc(policy_sentence)}</p>
    <dl class="example-grid">{steps_html}</dl>
    <p style="font-size:13px"><a class="ext" href="#{esc(most['case_id'])}" id="jump-example">Open example case {esc(most['case_id'])} ({esc(most['doi'])})</a></p>
    <dl class="notes-grid">{notes_html}</dl>
    <div class="source-links">
      <a class="ext" href="{CROSSREF_REF}" target="_blank" rel="noopener noreferrer">Crossref field definitions</a>
      <a class="ext" href="{PMC_INFO}" target="_blank" rel="noopener noreferrer">PubMed Central open access</a>
      <a class="ext" href="{FEDERAL_REGISTER_API}" target="_blank" rel="noopener noreferrer">Federal Register API v1</a>
      <a class="ext" href="{NIH_REPORTER_API}" target="_blank" rel="noopener noreferrer">NIH RePORTER v2</a>
      <a class="ext" href="{OPENALEX_API}" target="_blank" rel="noopener noreferrer">OpenAlex Works API</a>
    </div>
  </details>

  <section id="records" aria-labelledby="record-title">
    <div class="panel-head">
      <h2 id="record-title">Tier 1 Public Records</h2>
      <span id="status" role="status" aria-live="polite">Showing {n_count} of {n_count} records · Snapshot {snapshot_human}</span>
    </div>
    <div class="controls">
      <div class="tabs" role="group" aria-label="Filter records">
        <button type="button" data-filter="all" aria-pressed="true">All records <span>{n_count}</span></button>
        <button type="button" data-filter="retraction" aria-pressed="false">Retractions <span>{n_papers}</span></button>
        <button type="button" data-filter="official_finding" aria-pressed="false">Official findings <span>{n_findings}</span></button>
        <button type="button" data-filter="funded" aria-pressed="false">NIH matches <span>{n_funded}</span></button>
      </div>
      <input class="search-box" id="filter-input" type="search" placeholder="Search title, DOI, notice, or NIH grant..." aria-label="Search ledger records" aria-controls="cases">
    </div>
    <div class="table-scroll">
      <table id="cases">
        <caption class="sr">All {n_count} Tier 1 records. A retraction alone does not establish misconduct. NIH grant matches give funding context only.</caption>
        <thead>
          <tr>
            <th scope="col">Action &amp; date</th>
            <th scope="col">Publication or notice</th>
            <th scope="col">Official notice excerpt</th>
            <th scope="col">Citations or NIH context</th>
          </tr>
        </thead>
        <tbody>
{case_rows_html}
        </tbody>
      </table>
      <p id="empty" hidden>No records match the current filter. <button type="button" id="reset-btn">Clear filters</button></p>
    </div>
  </section>

  <section class="section" id="downloads">
    <h2>Download Verified Feeds, Schema &amp; SHA-256 Receipts</h2>
    <p class="lead">All primary data came from official public endpoints (Crossref / Retraction Watch CSV, PubMed Central XML, Federal Register API v1, NIH RePORTER v2, and OpenAlex) with zero paid scrapers and full SHA-256 verification.</p>
    <div class="dl-grid">
      <a class="dl-card" href="{published_files['ledger.jsonl']['href']}" download>
        <strong>JSON Lines / NDJSON Feed</strong>
        <span>{n_count} Tier 1 records with full nested receipts, annual citations, and NIH grants ({published_files['ledger.jsonl']['bytes']:,} bytes)</span>
        <code>sha256: {published_files['ledger.jsonl']['sha256'][:16]}</code>
      </a>
      <a class="dl-card" href="{published_files['ledger.csv']['href']}" download>
        <strong>Flattened CSV Export</strong>
        <span>{n_count} rows ready for spreadsheets, SQL, and Python ({published_files['ledger.csv']['bytes']:,} bytes)</span>
        <code>sha256: {published_files['ledger.csv']['sha256'][:16]}</code>
      </a>
      <a class="dl-card" href="{published_files['receipt.schema.json']['href']}" download>
        <strong>Receipt JSON Schema</strong>
        <span>Draft 2020-12 schema validating every Tier 1 record receipt ({published_files['receipt.schema.json']['bytes']:,} bytes)</span>
        <code>sha256: {published_files['receipt.schema.json']['sha256'][:16]}</code>
      </a>
      <a class="dl-card" href="{published_files['manifest.sha256.json']['href']}" download>
        <strong>Full Source Manifest JSON</strong>
        <span>SHA-256 digests and UTC timestamps for all {n_manifest_files} raw and derived files ({published_files['manifest.sha256.json']['bytes']:,} bytes)</span>
        <code>sha256: {published_files['manifest.sha256.json']['sha256'][:16]}</code>
      </a>
      <a class="dl-card" href="{DROP_PATH}SHA256SUMS.txt" download>
        <strong>Detached SHA256SUMS.txt</strong>
        <span>Verify all published web files locally with standard shasum tooling</span>
        <code>sha256: {sums_sha[:16]}</code>
      </a>
      <a class="dl-card" href="{DROP_PATH}index.md">
        <strong>Plain-Markdown Mirror</strong>
        <span>All {n_count} Tier 1 records formatted for LLM agents and Accept: text/markdown ({md_path.stat().st_size:,} bytes)</span>
        <code>sha256: {sha256_file(md_path)[:16]}</code>
      </a>
    </div>
    <pre class="verify-cmd"><code>curl -sLO {CANONICAL_URL}SHA256SUMS.txt &amp;&amp; shasum -a 256 -c SHA256SUMS.txt</code></pre>
  </section>
</main>
<footer>
  <span>Danial Hasan · Open Research Lab · <a href="/llms.txt">llms.txt</a> · Snapshot {pub_date}</span>
  <a href="#top">Back to top ↑</a>
</footer>
<script>
const mbtn = document.getElementById('hdr-menu-btn');
const mnav = document.getElementById('mainnav');
if (mbtn && mnav) {{
  mbtn.onclick = () => {{ const on = mnav.classList.toggle('expanded'); mbtn.setAttribute('aria-expanded', String(on)); }};
  document.addEventListener('pointerdown', e => {{ if (!mnav.contains(e.target) && !mbtn.contains(e.target)) {{ mnav.classList.remove('expanded'); mbtn.setAttribute('aria-expanded', 'false'); }} }});
  document.addEventListener('keydown', e => {{ if (e.key === 'Escape') {{ mnav.classList.remove('expanded'); mbtn.setAttribute('aria-expanded', 'false'); }} }});
}}
(() => {{
  const rows = Array.from(document.querySelectorAll('tr[data-case]'), row => ({{
    row,
    text: (row.id + ' ' + row.textContent).toLowerCase(),
  }}));
  const buttons = Array.from(document.querySelectorAll('.tabs button[data-filter]'));
  const query = document.getElementById('filter-input');
  const statusEl = document.getElementById('status');
  const emptyEl = document.getElementById('empty');
  const resetBtn = document.getElementById('reset-btn');
  const jumpExample = document.getElementById('jump-example');
  let selected = 'all';

  function apply() {{
    const words = (query.value || '').trim().toLowerCase().split(/\\s+/).filter(Boolean);
    let shown = 0;
    for (const {{ row, text }} of rows) {{
      const kindMatch =
        selected === 'all' ||
        row.dataset.kind === selected ||
        (selected === 'funded' && row.dataset.funded === '1');
      const textMatch = words.every(w => text.includes(w));
      row.hidden = !(kindMatch && textMatch);
      if (!row.hidden) shown++;
    }}
    buttons.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.filter === selected)));
    emptyEl.hidden = shown !== 0;
    statusEl.textContent = 'Showing ' + shown + ' of ' + rows.length + ' records · Snapshot {snapshot_human}';
  }}

  function reset() {{
    selected = 'all';
    query.value = '';
    apply();
  }}

  buttons.forEach(b => b.addEventListener('click', () => {{ selected = b.dataset.filter; apply(); }}));
  query.addEventListener('input', apply);
  if (resetBtn) resetBtn.addEventListener('click', () => {{ reset(); query.focus(); }});
  if (jumpExample) jumpExample.addEventListener('click', reset);
  document.querySelectorAll('a[href="#methodology"]').forEach(a => a.addEventListener('click', () => {{
    const m = document.getElementById('methodology');
    if (m) m.open = true;
  }}));
  apply();
}})();

if (location.hostname === 'danialh.com' || location.hostname === 'www.danialh.com') {{
  !function(t,e){{var o,n,p,r;e.__SV||(window.posthog=e,e._i=[],e.init=function(i,s,a){{function g(t,e){{var o=e.split(".");2==o.length&&(t=t[o[0]],e=o[1]),t[e]=function(){{t.push([e].concat(Array.prototype.slice.call(arguments,0)))}}}}(p=t.createElement("script")).type="text/javascript",p.crossOrigin="anonymous",p.async=!0,p.src=s.api_host.replace(".i.posthog.com","-assets.i.posthog.com")+"/static/array.js",(r=t.getElementsByTagName("script")[0]).parentNode.insertBefore(p,r);var u=e;for(void 0!==a?u=e[a]=[]:a="posthog",u.people=u.people||[],u.toString=function(t){{var e="posthog";return"posthog"!==a&&(e+="."+a),t||(e+=" (stub)"),e}},u.people.toString=function(){{return u.toString(1)+".people (stub)"}},o="init capture register register_once unregister opt_in_capturing opt_out_capturing has_opted_in_capturing has_opted_out_capturing reset isFeatureEnabled onFeatureFlags getFeatureFlag getFeatureFlagPayload reloadFeatureFlags group identify setPersonProperties".split(" "),n=0;n<o.length;n++)g(u,o[n]);e._i.push([i,s,a])}},e.__SV=1)}}(document,window.posthog||[]);
  window.posthog.init("phc_rJS90f809oqaRPA7PNKsvvgw4TU2pey9eKOFiIDe1dL",{{api_host:"https://us.i.posthog.com",person_profiles:"identified_only",capture_pageview:true,capture_pageleave:true,autocapture:true}});
}}
</script>
</body>
</html>
"""
    html_path = DROP_DIR / "index.html"
    html_path.write_text(page_html, encoding="utf-8")

    # 9. Built-in self-verification checks
    for label, text in [("index.html", page_html), ("index.md", md_text), ("drop2.json", drop2_json_path.read_text(encoding="utf-8"))]:
        norm = unicodedata.normalize("NFKC", html.unescape(text))
        hit_def = PROHIBITED_TERMS_RE.search(norm)
        assert not hit_def, f"Prohibited defamation term in {label}: {hit_def.group(0)}"
        hit_leak = INTERNAL_LEAK_RE.search(norm)
        assert not hit_leak, f"Internal shorthand/leak in {label}: {hit_leak.group(0)}"
        assert "\u2014" not in text, f"Unexpected em dash in {label}"

    # Verify SHA256SUMS.txt matches every target file on disk
    for line in sums_path.read_text(encoding="utf-8").splitlines():
        expected_hash, rel = line.split("  ", 1)
        actual_hash = sha256_file(DROP_DIR / rel)
        assert expected_hash == actual_hash, f"SHA256SUMS mismatch on {rel}"

    # Verify CSV row count == JSONL count == 192
    with (DATA_DIR / "ledger.csv").open(newline="", encoding="utf-8") as f:
        csv_rows = sum(1 for _ in csv.DictReader(f))
    assert csv_rows == n_count == 192, f"Row count mismatch: csv={csv_rows} jsonl={n_count}"

    print(
        f"PASS Built {DROP_DIR}: {n_count} Tier 1 records ({n_papers} retractions, {n_findings} findings), "
        f"{n_distinct_grants} NIH core grants, {post_total:,} post-retraction citations"
    )
    print(
        f"  index.html={html_path.stat().st_size:,} B | index.md={md_path.stat().st_size:,} B | "
        f"SHA256SUMS.txt ({len(sums_lines)} digests verified)"
    )


if __name__ == "__main__":
    main()
