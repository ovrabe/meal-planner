# Týdenní plánovač obědů a nákupu na Rohlíku

Claude Code zde každý týden sestaví plán obědů, uloží recepty do souboru a naplní košík na Rohlíku přes MCP. Objednávku nikdy neodesílá, tu kontroluje a potvrzuje člověk.

Uprav si: DOMÁCNOST (v `CLAUDE.local.md`), VÝŽIVA a PLÁN. Pravidla chování chrání tvůj účet a košík, ta neměň.

## Pravidla chování

- Plán sestavuje příkaz `/plan-week`. Bez něj nic nenakupuj.
- Nikdy neodesílej, neplať ani nerušej objednávku. Košík jen plň.
- Nikdy nemaž ani nepřepisuj existující plány ve složce `plans/`. Každý týden vznikne nový soubor.
- Seznam zásob nevedeme. Do nákupu dávej všechny suroviny kromě základního koření, soli, oleje a cukru. Co může být doma a není základní, označ „zkontrolovat doma“.
- Když je produkt vyprodaný, najdi nejbližší náhradu a zapiš ji do seznamu náhrad.
- Pokud nástroje Rohlíku nejsou dostupné nebo vyžadují přihlášení, zastav se a řekni to. Plán ulož i tak, nákup nech na později.

## DOMÁCNOST

Vzorové hodnoty. Svoje zapiš do `CLAUDE.local.md` (je v .gitignore); mají přednost.

- Vaří se pro 4 osoby (2 dospělí, 2 děti).
- Rozpočet: rozumný, upřednostni poměr cena/kvalita.
- Alergie a nesnášenlivosti: žádné.
- Oblíbené kuchyně: česká v lehčí podobě, italská, mexická a indická.
- Nemáme rádi: velmi pálivá jídla.
- Kuchyně střídej, ať se jídla neopakují příliš často.

## VÝŽIVA

- Obědy mají být vyvážené.
- Dostatek bílkovin: cíl alespoň 30 g na porci. Zdroje střídej (drůbež, libové maso, vejce, luštěniny, tvaroh, tofu; o víkendu ryby a mořské plody).
- Sacharidy převážně komplexní: celozrnné pečivo a těstoviny, natural rýže, pohanka, bulgur, quinoa, brambory, luštěniny. Bílé těstoviny a rýže jen výjimečně.
- Méně tuků: libová masa, šetrné tepelné úpravy (dušení, pečení, vaření), smetanu a tučné sýry jen v malém množství.
- Minimum cukru a sladidel, včetně hotových omáček a dresinků.
- Každý oběd obsahuje zeleninu.

## PLÁN

- Plánuj obědy na pondělí až neděli.
- Vaření max. 45 minut na jedno jídlo.
- Suroviny recykluj napříč jídly, ať nic nezbyde (načatý jogurt, půlka zelí apod.).
- Zohledni trvanlivost: čerstvou zeleninu a maso dej na začátek týdne.

### Všední dny (meal prep)

- Jídlo 1 = pondělí + úterý, jídlo 2 = středa + čtvrtek, jídlo 3 = pátek (jednodušší, na jeden den).
- Po uvaření se jídlo rozdělí do krabiček a v práci se jen ohřeje v mikrovlnce.
- Vybírej jídla, která:
  - po 1–2 dnech v lednici chutnají stejně dobře nebo lépe (kari, dušená jídla, luštěniny, pečená zelenina, obilné misky),
  - se dobře ohřívají v mikrovlnce a nevysychají (dostatek omáčky nebo šťávy),
  - nejsou křupavá ani smažená, protože v mikrovlnce změknou.
- Ryby a mořské plody NIKDY v jídlech na všední dny.
- Čerstvé přílohy, které se nemají ohřívat (jogurtová omáčka, salát, bylinky), naplánuj do zvláštní malé krabičky.

### Víkend (sobota a neděle)

- Obědy vařené a jedené čerstvé, ne do krabiček.
- Tady zařaď ryby a mořské plody.
- Ryby a mořské plody kupuj mražené, ať vydrží do víkendu. V receptu uveď, kdy je dát rozmrazit (např. v pátek večer do lednice).

## NÁKUP NA ROHLÍKU

- Vybírej konkrétní produkty podle ceny za kg a velikosti balení, aby odpovídala potřebě. Upřednostni akce.
- U hotových produktů (omáčky, pečivo, jogurty, ajvar) kontroluj složení a vyhni se přidanému cukru.
- Všechno vlož do košíku. Objednávku neodesílej.

## VÝSTUP

- Ulož nový soubor `plans/YYYY-MM-DD-obedy.md` (datum pondělí daného týdne).
- Na začátku přehled týdne: den → jídlo, u každého jídla poznámka, na které dny je.
- Pak každý recept: suroviny s gramáží, postup v krocích, cena porce, kcal, bílkoviny, sacharidy a tuky na porci.
- U receptů na všední dny: jak jídlo rozdělit do krabiček (co do hlavní, co zvlášť), jak dlouho vydrží v lednici a jak dlouho ohřívat v mikrovlnce.
- U víkendových receptů s rybou: kdy ji vyndat z mrazáku.
- Na konci celková cena košíku a seznam náhrad.
- V odpovědi napiš jen krátké shrnutí a cestu k souboru.
