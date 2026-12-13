# meal-planner

Týdenní plán obědů a nákup na Rohlík.cz v [Claude Code](https://code.claude.com/docs). Napíšeš `/plan-week` a Claude navrhne jídla na týden, napíše recepty s odhadem živin a naplní košík. **Objednávku neodesílá**, tu zkontroluješ a potvrdíš sám.

Jak vypadá výstup: [ukázka plánu](examples/ukazka-planu.md).

> **Upozornění:** osobní ukázkový projekt, ne oficiální produkt Rohlíku ani Anthropicu. Výživové hodnoty jsou odhady modelu. Plán i košík před objednáním zkontroluj, hlavně pokud máš alergie.

## Co potřebuješ

- [Claude Code](https://code.claude.com/docs) (vyžaduje placené předplatné Claude nebo API účet),
- účet na Rohlík.cz,
- git.

## Jak začít

1. Nainstaluj Claude Code, pokud ho nemáš. Na macOS a Linuxu takto, ostatní možnosti jsou v [dokumentaci](https://code.claude.com/docs):

   ```bash
   curl -fsSL https://claude.ai/install.sh | bash
   ```

2. Zkopíruj si projekt:

   ```bash
   git clone https://github.com/ovrabe/meal-planner.git
   ```

3. Spusť Claude Code v jeho složce:

   ```bash
   cd meal-planner && claude
   ```

4. Projdi úvodní dotazy. Vybírá se šipkami a potvrzuje Enterem.
   - Při prvním spuštění Claude Code si vybereš vzhled a přihlásíš se ke Claude.
   - Potvrď, že složce důvěřuješ.
   - U nalezeného serveru `rohlik` zvol **Use this MCP server** (MCP server připojuje Claude ke službě Rohlíku). Kurzor stojí na odmítnutí, takže samotný Enter nestačí.
5. Napiš `/mcp`, vyber `rohlik` a přihlas se svým účtem. Pokud tam vidíš i Rohlík připojený k tvému účtu Claude, vypni ho.
6. Uprav si projekt podle sebe (viz níže).
7. Napiš `/plan-week`. Jiný týden zadáš datem pondělí: `/plan-week 2027-01-04`.

## Uprav podle sebe

**Domácnost:** vytvoř soubor `CLAUDE.local.md`. Má přednost před vzorovými hodnotami a do gitu se nedostane.

```markdown
## DOMÁCNOST

- Vaří se pro 2 dospělé.
- Alergie a nesnášenlivosti: ořechy.
- Oblíbené kuchyně: italská a asijská.
- Nemáme rádi: houby.
```

**Spíž:** co máš doma a nechceš kupovat, zapiš do `pantry.md`. Bez něj se koupí i sůl a olej.

```bash
cp pantry.example.md pantry.md
```

**Výživa a rytmus týdne:** sekce VÝŽIVA a PLÁN v `CLAUDE.md`. Výchozí nastavení vaří na všední dny do krabiček (po + út, st + čt, pá) a o víkendu čerstvě.

## Co se stane po spuštění

- Claude se podívá do košíku. Když v něm něco je, zeptá se, co s tím.
- Vyhledá produkty a přidá je do tvého skutečného košíku.
- Uloží plán s recepty do `plans/YYYY-MM-DD-obedy.md`.
- Ty zkontroluješ košík na rohlik.cz a objednávku odešleš.

## Oprávnění

`.claude/settings.json` povoluje zápis do `plans/` a u každého nástroje serveru `rohlik` se ptá. Ptá se i v auto režimu. Volbou **No** akci zamítneš, například přidání do košíku, a plán si můžeš nechat uložit i bez nákupu.

Když tě potvrzování obtěžuje, nahraď v tom souboru blok `permissions` tímhle. Řádek `ask` musí zmizet, protože má přednost před `allow`.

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

Názvy nástrojů se můžou časem změnit, ověř je přes `/mcp`.

- Na nástroj, který v seznamu není, se Claude Code ve výchozím režimu zeptá. V auto a bypass režimu to neplatí.
- Pravidla platí jen pro server z `.mcp.json`. Rohlík připojený jako konektor nebo plugin má nástroje pod jiným názvem a pravidla se na něj nevztahují.

## Soubory

| Soubor | K čemu |
|---|---|
| `CLAUDE.md` | pravidla: chování, domácnost, výživa, plán, nákup, výstup |
| `.claude/commands/plan-week.md` | příkaz `/plan-week` |
| `.claude/settings.json` | oprávnění |
| `.mcp.json` | adresa MCP serveru Rohlíku |
| `pantry.example.md` | vzor spíže |
| `examples/ukazka-planu.md` | ukázka výstupu |

`CLAUDE.local.md`, `pantry.md` a `plans/` jsou osobní a `.gitignore` je vynechává.

## Licence

[MIT](LICENSE)
