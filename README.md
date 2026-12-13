# meal-planner

Týdenní plán obědů a nákup na Rohlíku v Claude Code. Claude podle pravidel v `CLAUDE.md` navrhne jídla, spočítá výživu, uloží recepty do Markdownu a přes MCP server Rohlíku naplní košík. Objednávku nikdy neodesílá.

> **Upozornění:** osobní ukázkový projekt, ne oficiální produkt Rohlíku ani Anthropicu. Výživové hodnoty, ceny porcí a obsah košíku před objednáním zkontroluj.

Projekt vznikl jako přenos stejného řešení z chatového projektu v claude.ai (Rohlík + Google Disk) do Claude Code. Postup migrace a rozdíly jsou v [docs/MIGRATION.md](docs/MIGRATION.md).

## Jak to funguje

```
/plan-week
   │
   ├─ čte CLAUDE.md (pravidla) a pantry.md (spíž)
   ├─ navrhne jídla na týden
   ├─ přes Rohlík MCP vyhledá produkty a vloží je do košíku
   └─ uloží plans/YYYY-MM-DD-obedy.md
```

Objednávku pak zkontroluješ a odešleš ručně na rohlik.cz.

## Struktura

| Soubor | K čemu |
|---|---|
| `CLAUDE.md` | pravidla: domácnost, výživa, plánování, nákup, výstup |
| `.claude/commands/plan-week.md` | příkaz `/plan-week` |
| `.claude/settings.json` | oprávnění (nástroje Rohlíku se vždy ptají) |
| `.mcp.json` | připojení k MCP serveru Rohlíku |
| `pantry.example.md` | vzor spíže; zkopíruj jako `pantry.md` |
| `plans/` | vygenerované plány (v .gitignore) |

## Rychlý start

1. Nainstaluj [Claude Code](https://code.claude.com/docs) a spusť `claude` ve složce projektu.
2. Potvrď použití MCP serveru z `.mcp.json`.
3. Spusť `/mcp`, vyber `rohlik` a přihlas se účtem Rohlíku.
4. `cp pantry.example.md pantry.md` a uprav podle sebe.
5. Svou domácnost zapiš do `CLAUDE.local.md` (nezveřejní se), výživu uprav v `CLAUDE.md`.
6. Spusť `/plan-week`.

## Co nikdy nesdílet

`pantry.md`, složka `plans/` a přihlášení k Rohlíku jsou osobní a v repozitáři nemají být. `.gitignore` je vynechává.

## Omezení

- Nástroje serveru z `.mcp.json` se ptají na souhlas, dokud oprávnění nezúžíš (viz [MIGRATION.md](docs/MIGRATION.md), sekce Oprávnění). Pro Rohlík připojený jako konektor nebo plugin tato pravidla neplatí.
- Nutriční hodnoty jsou odhady modelu, ne výpočet z databáze potravin.
- Dostupnost a ceny jsou aktuální jen v okamžiku spuštění.

## Licence

[MIT](LICENSE)
