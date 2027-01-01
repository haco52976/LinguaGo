#!/usr/bin/env python3
"""
Normalize & backfill 100% of IPA transcriptions in PostgreSQL:
  1. public.TU_VUNG.PhienAmIPA (all 3,563 active words)
  2. public.BAI_HOC.NoiDung -> glossary[].ipa (all 176 DocHieu Reading articles)
Idempotent: safe to re-run at any time (and auto-invoked by etl_04_load_pg.py).
"""
from __future__ import annotations

import json
import os
import re
import sys
from pathlib import Path

import psycopg2
from dotenv import load_dotenv

try:
    import eng_to_ipa as ipa_lib
except ImportError:
    ipa_lib = None

ROOT = Path(__file__).resolve().parents[2]
load_dotenv(ROOT / ".env")
DSN = os.environ.get("DATABASE_URL", "postgresql://linguago:linguago123@127.0.0.1:5433/linguago")

# Explicit overrides for corrupted / compound / abbreviation entries
EXACT_IPA_OVERRIDES: dict[str, str] = {
    "fill out": "/fɪl aʊt/",
    "take out": "/teɪk aʊt/",
    "call in": "/kɔːl ɪn/",
    "carry out": "/ˈkæri aʊt/",
    "check-in": "/ˈtʃek.ɪn/",
    "contact list": "/ˈkɒntækt lɪst/",
    "cybersecurity": "/ˌsaɪbərsɪˈkjʊrəti/",
    "coordinator": "/koʊˈɔːrdɪneɪtər/",
    "app": "/æp/",
    "wi-fi": "/ˈwaɪ.faɪ/",
    "e-mail": "/ˈiː.meɪl/",
    "email": "/ˈiː.meɪl/",
    "ceo": "/ˌsiː.iːˈoʊ/",
    "cto": "/ˌsiː.tiːˈoʊ/",
    "cfo": "/ˌsiː.efˈoʊ/",
    "hr": "/ˌeɪtʃˈɑːr/",
    "it": "/ˌaɪˈtiː/",
    "faq": "/ˌef.eɪˈkjuː/",
    "rsvp": "/ˌɑːr.es.viːˈpiː/",
    "t-shirt": "/ˈtiː.ʃɜːrt/",
    "x-ray": "/ˈeks.reɪ/",
    "dvd": "/ˌdiː.viːˈdiː/",
    "cd": "/ˌsiːˈdiː/",
    "tv": "/ˌtiːˈviː/",
    "atm": "/ˌeɪ.tiːˈem/",
    "id": "/ˌaɪˈdiː/",
    "vip": "/ˌviː.aɪˈpiː/",
    "pdf": "/ˌpiː.diːˈef/",
    "url": "/ˌjuː.ɑːrˈel/",
    "gps": "/ˌdʒiː.piːˈes/",
    "pr": "/ˌpiːˈɑːr/",
    "co-worker": "/ˈkoʊˌwɜːrkər/",
    "coworker": "/ˈkoʊˌwɜːrkər/",
    "freelancer": "/ˈfriːˌlænsər/",
    "onboarding": "/ˈɒnbɔːrdɪŋ/",
    "webinar": "/ˈwebɪnɑːr/",
    "smartphone": "/ˈsmɑːrtfoʊn/",
    "voicemail": "/ˈvɔɪsmeɪl/",
    "username": "/ˈjuːzərneɪm/",
    "workplace": "/ˈwɜːrkpleɪs/",
    "spreadsheet": "/ˈspredʃiːt/",
    "timesheet": "/ˈtaɪmʃiːt/",
    "newsletter": "/ˈnjuːzˌletər/",
    "reimbursement": "/ˌriːɪmˈbɜːrsmənt/",
    "reschedule": "/ˌriːˈskedʒuːl/",
    "redecorate": "/ˌriːˈdekəreɪt/",
    "reimburse": "/ˌriːɪmˈbɜːrs/",
    "refurbish": "/ˌriːˈfɜːrbɪʃ/",
    "restock": "/ˌriːˈstɒk/",
    "outsource": "/ˈaʊtsɔːrs/",
    "upskill": "/ˈʌpskɪl/",
    "coworking": "/ˈkoʊˌwɜːrkɪŋ/",
    "microchip": "/ˈmaɪkroʊtʃɪp/",
    "ecommerce": "/ˈiːˌkɒmɜːrs/",
    "e-commerce": "/ˈiːˌkɒmɜːrs/",
    "multitask": "/ˌmʌltiˈtæsk/",
    "telecommute": "/ˌtelɪkəˈmjuːt/",
    "carpool": "/ˈkɑːrpuːl/",
    "housekeeping": "/ˈhaʊskiːpɪŋ/",
    "headset": "/ˈhedset/",
    "touchscreen": "/ˈtʌtʃskriːn/",
    "handout": "/ˈhændaʊt/",
    "walk-in": "/ˈwɔːk.ɪn/",
    "check-out": "/ˈtʃek.aʊt/",
    "checkout": "/ˈtʃek.aʊt/",
    "follow-up": "/ˈfɒloʊ.ʌp/",
    "sign-up": "/ˈsaɪn.ʌp/",
    "layoff": "/ˈleɪ.ɒf/",
    "start-up": "/ˈstɑːrt.ʌp/",
    "startup": "/ˈstɑːrt.ʌp/",
    "trade-in": "/ˈtreɪd.ɪn/",
    "pop-up": "/ˈpɒp.ʌp/",
    "drop-off": "/ˈdrɒp.ɒf/",
    "pick-up": "/ˈpɪk.ʌp/",
    "printout": "/ˈprɪntaʊt/",
    "takeaway": "/ˈteɪkəweɪ/",
    "carry-on": "/ˈkæri.ɒn/",
    "nonstop": "/ˌnɒnˈstɒp/",
    "on-site": "/ˈɒn.saɪt/",
    "onsite": "/ˈɒn.saɪt/",
    "off-site": "/ˈɒf.saɪt/",
    "offsite": "/ˈɒf.saɪt/",
    "in-house": "/ˌɪnˈhaʊs/",
    "up-to-date": "/ˌʌp.təˈdeɪt/",
    "full-time": "/ˌfʊlˈtaɪm/",
    "part-time": "/ˌpɑːrtˈtaɪm/",
    "long-term": "/ˌlɒŋˈtɜːrm/",
    "short-term": "/ˌʃɔːrtˈtɜːrm/",
    "self-service": "/ˌselfˈsɜːrvɪs/",
    "well-known": "/ˌwelˈnoʊn/",
    "high-end": "/ˌhaɪˈend/",
    "cost-effective": "/ˌkɒst.ɪˈfektɪv/",
    "eco-friendly": "/ˌiːkoʊˈfrendli/",
    "user-friendly": "/ˌjuːzərˈfrendli/",
    "state-of-the-art": "/ˌsteɪt.əv.ðiˈɑːrt/",
    "day-to-day": "/ˌdeɪ.təˈdeɪ/",
    "face-to-face": "/ˌfeɪs.təˈfeɪs/",
    "one-on-one": "/ˌwʌn.ɒnˈwʌn/",
    "step-by-step": "/ˌstep.baɪˈstep/",
    "hands-on": "/ˌhændzˈɒn/",
    "year-round": "/ˌjɪərˈraʊnd/",
    "world-class": "/ˌwɜːrldˈklæs/",
    "first-class": "/ˌfɜːrstˈklæs/",
    "last-minute": "/ˌlæstˈmɪnɪt/",
    "built-in": "/ˌbɪltˈɪn/",
    "high-speed": "/ˌhaɪˈspiːd/",
    "low-cost": "/ˌloʊˈkɒst/",
    "top-notch": "/ˌtɒpˈnɒtʃ/",
    "overbook": "/ˌoʊvərˈbʊk/",
    "overcharge": "/ˌoʊvərˈtʃɑːrdʒ/",
    "understaffed": "/ˌʌndərˈstæft/",
    "outdated": "/ˌaʊtˈdeɪtɪd/",
    "upgraded": "/ˈʌpɡreɪdɪd/",
    "downloaded": "/ˈdaʊnloʊdɪd/",
    "uploaded": "/ˈʌploʊdɪd/",
    "photo identification": "/ˈfoʊtoʊ aɪˌdentɪfɪˈkeɪʃn/",
    "waterfront": "/ˈwɔːtərfrʌnt/",
    "watercolor": "/ˈwɔːtərˌkʌlər/",
    "watercolour": "/ˈwɔːtərˌkʌlər/",
    "grandparent": "/ˈɡrændˌperənt/",
    "girlfriend": "/ˈɡɜːrlfrend/",
    "boyfriend": "/ˈbɔɪfrend/",
    "born": "/bɔːrn/",
    "trolleybus": "/ˈtrɒlibʌs/",
    "photocopier": "/ˈfoʊtoʊˌkɒpiər/",
    "proofread": "/ˈpruːfriːd/",
    "brainstorm": "/ˈbreɪnstɔːrm/",
    "timetable": "/ˈtaɪmˌteɪbl/",
    "workstation": "/ˈwɜːrkˌsteɪʃn/",
    "bookshop": "/ˈbʊkʃɒp/",
    "hairdresser": "/ˈheəˌdresər/",
    "lifeguard": "/ˈlaɪfɡɑːrd/",
    "housework": "/ˈhaʊswɜːrk/",
    "classmate": "/ˈklæsmeɪt/",
    "roommate": "/ˈruːmmeɪt/",
    "teammate": "/ˈtiːmmeɪt/",
    "skateboard": "/ˈskeɪtbɔːrd/",
    "snowboard": "/ˈsnoʊbɔːrd/",
    "sunglasses": "/ˈsʌnˌɡlæsɪz/",
    "toothache": "/ˈtuːθeɪk/",
    "headache": "/ˈhedeɪk/",
    "stomachache": "/ˈstʌmək.eɪk/",
    "earache": "/ˈɪəreɪk/",
    "backache": "/ˈbækeɪk/",
    "sore throat": "/sɔːr θroʊt/",
    "postbox": "/ˈpoʊstbɒks/",
    "armchair": "/ˈɑːrmtʃeər/",
    "bookshelf": "/ˈbʊkʃelf/",
    "raincoat": "/ˈreɪnkoʊt/",
    "swimsuit": "/ˈswɪmsuːt/",
    "tracksuit": "/ˈtræksuːt/",
    "sweatshirt": "/ˈswetʃɜːrt/",
    "windbreaker": "/ˈwɪndˌbreɪkər/",
    "keychain": "/ˈkiːtʃeɪn/",
    "briefcase": "/ˈbriːfkeɪs/",
    "suitcase": "/ˈsuːtkeɪs/",
    "backpack": "/ˈbækpæk/",
    "crosswalk": "/ˈkrɒswɔːk/",
    "overpass": "/ˈoʊvərpæs/",
    "underpass": "/ˈʌndərpæs/",
    "roundabout": "/ˈraʊndəbaʊt/",
    "billboard": "/ˈbɪlbɔːrd/",
    "newsstand": "/ˈnjuːzstænd/",
    "greenhouse": "/ˈɡriːnhaʊs/",
    "warehouse": "/ˈweərhaʊs/",
    "showroom": "/ˈʃoʊruːm/",
    "boardroom": "/ˈbɔːrdruːm/",
    "breakroom": "/ˈbreɪkruːm/",
    "restroom": "/ˈrestruːm/",
    "waiting room": "/ˈweɪtɪŋ ruːm/",
    "checkbook": "/ˈtʃekbʊk/",
    "paycheck": "/ˈpeɪtʃek/",
    "payday": "/ˈpeɪdeɪ/",
    "payroll": "/ˈpeɪroʊl/",
    "overtime": "/ˈoʊvərtaɪm/",
    "deadline": "/ˈdedlaɪn/",
    "headline": "/ˈhedlaɪn/",
    "guideline": "/ˈɡaɪdlaɪn/",
    "landline": "/ˈlændlaɪn/",
    "helpline": "/ˈhelplaɪn/",
    "hotline": "/ˈhɒtlaɪn/",
    "airline": "/ˈeərlaɪn/",
    "railroad": "/ˈreɪlroʊd/",
    "railway": "/ˈreɪlweɪ/",
    "subway": "/ˈsʌbweɪ/",
    "freeway": "/ˈfriːweɪ/",
    "highway": "/ˈhaɪweɪ/",
    "runway": "/ˈrʌnweɪ/",
    "walkway": "/ˈwɔːkweɪ/",
    "hallway": "/ˈhɔːlweɪ/",
    "doorway": "/ˈdɔːrweɪ/",
    "driveway": "/ˈdraɪvweɪ/",
    "stairway": "/ˈsteərweɪ/",
    "staircase": "/ˈsteərkeɪs/",
    "escalator": "/ˈeskəleɪtər/",
    "landscaping": "/ˈlændskeɪpɪŋ/",
    "renovating": "/ˈrenəveɪtɪŋ/",
    "catering": "/ˈkeɪtərɪŋ/",
    "bookkeeping": "/ˈbʊkˌkiːpɪŋ/",
    "record-keeping": "/ˈrekərdˌkiːpɪŋ/",
    "timekeeping": "/ˈtaɪmˌkiːpɪŋ/",
    "networking": "/ˈnetwɜːrkɪŋ/",
    "troubleshooting": "/ˈtrʌblˌʃuːtɪŋ/",
    "brainstorming": "/ˈbreɪnstɔːrmɪŋ/",
    "benchmarking": "/ˈbentʃmɑːrkɪŋ/",
    "outsourcing": "/ˈaʊtsɔːrsɪŋ/",
    "crowdfunding": "/ˈkraʊdfʌndɪŋ/",
    "e-learning": "/ˈiːˌlɜːrnɪŋ/",
    "self-study": "/ˌselfˈstʌdi/",
    "well-being": "/ˌwelˈbiːɪŋ/",
    "shortcoming": "/ˈʃɔːrtˌkʌmɪŋ/",
    "drawback": "/ˈdrɔːbæk/",
    "setback": "/ˈsetbæk/",
    "feedback": "/ˈfiːdbæk/",
    "breakthrough": "/ˈbreɪkθruː/",
    "outcome": "/ˈaʊtkʌm/",
    "outset": "/ˈaʊtset/",
    "upkeep": "/ˈʌpkiːp/",
    "turnout": "/ˈtɜːrnaʊt/",
    "turnover": "/ˈtɜːrnoʊvər/",
    "takeover": "/ˈteɪkoʊvər/",
    "makeover": "/ˈmeɪkoʊvər/",
    "stopover": "/ˈstɒpoʊvər/",
    "layover": "/ˈleɪoʊvər/",
    "leftover": "/ˈleftoʊvər/",
    "handover": "/ˈhændoʊvər/",
    "carryover": "/ˈkærioʊvər/",
    "backlog": "/ˈbæklɒɡ/",
    "workflow": "/ˈwɜːrkfloʊ/",
    "workload": "/ˈwɜːrkloʊd/",
    "workforce": "/ˈwɜːrkfɔːrs/",
    "workshop": "/ˈwɜːrkʃɒp/",
    "workspace": "/ˈwɜːrkspeɪs/",
    "benchmark": "/ˈbentʃmɑːrk/",
    "trademark": "/ˈtreɪdmɑːrk/",
    "watermark": "/ˈwɔːtərmɑːrk/",
    "landmark": "/ˈlændmɑːrk/",
    "bookmark": "/ˈbʊkmɑːrk/",
    "checkmate": "/ˈtʃekmeɪt/",
    "postmark": "/ˈpoʊstmɑːrk/",
    # Strict Oxford/CMU overrides for previously VDict-corrupted entries
    "apron": "/ˈeɪprən/",
    "light": "/laɪt/",
    "sign": "/saɪn/",
    "arrive": "/əˈraɪv/",
    "hold": "/hoʊld/",
    "skill": "/skɪl/",
    "goal": "/ɡoʊl/",
    "put": "/pʊt/",
    "full": "/fʊl/",
    "wheel": "/wiːl/",
    "ship": "/ʃɪp/",
    "dining room": "/ˈdaɪnɪŋ ruːm/",
    "alongside": "/əˌlɔŋˈsaɪd/",
    "funding": "/ˈfʌndɪŋ/",
    "brochure": "/broʊˈʃʊr/",
    "proximity": "/prɒkˈsɪməti/",
    "product": "/ˈprɒdʌkt/",
    "production": "/prəˈdʌkʃn/",
    "production cost": "/prəˈdʌkʃn kɒst/",
    "property": "/ˈprɒpərti/",
    "medical history": "/ˈmedɪkl ˈhɪstəri/",
    "custom- made": "/ˌkʌstəmˈmeɪd/",
    "custom-made": "/ˌkʌstəmˈmeɪd/",
    "security pass": "/sɪˈkjʊrəti pæs/",
    "deluxe": "/dɪˈlʌks/",
    "notice": "/ˈnoʊtɪs/",
    "on such short notice": "/ɒn sʌtʃ ʃɔːrt ˈnoʊtɪs/",
    "branch": "/brɑːntʃ/",
    "convention": "/kənˈvenʃn/",
    "search through": "/sɜːrtʃ θruː/",
    "close up": "/kloʊz ʌp/",
    "fold up": "/foʊld ʌp/",
    "finish up": "/ˈfɪnɪʃ ʌp/",
    "magazine": "/ˌmæɡəˈziːn/",
    "renovation": "/ˌrenəˈveɪʃn/",
    "cafeteria": "/ˌkæfəˈtɪəriə/",
    "organize": "/ˈɔːrɡənaɪz/",
    "turn on": "/tɜːrn ɒn/",
    "hanger": "/ˈhæŋər/",
    "suggestion": "/səˈdʒestʃən/",
    "address": "/əˈdres/",
    "shelf": "/ʃelf/",
    "row": "/roʊ/",
}

