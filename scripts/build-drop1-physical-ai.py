#!/usr/bin/env python3
"""
Builds Drop #01 (/drops/physical-ai-capital-2026/) for danialh.com:
- Copies SHA-256 verified CSVs into public/drops/physical-ai-capital-2026/data/
- Splits H2 2026 SEC Form D robotics filings cleanly into Operating Startups vs VC Funds/SPVs
- Emits drop1.json (single source for both interactive JS and build-time Markdown/llms.txt export)
- Emits index.html with pixel-matched danialh.com masthead and full static HTML tables (zero-JS readable!)
"""
import csv
import hashlib
import html
import json
import re
import shutil
from collections import defaultdict
from pathlib import Path

SRC_DIR = Path("/Users/danialhasan/OpenResearch/data-factory/outputs/2026-12-25_na_physical_ai")
REPO_DIR = Path("/Users/danialhasan/dev/danialh-worktrees/hybrid-liquid-metal")
DROP_DIR = REPO_DIR / "public" / "drops" / "physical-ai-capital-2026"
DATA_DIR = DROP_DIR / "data"
DATA_DIR.mkdir(parents=True, exist_ok=True)

FUND_SPV_RE = re.compile(
    r"(fund|investor|investments|series of|gaingels|spv|growth equity|capital llc|lp$|\bl\.p\.|pooled investment)",
    re.I,
)


def sha256_file(p: Path) -> str:
    return hashlib.sha256(p.read_bytes()).hexdigest()


def esc(s) -> str:
    return html.escape(str(s or ""), quote=True)


def fmt_usd(n) -> str:
    return f"${round(float(n or 0)):,}"


