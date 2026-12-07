#!/usr/bin/env python3
"""Tema natalizio 2026 — patch e rimozione reversibile.

Inserisce (o toglie) nelle pagine del sito il link a `natale.css` e lo
script `natale.js`, con marker espliciti. È idempotente: eseguirlo due
volte non duplica nulla.

Uso:
    python3 tools/natale.py            # applica
    python3 tools/natale.py --check    # verifica stato
    python3 tools/natale.py --remove   # rimuove
    python3 tools/natale.py --dry-run  # mostra cosa farebbe

Criterio di selezione: *.html nella root che includono già `style.css`
(le pagine storiche/standalone restano fuori). `articles/` non è toccata.
"""
import argparse
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
MARK_IN = "<!-- NATALE:INIZIO -->"
MARK_OUT = "<!-- NATALE:FINE -->"
CSS_LINK = '<link rel="stylesheet" href="natale.css">'
JS_SCRIPT = '<script src="natale.js" defer></script>'

BLOCCO_CSS = f"\n    {MARK_IN}\n    {CSS_LINK}\n    {MARK_OUT}\n"
BLOCCO_JS = f"\n    {MARK_IN}\n    {JS_SCRIPT}\n    {MARK_OUT}\n"

REGEX_BLOCCO = re.compile(
    r"\n?[ \t]*" + re.escape(MARK_IN) + r".*?" + re.escape(MARK_OUT) + r"[ \t]*\n?",
    re.DOTALL,
)


def pagine_idonee():
    pagine = []
    for p in sorted(ROOT.glob("*.html")):
        testo = p.read_text(encoding="utf-8", errors="ignore")
        if "style.css" not in testo:
            continue
        if "</head>" not in testo.lower() or "</body>" not in testo.lower():
            continue
        pagine.append(p)
    return pagine


def applica(pagine, dry_run=False):
    fatte, saltate = [], []
    for p in pagine:
        testo = p.read_text(encoding="utf-8")
        if MARK_IN in testo:
            saltate.append(p.name)
            continue
        nuovo = re.sub(
            r"</head>", BLOCCO_CSS + "</head>", testo, count=1, flags=re.IGNORECASE
        )
        nuovo = re.sub(
            r"</body>", BLOCCO_JS + "</body>", nuovo, count=1, flags=re.IGNORECASE
        )
        if nuovo == testo:
            saltate.append(p.name)
            continue
        if not dry_run:
            p.write_text(nuovo, encoding="utf-8")
        fatte.append(p.name)
    return fatte, saltate


def rimuovi(pagine, dry_run=False):
    fatte, pulite = [], []
    for p in pagine:
        testo = p.read_text(encoding="utf-8")
        nuovo = REGEX_BLOCCO.sub("", testo)
        if nuovo == testo:
            pulite.append(p.name)
            continue
        if not dry_run:
            p.write_text(nuovo, encoding="utf-8")
        fatte.append(p.name)
    return fatte, pulite


def check(pagine):
    mancanti, ok = [], []
    for p in pagine:
        testo = p.read_text(encoding="utf-8")
        (ok if MARK_IN in testo else mancanti).append(p.name)
    return ok, mancanti


def main():
    ap = argparse.ArgumentParser(description="Tema natalizio 2026 (patch/remove)")
    ap.add_argument("--remove", action="store_true", help="rimuove i riferimenti")
    ap.add_argument("--check", action="store_true", help="verifica lo stato")
    ap.add_argument("--dry-run", action="store_true", help="non scrive i file")
    args = ap.parse_args()

    pagine = pagine_idonee()
    print(f"Pagine idonee (con style.css): {len(pagine)}")

    if args.check:
        ok, mancanti = check(pagine)
        print(f"Con tema: {len(ok)} | senza tema: {len(mancanti)}")
        for n in mancanti:
            print(f"  MANCA: {n}")
        return 0 if not mancanti else 1

    if args.remove:
        fatte, pulite = rimuovi(pagine, args.dry_run)
        print(f"Rimosso da: {len(fatte)} | già pulite: {len(pulite)}")
        for n in fatte:
            print(f"  - {n}")
        return 0

    fatte, saltate = applica(pagine, args.dry_run)
    print(f"Patchate: {len(fatte)} | già patchate: {len(saltate)}")
    for n in fatte:
        print(f"  + {n}")
    if saltate:
        print("  (già presenti: " + ", ".join(saltate) + ")")
    return 0


if __name__ == "__main__":
    sys.exit(main())
