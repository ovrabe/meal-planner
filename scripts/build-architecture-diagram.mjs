// Draws the architecture diagram for the README (assets/architecture-light.svg and
// -dark.svg). Drawn by hand instead of Mermaid, which cuts off labels and lays boxes
// out on its own; one script keeps both colour variants identical.
// After changing the project, edit the layout below and run:
//
//   node scripts/build-architecture-diagram.mjs
import { writeFileSync } from "node:fs";
import { join } from "node:path";

const outputFolder = process.argv[2] ?? "assets";

// Colours close to GitHub's own, so the picture sits naturally in its light and dark theme.
const themes = {
  light: {
    text: "#1f2328", muted: "#59636e", line: "#818b98",
    card: "#ffffff", cardStroke: "#d1d9e0", panel: "#f6f8fa", panelStroke: "#d1d9e0",
    accent: "#4f46e5", accentFill: "#eef2ff", accentStroke: "#c7d2fe",
    secret: "#7d4e00", secretFill: "#fff8c5", secretStroke: "#d4a72c",
    badge: "#4f46e5", badgeText: "#ffffff",
  },
  dark: {
    text: "#e6edf3", muted: "#9198a1", line: "#768390",
    card: "#151b23", cardStroke: "#3d444d", panel: "#0f141a", panelStroke: "#3d444d",
    accent: "#a5b4fc", accentFill: "#1e1b4b", accentStroke: "#4f46e5",
    secret: "#e3b341", secretFill: "#2e2311", secretStroke: "#9e6a03",
    badge: "#6366f1", badgeText: "#ffffff",
  },
};

const font = "-apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif";

// Simple line icons, 20 × 20, drawn at (x, y).
const icons = {
  browser: `<rect x="1" y="3" width="18" height="14" rx="2.5"/><path d="M1 7.5h18"/><circle cx="4.2" cy="5.25" r=".6" fill="currentColor" stroke="none"/><circle cx="6.4" cy="5.25" r=".6" fill="currentColor" stroke="none"/>`,
  page: `<path d="M5 1.5h7l4 4V18a.5.5 0 0 1-.5.5h-10.5A.5.5 0 0 1 4.5 18V2a.5.5 0 0 1 .5-.5z"/><path d="M12 1.5V5.5h4M7.5 10h5M7.5 13h5"/>`,
  functions: `<path d="M7 3.5C5 3.5 5 5 5 7s-1.5 3-2.5 3C3.5 10 5 11 5 13s0 3.5 2 3.5M13 3.5c2 0 2 1.5 2 3.5s1.5 3 2.5 3c-1 0-2.5 1-2.5 3s0 3.5-2 3.5"/>`,
  lock: `<rect x="3.5" y="8.5" width="13" height="10" rx="2"/><path d="M6.5 8.5V6a3.5 3.5 0 0 1 7 0v2.5M10 12.5v2"/>`,
  sparkle: `<path d="M10 1.5c.6 4.4 2.6 6.9 7.5 8.5-4.9 1.6-6.9 4.1-7.5 8.5-.6-4.4-2.6-6.9-7.5-8.5 4.9-1.6 6.9-4.1 7.5-8.5z"/>`,
  database: `<ellipse cx="10" cy="4.5" rx="7" ry="2.75"/><path d="M3 4.5v11c0 1.5 3.1 2.75 7 2.75s7-1.25 7-2.75v-11M3 10c0 1.5 3.1 2.75 7 2.75s7-1.25 7-2.75"/>`,
  type: `<path d="M3 17 8 3.5h1L14 17M4.6 12.5h7.8M14.5 17v-6.2a2.7 2.7 0 0 1 5 0V17"/>`,
};

function icon(name, x, y, color) {
  return `<g transform="translate(${x} ${y})" fill="none" stroke="${color}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" color="${color}">${icons[name]}</g>`;
}

function text(x, y, content, { size = 14, weight = 400, color, anchor = "start" }) {
  return `<text x="${x}" y="${y}" font-size="${size}" font-weight="${weight}" fill="${color}" text-anchor="${anchor}">${content}</text>`;
}

/** A card: icon, title and up to three lines of detail. */
function card(t, { x, y, width, height, iconName, title, lines, fill = t.card, stroke = t.cardStroke, titleColor = t.text, iconColor = t.accent, detailColor = t.muted }) {
  return [
    `<rect x="${x}" y="${y}" width="${width}" height="${height}" rx="12" fill="${fill}" stroke="${stroke}"/>`,
    icon(iconName, x + 18, y + 18, iconColor),
    text(x + 48, y + 33, title, { size: 15, weight: 600, color: titleColor }),
    ...lines.map((line, index) => text(x + 18, y + 62 + index * 20, line, { size: 13, color: detailColor })),
  ].join("\n");
}

const mono = "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace";

/** A numbered arrow along a path; the head points right, left or down. */
function arrow(t, { path, tip, direction, badge, step, label, labelAt, anchor = "middle" }) {
  const [x, y] = tip;
  const head = {
    right: `M${x - 8} ${y - 4.5}L${x} ${y}L${x - 8} ${y + 4.5}z`,
    left: `M${x + 8} ${y - 4.5}L${x} ${y}L${x + 8} ${y + 4.5}z`,
    down: `M${x - 4.5} ${y - 8}L${x} ${y}L${x + 4.5} ${y - 8}z`,
  }[direction];
  return [
    `<path d="${path}" stroke="${t.line}" stroke-width="1.5" fill="none"/>`,
    `<path d="${head}" fill="${t.line}"/>`,
    `<circle cx="${badge[0]}" cy="${badge[1]}" r="10" fill="${t.badge}"/>`,
    text(badge[0], badge[1] + 4.5, String(step), { size: 12, weight: 700, color: t.badgeText, anchor: "middle" }),
    ...label.map((line, index) => text(labelAt[0], labelAt[1] + index * 16, line, { size: 12.5, color: t.muted, anchor })),
  ].join("\n");
}

