#!/usr/bin/env python3
"""
Normalize BO_TU_VUNG.TenBo (81 decks) and BAI_HOC.TieuDe (176 DocHieu articles)
Idempotent: safe to re-run without altering MaBo / MaBH primary keys.
"""

from __future__ import annotations

import json
import os
import re
from pathlib import Path

import psycopg2
from dotenv import load_dotenv

ROOT = Path(__file__).resolve().parents[2]
load_dotenv(ROOT / ".env")

# Curated editorial titles for raw/truncated/generic Reading passages (keyed by MaBH)
READING_TITLE_OVERRIDES: dict[int, str] = {
    # A1 CEFR
    362: "Two-Bedroom City Flat Near the Cathedral",
    363: "Sales Job Opening at a Car Company",
    364: "Jack Cooks Breakfast in the Kitchen",
    365: "Vocabulary in Context: Attend a Class",
    367: "Meet John Smith, a College Student",
    370: "A Quiet House Near the Mountains",
    371: "Neira & Aziz: Online Chat About Weekend Plans",
    372: "Why She Was Angry With Her Brother",
    373: "Winning the Rose Queen Contest",
    374: "Jack's House: Thirty Years Later",
    375: "Thinking About a Difficult Relationship",
    376: "Fixing a Nail in the Bathroom Wall",
    # A2 Part 6 & CEFR
    246: "Order Confirmation: Northgate Office Supplies",
    252: "Office Relocation — Action Required",
    255: "Holiday Business Hours at Clearwater Financial",
    261: "Annual Service Elevator Inspection Notice",
    262: "Marketing & Sales Department Floor Move",
    264: "New Office Stationery Supplier From December 1",
    268: "Staff Car Park Repainting Notice",
    269: "Typhoon Preparation Safety Advisory",
    270: "Email Phishing & IT Security Reminder",
    273: "Lumen Analytics Subscription Plan Update",
    276: "Seven Oaks Catering: On-Time Office Lunches",
    278: "Coworking Desks Available at The Granary",
    279: "Northern Packaging Show: Exhibitor Stands Available",
    282: "Halvorsen Maritime Family Membership Renewal",
    285: "Briskwheel Couriers: Same-Day City Delivery",
    287: "Ranstell Software Riverbank Clean-Up Day",
    288: "Saltmarsh Harbor Inn: Meeting & Event Rooms",
    293: "Professional Team Portraits for Busy Offices",
    294: "New Electric Bus Route for Eastgate",
    307: "Eastwood Public Library Summer Hours",
    377: "A Fifty-Mile Daily Commute to Work",
    380: "My Online Profile: Regular Guy by Day",
    383: "Returning From an Unforgettable Summer Vacation",
    385: "Maria's Career: 20 Years in Architecture",
    386: "Our Small Family House & Garden",
    387: "Julie Rescues a Stray Animal",
    390: "Weekend Catch-Up Email to Samia",
    391: "Football Injury Update: Eduardo Ruled Out",
    # B1 Part 6, Part 7 & CEFR
    247: "Quarterly Meeting Rescheduled Due to Conflict",
    250: "Response Regarding Damaged Freight Shipment",
    251: "Updated Remote Work Policy (HR Memo)",
    253: "Welcome Our New Chief Technology Officer",
    256: "Parking Regulations — Westbrook Corporate Center",
    257: "Recommendation Letter for Yuki Tanaka",
    263: "Autumn Leadership Training Programme Registration",
    271: "Suite 402 Commercial Lease Renewal Notice",
    272: "Replacement Offer for Damaged Kitchen Blender",
    274: "Night Shift Team Leader Opening at Kestrel Foods",
    275: "Delmar Interiors Office Furniture Clearance Sale",
    277: "Meridian Storage & E-Commerce Fulfilment",
    280: "Free Evening Course in Spreadsheet Skills",
    284: "Water Main Replacement at Pellham Industrial Park",
    286: "Bluefen Ceramics to Supply Boutique Hotel Group",
    290: "Conference Keynote Invitation for Dr. Mehta",
    292: "Brackenmoor Community Sports Hall Closure",
    295: "Ostervik Foods Wins Regional Green Business Award",
    296: "Threadhouse Fabrics: Returns & Exchanges Policy",
    302: "Introducing the PolarMax Insulated Travel Mug",
    303: "CloudVault Pro — Secure Business Storage",
    306: "Nori Foods: From Local Kitchen to National Brand",
    308: "Updated Expense Reimbursement Policy",
    309: "Professional Development Workshop Registration",
    310: "Team Chat — Project Horizon Launch Update",
    311: "LiveChat — NovaTech Customer Support",
    313: "Recycling Sorting Stations Replace Desk Bins",
    328: "Airport Shuttle Schedule Change (Oct 1)",
    352: "Garage Resurfacing at Calloway Tower",
    353: "Site Security Memo — Ostrava Lane Research Center",
    399: "A Quick Trip to the Supermarket",
    401: "Evacuation Order Lifted for Local Residents",
    403: "Quarterly Sales Revenue Performance Chart",
    406: "Switching to a Vegetarian Lifestyle",
    # B2 Part 6, Part 7 & CEFR
    249: "Lakeside Renovation Project Progress Report",
    258: "Brightwave Logistics Contract Renewal Proposal",
    259: "Job Opportunity: Marketing Coordinator in Tokyo",
    301: "Now Hiring: Senior Marketing Analyst (San Francisco)",
    304: "GlobalBridge Acquires Singapore Logistics Firm",
    305: "Remote Work Reshapes Commercial Real Estate",
    334: "Production Quality Memo — Tessaro Components",
    336: "New Parking Permit System at Ashgrove Business Park",
    407: "Email to Professor Henley: Course Withdrawal",
    409: "Entertainment News: Megan Fox Engagement Update",
    411: "Michael Schumacher Recovery & Rehabilitation Update",
    412: "Music Buying Trends Report (2011–2018)",
    413: "U.S. Import Tariffs on Tire Manufacturing",
    414: "Soyuz Space Capsule Safe Landing Report",
    415: "Stephen's Sightseeing Trip to Washington, D.C.",
    416: "Rafael Nadal Advances at the Rome Masters",
    417: "Customer Service Complaint: Eden Hill Branch",
    420: "Stephanie's Weekend Trip to Los Angeles",
    421: "Marvel Studios Comic-Con Preview & Film News",
}

