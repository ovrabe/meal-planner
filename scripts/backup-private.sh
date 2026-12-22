#!/usr/bin/env bash
# Zálohuje soukromé soubory plánovače (v .gitignore) do SEPARÁTNÍHO SOUKROMÉHO repozitáře.
# Nikdy nic z toho nejde do veřejného repa. Skript odmítne pracovat, pokud cíl není soukromý.
# Použití: scripts/backup-private.sh [cesta k lokálnímu klonu zálohy]
set -euo pipefail

SRC="$(cd "$(dirname "$0")/.." && pwd)"
DEST="${1:-$SRC/../meal-planner-private}"

[ -d "$DEST/.git" ] || { echo "Cíl $DEST není git repozitář. Naklonuj tam soukromý repozitář se zálohou."; exit 1; }

# Pojistka: cíl musí být soukromý na GitHubu
visibility="$(cd "$DEST" && gh repo view --json isPrivate --jq .isPrivate)"
[ "$visibility" = "true" ] || { echo "Cílový repozitář NENÍ soukromý. Končím."; exit 1; }
[ "$(cd "$DEST" && git rev-parse --show-toplevel)" != "$SRC" ] || { echo "Cíl je totéž repo jako zdroj. Končím."; exit 1; }

# Pojistka: v souborech nesmí být nic, co vypadá jako klíč nebo heslo
if grep -rniE "(api[_-]?key|secret|token|password|heslo|bearer)[\"' ]*[:=]" "$SRC"/*.local.md "$SRC"/recepty "$SRC"/plans 2>/dev/null; then
  echo "Nalezen text vypadající jako tajemství (viz výše). Záloha zastavena."; exit 1
fi

mkdir -p "$DEST/recepty" "$DEST/plans"
cp "$SRC"/CLAUDE.local.md "$SRC"/jidelnicek.local.md "$SRC"/preference.local.md "$DEST"/ 2>/dev/null || true
rsync -a --delete "$SRC/recepty/" "$DEST/recepty/"
rsync -a --delete "$SRC/plans/" "$DEST/plans/"

cd "$DEST"
git add -A
if git diff --cached --quiet; then echo "Beze změn, není co zálohovat."; exit 0; fi
git commit -q -m "Záloha $(date +%Y-%m-%d)"
git push -q -u origin HEAD
echo "Záloha odeslána do soukromého repozitáře."