# Strict English IPA character whitelist (forbids c, q, x, y, commas, acute ´, cedilla ¸, Greek η/Λ, integral ∫, uppercase, digits)
STRICT_IPA_ALLOWED = set("abdefhijklmnoprstuvwzɑæɒɔəɚɛɜɝɪʊʌŋʃʒθðɡˈˌː.()-/ ")
LEGACY_VDICT_RE = re.compile(
    r"ʌɪ|(?:ai|au|ei|oi|ou)|(?<![aeoɔ])i(?=[pbtdkɡfvθðszʃʒmnŋlr])|(?<![aoə])u(?=[pbtdkɡfvθðszʃʒmnŋlr])"
)


def is_strict_ipa(ipa_str: str | None) -> bool:
    if not ipa_str or not ipa_str.startswith("/") or not ipa_str.endswith("/") or len(ipa_str) < 3:
        return False
    if any(ch not in STRICT_IPA_ALLOWED for ch in ipa_str):
        return False
    if LEGACY_VDICT_RE.search(ipa_str):
        return False
    return True


def clean_ipa_string(raw: str | None) -> str | None:
    if not raw:
        return None
    s = raw.strip()
    if not s:
        return None

    # If multiple comma- or semicolon-separated variants exist like "/a/, /b/" or "/a ; b/", keep the first clean variant
    if re.search(r"/\s*[,;]\s*/", s):
        s = re.split(r"/\s*[,;]\s*/", s)[0]
    if ";" in s:
        s = s.split(";", 1)[0]

    # Strip outer slashes/brackets and inner whitespace next to slashes
    s = s.strip().strip("/[]").strip()
    if not s or (len(s) <= 1 and s.isupper()):
        return None
    if re.fullmatch(r"[A-Z0-9\s\-_./]+", s):
        return None

    # Normalize non-standard characters to strict Unicode IPA
    s = s.replace("ɳ", "ŋ")        # retroflex n -> velar nasal ŋ
    s = s.replace("η", "ŋ")        # Greek eta -> velar nasal ŋ
    s = s.replace("∫", "ʃ")        # math integral -> IPA esh ʃ
    s = s.replace("Λ", "ʌ")        # Greek lambda -> IPA turned v ʌ
    s = s.replace("Ʊ", "ʊ")        # capital upsilon -> IPA upsilon ʊ
    s = s.replace("'", "ˈ")        # ASCII apostrophe -> IPA primary stress ˈ
    s = s.replace("’", "ˈ")        # smart quote -> IPA primary stress ˈ
    s = s.replace("´", "ˈ")        # acute accent -> IPA primary stress ˈ
    s = s.replace("ˊ", "ˈ")        # modifier acute -> IPA primary stress ˈ
    s = s.replace("′", "ˈ")        # prime -> IPA primary stress ˈ
    s = s.replace("¸", "ˌ")        # cedilla -> IPA secondary stress ˌ
    s = s.replace(",", "ˌ")        # ASCII comma -> IPA secondary stress ˌ
    s = s.replace("`", "ˌ")        # backtick -> IPA secondary stress ˌ
    s = s.replace(":", "ː")        # ASCII colon -> IPA length mark ː
    s = s.replace("·", ".")        # middle dot -> syllable dot
    s = s.replace("g", "ɡ")        # standard IPA ɡ
    s = s.replace("ʧ", "tʃ")       # ligature -> standard digraph
    s = s.replace("ʤ", "dʒ")       # ligature -> standard digraph
    s = s.replace("ʌɪ", "aɪ")      # archaic Oxford ʌɪ -> standard aɪ
    s = s.replace("̬", "")          # stray combining caron
    s = s.replace("*", "")         # remove eng_to_ipa unknown marker if any
    s = re.sub(r"\s+", " ", s).strip()

    # Reject corrupted uppercase letters, digits, or non-IPA symbols (c, q, x, y, macrons, breves)
    if re.search(r"[A-Z0-9cqxy]", s):
        return None
    if any(ch not in STRICT_IPA_ALLOWED for ch in s):
        return None

    return f"/{s}/"