function chip(t, x, y, width, name) {
  return `<rect x="${x}" y="${y}" width="${width}" height="32" rx="8" fill="${t.accentFill}" stroke="${t.accentStroke}"/>
<text x="${x + width / 2}" y="${y + 20.5}" font-size="13" font-family="${mono}" fill="${t.accent}" text-anchor="middle">${name}</text>`;
}

/** A card frame with icon and title, for cards that hold chips. */
function frame(t, { x, y, width, height, iconName, title, note }) {
  return [
    `<rect x="${x}" y="${y}" width="${width}" height="${height}" rx="12" fill="${t.card}" stroke="${t.cardStroke}"/>`,
    icon(iconName, x + 18, y + 18, t.accent),
    text(x + 48, y + 33, title, { size: 15, weight: 600, color: t.text }),
    text(x + width - 18, y + 33, note, { size: 12.5, color: t.muted, anchor: "end" }),
  ].join("\n");
}

function diagram(t) {
  const parts = [
    card(t, { x: 40, y: 110, width: 220, height: 150, iconName: "browser", title: "You", lines: ["Terminal with", "Claude Code.", "Approve or reject."] }),

    `<rect x="370" y="30" width="460" height="560" rx="16" fill="${t.panel}" stroke="${t.panelStroke}"/>`,
    text(392, 62, "Claude Code", { size: 16, weight: 700, color: t.text }),
    text(495, 62, "· agent on your computer", { size: 13, color: t.muted }),

    frame(t, { x: 392, y: 84, width: 416, height: 160, iconName: "page", title: "Context", note: "read at start" }),
    chip(t, 410, 134, 186, "CLAUDE.md"),
    chip(t, 604, 134, 186, "plan-week.md"),
    chip(t, 410, 174, 186, "CLAUDE.local.md"),
    chip(t, 604, 174, 186, "pantry.md"),
    text(410, 230, "CLAUDE.local.md and pantry.md are private (gitignored)", { size: 12.5, color: t.muted }),

    card(t, { x: 392, y: 262, width: 416, height: 160, iconName: "type", title: "CLAUDE.md", lines: [
      "Behaviour: never submit, pay or cancel an order", "Household: people, tastes, allergies", "Nutrition and weekly plan: protein, meal prep",
      "Shopping: price per kg, ingredients, deals", "Output: format of the saved plan"] }),

    card(t, {
      x: 392, y: 440, width: 416, height: 128, iconName: "lock", title: "Permissions · .claude/settings.json",
      lines: ["ask: every Rohlík tool call (mcp__rohlik)", "allow: writing to plans/ (Edit(plans/**))", "Enforced by Claude Code, not by the model"],
      fill: t.secretFill, stroke: t.secretStroke, titleColor: t.secret, iconColor: t.secret, detailColor: t.secret,
    }),

    frame(t, { x: 930, y: 84, width: 240, height: 216, iconName: "sparkle", title: "Rohlík MCP", note: "HTTP" }),
    text(948, 140, "mcp.rohlik.cz/mcp", { size: 13, color: t.muted }),
    chip(t, 948, 156, 204, "batch_search_products"),
    chip(t, 948, 196, 204, "get_cart"),
    chip(t, 948, 236, 204, "add_items_to_cart"),
    text(948, 289, "address set in .mcp.json", { size: 12.5, color: t.muted }),

    card(t, { x: 930, y: 346, width: 240, height: 92, iconName: "database", title: "Rohlík.cz cart", lines: ["Waits for your review"] }),
    card(t, { x: 930, y: 470, width: 240, height: 98, iconName: "page", title: "plans/", lines: ["Weekly plan, recipes,", "nutrition (gitignored)"] }),

    arrow(t, { path: "M260 150H384", tip: [392, 150], direction: "right", badge: [315, 150], step: 1, label: ["/plan-week"], labelAt: [315, 130] }),
    arrow(t, { path: "M808 180H922", tip: [930, 180], direction: "right", badge: [880, 180], step: 2, label: ["search,", "cart"], labelAt: [880, 144] }),
    arrow(t, { path: "M392 232H268", tip: [260, 232], direction: "left", badge: [315, 232], step: 3, label: ["asks before", "each call"], labelAt: [315, 256] }),
    arrow(t, { path: "M1050 300V338", tip: [1050, 346], direction: "down", badge: [1050, 322], step: 4, label: ["adds items"], labelAt: [1068, 327], anchor: "start" }),
    arrow(t, { path: "M808 520H922", tip: [930, 520], direction: "right", badge: [880, 520], step: 5, label: ["writes"], labelAt: [880, 500] }),
    arrow(t, { path: "M150 260V616H1190V392H1178", tip: [1170, 392], direction: "left", badge: [600, 616], step: 6, label: ["you review the cart and submit the order"], labelAt: [600, 642] }),
  ];

  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="660" viewBox="0 0 1200 660" font-family="${font}" role="img" aria-label="Architecture: you run /plan-week in Claude Code; the agent reads its context files, asks before each Rohlik call, searches products and fills the cart over MCP, saves the plan; you review the cart and submit the order">
${parts.join("\n")}
</svg>
`;
}

for (const [name, theme] of Object.entries(themes)) {
  const path = join(outputFolder, `architecture-${name}.svg`);
  writeFileSync(path, diagram(theme));
  console.log(`Written ${path}`);
}
