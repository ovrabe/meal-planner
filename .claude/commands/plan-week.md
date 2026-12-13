---
description: Sestaví plán obědů na příští týden a naplní košík na Rohlíku
argument-hint: "[volitelně: datum pondělí ve tvaru YYYY-MM-DD]"
allowed-tools: Read, Write, Glob
---

Sestav plán obědů na příští týden podle pravidel v CLAUDE.md. Pokud je zadán argument ($ARGUMENTS), je to datum pondělí; jinak vezmi nejbližší následující pondělí.

Postup:

1. Zjisti dnešní datum a urči pondělí plánovaného týdne.
2. Přečti `pantry.md`. Když neexistuje, napiš to a pokračuj bez něj.
3. Zkontroluj, že existuje složka `plans/`, jinak ji vytvoř. Soubor pro tento týden ještě nesmí existovat. Pokud existuje, zastav se a zeptej se, jestli ho nahradit novým souborem s příponou `-v2`.
4. Navrhni jídla podle CLAUDE.md a rovnou ověř bílkoviny a výživu.
5. Přes nástroje Rohlíku vyhledej konkrétní produkty, ověř dostupnost a ceny a vlož je do košíku. Nejdřív zjisti, co v košíku už je. Pokud tam něco je, zeptej se, jestli to nechat, ne mazat.
6. Ulož plán do `plans/YYYY-MM-DD-obedy.md` ve formátu z části VÝSTUP.
7. V odpovědi napiš krátké shrnutí (jídla na týden, cena košíku, náhrady) a cestu k souboru. Připomeň, že objednávku je potřeba zkontrolovat a odeslat ručně na rohlik.cz.