SMALL_WORDS = {
    "a", "an", "and", "as", "at", "by", "for", "from", "in", "of",
    "on", "or", "the", "to", "with", "vs", "via",
}


def smart_title_case(text: str) -> str:
    words = text.split()
    out = []
    for idx, w in enumerate(words):
        if re.fullmatch(r"[A-Z]{2,4}\d*", w) and w in {"HR", "IT", "CEO", "CTO", "FAQ", "USA", "UK", "EU", "US", "TOEIC", "CEFR", "VIP", "TV", "AI", "Q1", "Q2", "Q3", "Q4"}:
            out.append(w)
        elif idx > 0 and w.lower() in SMALL_WORDS:
            out.append(w.lower())
        else:
            out.append(w.capitalize())
    return " ".join(out)


def clean_reading_title(mabh: int, current_title: str) -> str:
    m = re.match(r"^((?:CEFR\s+[A-Z]\d|Part\s+[67])\s*#\d+\s*·\s*)(.*)$", current_title.strip())
    prefix = m.group(1) if m else ""
    body = (m.group(2) if m else current_title).strip()

    if mabh in READING_TITLE_OVERRIDES:
        return f"{prefix}{READING_TITLE_OVERRIDES[mabh]}"

    # Strip literal markdown markers like **Title**
    body = re.sub(r"\*{1,2}([^*]+)\*{1,2}", r"\1", body).strip()
    body = re.sub(r"^(?:SUBJECT|NOTICE|ANNOUNCEMENT|MEMO)\s*:\s*", "", body, flags=re.IGNORECASE).strip()

    # Normalize shouting ALL CAPS titles (>70% uppercase letters)
    letters = [c for c in body if c.isalpha()]
    if letters and (sum(1 for c in letters if c.isupper()) / len(letters)) > 0.72 and len(letters) > 6:
        body = smart_title_case(body)

    if body and body[0].islower():
        body = body[0].upper() + body[1:]

    return f"{prefix}{body}"


