![meal-planner: naplánuje AI, zaplatí člověk. Týdenní čas na obědy a nákup z asi 6 hodin na 20–30 minut (odhad). Ukázkový týden na účtence, otázka na schválení před vložením do košíku a 38 položek vložených do košíku při jednom skutečném běhu.](assets/hero-time.png)

> **In English, briefly.** A weekly lunch planner that runs in [Claude Code](https://code.claude.com/docs). One command plans the meals, writes the recipes and fills a real grocery cart on [Rohlík.cz](https://www.rohlik.cz), a Czech online supermarket. The order stays with the human by design: you review the cart and submit it. About 6 hours a week down to 20–30 minutes (my estimate). Rules, command, sample plan, images and the diagram are in Czech.

Týdenní plánovač obědů, který běží v [Claude Code](https://code.claude.com/docs). Na příkaz `/plan-week` navrhne jídla, napíše recepty a naplní skutečný košík na [Rohlík.cz](https://www.rohlik.cz). **Objednávka zůstává na člověku záměrně:** košík zkontrolujete a odešlete sami, agent udělá zbytek. Můj týdenní čas na obědy a nákup klesl z asi 6 hodin na 20–30 minut.

## Z asi 6 hodin týdně na 20–30 minut

| | Dřív | S agentem |
|---|---|---|
| Plánování týdne | 20–30 minut ručně | jeden příkaz |
| Nákup | 2–3 cesty do obchodu týdně i s cestou | zkontrolovat košík, odeslat, počkat na doručení |
| Recepty a výživa | nezapsané | každý týden uložené, s odhadem výživy |
| **Můj čas týdně** | **asi 6 hodin** | **20–30 minut:** spustit agenta, schválit návrh jídel, přečíst recepty, zkontrolovat košík |

Všechny časy jsou moje odhady, ne měření. Ušetřené cesty jdou na vrub **donášce domů**; agent přidává plánování, výběr produktů a plnění košíku.

Je to malý, ale úplný příklad toho, na čem mi u zavádění AI záleží: skutečná rutina, jasné meze toho, co agent smí, a kontrola, že tyto meze platí.

## Jak to funguje

Agent nejdřív jen **navrhne jídla po dnech** a zastaví se. Dokud je neschválíte, nepočítá suroviny ani nesahá na Rohlík. Po schválení rozepíše recepty, připraví nákupní seznam (případně zvlášť pro obchod, do kterého nemá nástroje), vloží zbytek do košíku na Rohlíku a plán uloží do `plans/`. Před každým voláním Rohlíku se ještě zeptá. Objednávku vždy odesíláte vy.

![Čtyři kroky. 1 Zadání: napište /plan-week. 2 Návrh: jídla po dnech, bez nákupu. 3 Schválení: schválíte jídla, pak se Claude ptá před každým voláním Rohlíku. 4 Objednávka: košík zkontrolujete a odešlete.](assets/steps-receipt.png)

## Architektura

![Spustíte /plan-week v Claude Code. Agent načte CLAUDE.md, soubor příkazu, CLAUDE.local.md a recepty/, navrhne jídla ke schválení, po schválení před každým voláním Rohlíku se zeptá, vyhledá produkty a naplní košík přes MCP server Rohlíku a plán uloží do plans/. Oprávnění v .claude/settings.json vynucuje Claude Code. Košík zkontrolujete a objednávku odešlete vy.](assets/architecture.svg)

MCP (Model Context Protocol) je standard, kterým agent používá externí službu, tady vyhledávání produktů a košík Rohlíku.

## Kde rozhoduje člověk

Košík kontrolujete a objednávku odesíláte sami. Pojistky za tím nejsou stejně pevné:

| Pojistka | Jak je vynucená |
|---|---|
| Nikdy neodeslat, nezaplatit ani nezrušit objednávku | pokyn v `CLAUDE.md` |
| Suroviny a košík až po schválení jídel | krok v příkazu `/plan-week` (pokyn, ne vynucené pravidlo) |
| Každé volání nástroje Rohlíku vyžaduje schválení | pravidlo oprávnění v `.claude/settings.json` |
| Zápis bez dotazu jen do `plans/` | pravidlo oprávnění v `.claude/settings.json` |
| Osobní údaje nejdou do gitu | `.gitignore` |

Pokyn model usměrňuje, pravidlo oprávnění vynucuje Claude Code. Pravidlo o objednávce je to první, proto je před každým voláním Rohlíku schvalovací dotaz.

## Co bylo ověřeno

- Skutečný běh vyhledal produkty a vložil do košíku 38 položek, žádná neselhala.
- Čerstvá kopie projektu se k Rohlíku připojila přes `.mcp.json` a schvalovací dotaz se objevil i v automatickém režimu.
- Zamítnutí dotazu „přidat do košíku" nechalo košík beze změny a plán se přesto uložil.
- Kontrola oprávnění před zveřejněním odhalila pravidla, která nedělala, co se zdálo: pravidlo pro soubor, které se nikdy neuplatnilo, a hlavičku příkazu, která přeskakovala dotazy. Obojí je opraveno.

Neověřeno: zúžená sada oprávnění níže a instalace na Windows.

Zadání, rozhodnutí a testování jsou moje; většinu souborů napsal Claude Code.

## Vyzkoušení

Potřebujete [Claude Code](https://code.claude.com/docs) (placený plán Claude nebo účet API), účet na Rohlík.cz a git.

1. Nainstalujte Claude Code. Na macOS a Linuxu:

   ```bash
   curl -fsSL https://claude.ai/install.sh | bash
   ```

2. Stáhněte projekt a spusťte v něm Claude Code:

   ```bash
   git clone https://github.com/ovrabe/meal-planner.git
   ```

   ```bash
   cd meal-planner && claude
   ```

3. Odpovězte na otázky při prvním spuštění (šipky, pak Enter): přihlaste se, důvěřujte složce a u `rohlik` zvolte **Use this MCP server**. Kurzor začíná na odmítavé volbě.
4. Napište `/mcp`, vyberte `rohlik` a přihlaste se. Pokud vidíte i konektor Rohlíku z účtu Claude, vypněte ho.
5. Přizpůsobte si ho (níže) a napište `/plan-week`. Pro jiný týden přidejte datum pondělí: `/plan-week 2027-01-04`.

### Přizpůsobení

Vytvořte `CLAUDE.local.md` pro svou domácnost. Přebíjí vzorové hodnoty a necommituje se. Nadpisy nechte česky, pravidla jsou česky:

```markdown
## DOMÁCNOST

- Vaří se pro 2 dospělé.
- Alergie a nesnášenlivosti: ořechy.
- Oblíbené kuchyně: italská a asijská.
- Nemáme rádi: houby.
```

Volitelně dejte oblíbené recepty do složky `recepty/`, jeden soubor na recept (složka je v `.gitignore`, zůstane soukromá). Agent je upřednostní a přizpůsobí vašim porcím. Výživa a týdenní rytmus jsou v sekcích `VÝŽIVA` a `PLÁN` v `CLAUDE.md`.

### Záloha soukromých souborů

Soubor domácnosti, oblíbené recepty i týdenní plány jsou v `.gitignore`, takže se nikdy nedostanou do tohoto veřejného repa. Kopii uděláte tak, že vytvoříte **samostatné soukromé** repo, naklonujete ho vedle tohoto jako `meal-planner-private` a spustíte `scripts/backup-private.sh`. Skript odmítne běžet, pokud cíl není soukromý nebo soubor vypadá, že obsahuje tajemství.

### Méně dotazů

Chcete-li povolit vyhledávání a přidávání do košíku bez dotazu a zablokovat mazání košíku a změny doručení a platby, nahraďte blok `permissions` v `.claude/settings.json`. Řádek `ask` musí pryč, protože má přednost před `allow`.

```json
{
  "permissions": {
    "allow": [
      "Edit(plans/**)",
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

Názvy nástrojů ověřte přes `/mcp`, mohou se změnit. Ve výchozím režimu se na nevyjmenovaný nástroj stále ptá, v automatickém a bypass režimu ne. Pravidla platí jen pro server z `.mcp.json`, ne pro konektor nebo plugin Rohlíku.

## Obsah repozitáře

| Cesta | K čemu |
|---|---|
| `CLAUDE.md` | pravidla: chování, domácnost, výživa, plán, nákup, výstup |
| `.claude/commands/plan-week.md` | příkaz `/plan-week` |
| `.claude/settings.json` | oprávnění |
| `.mcp.json` | adresa MCP serveru Rohlíku |
| `scripts/build-architecture-diagram.mjs` | vykreslí schéma architektury |
| `scripts/build-images.mjs` | vykreslí obrázky do README (potřebuje Chrome) |
| `scripts/backup-private.sh` | zkopíruje soukromé soubory do vašeho soukromého záložního repa |
| `examples/ukazka-planu.md` | ukázkový plán |

## Upozornění a licence

Osobní ukázkový projekt, ne oficiální produkt Rohlíku ani Anthropicu. Výživové hodnoty jsou odhady modelu: před objednávkou zkontrolujte plán i košík, zvlášť při alergiích. [MIT](LICENSE).