def upgrade_legacy_vdict_vowels(ipa_str: str) -> str:
    """Fallback deterministic upgrade when a rare word is not in CMU dict."""
    s = ipa_str.strip("/")
    s = s.replace("ʌɪ", "aɪ")
    s = s.replace("ai", "aɪ").replace("au", "aʊ").replace("ei", "eɪ").replace("oi", "ɔɪ").replace("ou", "oʊ")
    s = re.sub(r"(?<![aeoɔ])i(?=[pbtdkɡfvθðszʃʒmnŋlr])", "ɪ", s)
    s = re.sub(r"(?<![aoə])u(?=[pbtdkɡfvθðszʃʒmnŋlr])", "ʊ", s)
    return f"/{s}/"


def fallback_phonetic_token(token: str) -> str:
    """Rule-based clean IPA fallback for rare compound/loan tokens not in CMU dict."""
    w = token.lower()
    if w in EXACT_IPA_OVERRIDES:
        return EXACT_IPA_OVERRIDES[w].strip("/")
    # Try simple suffix stripping (e.g. -ing, -ed, -s, -ly, -er) with eng_to_ipa
    if ipa_lib:
        for suf, suf_ipa in [
            ("ings", "ɪŋz"), ("ing", "ɪŋ"), ("tion", "ʃn"), ("sion", "ʒn"),
            ("ment", "mənt"), ("ness", "nəs"), ("less", "ləs"), ("able", "əbl"),
            ("ible", "əbl"), ("ized", "aɪzd"), ("ised", "aɪzd"), ("ize", "aɪz"),
            ("ise", "aɪz"), ("ers", "ərz"), ("er", "ər"), ("est", "ɪst"),
            ("ies", "iz"), ("ied", "id"), ("ly", "li"), ("ed", "d"), ("es", "ɪz"), ("s", "z"),
        ]:
            if len(w) > len(suf) + 2 and w.endswith(suf):
                stem = w[:-len(suf)]
                for cand in (stem, stem + "e"):
                    conv = ipa_lib.convert(cand)
                    if conv and "*" not in conv:
                        return f"{conv}{suf_ipa}"
        # Try splitting compound word into two known words
        for cut in range(3, len(w) - 2):
            left, right = w[:cut], w[cut:]
            cl, cr = ipa_lib.convert(left), ipa_lib.convert(right)
            if cl and cr and "*" not in cl and "*" not in cr:
                return f"{cl}{cr}"

    # Minimal clean grapheme-to-IPA approximation (strictly lowercase IPA chars, no A-Z/0-9/c/q/x/y)
    g = w
    for pat, rep in [
        ("tion", "ʃn"), ("sion", "ʒn"), ("ch", "tʃ"), ("sh", "ʃ"), ("th", "θ"),
        ("ph", "f"), ("ng", "ŋ"), ("ck", "k"), ("qu", "kw"), ("ee", "iː"),
        ("oo", "uː"), ("ea", "iː"), ("ou", "aʊ"), ("ai", "eɪ"), ("ay", "eɪ"),
        ("c", "k"), ("y", "ɪ"), ("x", "ks"), ("q", "k"), ("g", "ɡ"),
    ]:
        g = g.replace(pat, rep)
    g = upgrade_legacy_vdict_vowels(g).strip("/")
    g = "".join(ch for ch in g if ch in STRICT_IPA_ALLOWED and ch not in "/")
    return g or "ə"


