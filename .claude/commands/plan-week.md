---
description: Sestaví plán obědů na příští týden a naplní košík na Rohlíku
argument-hint: "[volitelně: datum pondělí ve tvaru YYYY-MM-DD]"
---

Sestav plán obědů na příští týden podle pravidel v CLAUDE.md. Pokud je zadán argument ($ARGUMENTS), je to datum pondělí; jinak vezmi nejbližší následující pondělí.

Postup:

1. Zjisti dnešní datum a urči pondělí plánovaného týdne.
2. Pokud existují soubory `jidelnicek.local.md` (porce a výživová pravidla) a složka `recepty/` (oblíbené recepty), přečti je. Recepty používej přednostně. Když vaří víc lidí s různými porcemi, uveď u každého receptu celkové množství surovin a gramáž porce pro každou osobu zvlášť. Když tyto soubory neexistují, řiď se jen CLAUDE.md. Pokud existuje `preference.local.md`, přečti ho: jídla z části „Oblíbené“ nabízej častěji (jednou za pár týdnů a ne dva týdny po sobě, nejvýš dvě v týdnu), jídla z části „Nechutnalo / nenabízet“ ani jejich blízké varianty nenabízej nikdy.
3. Zkontroluj, že existuje složka `plans/`, jinak ji vytvoř. Soubor pro tento týden ještě nesmí existovat. Pokud existuje, zastav se a zeptej se, jestli ho nahradit novým souborem s příponou `-v2`.
4. Navrhni jídla podle CLAUDE.md jako stručný přehled po dnech: den → jídlo, kuchyně, hlavní suroviny a čas vaření, u jídel na víc dnů poznámku, na které dny jsou. Označ, které jídlo je s rybou a které bezmasé, pokud pravidla tyhle kategorie hlídají. **Tady se zastav a počkej na schválení.** Do schválení nepočítej suroviny, nehledej produkty na Rohlíku a nic nevkládej do košíku. Pokud uživatel jídla změní, uprav návrh a znovu ho nech schválit.
5. Po schválení rozepiš recepty, dopočítej potřebné suroviny a rovnou ověř bílkoviny a výživu.
6. Pokud pravidla určují další obchod, do kterého nástroje nemáš (např. Lidl), sepiš pro něj nákupní seznam zvlášť (surovina, množství, proč tam) a do Rohlíku ho nevkládej. Každou surovinu kupuj jen na jednom místě. Cenu uváděj jen za Rohlík.
7. Přes nástroje Rohlíku vyhledej konkrétní produkty pro zbytek, ověř dostupnost a ceny a vlož je do košíku. Nejdřív zjisti, co v košíku už je. Pokud tam něco je, zeptej se, jestli to nechat, ne mazat.
8. Ulož plán do `plans/YYYY-MM-DD-obedy.md` ve formátu z části VÝSTUP.
9. V odpovědi napiš krátké shrnutí (jídla na týden, cena košíku, náhrady, případně co koupit jinde) a cestu k souboru. Připomeň, že objednávku je potřeba zkontrolovat a odeslat ručně na rohlik.cz.
