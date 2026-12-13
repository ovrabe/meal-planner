# Migrace z claude.ai do Claude Code

Původní řešení běželo jako projekt v claude.ai s konektory Rohlík a Google Drive. Tento dokument popisuje, co se kam přesunulo a co se změnilo.

## Co kam patří

| claude.ai | Claude Code |
|---|---|
| Instrukce projektu | `CLAUDE.md` |
| Opakovaný příkaz „Sestav plán obědů…“ | příkaz `/plan-week` |
| Konektor Rohlík (vlastní konektor) | `.mcp.json` |
| Konektor Google Drive, složka a dokument Spíž | lokální soubor `pantry.md` |
| Nový Google dokument každý týden | `plans/YYYY-MM-DD-obedy.md` |
| Nastavení oprávnění nástrojů (Always allow, Blocked) | `.claude/settings.json` |
| Plánovaná úloha (Scheduled) | viz Plánování níže |

## Postup

1. **Rohlík.** Server je stejný (`https://mcp.rohlik.cz/mcp`), jen je zapsaný v `.mcp.json`. Přihlášení z claude.ai se nepřenáší: po prvním spuštění zadej `/mcp`, vyber `rohlik` a přihlas se znovu.
2. **Pravidla.** Instrukce projektu jsou v `CLAUDE.md`. Změny proti chatové verzi: výstup jde do souboru místo Google dokumentu a přibyla sekce „Pravidla chování“.
3. **Spíž.** Dokument „Spíž“ z Disku zkopíruj do `pantry.md`. Soubor je v `.gitignore`.
4. **Oprávnění.** Viz níže.
5. **Zkouška.** Spusť `/plan-week`. Zkontroluj plán, košík na rohlik.cz a to, že se nic neodeslalo.

## Oprávnění

V claude.ai šlo nastavit každý nástroj zvlášť. V Claude Code se oprávnění nastavují v `.claude/settings.json`. Výchozí konfigurace je opatrná: všechny nástroje Rohlíku se ptají (`ask`).

Až uvidíš skutečné názvy nástrojů (`/mcp` → rohlik), zúžíš to takto. Řádek `"ask": ["mcp__rohlik"]` musíš odstranit: pravidla se vyhodnocují v pořadí deny, ask, allow, takže by `ask` pro celý server přebil každé `allow`. Příklad:

```json
{
  "permissions": {
    "allow": [
      "mcp__rohlik__batch_search_products",
      "mcp__rohlik__get_product_details",
      "mcp__rohlik__get_products_composition_batch",
      "mcp__rohlik__get_cart",
      "mcp__rohlik__add_items_to_cart"
    ],
    "deny": [
      "mcp__rohlik__clear_cart",
      "mcp__rohlik__repeat_order",
      "mcp__rohlik__reserve_timeslot",
      "mcp__rohlik__change_timeslot_checkout",
      "mcp__rohlik__select_delivery_address_checkout",
      "mcp__rohlik__update_payment_method_checkout",
      "mcp__rohlik__cancel_scheduled_task"
    ]
  }
}
```

Pravidlo: hledání a přidávání do košíku povolit; mazání košíku, opakování objednávky, termíny, adresu, platbu a plánované úlohy zakázat; ostatní nechat na potvrzení (co není v žádném seznamu, na to se Claude Code ve výchozím režimu zeptá; v auto a bypass režimu to neplatí).

Názvy nástrojů jsou odečtené z konektoru Rohlíku (prosinec 2026). U serveru z `.mcp.json` je před použitím ověř přes `/mcp`, protože se můžou lišit nebo časem změnit.

**Pozor:** pravidla s `mcp__rohlik` platí jen pro server z `.mcp.json`. Když Rohlík připojíš jako konektor nebo plugin, nástroje mají jiný prefix a tato pravidla se na ně nevztahují.

## Plánování

V chatové verzi šlo zapnout opakování v sekci Scheduled. V Claude Code jsou tři cesty:

- **Ručně.** Každý týden spustíš `/plan-week`. Nejjednodušší a nejspolehlivější.
- **Cloudová rutina (routine).** Spouští se podle času na infrastruktuře Anthropicu. Potřebuje repozitář na GitHubu a konektory připojené k účtu. Přihlášení k Rohlíku a spíž v `.gitignore` tu budou problém, spíž by musela být v repozitáři.
- **Plánovač na vlastním počítači** (cron, Plánovač úloh Windows). Spustí `claude -p "/plan-week"`. Počítač musí být v daný čas zapnutý a přihlášení k MCP platné.

Doporučení: začít ručně. Automatizace má smysl až po několika týdnech, kdy je jasné, že výsledky sedí. Navíc se tím ztrácí kontrola nad plánem před nákupem.

## Co se změnilo k horšímu a k lepšímu

- **Lepší:** plány jsou v Gitu a jde vidět historii, pravidla se verzují, vše je přenositelné.
- **Horší:** žádný dokument v mobilu ve Google Dokumentech, plány jsou Markdown soubory. Přihlášení k Rohlíku se musí udělat znovu. Nenaplánuješ to jedním kliknutím.

## Kontrola před zveřejněním

Před `git push` do veřejného repozitáře:

- [ ] `git status` neukazuje `pantry.md` ani `plans/`
- [ ] v historii není žádný token ani přihlašovací údaj (`git log -p | grep -i -E "token|secret|password"`)
- [ ] `CLAUDE.md` neobsahuje jména, adresy ani jiné osobní údaje
- [ ] `.mcp.json` obsahuje jen veřejnou URL serveru, žádné klíče
- [ ] `.claude/settings.local.json` není přidaný
- [ ] doplněna licence (např. MIT) a případně upozornění, že projekt není oficiální produkt Rohlíku ani Anthropicu