def synthesize_ipa(word: str, known_dict: dict[str, str]) -> str:
    low = re.sub(r"\s+", " ", word.strip().lower())
    if low in EXACT_IPA_OVERRIDES:
        return EXACT_IPA_OVERRIDES[low]
    if low in known_dict:
        return known_dict[low]

    # Split phrase into alphabetic words (handles hyphens, slashes, parentheses)
    cleaned_phrase = re.sub(r"\([^)]*\)", " ", word)
    tokens = re.findall(r"[A-Za-z]+", cleaned_phrase)
    if not tokens:
        return "/ə/"

    ipa_parts: list[str] = []
    for tok in tokens:
        tl = tok.lower()
        if tl in EXACT_IPA_OVERRIDES:
            ipa_parts.append(EXACT_IPA_OVERRIDES[tl].strip("/"))
        elif tl in known_dict:
            ipa_parts.append(known_dict[tl].strip("/"))
        elif ipa_lib:
            conv = ipa_lib.convert(tl)
            if conv and "*" not in conv:
                c = clean_ipa_string(conv)
                ipa_parts.append(c.strip("/") if c else fallback_phonetic_token(tl))
            else:
                ipa_parts.append(fallback_phonetic_token(tl))
        else:
            ipa_parts.append(fallback_phonetic_token(tl))

    joined = " ".join(p for p in ipa_parts if p)
    res = clean_ipa_string(joined)
    return res or "/ə/"


