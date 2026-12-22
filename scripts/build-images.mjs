// Vykreslí obrázky pro README (assets/hero-time.png a assets/steps-receipt.png) z HTML přes headless Chrome.
// Použití: node scripts/build-images.mjs   (potřebuje Google Chrome a internet kvůli písmům)
import { writeFileSync, mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { execFileSync } from "node:child_process";

const CHROME = process.env.CHROME ?? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const outputFolder = process.argv[2] ?? "assets";

const css = `
@import url("https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@500;700;800&family=Space+Mono:wght@400;700&display=swap");
*{box-sizing:border-box;margin:0}
body{background:#e9e8e4;font-family:"Bricolage Grotesque",sans-serif;color:#12432f;width:1200px;overflow:hidden}
.mono{font-family:"Space Mono",monospace}
.pill{display:inline-block;border-radius:999px;padding:12px 20px;font-weight:700;font-size:20px;white-space:nowrap}
.receipt{background:#fff;box-shadow:0 30px 40px -24px rgba(18,67,47,.4)}
.dash{border-top:3px dashed #12432f}
.term{background:#12432f;color:#e9f0e7;font-family:"Space Mono",monospace;font-size:19px;padding:16px 20px}
.term b{color:#c8f169}
.dot{width:20px;height:20px;border-radius:50%;display:inline-block}
`;

const hero = `<style>${css}
body{height:760px;position:relative}
.l{position:absolute;left:72px}
h1{font-weight:800;font-size:76px;line-height:1.02;letter-spacing:-.03em}
.tag{display:inline-block;background:#c8361e;color:#fff;padding:0 22px 6px;transform:rotate(-1.2deg);margin-top:6px}
.r{position:absolute;left:652px;top:44px;width:470px;height:672px;transform:rotate(1.1deg);padding:28px 36px}
.row{display:flex;justify-content:space-between;align-items:center;margin:18px 0;font-family:"Space Mono",monospace;font-size:19px}
.row span:first-child{font-weight:700;display:flex;gap:14px;align-items:center;text-transform:uppercase}
</style>
<div class="l mono" style="top:50px;font-weight:700;font-size:26px;font-family:'Bricolage Grotesque'">meal-planner · Claude Code + MCP</div>
<div class="l" style="top:150px"><h1>Naplánuje AI.<br>Zaplatí<br><span class="tag">člověk.</span></h1></div>
<div class="l" style="top:430px;display:flex;align-items:center;gap:20px">
  <span style="font-size:56px;font-weight:800;color:#c8361e">~6 h</span><span style="font-size:40px">→</span>
  <span style="background:#ffd84a;color:#2a2200;font-size:56px;font-weight:800;padding:0 16px">20–30 min</span></div>
<div class="l" style="top:510px;font-size:22px;font-weight:500">můj týdenní čas na obědy a nákup (odhad)</div>
<div class="l" style="top:660px;display:flex;gap:8px">
  <span class="pill" style="background:#fff">1 zadání</span><span class="pill" style="background:#ffd84a;color:#2a2200">2 návrh</span>
  <span class="pill" style="background:#c8361e;color:#fff">3 schválení</span><span class="pill" style="background:#12432f;color:#fff">4 objednávka</span></div>
<div class="receipt r">
  <div style="text-align:center;font-weight:800;font-size:30px;margin:14px 0 22px;font-family:'Space Mono';letter-spacing:.02em">UKÁZKOVÝ TÝDEN</div>
  <div class="dash"></div>
  <div class="row"><span><i class="dot" style="background:#c8361e"></i>Po–Út</span><span>krůtí chilli</span></div>
  <div class="row"><span><i class="dot" style="background:#ee7d1f"></i>St–Čt</span><span>kuřecí tikka</span></div>
  <div class="row"><span><i class="dot" style="background:#9a6a24"></i>Pá</span><span>čočka na kyselo</span></div>
  <div class="row"><span><i class="dot" style="background:#4f9a48"></i>So</span><span>pečená treska</span></div>
  <div class="row"><span><i class="dot" style="background:#f48b72"></i>Ne</span><span>krevetové špagety</span></div>
  <div class="dash"></div>
  <div class="mono" style="font-weight:700;font-size:19px;margin:18px 0 12px;text-transform:uppercase">Než sáhne na košík</div>
  <div class="term">Přidat položky do košíku?<br><b>&gt; Ano</b> &nbsp;&nbsp;&nbsp; Ne</div>
  <div class="dash" style="margin-top:20px"></div>
  <div style="display:flex;justify-content:space-between;align-items:center">
    <div class="mono" style="font-size:16px;line-height:1.7;margin-top:10px"><b style="font-size:19px">POLOŽEK V KOŠÍKU</b><br>jeden skutečný běh<br>objednávku už jen potvrdíte</div>
    <div style="width:90px;height:90px;border-radius:50%;background:#ffd84a;color:#c8361e;font-weight:800;font-size:46px;display:flex;align-items:center;justify-content:center;margin-top:14px">38</div></div>
</div>`;

const steps = `<style>${css}
body{height:540px}
h2{position:absolute;left:72px;top:44px;font-weight:800;font-size:54px;letter-spacing:-.03em;display:flex;align-items:center;gap:16px}
.tag{background:#c8361e;color:#fff;padding:0 18px 4px;transform:rotate(-1.2deg);display:inline-block}
.card{position:absolute;top:146px;width:248px;height:360px;padding:28px 26px}
.n{width:58px;height:58px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:30px;margin-bottom:18px}
.card h3{font-size:34px;font-weight:800;letter-spacing:-.02em;margin-bottom:14px}
.card p{font-family:"Space Mono";font-size:16px;line-height:1.5;margin-top:14px;color:#2a2a2e}
.card .term{position:absolute;left:0;right:0;bottom:26px;font-size:18px}
</style>
<h2>Jak to funguje: čtyři kroky, <span class="tag">rozhodujete vy.</span></h2>
<div class="receipt card" style="left:68px;transform:rotate(-.4deg)"><div class="n" style="border:3px solid #12432f">1</div><h3>Zadání</h3><div class="dash"></div><p>Napište jeden příkaz.</p><div class="term"><b>/plan-week</b></div></div>
<div class="receipt card" style="left:344px;transform:rotate(.3deg)"><div class="n" style="background:#ffd84a;color:#2a2200">2</div><h3>Návrh</h3><div class="dash"></div><p>Jídla po dnech podle vašich pravidel. Zatím bez nákupu.</p></div>
<div class="receipt card" style="left:620px;transform:rotate(-.2deg)"><div class="n" style="background:#c8361e;color:#fff">3</div><h3>Schválení</h3><div class="dash"></div><p>Schválíte jídla, pak každý krok v Rohlíku.</p><div class="term"><b>&gt; Ano</b> &nbsp;&nbsp; Ne</div></div>
<div class="receipt card" style="left:896px;transform:rotate(.4deg)"><div class="n" style="background:#12432f;color:#fff">4</div><h3>Objednávka</h3><div class="dash"></div><p>Košík zkontrolujete a odešlete.</p></div>`;

const dir = mkdtempSync(join(tmpdir(), "meal-images-"));
for (const [name, html, height] of [["hero-time", hero, 760], ["steps-receipt", steps, 540]]) {
  const file = join(dir, name + ".html");
  writeFileSync(file, `<!doctype html><meta charset="utf-8">${html}`);
  execFileSync(CHROME, ["--headless=new", "--disable-gpu", "--hide-scrollbars", "--force-device-scale-factor=2",
    `--window-size=1200,${height}`, "--virtual-time-budget=8000", `--screenshot=${join(outputFolder, name + ".png")}`, `file://${file}`], { stdio: "ignore" });
  console.log(`Written ${join(outputFolder, name + ".png")}`);
}