def normalize_vocab_decks(cur) -> int:
    cur.execute(
        """
        SELECT b.MaBo, b.CapDo, b.ChuDe, b.TenBo,
               MIN(UPPER(SUBSTRING(TRIM(t.TuGoc) FROM 1 FOR 1))) AS first_ch,
               MAX(UPPER(SUBSTRING(TRIM(t.TuGoc) FROM 1 FOR 1))) AS last_ch
        FROM BO_TU_VUNG b
        LEFT JOIN TU_VUNG t ON t.MaBo = b.MaBo AND t.DaXoaTam = FALSE
        WHERE b.MaNN = 'en' AND b.TrangThai = 'DaXuatBan'
        GROUP BY b.MaBo
        ORDER BY b.CapDo, b.ChuDe, b.MaBo
        """
    )
    rows = cur.fetchall()
    group_counter: dict[tuple[str, str], int] = {}
    group_totals: dict[tuple[str, str], int] = {}
    for _, capdo, chude, _, _, _ in rows:
        key = (capdo, chude)
        group_totals[key] = group_totals.get(key, 0) + 1

    updated = 0
    for mabo, capdo, chude, old_title, first_ch, last_ch in rows:
        key = (capdo, chude)
        idx = group_counter.get(key, 0) + 1
        group_counter[key] = idx
        total_in_group = group_totals[key]

        if chude == "Từ vựng Cốt lõi":
            alpha = f" ({first_ch}–{last_ch})" if first_ch and last_ch else ""
            new_title = f"Từ vựng Cốt lõi {capdo} · Phần {idx:02d}{alpha}"
        elif chude == "Công sở":
            new_title = f"Từ vựng Công sở & Giao tiếp {capdo} · Phần {idx:02d}"
        else:
            # Strip trailing "· Bài XX" if normalizing consistently, keep descriptive name
            base = re.sub(r"\s*·\s*(?:Bài|Phần)\s*\d+.*$", "", old_title).strip()
            if total_in_group > 1:
                new_title = f"{base} · Phần {idx:02d}"
            else:
                new_title = base

        if new_title != old_title:
            cur.execute("UPDATE BO_TU_VUNG SET TenBo = %s WHERE MaBo = %s", (new_title, mabo))
            updated += 1
    return updated


def normalize_reading_titles(cur) -> int:
    cur.execute(
        """
        SELECT MaBH, TieuDe
        FROM BAI_HOC
        WHERE LoaiKyNang = 'DocHieu' AND TrangThai = 'DaXuatBan' AND NoiDung LIKE '{%'
        ORDER BY MaBH
        """
    )
    rows = cur.fetchall()
    updated = 0
    for mabh, old_title in rows:
        new_title = clean_reading_title(mabh, old_title)
        if new_title != old_title:
            cur.execute("UPDATE BAI_HOC SET TieuDe = %s WHERE MaBH = %s", (new_title, mabh))
            updated += 1
    return updated


def main() -> None:
    db_url = os.environ.get("DATABASE_URL")
    if not db_url:
        raise RuntimeError("Missing DATABASE_URL in .env")

    conn = psycopg2.connect(db_url)
    try:
        with conn.cursor() as cur:
            v_upd = normalize_vocab_decks(cur)
            r_upd = normalize_reading_titles(cur)
        conn.commit()
        print(f"Normalized BO_TU_VUNG.TenBo: {v_upd} decks updated.")
        print(f"Normalized BAI_HOC.TieuDe (DocHieu): {r_upd} articles updated.")
    finally:
        conn.close()


if __name__ == "__main__":
    main()