def main() -> int:
    conn = psycopg2.connect(DSN)
    try:
        with conn.cursor() as cur:
            # 1. Load all active TU_VUNG rows
            cur.execute("SELECT MaTV, TuGoc, PhienAmIPA FROM TU_VUNG WHERE DaXoaTam = FALSE ORDER BY MaTV")
            rows = cur.fetchall()

            # Build lookup dictionary of already-strict single-word IPAs from our own DB
            known_dict: dict[str, str] = {}
            for _, word, raw_ipa in rows:
                low = word.strip().lower()
                if " " not in low and "-" not in low and low not in EXACT_IPA_OVERRIDES:
                    c = clean_ipa_string(raw_ipa)
                    if c and is_strict_ipa(c):
                        known_dict[low] = c

            vocab_updated = 0
            vocab_backfilled = 0
            for matv, word, raw_ipa in rows:
                low = re.sub(r"\s+", " ", word.strip().lower())
                if low in EXACT_IPA_OVERRIDES:
                    new_ipa = EXACT_IPA_OVERRIDES[low]
                else:
                    cleaned = clean_ipa_string(raw_ipa)
                    if cleaned and is_strict_ipa(cleaned):
                        new_ipa = cleaned
                    else:
                        # Re-synthesize via CMU eng_to_ipa (preferred over legacy VDict ASCII vowels)
                        synth = synthesize_ipa(word, known_dict)
                        if synth and is_strict_ipa(synth):
                            # Preserve primary stress from cleaned legacy string if CMU omitted stress on a 2+ syllable word
                            if cleaned and "ˈ" not in synth and "ˈ" in cleaned:
                                upgraded = upgrade_legacy_vdict_vowels(cleaned)
                                new_ipa = upgraded if is_strict_ipa(upgraded) else synth
                            else:
                                new_ipa = synth
                        elif cleaned:
                            new_ipa = upgrade_legacy_vdict_vowels(cleaned)
                        else:
                            new_ipa = "/ə/"
                        vocab_backfilled += 1

                if new_ipa != raw_ipa:
                    cur.execute("UPDATE TU_VUNG SET PhienAmIPA = %s WHERE MaTV = %s", (new_ipa, matv))
                    vocab_updated += 1

            # 2. Clean all 176 Reading article glossaries in BAI_HOC
            cur.execute("SELECT MaBH, NoiDung FROM BAI_HOC WHERE LoaiKyNang = 'DocHieu' AND NoiDung LIKE '{%'")
            reading_rows = cur.fetchall()
            reading_updated = 0
            glossary_fixed = 0
            for mabh, raw_nd in reading_rows:
                data = json.loads(raw_nd)
                changed = False
                for g in data.get("glossary", []):
                    w = str(g.get("word", "")).strip()
                    old_ipa = g.get("ipa", "")
                    low = w.lower()
                    if low in EXACT_IPA_OVERRIDES:
                        new_ipa = EXACT_IPA_OVERRIDES[low]
                    else:
                        c = clean_ipa_string(old_ipa)
                        if c and is_strict_ipa(c):
                            new_ipa = c
                        else:
                            synth = synthesize_ipa(w, known_dict)
                            new_ipa = synth if is_strict_ipa(synth) else (upgrade_legacy_vdict_vowels(c) if c else "/ə/")
                    if new_ipa != old_ipa:
                        g["ipa"] = new_ipa
                        changed = True
                        glossary_fixed += 1
                if changed:
                    cur.execute(
                        "UPDATE BAI_HOC SET NoiDung = %s WHERE MaBH = %s",
                        (json.dumps(data, ensure_ascii=False), mabh),
                    )
                    reading_updated += 1

            conn.commit()
            print(
                f"[IPA-CLEAN] TU_VUNG updated: {vocab_updated} (backfilled {vocab_backfilled} missing/corrupted) | "
                f"Reading articles updated: {reading_updated} ({glossary_fixed} glossary entries fixed)."
            )
        return 0
    except Exception as exc:
        conn.rollback()
        print(f"[IPA-CLEAN] ERROR: {exc}", file=sys.stderr)
        return 1
    finally:
        conn.close()


if __name__ == "__main__":
    sys.exit(main())