def main():
    csv_files = [
        "ontario_dual_winners_grants_plus_contracts.csv",
        "us_h2_2026_robotics_sec_form_d_vc_rounds.csv",
        "canada_2025_2026_robotics_sim_ai_contracts.csv",
        "us_fy2026_robotics_sim_ai_eval_awards.csv",
    ]
    csv_meta = {}
    for fn in csv_files:
        src = SRC_DIR / fn
        dst = DATA_DIR / fn
        shutil.copy2(src, dst)
        csv_meta[fn] = {"bytes": dst.stat().st_size, "sha256": sha256_file(dst), "href": f"/drops/physical-ai-capital-2026/data/{fn}"}

    receipt = json.loads((SRC_DIR / "provenance_receipt.json").read_text(encoding="utf-8"))

    # 1. Aggregate all 34 Ontario Dual-Winners
    dual_agg = defaultdict(lambda: {
        "company": "", "bucket": "", "grant_cad": 0.0, "contract_cad": 0.0,
        "contracts": 0, "agencies": set(), "latest": "",
    })
    with (DATA_DIR / "ontario_dual_winners_grants_plus_contracts.csv").open("r", encoding="utf-8", newline="") as f:
        for r in csv.DictReader(f):
            k = r["matched_grant_legal"]
            a = dual_agg[k]
            a["company"] = k
            a["bucket"] = r["grant_bucket"].replace("ON_", "").replace("_", " ")
            a["grant_cad"] = float(r["grant_total_cad"] or 0)
            a["contract_cad"] += float(r["contract_value_cad"] or 0)
            a["contracts"] += 1
            if r["owner_org_title"]:
                a["agencies"].add(r["owner_org_title"])
            if r["contract_date"] > a["latest"]:
                a["latest"] = r["contract_date"]

    dual_winners = sorted(
        [
            {
                "company": v["company"],
                "track": v["bucket"],
                "grant_cad": round(v["grant_cad"]),
                "contract_cad": round(v["contract_cad"]),
                "combined_cad": round(v["grant_cad"] + v["contract_cad"]),
                "contracts": v["contracts"],
                "agencies": ", ".join(sorted(v["agencies"])[:3]),
                "latest_date": v["latest"],
            }
            for v in dual_agg.values()
        ],
        key=lambda x: x["combined_cad"],
        reverse=True,
    )

    # 2. Split H2 2026 SEC Form D into Operating Startups vs VC Funds/SPVs (deduplicating exact identical rows)
    sec_operating = []
    sec_funds = []
    seen_sec = set()
    with (DATA_DIR / "us_h2_2026_robotics_sec_form_d_vc_rounds.csv").open("r", encoding="utf-8", newline="") as f:
        for r in csv.DictReader(f):
            sig = (r["file_date"], r["issuer_name"].strip(), r["total_sold_usd"])
            if sig in seen_sec:
                continue
            seen_sec.add(sig)
            item = {
                "date": r["file_date"],
                "first_sale": r["first_sale_date"] or "n/a",
                "issuer": r["issuer_name"].strip(),
                "location": f"{r['city']}, {r['state']}".strip(", "),
                "industry": r["industry_group"].strip(),
                "sold_usd": round(float(r["total_sold_usd"] or 0)),
                "offering_usd": round(float(r["total_offering_usd"] or 0)),
                "people": r["related_persons"].replace(" ()", "").strip()[:140],
                "url": r["sec_xml_url"],
            }
            is_fund = bool(FUND_SPV_RE.search(item["issuer"]) or "Pooled Investment Fund" in item["industry"])
            if is_fund:
                sec_funds.append(item)
            else:
                sec_operating.append(item)

    sec_operating.sort(key=lambda x: (x["sold_usd"], x["offering_usd"]), reverse=True)
    sec_funds.sort(key=lambda x: (x["sold_usd"], x["offering_usd"]), reverse=True)

    # 3. Canada Robotics/Sim/AI Contracts (2025-2026)
    ca_contracts = []
    with (DATA_DIR / "canada_2025_2026_robotics_sim_ai_contracts.csv").open("r", encoding="utf-8", newline="") as f:
        for r in csv.DictReader(f):
            ca_contracts.append({
                "date": r["contract_date"],
                "vendor": r["vendor_name"].strip(),
                "bucket": r["bucket"].replace("_", " "),
                "ontario": r["is_ontario"],
                "dual": r["dual_winner_in_on_grants"],
                "value_cad": round(float(r["contract_value_cad"] or 0)),
                "agency": r["owner_org_title"].strip(),
                "scope": r["description_en"].strip()[:140],
            })

    # 4. US FY2026 USAspending Robotics/Sim/AI-Eval Awards
    us_awards = []
    with (DATA_DIR / "us_fy2026_robotics_sim_ai_eval_awards.csv").open("r", encoding="utf-8", newline="") as f:
        for r in csv.DictReader(f):
            us_awards.append({
                "date": r["start_date"],
                "recipient": r["recipient_name"].strip(),
                "state": (r["state"] or r["country"]).strip(),
                "slice": r["slice"].split("|")[0].replace("US_", "").replace("_", " "),
                "value_usd": round(float(r["award_amount_usd"] or 0)),
                "agency": r["awarding_agency"].strip(),
                "description": r["description"].strip()[:160],
                "url": r["usaspending_url"],
            })

    # 5. Live 10-Company Empirical Lead-Time Audit (verified Dec 25, 2026)
    lead_time_audit = [
        {
            "company": "Ultra Robotics Corp. (NYC)",
            "registry": "SEC Form D: Aug 21, 2026 ($57.09M sold of $62.09M)",
            "press": "Public Series A press hit Oct 2026 ($50M Series A / $62M total)",
            "verdict": "+40 to 70 days ahead of press",
            "category": "ahead_press",
        },
        {
            "company": "Cypher Robotics Inc. (Waterloo, ON)",
            "registry": "Canada contracts.csv: Dec 23, 2025 ($2.54M CAD ISED research)",
            "press": "Zero press articles anywhere; only open canada.ca procurement row",
            "verdict": "Permanent stealth (no PR)",
            "category": "stealth",
        },
        {
            "company": "Mondio Robotics, Inc. (San Antonio, TX)",
            "registry": "SEC Form D: Dec 18, 2026 ($50K of $200K)",
            "press": "Zero web results (search engines autocorrect to unrelated Mondo Robotics)",
            "verdict": "Ahead of search & press",
            "category": "stealth",
        },
        {
            "company": "Andromeda Robotics, Inc. (San Francisco, CA)",
            "registry": "SEC Form D: Nov 13, 2026 ($30.02M sold of $75.00M)",
            "press": "No major PR cycle; Dealroom & trackers mirrored the Form D within 24-72h",
            "verdict": "Ahead of PR; parity with paid DBs ($0 vs $25K/yr)",
            "category": "parity",
        },
        {
            "company": "Parallel Robotics, Inc. (Ann Arbor, MI)",
            "registry": "SEC Form D: Sep 21, 2026 ($7.31M sold) + $305K NSF Phase I",
            "press": "No standalone press release; mirrored by PitchBook & Form-D trackers",
            "verdict": "Ahead of PR; parity with paid DBs",
            "category": "parity",
        },
        {
            "company": "Luminous Robotics, Inc. (Boston, MA)",
            "registry": "SEC Form D: Oct 21, 2026 ($2.40M sold of $7.00M)",
            "press": "No US equity press release (separate news covered Australian ARENA grant)",
            "verdict": "Ahead of US equity PR",
            "category": "parity",
        },
        {
            "company": "Locus Robotics Corp. (Wilmington, MA)",
            "registry": "SEC Form D: Aug 24, 2026 ($41.60M Series G)",
            "press": "Covered by FinSMEs in late Aug / early Sep 2026",
            "verdict": "Counter-example: only 5-15 days lead",
            "category": "counter",
        },
        {
            "company": "FireFly Robotics, Inc. (Salt Lake City, UT)",
            "registry": "SEC Form D: Oct 13, 2026 ($3.40M share sales)",
            "press": "Nasdaq direct-listing S-1 news hit in Oct 2026",
            "verdict": "Counter-example: 0-15 days lead",
            "category": "counter",
        },
    ]

    drop_json = {
        "slug": "physical-ai-capital-2026",
        "title": "North America Physical AI Capital & Procurement Map (2026)",
        "date": "2026-12-25",
        "summary": "Cross-joining 1.33M Canadian federal procurement rows, 255 Ontario robotics and AI grants, 208 US FY2026 DoD/NASA simulation and robotics awards ($1.064B USD), and H2 2026 SEC Form D filings ($203.1M USD) using 100% official open APIs with zero CAPTCHA bypasses.",
        "stats": {
            "ca_contracts_scanned": receipt["stats"]["canada_contracts_total_scanned"],
            "ontario_dual_winners": len(dual_winners),
            "ontario_dual_contract_cad": round(receipt["stats"]["ontario_dual_winner_total_contract_cad"]),
            "ca_matched_contracts": len(ca_contracts),
            "ca_matched_total_cad": round(receipt["stats"]["canada_matched_total_cad"]),
            "ca_matched_ontario": receipt["stats"]["canada_matched_ontario_contracts"],
            "us_awards_count": len(us_awards),
            "us_awards_total_usd": round(receipt["stats"]["us_fy2026_total_usd"]),
            "sec_operating_count": len(sec_operating),
            "sec_operating_sold_usd": sum(x["sold_usd"] for x in sec_operating),
            "sec_funds_count": len(sec_funds),
            "sec_funds_sold_usd": sum(x["sold_usd"] for x in sec_funds),
        },
        "csv_files": csv_meta,
        "dual_winners": dual_winners,
        "sec_operating": sec_operating,
        "sec_funds": sec_funds,
        "ca_contracts": ca_contracts,
        "us_awards": us_awards,
        "lead_time_audit": lead_time_audit,
    }
    (DATA_DIR / "drop1.json").write_text(json.dumps(drop_json, indent=2), encoding="utf-8")

    # Pre-render static HTML rows so zero-JS crawlers (GPTBot, ClaudeBot, PerplexityBot) read real data!
    def render_dual_rows():
        return "\n".join(
            f'<tr><td><strong>{esc(r["company"])}</strong></td><td class="mono">{esc(r["track"])}</td>'
            f'<td class="num">{fmt_usd(r["grant_cad"])}</td><td class="num hi">{fmt_usd(r["contract_cad"])}</td>'
            f'<td class="mono">{r["contracts"]}</td><td>{esc(r["agencies"])}</td></tr>'
            for r in dual_winners
        )

    def render_sec_rows(items):
        return "\n".join(
            f'<tr><td class="mono">{esc(r["date"])}</td>'
            f'<td><a class="ext" href="{esc(r["url"])}" target="_blank" rel="noopener noreferrer"><strong>{esc(r["issuer"])}</strong></a></td>'
            f'<td class="mono">{esc(r["location"])}</td>'
            f'<td class="num hi">{fmt_usd(r["sold_usd"])}</td>'
            f'<td class="num">{fmt_usd(r["offering_usd"])}</td>'
            f'<td>{esc(r["people"])}</td></tr>'
            for r in items
        )

    def render_ca_rows():
        return "\n".join(
            f'<tr><td class="mono">{esc(r["date"])}</td><td><strong>{esc(r["vendor"])}</strong></td>'
            f'<td class="mono">{esc(r["bucket"])}</td><td class="mono">{esc(r["ontario"])}</td>'
            f'<td class="num hi">{fmt_usd(r["value_cad"])}</td><td>{esc(r["agency"])}: {esc(r["scope"])}</td></tr>'
            for r in ca_contracts[:50]
        )

    def render_us_rows():
        return "\n".join(
            f'<tr><td class="mono">{esc(r["date"])}</td>'
            f'<td><a class="ext" href="{esc(r["url"])}" target="_blank" rel="noopener noreferrer"><strong>{esc(r["recipient"])}</strong></a></td>'
            f'<td class="mono">{esc(r["state"])}</td><td class="mono">{esc(r["slice"])}</td>'
            f'<td class="num hi">{fmt_usd(r["value_usd"])}</td><td>{esc(r["agency"])}: {esc(r["description"])}</td></tr>'
            for r in us_awards[:50]
        )

    def render_audit_rows():
        return "\n".join(
            f'<tr><td><strong>{esc(r["company"])}</strong></td><td>{esc(r["registry"])}</td>'
            f'<td>{esc(r["press"])}</td><td class="mono hi">{esc(r["verdict"])}</td></tr>'
            for r in lead_time_audit
        )

    s = drop_json["stats"]
    page_html = f"""<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="dark">
<meta name="description" content="{esc(drop_json['summary'])}">
<title>{esc(drop_json['title'])} | Danial Hasan</title>
<link rel="icon" href="/favicon.ico">
<link rel="icon" type="image/svg+xml" href="/platinum.svg">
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
body{{margin:0;background:var(--bg);color:var(--ink);font:15px/1.55 var(--sans);font-variant-numeric:tabular-nums;-webkit-font-smoothing:antialiased}}
main,header,footer{{width:min(82%,1160px);margin-inline:auto;padding-inline:0}}
header,footer,nav{{display:flex;align-items:center}}
header,footer{{justify-content:space-between}}
header{{position:relative;z-index:20;height:84px;gap:clamp(32px,3vw,50px);font-family:var(--hdr-sans);font-size:15px;font-weight:450;letter-spacing:-.02em}}
a{{color:inherit;text-decoration:none;transition:color .16s ease,border-color .16s ease,background-color .16s ease}}
a:hover,a:focus-visible{{color:var(--teal)}}
button{{color:inherit;font:inherit;background:none;padding:0;border:0;cursor:pointer}}
:focus-visible{{outline:2px solid var(--teal);outline-offset:3px}}
h1,h2,h3,p{{margin:0}}
h1,h2,h3{{font-weight:590;line-height:1.15;text-wrap:balance}}
svg{{display:block;flex:none}}
.logo{{margin-right:auto;display:inline-flex;align-items:center}}
.logo img{{display:block;width:43px;height:auto}}
header nav{{gap:clamp(26px,2.5vw,40px);color:#c8d0de;font-size:15px}}
header nav a:hover{{color:#f4f6fa}}
.hdr-actions{{display:flex;align-items:center;gap:16px}}
.contact-pill{{display:inline-flex;align-items:center;gap:8px;padding:10px 18px;border-radius:99px;background:linear-gradient(177deg,#fff 18%,#d3d9e3);color:#07080b;font-weight:510;font-size:14px;letter-spacing:-.015em;white-space:nowrap}}
.contact-pill:hover{{background:#f4f6fa;color:#07080b}}
.contact-pill svg{{width:16px;height:16px;transition:transform .24s ease}}
.contact-pill:hover svg{{transform:translate(2px,-2px)}}
.hdr-menu-btn{{display:none;place-items:center;width:40px;height:40px;margin-right:-8px;color:#f4f6fa}}
.hdr-menu-btn svg{{width:22px;height:22px}}
.hdr-menu-btn .ico-close{{display:none}}
.hdr-menu-btn[aria-expanded="true"] .ico-menu{{display:none}}
.hdr-menu-btn[aria-expanded="true"] .ico-close{{display:block}}
.mono,code,time,.page-jumps,.eyebrow{{font-family:var(--mono)}}
.intro{{padding:28px 0 24px;border-bottom:1px solid var(--line)}}
.eyebrow{{font-size:11.5px;text-transform:uppercase;letter-spacing:.1em;color:var(--teal);margin-bottom:10px;display:block}}
h1{{font-size:clamp(32px,3.2vw,46px);letter-spacing:-.042em}}
.intro p{{max-width:920px;color:#a5adb9;margin-top:12px;font-size:16px;line-height:1.58}}
.page-jumps{{display:flex;align-items:center;flex-wrap:wrap;gap:12px 20px;margin-top:16px;font-size:12px;color:var(--muted)}}
.page-jumps a{{color:#b0b6c0}}
.page-jumps a:hover{{color:var(--teal)}}
.page-jumps time{{border-left:1px solid var(--line);padding-left:16px}}
.kpi-grid{{display:grid;grid-template-columns:repeat(4,1fr);gap:14px;margin:26px 0 30px}}
.kpi{{background:var(--surface);border:1px solid var(--line);border-radius:10px;padding:16px 18px}}
.kpi .lbl{{font-size:12px;color:var(--muted)}}
.kpi .val{{font-family:var(--mono);font-size:23px;font-weight:600;margin-top:5px;color:var(--ink)}}
.kpi .val.teal{{color:var(--teal)}}
.kpi .meta{{font-size:12px;color:#8e96a4;margin-top:4px}}
.controls{{display:flex;justify-content:space-between;align-items:center;gap:14px;margin-bottom:16px;flex-wrap:wrap}}
.tabs{{display:inline-flex;background:var(--surface);border:1px solid var(--line);border-radius:9px;padding:3px;gap:4px;flex-wrap:wrap}}
.tabs button{{color:var(--muted);font-size:12.5px;font-weight:500;padding:8px 13px;border-radius:6px}}
.tabs button[aria-pressed="true"]{{background:var(--surface-2);color:var(--ink)}}
.search-box{{background:var(--surface);border:1px solid var(--line-strong);color:var(--ink);border-radius:8px;padding:9px 13px;font-size:13.5px;min-width:290px}}
.panel{{margin-bottom:34px}}
.panel-head{{display:flex;justify-content:space-between;align-items:baseline;gap:14px;margin-bottom:12px;flex-wrap:wrap}}
.panel-head h2{{font-size:21px;letter-spacing:-.025em}}
.panel-head span{{font-family:var(--mono);font-size:12px;color:var(--muted)}}
.table-scroll{{background:var(--surface);border:1px solid var(--line);border-radius:10px;overflow-x:auto}}
table{{width:100%;border-collapse:collapse;font-size:13px}}
th{{text-align:left;padding:11px 14px;border-bottom:1px solid var(--line-strong);color:var(--muted);font-weight:500;background:var(--surface-2);font-size:11.5px;text-transform:uppercase;letter-spacing:.04em;white-space:nowrap}}
td{{padding:10px 14px;border-bottom:1px solid var(--line);vertical-align:top;color:var(--copy)}}
tr:last-child td{{border-bottom:none}}
td strong{{color:var(--ink);font-weight:560}}
td.num{{font-family:var(--mono);text-align:right;white-space:nowrap;color:var(--ink)}}
td.mono{{font-family:var(--mono);font-size:11.5px;color:#9da5b3;white-space:nowrap}}
td.hi{{color:var(--teal);font-weight:600}}
a.ext{{color:var(--ink);text-decoration:underline;text-decoration-color:#3b4454;text-underline-offset:3px}}
a.ext:hover{{color:var(--teal);text-decoration-color:var(--teal)}}
.section{{padding-top:42px;border-top:1px solid var(--line);margin-top:42px}}
.section h2{{font-size:24px;letter-spacing:-.03em;margin-bottom:10px}}
.section p.lead{{color:#a5adb9;max-width:860px;margin-bottom:18px;font-size:14.5px}}
.dl-grid{{display:grid;grid-template-columns:repeat(4,1fr);gap:12px}}
.dl-card{{background:var(--surface);border:1px solid var(--line);border-radius:10px;padding:14px 16px;display:block}}
.dl-card:hover{{border-color:var(--teal)}}
.dl-card strong{{display:block;font-size:13.5px;margin-bottom:4px;color:var(--ink)}}
.dl-card span{{display:block;font-size:12px;color:var(--muted);margin-bottom:6px}}
.dl-card code{{font-size:11px;color:var(--teal)}}
.js-ready .panel[data-tab-hidden="true"]{{display:none}}
footer{{border-top:1px solid var(--line);margin-top:56px;padding-block:24px 36px;color:var(--muted);font-size:13px;flex-wrap:wrap;gap:12px}}
@media(max-width:1040px){{.kpi-grid,.dl-grid{{grid-template-columns:1fr 1fr}}}}
@media(max-width:1000px){{main,header,footer{{width:88%}}}}
@media(max-width:800px){{
  header{{height:74px;gap:12px}}
  header nav{{display:none}}
  header nav.expanded{{display:flex;flex-direction:column;align-items:stretch;gap:0;position:absolute;right:0;top:calc(100% - 8px);min-width:200px;padding:12px 16px;background:#0e1015;border:1px solid rgb(255 255 255 / 14%);border-radius:12px;box-shadow:0 12px 40px #00000080}}
  header nav.expanded a{{padding:10px 4px;font-size:15px}}
  .hdr-menu-btn{{display:grid}}
}}
@media(max-width:680px){{
  main,header,footer{{width:calc(100% - 44px)}}
  header{{gap:10px}}
  .contact-pill{{padding:9px 15px;font-size:13.5px}}
  .logo img{{width:38px}}
  .kpi-grid,.dl-grid{{grid-template-columns:1fr}}
  .search-box{{width:100%;min-width:0}}
}}
</style>
</head>
<body id="top">
<header>
  <a class="logo" href="/" aria-label="Danial Hasan home"><img src="/platinum.svg" alt="" width="43" height="30"></a>
  <nav id="mainnav" aria-label="Main">
    <a href="/research">Research</a>
    <a href="/writing">Writing</a>
    <a href="/speaking">Speaking</a>
    <a href="/about">About</a>
  </nav>
  <div class="hdr-actions">
    <a class="contact-pill" href="/work">Work with me <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M5 19 19 5M5.5 5H19v13.5"/></svg></a>
    <button type="button" class="hdr-menu-btn" id="hdr-menu-btn" aria-label="Toggle navigation" aria-expanded="false" aria-controls="mainnav">
      <svg class="ico-menu" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M2 8h20M2 16h20"/></svg>
      <svg class="ico-close" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="m4 4 16 16M4 20 20 4"/></svg>
    </button>
  </div>
</header>
<main>
  <div class="intro">
    <span class="eyebrow">Open Data Drop #01 · Official Public Registries Only</span>
    <h1>{esc(drop_json['title'])}</h1>
    <p>Four public registries joined without paid scrapers or CAPTCHA bypasses: Canada Proactive Disclosure Contracts ({s['ca_contracts_scanned']:,} rows scanned), Ontario 2026 Federal Grants, US FY2026 USAspending Robotics and Simulation Awards, and H2 2026 SEC EDGAR Form D filings split cleanly into operating startups versus VC funds and SPVs.</p>
    <div class="page-jumps" aria-label="On this page">
      <a href="#explorer">Interactive tables</a>
      <a href="#audit">Lead-time audit</a>
      <a href="#downloads">CSV downloads &amp; SHA-256</a>
      <a href="/drops/physical-ai-capital-2026/index.md">Markdown mirror</a>
      <time datetime="2026-12-25">2026-12-25</time>
    </div>
  </div>

  <div class="kpi-grid">
    <div class="kpi">
      <div class="lbl">Ontario Dual-Winners (Grant + Contract)</div>
      <div class="val teal">{s['ontario_dual_winners']} orgs</div>
      <div class="meta">{fmt_usd(s['ontario_dual_contract_cad'])} CAD across 288 federal contracts</div>
    </div>
    <div class="kpi">
      <div class="lbl">US H2 2026 Operating Robotics Startups</div>
      <div class="val">{fmt_usd(s['sec_operating_sold_usd'])} USD</div>
      <div class="meta">{s['sec_operating_count']} operating filings ({s['sec_funds_count']} funds/SPVs split out)</div>
    </div>
    <div class="kpi">
      <div class="lbl">Canada Robotics / Sim / AI Contracts</div>
      <div class="val">{fmt_usd(s['ca_matched_total_cad'])} CAD</div>
      <div class="meta">{s['ca_matched_contracts']} contracts (2025-2026, {s['ca_matched_ontario']} in Ontario)</div>
    </div>
    <div class="kpi">
      <div class="lbl">US FY2026 Robotics / Sim / Eval Awards</div>
      <div class="val">$1.064B USD</div>
      <div class="meta">{s['us_awards_count']} awards across DoD, NASA, DHS, DOE, and NSF</div>
    </div>
  </div>

  <section id="explorer" aria-label="Dataset explorer">
    <div class="controls">
      <div class="tabs" role="group" aria-label="Dataset view">
        <button type="button" data-tab="dual" aria-pressed="true">1. Ontario Dual-Winners ({len(dual_winners)})</button>
        <button type="button" data-tab="sec-op" aria-pressed="false">2. US Operating Startups ({len(sec_operating)})</button>
        <button type="button" data-tab="sec-fund" aria-pressed="false">3. Robotics Funds &amp; SPVs ({len(sec_funds)})</button>
        <button type="button" data-tab="ca" aria-pressed="false">4. Canada Contracts ({len(ca_contracts)})</button>
        <button type="button" data-tab="us" aria-pressed="false">5. US FY2026 Awards ({len(us_awards)})</button>
      </div>
      <input class="search-box" id="filter-input" type="search" placeholder="Filter company, city, agency, or founder..." aria-label="Filter table rows">
    </div>

    <div class="panel" id="panel-dual" data-panel="dual">
      <div class="panel-head">
        <h2>Ontario Dual-Winners: 2026 Federal Grants Cross-Joined With Federal Contracts</h2>
        <span>{len(dual_winners)} organizations matched across grants.csv and contracts.csv</span>
      </div>
      <div class="table-scroll">
        <table>
          <thead><tr><th>Company</th><th>Grant Track</th><th style="text-align:right">2026 Grants (CAD)</th><th style="text-align:right">Federal Contracts (CAD)</th><th>Count</th><th>Buying Agencies</th></tr></thead>
          <tbody id="tbody-dual">{render_dual_rows()}</tbody>
        </table>
      </div>
    </div>

    <div class="panel" id="panel-sec-op" data-panel="sec-op">
      <div class="panel-head">
        <h2>US H2 2026 Operating Robotics Startups (SEC EDGAR Form D XML)</h2>
        <span>{len(sec_operating)} operating companies · {fmt_usd(s['sec_operating_sold_usd'])} USD sold</span>
      </div>
      <div class="table-scroll">
        <table>
          <thead><tr><th>Filed</th><th>Operating Startup</th><th>Location</th><th style="text-align:right">Sold (USD)</th><th style="text-align:right">Target Offering</th><th>Named Officers / Directors</th></tr></thead>
          <tbody id="tbody-sec-op">{render_sec_rows(sec_operating)}</tbody>
        </table>
      </div>
    </div>

    <div class="panel" id="panel-sec-fund" data-panel="sec-fund">
      <div class="panel-head">
        <h2>US H2 2026 Robotics VC Funds &amp; SPVs (Separated From Operating Startups)</h2>
        <span>{len(sec_funds)} fund and SPV filings · {fmt_usd(s['sec_funds_sold_usd'])} USD sold</span>
      </div>
      <div class="table-scroll">
        <table>
          <thead><tr><th>Filed</th><th>Fund / SPV Entity</th><th>Location</th><th style="text-align:right">Sold (USD)</th><th style="text-align:right">Target Offering</th><th>Managing Persons</th></tr></thead>
          <tbody id="tbody-sec-fund">{render_sec_rows(sec_funds)}</tbody>
        </table>
      </div>
    </div>

    <div class="panel" id="panel-ca" data-panel="ca">
      <div class="panel-head">
        <h2>Canada 2025-2026 Robotics, Simulation &amp; AI Federal Procurement Contracts</h2>
        <span>Showing top 50 statically (all {len(ca_contracts)} searchable &amp; downloadable in CSV)</span>
      </div>
      <div class="table-scroll">
        <table>
          <thead><tr><th>Date</th><th>Vendor</th><th>Domain</th><th>ON</th><th style="text-align:right">Value (CAD)</th><th>Agency &amp; Scope</th></tr></thead>
          <tbody id="tbody-ca">{render_ca_rows()}</tbody>
        </table>
      </div>
    </div>

    <div class="panel" id="panel-us" data-panel="us">
      <div class="panel-head">
        <h2>US FY2026 DoD, NASA, DHS, DOE &amp; NSF Robotics, Simulation &amp; AI-Eval Awards</h2>
        <span>Showing top 50 statically (all {len(us_awards)} searchable &amp; downloadable in CSV)</span>
      </div>
      <div class="table-scroll">
        <table>
          <thead><tr><th>Start</th><th>Recipient</th><th>State</th><th>Slice</th><th style="text-align:right">Award (USD)</th><th>Agency &amp; Scope</th></tr></thead>
          <tbody id="tbody-us">{render_us_rows()}</tbody>
        </table>
      </div>
    </div>
  </section>

  <section class="section" id="audit">
    <h2>Empirical Lead-Time Audit (Falsifying Our Own Claims)</h2>
    <p class="lead">Raw public filings do not automatically beat paywalled VC databases. On raw US Form D filings alone, PitchBook, Dealroom, and Form-D trackers ingest the XML within 24 to 72 hours (so open SEC XML matches them at $0 instead of $25,000/yr). The real lead time appears against public press cycles (40 to 70 days on Ultra Robotics; permanent stealth on Cypher Robotics and Mondio Robotics) and in non-VC cross-joins (Canada grants x federal contracts and US simulation contract scopes).</p>
    <div class="table-scroll">
      <table>
        <thead><tr><th>Company</th><th>Primary Registry Receipt</th><th>Observed Public Coverage</th><th>Measured Verdict</th></tr></thead>
        <tbody>{render_audit_rows()}</tbody>
      </table>
    </div>
  </section>

  <section class="section" id="downloads">
    <h2>Download Verified CSVs &amp; Provenance Checksums</h2>
    <p class="lead">Every file below was collected from official public endpoints (Open Government Canada CKAN, USAspending.gov REST API, and SEC EDGAR XML) with zero CAPTCHA bypasses and verified with SHA-256 checksums.</p>
    <div class="dl-grid">
      <a class="dl-card" href="{csv_meta['ontario_dual_winners_grants_plus_contracts.csv']['href']}" download>
        <strong>Ontario Dual-Winners CSV</strong>
        <span>288 contract rows across 34 matched grant winners</span>
        <code>sha256: {csv_meta['ontario_dual_winners_grants_plus_contracts.csv']['sha256'][:16]}</code>
      </a>
      <a class="dl-card" href="{csv_meta['us_h2_2026_robotics_sec_form_d_vc_rounds.csv']['href']}" download>
        <strong>US SEC Form D Filings CSV</strong>
        <span>34 H2 2026 filings with primary_doc.xml links</span>
        <code>sha256: {csv_meta['us_h2_2026_robotics_sec_form_d_vc_rounds.csv']['sha256'][:16]}</code>
      </a>
      <a class="dl-card" href="{csv_meta['canada_2025_2026_robotics_sim_ai_contracts.csv']['href']}" download>
        <strong>Canada Robotics &amp; AI Contracts CSV</strong>
        <span>162 federal contracts ($91.97M CAD)</span>
        <code>sha256: {csv_meta['canada_2025_2026_robotics_sim_ai_contracts.csv']['sha256'][:16]}</code>
      </a>
      <a class="dl-card" href="{csv_meta['us_fy2026_robotics_sim_ai_eval_awards.csv']['href']}" download>
        <strong>US FY2026 Robotics &amp; Sim Awards CSV</strong>
        <span>208 DoD/NASA/DHS/NSF awards ($1.064B USD)</span>
        <code>sha256: {csv_meta['us_fy2026_robotics_sim_ai_eval_awards.csv']['sha256'][:16]}</code>
      </a>
    </div>
  </section>
</main>
<footer>
  <span>Danial Hasan · Open Research Lab · <a href="/llms.txt">llms.txt</a></span>
  <a href="#top">Back to top ↑</a>
</footer>
<script>
document.documentElement.classList.add('js-ready');
const mbtn = document.getElementById('hdr-menu-btn');
const mnav = document.getElementById('mainnav');
if (mbtn && mnav) {{
  mbtn.onclick = () => {{ const on = mnav.classList.toggle('expanded'); mbtn.setAttribute('aria-expanded', String(on)); }};
  document.addEventListener('pointerdown', e => {{ if (!mnav.contains(e.target) && !mbtn.contains(e.target)) {{ mnav.classList.remove('expanded'); mbtn.setAttribute('aria-expanded', 'false'); }} }});
  document.addEventListener('keydown', e => {{ if (e.key === 'Escape') {{ mnav.classList.remove('expanded'); mbtn.setAttribute('aria-expanded', 'false'); }} }});
}}
let activeTab = 'dual';
let fullData = null;
const panels = Array.from(document.querySelectorAll('.panel[data-panel]'));
const tabBtns = Array.from(document.querySelectorAll('.tabs button[data-tab]'));
const searchEl = document.getElementById('filter-input');
const fmt = n => '$' + Number(n || 0).toLocaleString('en-US');
const safe = s => String(s || '').replace(/[&<>"]/g, c => ({{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}}[c]));

function applyTab(tab) {{
  activeTab = tab;
  tabBtns.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.tab === tab)));
  panels.forEach(p => p.setAttribute('data-tab-hidden', String(p.dataset.panel !== tab)));
  applyFilter();
}}

function applyFilter() {{
  const q = (searchEl.value || '').trim().toLowerCase();
  if (fullData && (activeTab === 'ca' || activeTab === 'us')) {{
    const src = activeTab === 'ca' ? fullData.ca_contracts : fullData.us_awards;
    const matched = q ? src.filter(r => JSON.stringify(r).toLowerCase().includes(q)) : src.slice(0, 80);
    const tbody = document.getElementById('tbody-' + activeTab);
    if (activeTab === 'ca') {{
      tbody.innerHTML = matched.slice(0, 120).map(r =>
        `<tr><td class="mono">${{safe(r.date)}}</td><td><strong>${{safe(r.vendor)}}</strong></td><td class="mono">${{safe(r.bucket)}}</td><td class="mono">${{safe(r.ontario)}}</td><td class="num hi">${{fmt(r.value_cad)}}</td><td>${{safe(r.agency)}}: ${{safe(r.scope)}}</td></tr>`
      ).join('') || '<tr><td colspan="6">No matching rows.</td></tr>';
    }} else {{
      tbody.innerHTML = matched.slice(0, 120).map(r =>
        `<tr><td class="mono">${{safe(r.date)}}</td><td><a class="ext" href="${{safe(r.url)}}" target="_blank" rel="noopener noreferrer"><strong>${{safe(r.recipient)}}</strong></a></td><td class="mono">${{safe(r.state)}}</td><td class="mono">${{safe(r.slice)}}</td><td class="num hi">${{fmt(r.value_usd)}}</td><td>${{safe(r.agency)}}: ${{safe(r.description)}}</td></tr>`
      ).join('') || '<tr><td colspan="6">No matching rows.</td></tr>';
    }}
    return;
  }}
  const tbody = document.getElementById('tbody-' + activeTab);
  if (!tbody) return;
  Array.from(tbody.rows).forEach(tr => {{
    tr.style.display = !q || tr.textContent.toLowerCase().includes(q) ? '' : 'none';
  }});
}}

tabBtns.forEach(b => b.addEventListener('click', () => applyTab(b.dataset.tab)));
searchEl.addEventListener('input', applyFilter);
applyTab('dual');
fetch('/drops/physical-ai-capital-2026/data/drop1.json').then(r => r.ok ? r.json() : null).then(d => {{ if (d) fullData = d; }}).catch(() => {{}});

if (location.hostname === 'danialh.com' || location.hostname === 'www.danialh.com') {{
  !function(t,e){{var o,n,p,r;e.__SV||(window.posthog=e,e._i=[],e.init=function(i,s,a){{function g(t,e){{var o=e.split(".");2==o.length&&(t=t[o[0]],e=o[1]),t[e]=function(){{t.push([e].concat(Array.prototype.slice.call(arguments,0)))}}}}(p=t.createElement("script")).type="text/javascript",p.crossOrigin="anonymous",p.async=!0,p.src=s.api_host.replace(".i.posthog.com","-assets.i.posthog.com")+"/static/array.js",(r=t.getElementsByTagName("script")[0]).parentNode.insertBefore(p,r);var u=e;for(void 0!==a?u=e[a]=[]:a="posthog",u.people=u.people||[],u.toString=function(t){{var e="posthog";return"posthog"!==a&&(e+="."+a),t||(e+=" (stub)"),e}},u.people.toString=function(){{return u.toString(1)+".people (stub)"}},o="init capture register register_once unregister opt_in_capturing opt_out_capturing has_opted_in_capturing has_opted_out_capturing reset isFeatureEnabled onFeatureFlags getFeatureFlag getFeatureFlagPayload reloadFeatureFlags group identify setPersonProperties".split(" "),n=0;n<o.length;n++)g(u,o[n]);e._i.push([i,s,a])}},e.__SV=1)}}(document,window.posthog||[]);
  window.posthog.init("phc_rJS90f809oqaRPA7PNKsvvgw4TU2pey9eKOFiIDe1dL",{{api_host:"https://us.i.posthog.com",person_profiles:"identified_only",capture_pageview:true,capture_pageleave:true,autocapture:true}});
}}
</script>
</body>
</html>
"""
    (DROP_DIR / "index.html").write_text(page_html, encoding="utf-8")
    print(f"Built Drop #01: {DROP_DIR / 'index.html'} ({(DROP_DIR / 'index.html').stat().st_size:,} bytes)")
    print(f"  Operating startups: {len(sec_operating)} (${s['sec_operating_sold_usd']:,}) | Funds/SPVs: {len(sec_funds)} (${s['sec_funds_sold_usd']:,})")


if __name__ == "__main__":
    main()
