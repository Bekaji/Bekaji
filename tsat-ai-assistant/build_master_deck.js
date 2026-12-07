const pptxgen = require("pptxgenjs");

const INK = "15202B", SOFT = "4A5765", FAINT = "8795A3";
const TEAL = "0C7C8C", TEAL_D = "0A5B67", TEAL_DARK = "0B3A42";
const NAVY = "223A5E", AMBER = "D6872B", GREEN = "1C8A5B", CRIT = "A3271E";
const PAPER = "FFFFFF", MIST = "EEF3F8", LINE = "DCE4EC", TEALSOFT = "E1F0F1";
const AMBERSOFT = "FBEEDA", GREENSOFT = "E2F3EA", NAVYSOFT = "E6ECF4", CRITSOFT = "FBEBE9";
const FOOTER = "Alpha Tek Ltd  ×  Triceps Tech Ltd   ·   Proposal for TSAT Communications   ·   Confidential";

const pres = new pptxgen();
pres.defineLayout({ name: "W", width: 13.333, height: 7.5 });
pres.layout = "W";
pres.theme = { headFontFace: "Cambria", bodyFontFace: "Calibri" };
pres.author = "Alpha Tek Ltd & Triceps Tech Ltd — for TSAT Communications";
pres.company = "TSAT AI Assistant Master Proposal";

pres.defineSlideMaster({
  title: "CONTENT", background: { color: PAPER },
  objects: [
    { placeholder: { options: { name: "title", type: "title", x: 0.6, y: 0.42, w: 12.1, h: 0.85,
      color: INK, fontSize: 29, bold: true, align: "left", fontFace: "Cambria", valign: "middle" }, text: "" } },
    { text: { text: FOOTER, options: { x: 0.6, y: 7.04, w: 11.2, h: 0.3, fontSize: 9, color: FAINT, align: "left", fontFace: "Calibri" } } },
  ],
  slideNumber: { x: 12.75, y: 7.04, color: FAINT, fontSize: 9, fontFace: "Calibri" },
});
pres.defineSlideMaster({
  title: "DARK", background: { color: TEAL_DARK },
  objects: [
    { placeholder: { options: { name: "title", type: "title", x: 0.75, y: 2.4, w: 11.8, h: 2.0,
      color: "FFFFFF", fontSize: 38, bold: true, align: "left", fontFace: "Cambria", valign: "top" }, text: "" } },
    { placeholder: { options: { name: "body", type: "body", x: 0.8, y: 4.5, w: 11.6, h: 1.4,
      color: "BFE0E4", fontSize: 16, align: "left", fontFace: "Calibri", valign: "top" }, text: "" } },
  ],
});

function badge(s, x, y, d, fill, letter, lcolor) {
  s.addShape(pres.ShapeType.roundRect, { x, y, w: d, h: d, rectRadius: d * 0.28, fill: { color: fill }, line: { type: "none" } });
  s.addText(letter, { x, y, w: d, h: d, align: "center", valign: "middle", fontSize: d * 26, bold: true, color: lcolor || "FFFFFF", fontFace: "Cambria", margin: 0, isTextBox: true });
}
function card(s, x, y, w, h, fill) {
  s.addShape(pres.ShapeType.roundRect, { x, y, w, h, rectRadius: 0.1, fill: { color: fill || PAPER },
    line: { color: LINE, width: 1 }, shadow: { type: "outer", color: "9AA6B2", blur: 8, offset: 3, angle: 90, opacity: 0.28 } });
}
function tag(s, x, y, text, fg, bg) {
  const w = 0.22 + text.length * 0.082;
  s.addShape(pres.ShapeType.roundRect, { x, y, w, h: 0.32, rectRadius: 0.16, fill: { color: bg }, line: { type: "none" } });
  s.addText(text, { x, y, w, h: 0.32, align: "center", valign: "middle", fontSize: 10.5, bold: true, color: fg, fontFace: "Calibri", margin: 0, isTextBox: true });
  return w;
}
function th(t, a) { return { text: t, options: { bold: true, color: "FFFFFF", fill: { color: NAVY }, fontSize: 11.5, fontFace: "Calibri", align: a || "left", valign: "middle" } }; }
function td(t, a, i, c) { return { text: t, options: { color: c || INK, fill: { color: i % 2 ? MIST : "FFFFFF" }, fontSize: 11, fontFace: "Calibri", align: a || "left", valign: "middle" } }; }
function tsub(t, a) { return { text: t, options: { bold: true, color: "FFFFFF", fill: { color: TEAL }, fontSize: 11.5, fontFace: "Calibri", align: a || "left", valign: "middle" } }; }

let s;

// ===== 1. COVER =====
s = pres.addSlide({ masterName: "DARK" });
s.addShape(pres.ShapeType.roundRect, { x: 0.75, y: 0.7, w: 0.72, h: 0.72, rectRadius: 0.2, fill: { color: TEAL }, line: { type: "none" } });
s.addShape(pres.ShapeType.chevron, { x: 0.93, y: 0.9, w: 0.36, h: 0.32, fill: { color: "FFFFFF" }, line: { type: "none" }, rotate: 270 });
s.addText("TSAT COMMUNICATIONS LTD", { x: 1.62, y: 0.78, w: 9, h: 0.3, fontSize: 12, bold: true, color: "7FC3CE", charSpacing: 2, fontFace: "Calibri", isTextBox: true });
s.addText("A proposal by Alpha Tek Ltd & Triceps Tech Ltd  ·  December 2026", { x: 1.62, y: 1.08, w: 10, h: 0.3, fontSize: 11, color: "9FC9CF", fontFace: "Calibri", isTextBox: true });
s.addText("Selling the Sky Phone\n— the system & the strategy", { placeholder: "title" });
s.addText("An AI sales, social and reporting assistant for TSAT — plus a market strategy revised after in-depth research into why the Sky Phone isn't selling.", { placeholder: "body" });
const kc = [["$18,900", "all-in pilot · under ₦30M"], ["~2,760", "activations, year 1"], ["~₦81M", "recurring run-rate"]];
let kx = 0.8;
kc.forEach((k) => {
  s.addShape(pres.ShapeType.roundRect, { x: kx, y: 5.95, w: 3.7, h: 1.0, rectRadius: 0.12, fill: { color: "0F4A54" }, line: { color: "15707F", width: 1 } });
  s.addText(k[0], { x: kx + 0.25, y: 6.08, w: 3.3, h: 0.5, fontSize: 23, bold: true, color: "FFFFFF", fontFace: "Cambria", margin: 0, isTextBox: true });
  s.addText(k[1], { x: kx + 0.27, y: 6.56, w: 3.3, h: 0.35, fontSize: 11.5, color: "BFE0E4", fontFace: "Calibri", margin: 0, isTextBox: true });
  kx += 3.9;
});

// ===== 1B. WHAT THE RESEARCH FOUND (why this proposal changed) =====
s = pres.addSlide({ masterName: "CONTENT" });
s.addText("Why this proposal changed — what the research found", { placeholder: "title" });
s.addText("Since the first draft, in-depth market research (November–December 2026) uncovered new facts that reframe the whole plan. This proposal reflects those findings.", { x: 0.6, y: 1.32, w: 12.1, h: 0.5, fontSize: 15, color: SOFT, fontFace: "Calibri", isTextBox: true });
const finds = [
  ["Satellite is going mainstream — on normal phones", "Starlink Direct-to-Cell (via Airtel) and Thuraya's own Space42/Skylo Direct-to-Device both arrive in 2026, working on standard phones. The dedicated premium handset is being bypassed."],
  ["Price is the real blocker — not awareness", "The Sky Phone is ₦1–2M + ~$58/mo airtime, in a market where 80% of devices sold in Africa cost under $200."],
  ["A sub-$200 satellite phone is actually viable", "Not a dedicated voice phone, but an affordable NTN smartphone — and Thuraya's own Direct-to-Device already runs on standard Android today."],
  ["So the opportunity is the channel, not the handset", "Affordable device + recurring airtime subscriptions, with this AI app as the demand-and-retention engine."],
];
finds.forEach((f, i) => {
  const col = i % 2, row = Math.floor(i / 2);
  const w = 5.97, h = 1.6;
  const x = 0.6 + col * (w + 0.19), y = 2.0 + row * (h + 0.16);
  card(s, x, y, w, h);
  badge(s, x + 0.28, y + 0.3, 0.6, i < 2 ? AMBERSOFT : TEALSOFT, (i + 1).toString(), i < 2 ? AMBER : TEAL_D);
  s.addText(f[0], { x: x + 1.05, y: y + 0.26, w: w - 1.3, h: 0.55, fontSize: 14, bold: true, color: INK, fontFace: "Cambria", valign: "middle", margin: 0, isTextBox: true });
  s.addText(f[1], { x: x + 1.05, y: y + 0.82, w: w - 1.3, h: 0.7, fontSize: 11.5, color: SOFT, fontFace: "Calibri", valign: "top", margin: 0, isTextBox: true });
});
s.addShape(pres.ShapeType.roundRect, { x: 0.6, y: 5.5, w: 12.13, h: 0.88, rectRadius: 0.1, fill: { color: TEAL_DARK }, line: { type: "none" } });
s.addText([{ text: "The shift this forced:  ", options: { bold: true, color: "FFFFFF" } }, { text: "from selling one premium phone to selling an affordable device + recurring airtime — driven by the app. The rest of this deck follows from that.", options: { color: "DFF1F3" } }], { x: 0.95, y: 5.5, w: 11.4, h: 0.88, valign: "middle", align: "left", fontSize: 12.5, fontFace: "Calibri", margin: 0, isTextBox: true });
s.addText("Based on research, Nov–Dec 2026 · sources: NCC · DataReportal · Space42 / Skylo · Airtel / SpaceX · Thuraya listings.", { x: 0.6, y: 6.5, w: 12.1, h: 0.3, fontSize: 9.5, italic: true, color: FAINT, fontFace: "Calibri", isTextBox: true });

// ===== 2. OPPORTUNITY =====
s = pres.addSlide({ masterName: "CONTENT" });
s.addText("The opportunity: a connectivity gap only TSAT can fill", { placeholder: "title" });
s.addText("Across Abuja and Kano, premium phones can't reach a 5G signal — and no rival device bridges mobile and satellite the way the Sky Phone does.", { x: 0.6, y: 1.32, w: 12.1, h: 0.5, fontSize: 15, color: SOFT, fontFace: "Calibri", isTextBox: true });
const stats = [["70.9%", "5G coverage gap, Lagos", TEAL], ["65.6%", "5G coverage gap, Abuja", TEAL], ["~5M", "smartphone users (Kano+Abuja)", NAVY], ["99%", "WhatsApp penetration, Kano", GREEN]];
let sx = 0.6; const sw = 2.95;
stats.forEach((st) => {
  card(s, sx, 2.05, sw, 1.7);
  s.addText(st[0], { x: sx, y: 2.22, w: sw, h: 0.85, align: "center", valign: "middle", fontSize: 40, bold: true, color: st[2], fontFace: "Cambria", margin: 0, isTextBox: true });
  s.addText(st[1], { x: sx + 0.15, y: 3.05, w: sw - 0.3, h: 0.6, align: "center", valign: "top", fontSize: 12, color: SOFT, fontFace: "Calibri", margin: 0, isTextBox: true });
  sx += sw + 0.17;
});
card(s, 0.6, 4.1, 12.13, 2.35, MIST);
s.addText("Why the Sky Phone is unique", { x: 0.95, y: 4.35, w: 11, h: 0.4, fontSize: 18, bold: true, color: NAVY, fontFace: "Cambria", isTextBox: true });
const usps = [["5G/4G/3G/2G + Thuraya satellite", "Works across Africa, Europe, Asia & Australia — even with no mobile network."], ["Built for executives on the move", "A must-have for officials travelling to satellite-blind northern regions."], ["The only consistent option in the Sahel", "Kano's business community travels where ordinary phones go dark."]];
let ux = 0.95; const uw = 3.75;
usps.forEach((u) => {
  s.addText(u[0], { x: ux, y: 4.85, w: uw, h: 0.6, fontSize: 13, bold: true, color: INK, fontFace: "Calibri", valign: "top", margin: 0, isTextBox: true });
  s.addText(u[1], { x: ux, y: 5.45, w: uw, h: 0.85, fontSize: 11.5, color: SOFT, fontFace: "Calibri", valign: "top", margin: 0, isTextBox: true });
  ux += uw + 0.28;
});

// ===== 3. THE PROBLEM (why not selling) =====
s = pres.addSlide({ masterName: "CONTENT" });
s.addText("The problem: it's the product shape, not the marketing", { placeholder: "title" });
s.addText("The current Sky Phone is a ₦1–2M premium handset aimed at consumers — right as satellite becomes a standard feature on ordinary phones. These barriers are structural; no app can fix them.", { x: 0.6, y: 1.32, w: 12.1, h: 0.6, fontSize: 15, color: SOFT, fontFace: "Calibri", isTextBox: true });
const probs = [["Price", "₦1–2M handset + ~$58/mo airtime, where 80% of devices in Africa cost under $200."], ["Use-case mismatch", "Satellite is needed in remote areas; the buyers with money are in cities with 4G."], ["Competition, now", "Starlink Direct-to-Cell & Thuraya D2D put satellite on normal phones in 2026."], ["Regulation", "NCC type-approval and frequency licensing add cost and delay."]];
probs.forEach((p, i) => {
  const col = i % 2, row = Math.floor(i / 2);
  const w = 5.97, h = 2.0;
  const x = 0.6 + col * (w + 0.19), y = 2.15 + row * (h + 0.2);
  card(s, x, y, w, h, CRITSOFT);
  s.addText(p[0], { x: x + 0.3, y: y + 0.28, w: w - 0.6, h: 0.5, fontSize: 18, bold: true, color: CRIT, fontFace: "Cambria", margin: 0, isTextBox: true });
  s.addText(p[1], { x: x + 0.3, y: y + 0.9, w: w - 0.6, h: 0.95, fontSize: 13, color: SOFT, fontFace: "Calibri", valign: "top", margin: 0, isTextBox: true });
});

// ===== 4. THE PIVOT =====
s = pres.addSlide({ masterName: "CONTENT" });
s.addText("The strategy: affordable device + recurring airtime", { placeholder: "title" });
s.addText("A sub-$200 satellite voice phone isn't possible — but a sub-$200 satellite-enabled smartphone is, and it already runs on Thuraya's own satellite (Space42 + Skylo Direct-to-Device, tested on standard Android in 2026).", { x: 0.6, y: 1.32, w: 12.1, h: 0.6, fontSize: 14.5, color: SOFT, fontFace: "Calibri", isTextBox: true });
card(s, 0.6, 2.25, 5.97, 2.35, CRITSOFT);
s.addText("FROM — today", { x: 0.9, y: 2.45, w: 5.4, h: 0.35, fontSize: 12, bold: true, color: CRIT, charSpacing: 1, fontFace: "Calibri", isTextBox: true });
s.addText([{ text: "Expensive hardware, consumer-aimed\n", options: { bold: true, color: INK, fontSize: 15, fontFace: "Cambria" } }, { text: "A few high-margin ₦2M phones · one-off sales · tiny, shrinking market", options: { color: SOFT, fontSize: 12.5 } }], { x: 0.9, y: 2.9, w: 5.4, h: 1.5, valign: "top", align: "left", fontFace: "Calibri", margin: 0, isTextBox: true });
card(s, 6.76, 2.25, 5.97, 2.35, GREENSOFT);
s.addText("TO — the pivot", { x: 7.06, y: 2.45, w: 5.4, h: 0.35, fontSize: 12, bold: true, color: GREEN, charSpacing: 1, fontFace: "Calibri", isTextBox: true });
s.addText([{ text: "Affordable device + recurring airtime\n", options: { bold: true, color: INK, fontSize: 15, fontFace: "Cambria" } }, { text: "Many cheap devices · recurring subscriptions · mass market + B2B", options: { color: SOFT, fontSize: 12.5 } }], { x: 7.06, y: 2.9, w: 5.4, h: 1.5, valign: "top", align: "left", fontFace: "Calibri", margin: 0, isTextBox: true });
s.addText("The partner stack to assemble", { x: 0.6, y: 4.85, w: 12, h: 0.35, fontSize: 14, bold: true, color: NAVY, fontFace: "Cambria", isTextBox: true });
const partners = [["Space42 / Thuraya", "satellite (Thuraya-4)"], ["Skylo", "3GPP NTN platform"], ["MediaTek / Qualcomm", "satellite chipset"], ["Transsion / Tecno", "the device"], ["MNO + NCC", "clearance"]];
let pxx = 0.6; const pw = 2.37;
partners.forEach((p) => {
  card(s, pxx, 5.3, pw, 1.15, MIST);
  s.addText(p[0], { x: pxx + 0.12, y: 5.45, w: pw - 0.24, h: 0.55, fontSize: 12, bold: true, color: TEAL_D, fontFace: "Calibri", valign: "middle", align: "center", margin: 0, isTextBox: true });
  s.addText(p[1], { x: pxx + 0.12, y: 5.95, w: pw - 0.24, h: 0.4, fontSize: 10.5, color: SOFT, fontFace: "Calibri", align: "center", margin: 0, isTextBox: true });
  pxx += pw + 0.1;
});

// ===== 5. THE SOLUTION (3 jobs) =====
s = pres.addSlide({ masterName: "CONTENT" });
s.addText("The engine: one AI assistant, three jobs", { placeholder: "title" });
s.addText("A single system — owned by TSAT — that sells, runs social media, and reports. All three parts share one source of truth about products, leads, and results.", { x: 0.6, y: 1.32, w: 12.1, h: 0.5, fontSize: 15, color: SOFT, fontFace: "Calibri", isTextBox: true });
const agents = [["S", TEAL, TEALSOFT, "Sales Assistant", "Chats with customers on WhatsApp in Hausa & English, answers questions, qualifies buyers, and books demos — 24/7."], ["V", AMBER, AMBERSOFT, "Social & Visibility", "Plans, drafts and schedules posts on Facebook & Instagram at the best times, adopts safe trends, replies to DMs — every post human-approved."], ["E", GREEN, GREENSOFT, "Executive App", "A phone dashboard that writes a plain-English briefing each morning and answers questions from live sales data."]];
let ax = 0.6; const aw = 3.97;
agents.forEach((a) => {
  card(s, ax, 2.1, aw, 3.1);
  badge(s, ax + 0.35, 2.45, 0.8, a[2], a[0], a[1]);
  s.addText(a[3], { x: ax + 0.35, y: 3.4, w: aw - 0.7, h: 0.5, fontSize: 17, bold: true, color: INK, fontFace: "Cambria", margin: 0, isTextBox: true });
  s.addText(a[4], { x: ax + 0.35, y: 3.95, w: aw - 0.7, h: 1.25, fontSize: 12, color: SOFT, fontFace: "Calibri", valign: "top", margin: 0, isTextBox: true });
  ax += aw + 0.21;
});
s.addShape(pres.ShapeType.roundRect, { x: 0.6, y: 5.4, w: 12.13, h: 1.0, rectRadius: 0.1, fill: { color: NAVY }, line: { type: "none" } });
s.addText([{ text: "Shared data layer   ", options: { fontSize: 15, bold: true, color: "FFFFFF", fontFace: "Cambria" } }, { text: "CRM · product catalog · campaign results · sales pipeline — one source of truth all three assistants read and write.", options: { fontSize: 12.5, color: "CFE0EC" } }], { x: 0.95, y: 5.4, w: 11.4, h: 1.0, valign: "middle", align: "left", fontFace: "Calibri", margin: 0, isTextBox: true });

// ===== 6. HOW IT WORKS (Musa) =====
s = pres.addSlide({ masterName: "CONTENT" });
s.addText("How it works: one message becomes a sale", { placeholder: "title" });
s.addText("Follow Musa, a fleet owner in Kano, from a billboard to the CEO's morning report.", { x: 0.6, y: 1.32, w: 12.1, h: 0.4, fontSize: 15, color: SOFT, fontFace: "Calibri", isTextBox: true });
const steps = [["1", "Customer reaches out", "Musa texts the WhatsApp number from a billboard."], ["2", "Instant answer", "The assistant explains satellite coverage in Hausa, in seconds."], ["3", "Books a demo", "It spots a serious buyer, saves the lead, schedules a demo."], ["4", "Human closes", "A rep meets a warm, informed customer and seals the sale."], ["5", "Social keeps working", "Approved posts run on Facebook & Instagram, pulling in more buyers."], ["6", "Boss is briefed", "Next morning the CEO reads: leads, sales, region vs target."]];
steps.forEach((st, i) => {
  const col = i % 3, row = Math.floor(i / 3);
  const stw = 3.97, sth = 1.95;
  const x = 0.6 + col * (stw + 0.21), y = 2.0 + row * (sth + 0.25);
  card(s, x, y, stw, sth);
  badge(s, x + 0.3, y + 0.3, 0.6, TEAL, st[0], "FFFFFF");
  s.addText(st[1], { x: x + 1.05, y: y + 0.32, w: stw - 1.3, h: 0.55, fontSize: 14.5, bold: true, color: INK, fontFace: "Cambria", valign: "middle", margin: 0, isTextBox: true });
  s.addText(st[2], { x: x + 0.3, y: y + 1.0, w: stw - 0.6, h: 0.85, fontSize: 12, color: SOFT, fontFace: "Calibri", valign: "top", margin: 0, isTextBox: true });
});

// ===== 7. HOW IT CONNECTS =====
s = pres.addSlide({ masterName: "CONTENT" });
s.addText("How it connects to the website and your apps", { placeholder: "title" });
s.addText("Every channel talks to one secure TSAT Agent API — never to the AI directly. That keeps keys safe, answers consistent, and data private.", { x: 0.6, y: 1.32, w: 12.1, h: 0.5, fontSize: 15, color: SOFT, fontFace: "Calibri", isTextBox: true });
const surf = ["Website\nchat widget", "WhatsApp\nBusiness API", "Executive\napp", "Facebook &\nInstagram"];
let fx = 0.95; const fw = 2.7;
surf.forEach((t) => {
  card(s, fx, 2.1, fw, 0.95, MIST);
  s.addText(t, { x: fx, y: 2.1, w: fw, h: 0.95, align: "center", valign: "middle", fontSize: 12.5, bold: true, color: NAVY, fontFace: "Calibri", margin: 0, isTextBox: true });
  fx += fw + 0.18;
});
s.addText("▼     ▼     ▼     ▼", { x: 0.95, y: 3.12, w: 11.4, h: 0.3, align: "center", fontSize: 12, color: TEAL, fontFace: "Calibri", isTextBox: true });
s.addShape(pres.ShapeType.roundRect, { x: 0.95, y: 3.5, w: 11.43, h: 1.25, rectRadius: 0.1, fill: { color: TEAL }, line: { type: "none" } });
s.addText([{ text: "TSAT Agent API\n", options: { fontSize: 17, bold: true, color: "FFFFFF", fontFace: "Cambria" } }, { text: "Holds the AI key · runs the assistants · enforces login, NDPR consent & logging", options: { fontSize: 12.5, color: "DFF1F3" } }], { x: 1.2, y: 3.5, w: 11, h: 1.25, valign: "middle", align: "left", fontFace: "Calibri", margin: 0, isTextBox: true });
s.addText("▼            ▼", { x: 2.6, y: 4.82, w: 8, h: 0.3, align: "center", fontSize: 12, color: NAVY, fontFace: "Calibri", isTextBox: true });
card(s, 2.0, 5.2, 4.4, 1.1, NAVYSOFT);
s.addText([{ text: "Claude AI\n", options: { fontSize: 14, bold: true, color: NAVY, fontFace: "Cambria" } }, { text: "the reasoning engine", options: { fontSize: 11.5, color: SOFT } }], { x: 2.0, y: 5.2, w: 4.4, h: 1.1, align: "center", valign: "middle", margin: 0, isTextBox: true });
card(s, 6.9, 5.2, 4.4, 1.1, NAVYSOFT);
s.addText([{ text: "Data layer\n", options: { fontSize: 14, bold: true, color: NAVY, fontFace: "Cambria" } }, { text: "CRM · catalog · live KPIs", options: { fontSize: 11.5, color: SOFT } }], { x: 6.9, y: 5.2, w: 4.4, h: 1.1, align: "center", valign: "middle", margin: 0, isTextBox: true });

// ===== 8. SOCIAL MEDIA MANAGER =====
s = pres.addSlide({ masterName: "CONTENT" });
s.addText("A social media manager with a safety catch", { placeholder: "title" });
s.addText("Connects Facebook & Instagram, plans and drafts posts — but a human approves everything, and nothing risky ever gets through.", { x: 0.6, y: 1.32, w: 12.1, h: 0.5, fontSize: 15, color: SOFT, fontFace: "Calibri", isTextBox: true });
card(s, 0.6, 2.1, 6.0, 4.3);
s.addText("What it does", { x: 0.9, y: 2.35, w: 5.4, h: 0.45, fontSize: 17, bold: true, color: NAVY, fontFace: "Cambria", isTextBox: true });
const did = ["Connects Facebook & Instagram — analyses each handle", "Schedules posts at the best time for your audience", "Adopts only brand-safe trends (flagged words & images blocked)", "Auto-replies to DMs — directs people to call a human agent", "Feeds every DM enquiry into the CRM as a lead"];
s.addText(did.map((t) => ({ text: t, options: { bullet: { code: "2713", indent: 18 }, color: INK, breakLine: true, paraSpaceAfter: 14 } })), { x: 0.95, y: 2.95, w: 5.35, h: 3.3, fontSize: 13.5, color: INK, fontFace: "Calibri", valign: "top", margin: 0, isTextBox: true });
s.addShape(pres.ShapeType.roundRect, { x: 6.76, y: 2.1, w: 5.97, h: 2.05, rectRadius: 0.1, fill: { color: TEAL }, line: { type: "none" }, shadow: { type: "outer", color: "9AA6B2", blur: 8, offset: 3, angle: 90, opacity: 0.28 } });
s.addText("The 5-hour approval rule", { x: 7.06, y: 2.32, w: 5.4, h: 0.45, fontSize: 16, bold: true, color: "FFFFFF", fontFace: "Cambria", isTextBox: true });
s.addText("Every post goes to your Comms Manager first. It must be approved at least 5 hours before it is due — if it is not, it is automatically held and never posted. Nothing goes out without a human's yes.", { x: 7.06, y: 2.85, w: 5.4, h: 1.2, fontSize: 12.5, color: "EAF6F7", fontFace: "Calibri", valign: "top", margin: 0, isTextBox: true });
card(s, 6.76, 4.35, 5.97, 2.05, AMBERSOFT);
s.addText("Brand-safe by design", { x: 7.06, y: 4.57, w: 5.4, h: 0.45, fontSize: 16, bold: true, color: "9A5E12", fontFace: "Cambria", isTextBox: true });
s.addText("Trends with flagged words or unsafe images are filtered out automatically — before anyone even sees them. No political, religious, or controversial trends, ever.", { x: 7.06, y: 5.1, w: 5.4, h: 1.2, fontSize: 12.5, color: SOFT, fontFace: "Calibri", valign: "top", margin: 0, isTextBox: true });
s.addText("Optional add-on — not in the under-₦30M core pilot; adds ~$4,500. Can start in Phase 2 whenever TSAT is ready.", { x: 0.6, y: 6.55, w: 12.13, h: 0.35, align: "center", fontSize: 11, italic: true, color: FAINT, fontFace: "Calibri", isTextBox: true });

// ===== 9. WHAT THE APP DELIVERS IN THE PIVOT =====
s = pres.addSlide({ masterName: "CONTENT" });
s.addText("What the app really delivers in the pivot", { placeholder: "title" });
s.addText("With an affordable device, the \"sale\" becomes a cheap activation plus a recurring airtime subscription. So the app's real output is activations and subscribers, not premium units.", { x: 0.6, y: 1.32, w: 12.1, h: 0.6, fontSize: 14.5, color: SOFT, fontFace: "Calibri", isTextBox: true });
const outs = [["Leads", "Qualified demand each month, filtered by the AI"], ["Activations", "Device + Thuraya D2D SIM sign-ups — the unit of sale"], ["Subscribers", "The recurring airtime base — the real asset"], ["B2B pipeline", "Procurement / fleet / security deals — biggest tickets"]];
outs.forEach((o, i) => {
  const w = 2.95;
  const x = 0.6 + i * (w + 0.17);
  card(s, x, 2.2, w, 2.0);
  badge(s, x + 0.25, 2.45, 0.55, TEALSOFT, (i + 1).toString(), TEAL_D);
  s.addText(o[0], { x: x + 0.95, y: 2.47, w: w - 1.1, h: 0.5, fontSize: 15, bold: true, color: INK, fontFace: "Cambria", valign: "middle", margin: 0, isTextBox: true });
  s.addText(o[1], { x: x + 0.25, y: 3.15, w: w - 0.5, h: 0.95, fontSize: 12, color: SOFT, fontFace: "Calibri", valign: "top", margin: 0, isTextBox: true });
});
card(s, 0.6, 4.5, 5.97, 2.0, GREENSOFT);
s.addText("✓  The app delivers", { x: 0.9, y: 4.7, w: 5.4, h: 0.4, fontSize: 15, bold: true, color: GREEN, fontFace: "Cambria", isTextBox: true });
s.addText("Awareness · instant 24/7 response · qualification · activations · subscription sales & retention · B2B leads · live market data", { x: 0.9, y: 5.15, w: 5.4, h: 1.2, fontSize: 12.5, color: SOFT, fontFace: "Calibri", valign: "top", margin: 0, isTextBox: true });
card(s, 6.76, 4.5, 5.97, 2.0, MIST);
s.addText("→  TSAT & partners must deliver", { x: 7.06, y: 4.7, w: 5.4, h: 0.4, fontSize: 15, bold: true, color: NAVY, fontFace: "Cambria", isTextBox: true });
s.addText("The Thuraya D2D deal · affordable device supply · NCC approval · airtime & device pricing · inventory capital", { x: 7.06, y: 5.15, w: 5.4, h: 1.2, fontSize: 12.5, color: SOFT, fontFace: "Calibri", valign: "top", margin: 0, isTextBox: true });

// ===== 10. KPIs =====
s = pres.addSlide({ masterName: "CONTENT" });
s.addText("The return we'll hold ourselves to", { placeholder: "title" });
s.addText("Clear targets agreed up front, tracked live in the Executive App — so TSAT sees the return, not just the spend.", { x: 0.6, y: 1.32, w: 12.1, h: 0.5, fontSize: 15, color: SOFT, fontFace: "Calibri", isTextBox: true });
const kpis = [["< 60 sec", "Sales Assistant\nfirst-reply time", TEAL], ["70%+", "leads AI-qualified\nbefore handoff", TEAL], ["500 / 300", "leads target\nAbuja / Kano", NAVY], ["30%", "lead-to-sale\nconversion", GREEN], ["0", "unapproved posts\never published", GREEN], ["80%+", "execs using the\napp each week", AMBER]];
kpis.forEach((k, i) => {
  const col = i % 3, row = Math.floor(i / 3);
  const kw = 3.97, kh = 1.95;
  const x = 0.6 + col * (kw + 0.21), y = 2.15 + row * (kh + 0.25);
  card(s, x, y, kw, kh);
  s.addText(k[0], { x: x + 0.25, y: y + 0.3, w: kw - 0.5, h: 0.8, align: "left", fontSize: 34, bold: true, color: k[2], fontFace: "Cambria", margin: 0, isTextBox: true });
  s.addText(k[1], { x: x + 0.27, y: y + 1.12, w: kw - 0.5, h: 0.7, align: "left", fontSize: 13, color: SOFT, fontFace: "Calibri", valign: "top", margin: 0, isTextBox: true });
});

// ===== 11. SCOPE =====
s = pres.addSlide({ masterName: "CONTENT" });
s.addText("What the pilot includes", { placeholder: "title" });
s.addText("A focused core build — WhatsApp sales, the Visibility Assistant and the executive app, live in Abuja & Kano — kept under ₦30M. The Meta social manager and the device pivot are the next steps.", { x: 0.6, y: 1.32, w: 12.1, h: 0.5, fontSize: 13.5, color: SOFT, fontFace: "Calibri", isTextBox: true });
card(s, 0.6, 2.1, 5.97, 4.3);
s.addText([{ text: "✓  ", options: { color: GREEN, bold: true } }, { text: "Included in the pilot", options: { color: GREEN, bold: true } }], { x: 0.9, y: 2.35, w: 5.4, h: 0.45, fontSize: 17, fontFace: "Cambria", margin: 0, isTextBox: true });
const inc = ["WhatsApp Sales Assistant (Hausa & English)", "Executive App — daily briefings, KPIs, Q&A", "Visibility Assistant — content drafting & monitoring", "CRM + shared data layer · NDPR review", "Live pilot across Abuja & Kano"];
s.addText(inc.map((t) => ({ text: t, options: { bullet: { code: "2713", indent: 18 }, color: INK, breakLine: true, paraSpaceAfter: 9 } })), { x: 0.95, y: 2.95, w: 5.35, h: 3.3, fontSize: 13, color: INK, fontFace: "Calibri", valign: "top", margin: 0, isTextBox: true });
card(s, 6.76, 2.1, 5.97, 4.3, MIST);
s.addText([{ text: "→  ", options: { color: NAVY, bold: true } }, { text: "Next phase (separate budget)", options: { color: NAVY, bold: true } }], { x: 7.06, y: 2.35, w: 5.4, h: 0.45, fontSize: 17, fontFace: "Cambria", margin: 0, isTextBox: true });
const def = ["Meta social manager — FB & IG (optional, +$4,500)", "Scheduling, safe-trend filter & 5-hour approval gate", "LinkedIn & X social management", "Affordable-device + airtime rollout (the pivot)", "Expansion beyond the two pilot cities", "Year-2+ maintenance & retraining"];
s.addText(def.map((t) => ({ text: t, options: { bullet: { code: "2192", indent: 18 }, color: SOFT, breakLine: true, paraSpaceAfter: 11 } })), { x: 7.11, y: 2.95, w: 5.3, h: 3.3, fontSize: 13, color: SOFT, fontFace: "Calibri", valign: "top", margin: 0, isTextBox: true });

// ===== 12. TIMELINE =====
s = pres.addSlide({ masterName: "CONTENT" });
s.addText("Timeline: from kickoff to live pilot in ~16 weeks", { placeholder: "title" });
s.addText("Seven phases. Each ends with something you can see and sign off before the next begins.", { x: 0.6, y: 1.32, w: 12.1, h: 0.4, fontSize: 15, color: SOFT, fontFace: "Calibri", isTextBox: true });
const phases = [["Wk 1–2", "Discovery", "Lock scope, budget, CRM choice"], ["Wk 2–4", "Data foundation", "Stand up CRM + shared data layer"], ["Wk 4–7", "Sales Assistant", "WhatsApp agent live in pilot group"], ["Wk 6–10", "Social manager", "FB/IG scheduling + approval gate live"], ["Wk 8–12", "Executive App", "Execs using daily briefings"], ["Wk 12–14", "QA & security", "NDPR sign-off, all agents tested"], ["Wk 14–16", "Pilot launch", "Live in Abuja & Kano, KPIs tracked"]];
s.addShape(pres.ShapeType.line, { x: 1.0, y: 2.75, w: 11.3, h: 0, line: { color: LINE, width: 2 } });
let px = 0.72; const pw2 = 1.68;
phases.forEach((p, i) => {
  const cxx = px + pw2 / 2;
  s.addShape(pres.ShapeType.ellipse, { x: cxx - 0.14, y: 2.61, w: 0.28, h: 0.28, fill: { color: TEAL }, line: { color: "FFFFFF", width: 2 } });
  tag(s, cxx - 0.62, 2.1, p[0], TEAL_D, TEALSOFT);
  card(s, px, 3.25, pw2, 2.5);
  s.addText((i + 1).toString(), { x: px + 0.12, y: 3.38, w: pw2 - 0.24, h: 0.45, align: "left", fontSize: 19, bold: true, color: "C7D2DC", fontFace: "Cambria", margin: 0, isTextBox: true });
  s.addText(p[1], { x: px + 0.12, y: 3.82, w: pw2 - 0.24, h: 0.9, fontSize: 12, bold: true, color: INK, fontFace: "Calibri", valign: "top", margin: 0, isTextBox: true });
  s.addText(p[2], { x: px + 0.12, y: 4.68, w: pw2 - 0.24, h: 1.0, fontSize: 10.5, color: SOFT, fontFace: "Calibri", valign: "top", margin: 0, isTextBox: true });
  px += pw2 + 0.1;
});

// ===== 13. BUDGET AT A GLANCE =====
s = pres.addSlide({ masterName: "CONTENT" });
s.addText("The investment at a glance", { placeholder: "title" });
s.addText("A complete, all-in figure for the core pilot — under ₦30 million. The Meta social media manager is shown separately as an optional add-on.", { x: 0.6, y: 1.32, w: 12.1, h: 0.5, fontSize: 14.5, color: SOFT, fontFace: "Calibri", isTextBox: true });
const big = [["$12,800", "₦19.84M", "One-time build", TEAL], ["$1,600", "₦2.48M", "Year-1 running", NAVY], ["$4,500", "₦6.98M", "Professional & admin", AMBER], ["$18,900", "₦29.30M", "Grand total (all-in)", GREEN]];
let bx = 0.6; const bw = 2.95;
big.forEach((b, i) => {
  const emph = i === 3;
  card(s, bx, 2.1, bw, 2.2, emph ? GREENSOFT : PAPER);
  s.addText(b[0], { x: bx, y: 2.45, w: bw, h: 0.7, align: "center", fontSize: 31, bold: true, color: b[3], fontFace: "Cambria", margin: 0, isTextBox: true });
  s.addText(b[1], { x: bx, y: 3.15, w: bw, h: 0.4, align: "center", fontSize: 14, color: SOFT, fontFace: "Calibri", margin: 0, isTextBox: true });
  s.addText(b[2], { x: bx + 0.1, y: 3.62, w: bw - 0.2, h: 0.5, align: "center", fontSize: 12, color: emph ? GREEN : FAINT, bold: emph, fontFace: "Calibri", margin: 0, isTextBox: true });
  bx += bw + 0.17;
});
card(s, 0.6, 4.6, 12.13, 1.85, MIST);
s.addText("Planning assumptions", { x: 0.95, y: 4.8, w: 11, h: 0.4, fontSize: 15, bold: true, color: NAVY, fontFace: "Cambria", isTextBox: true });
const asmp = [["Blended build rate", "$25 / hour — experienced local developer. The single biggest lever on the total."], ["Exchange rate", "₦1,550 = $1 (2026). Figures move with the rate."], ["Meta social manager (optional)", "An optional add-on: +$4,000 build + $500/yr. Adding it takes the pilot to $23,400 (₦36.27M)."]];
let mx = 0.95; const mw = 3.75;
asmp.forEach((a) => {
  s.addText(a[0], { x: mx, y: 5.3, w: mw, h: 0.35, fontSize: 12.5, bold: true, color: INK, fontFace: "Calibri", margin: 0, isTextBox: true });
  s.addText(a[1], { x: mx, y: 5.65, w: mw, h: 0.7, fontSize: 11, color: SOFT, fontFace: "Calibri", valign: "top", margin: 0, isTextBox: true });
  mx += mw + 0.28;
});

// ===== 13B. CHOOSE YOUR SCOPE (two packages) =====
s = pres.addSlide({ masterName: "CONTENT" });
s.addText("Choose your scope — two packages", { placeholder: "title" });
s.addText("Both packages run the same core system. Pick the pilot that fits your budget and appetite; the other option can always be added later.", { x: 0.6, y: 1.32, w: 12.1, h: 0.5, fontSize: 14.5, color: SOFT, fontFace: "Calibri", isTextBox: true });

// Option A — Core Pilot (under N30M)
card(s, 0.6, 1.98, 5.97, 4.25);
s.addText("OPTION A · UNDER ₦30M", { x: 0.9, y: 2.18, w: 5.4, h: 0.3, fontSize: 11, bold: true, color: GREEN, charSpacing: 1, fontFace: "Calibri", isTextBox: true });
s.addText("Core Pilot", { x: 0.9, y: 2.48, w: 5.4, h: 0.5, fontSize: 20, bold: true, color: INK, fontFace: "Cambria", isTextBox: true });
s.addShape(pres.ShapeType.roundRect, { x: 0.9, y: 3.08, w: 5.37, h: 0.62, rectRadius: 0.1, fill: { color: GREENSOFT }, line: { type: "none" } });
s.addText([{ text: "$18,900", options: { bold: true, fontSize: 20, color: GREEN, fontFace: "Cambria" } }, { text: "    ·    ₦29.3M", options: { fontSize: 14, color: SOFT } }], { x: 1.1, y: 3.08, w: 5.0, h: 0.62, valign: "middle", align: "left", fontFace: "Calibri", margin: 0, isTextBox: true });
s.addText("Includes:", { x: 0.9, y: 3.88, w: 5.4, h: 0.3, fontSize: 12.5, bold: true, color: NAVY, fontFace: "Calibri", isTextBox: true });
const incA = ["WhatsApp Sales Assistant (EN / Hausa)", "Executive App — briefings, KPIs, Q&A", "Visibility Assistant (content + monitoring)", "CRM + shared data layer · NDPR review", "Live pilot across Abuja & Kano"];
s.addText(incA.map((t) => ({ text: t, options: { bullet: { code: "2713", indent: 16 }, color: INK, breakLine: true, paraSpaceAfter: 6 } })), { x: 0.95, y: 4.2, w: 5.3, h: 1.5, fontSize: 11.5, color: INK, fontFace: "Calibri", valign: "top", margin: 0, isTextBox: true });
s.addText("Best if: you want to launch lean and prove it first.", { x: 0.9, y: 5.78, w: 5.37, h: 0.35, fontSize: 11.5, italic: true, color: GREEN, fontFace: "Calibri", margin: 0, isTextBox: true });

// Option B — Core + Social Manager
card(s, 6.76, 1.98, 5.97, 4.25);
s.addText("OPTION B · FULL", { x: 7.06, y: 2.18, w: 5.4, h: 0.3, fontSize: 11, bold: true, color: AMBER, charSpacing: 1, fontFace: "Calibri", isTextBox: true });
s.addText("Core + Social Manager", { x: 7.06, y: 2.48, w: 5.4, h: 0.5, fontSize: 20, bold: true, color: INK, fontFace: "Cambria", isTextBox: true });
s.addShape(pres.ShapeType.roundRect, { x: 7.06, y: 3.08, w: 5.37, h: 0.62, rectRadius: 0.1, fill: { color: AMBERSOFT }, line: { type: "none" } });
s.addText([{ text: "$23,400", options: { bold: true, fontSize: 20, color: "9A5E12", fontFace: "Cambria" } }, { text: "    ·    ₦36.27M", options: { fontSize: 14, color: SOFT } }], { x: 7.26, y: 3.08, w: 5.0, h: 0.62, valign: "middle", align: "left", fontFace: "Calibri", margin: 0, isTextBox: true });
s.addText("Everything in Core, plus:", { x: 7.06, y: 3.88, w: 5.4, h: 0.3, fontSize: 12.5, bold: true, color: NAVY, fontFace: "Calibri", isTextBox: true });
const incB = ["Meta social manager (Facebook & Instagram)", "Scheduling + brand-safe trend filter", "5-hour human approval gate", "DM auto-replies → route to a human agent"];
s.addText(incB.map((t) => ({ text: t, options: { bullet: { code: "2713", indent: 16 }, color: INK, breakLine: true, paraSpaceAfter: 6 } })), { x: 7.11, y: 4.2, w: 5.3, h: 1.5, fontSize: 11.5, color: INK, fontFace: "Calibri", valign: "top", margin: 0, isTextBox: true });
s.addText("Best if: you want automated, safe social presence from day one.", { x: 7.06, y: 5.78, w: 5.37, h: 0.35, fontSize: 11.5, italic: true, color: "9A5E12", fontFace: "Calibri", margin: 0, isTextBox: true });

s.addText("Either way — LinkedIn & X social and the affordable-device + airtime pivot are later phases, budgeted separately.", { x: 0.6, y: 6.5, w: 12.13, h: 0.35, align: "center", fontSize: 11.5, italic: true, color: FAINT, fontFace: "Calibri", isTextBox: true });

// ===== 14. BUILD COST DETAIL =====
s = pres.addSlide({ masterName: "CONTENT" });
s.addText("Where the build budget goes", { placeholder: "title" });
s.addText("One-time development — 520 hours across seven work areas, $12,800 total. (The optional Meta social manager adds a further $4,000.)", { x: 0.6, y: 1.32, w: 12.1, h: 0.4, fontSize: 14, color: SOFT, fontFace: "Calibri", isTextBox: true });
const buildRows = [["Agent API backend", 120, 3000], ["Executive App (PWA)", 110, 2750], ["WhatsApp Sales Assistant", 90, 2250], ["Visibility Assistant", 70, 1750], ["QA, NDPR & deployment", 50, 1250], ["CRM setup + data layer", 40, 1000], ["Requirements & coordination", 40, 800]];
s.addChart(pres.ChartType.bar, [{ name: "Cost (USD)", labels: buildRows.map((r) => r[0]), values: buildRows.map((r) => r[2]) }], {
  x: 0.6, y: 1.95, w: 6.5, h: 4.55, barDir: "bar", chartColors: [TEAL],
  showTitle: false, showLegend: false, showValue: true, dataLabelPosition: "outEnd",
  dataLabelFormatCode: '"$"#,##0', dataLabelColor: INK, dataLabelFontFace: "+mn-lt", dataLabelFontSize: 9.5,
  catAxisLabelColor: INK, catAxisLabelFontFace: "+mn-lt", catAxisLabelFontSize: 10,
  valAxisHidden: true, valGridLine: { style: "none" }, catGridLine: { style: "none" }, valAxisMaxVal: 3600, barGapWidthPct: 40,
});
const bt = [[th("Work area"), th("Hrs", "center"), th("USD", "right")]];
buildRows.forEach((r, i) => bt.push([td(r[0], "left", i), td(r[1].toString(), "center", i), td("$" + r[2].toLocaleString(), "right", i)]));
bt.push([tsub("Build subtotal"), tsub("520", "center"), tsub("$12,800", "right")]);
s.addTable(bt, { x: 7.35, y: 2.1, w: 5.38, colW: [3.28, 0.7, 1.4], rowH: 0.4, border: { type: "solid", color: LINE, pt: 1 }, valign: "middle" });

// ===== 15. RUNNING + PROFESSIONAL + TOTAL =====
s = pres.addSlide({ masterName: "CONTENT" });
s.addText("Running costs, professional fees & the total", { placeholder: "title" });
s.addText("After the one-time build, modest recurring services keep it live; professional and administrative fees cover delivery, training and compliance.", { x: 0.6, y: 1.32, w: 12.1, h: 0.5, fontSize: 14.5, color: SOFT, fontFace: "Calibri", isTextBox: true });
const runRows = [["Claude AI usage (pilot scale)", 600, 930000], ["Hosting & infrastructure", 300, 465000], ["WhatsApp Business API / BSP", 300, 465000], ["CRM subscription (year 1)", 300, 465000], ["Domain, SSL & miscellaneous", 100, 155000]];
const rt = [[th("Year-1 running"), th("USD", "right"), th("Naira (₦)", "right")]];
runRows.forEach((r, i) => rt.push([td(r[0], "left", i), td("$" + r[1].toLocaleString(), "right", i), td("₦" + r[2].toLocaleString(), "right", i)]));
rt.push([tsub("Running subtotal"), tsub("$1,600", "right"), tsub("₦2,480,000", "right")]);
s.addTable(rt, { x: 0.6, y: 2.2, w: 5.9, colW: [3.3, 1.2, 1.4], rowH: 0.4, border: { type: "solid", color: LINE, pt: 1 }, valign: "middle" });
const proRows = [["Project management & professional services", 1800, 2790000], ["Market research & strategy findings", 1000, 1550000], ["Staff training & handover", 800, 1240000], ["Legal, NDPR compliance & documentation", 500, 775000], ["Administrative & contingency", 400, 620000]];
const pt = [[th("Professional & admin fees"), th("USD", "right"), th("Naira (₦)", "right")]];
proRows.forEach((r, i) => pt.push([td(r[0], "left", i), td("$" + r[1].toLocaleString(), "right", i), td("₦" + r[2].toLocaleString(), "right", i)]));
pt.push([tsub("Professional subtotal"), tsub("$4,500", "right"), tsub("₦6,975,000", "right")]);
s.addTable(pt, { x: 6.75, y: 2.2, w: 5.98, colW: [3.38, 1.2, 1.4], rowH: 0.4, border: { type: "solid", color: LINE, pt: 1 }, valign: "middle" });
s.addShape(pres.ShapeType.roundRect, { x: 0.6, y: 5.55, w: 12.13, h: 1.0, rectRadius: 0.1, fill: { color: TEAL_DARK }, line: { type: "none" } });
s.addText([{ text: "Grand total   ", options: { fontSize: 17, bold: true, color: "FFFFFF", fontFace: "Cambria" } }, { text: "$18,900", options: { fontSize: 24, bold: true, color: "FFFFFF", fontFace: "Cambria" } }, { text: "   ≈ ₦29,295,000", options: { fontSize: 14, color: "BFE0E4" } }], { x: 0.95, y: 5.55, w: 8.0, h: 1.0, valign: "middle", align: "left", fontFace: "Calibri", margin: 0, isTextBox: true });
s.addShape(pres.ShapeType.roundRect, { x: 8.7, y: 5.78, w: 3.8, h: 0.55, rectRadius: 0.1, fill: { color: "0F4A54" }, line: { type: "none" } });
s.addText([{ text: "+ Meta social manager → ", options: { color: "BFE0E4" } }, { text: "$23,400", options: { color: "FFFFFF", bold: true } }], { x: 8.7, y: 5.78, w: 3.8, h: 0.55, align: "center", valign: "middle", fontSize: 11.5, fontFace: "Calibri", margin: 0, isTextBox: true });

// ===== 16. THE SALES COUNT & PROFIT =====
s = pres.addSlide({ masterName: "CONTENT" });
s.addText("The real sales count & profit: two futures", { placeholder: "title" });
s.addText("Same app, same demand spend — the product is what changes. The pivot sells more and, crucially, builds recurring profit the premium phone never does.", { x: 0.6, y: 1.32, w: 12.1, h: 0.6, fontSize: 14.5, color: SOFT, fontFace: "Calibri", isTextBox: true });
const rows = [[th("Year 1"), th("No pivot (premium)", "right"), th("Pivot (device + airtime)", "right")]];
const data = [["Units / activations", "~1,054", "~2,760"], ["Active subscribers (year-end)", "minimal", "~2,257"], ["Yr-1 gross profit (illustrative)", "~₦105M", "~₦98M"], ["Recurring profit run-rate (M12)", "~₦0", "~₦32M / yr"], ["Nature of profit", "one-off, shrinking", "recurring, compounding"]];
data.forEach((r, i) => rows.push([td(r[0], "left", i), td(r[1], "right", i, SOFT), td(r[2], "right", i, GREEN)]));
s.addTable(rows, { x: 0.6, y: 2.15, w: 8.0, colW: [3.4, 2.3, 2.3], rowH: 0.5, border: { type: "solid", color: LINE, pt: 1 }, valign: "middle" });
s.addText("Illustrative: premium margin ~₦100k/unit (one-off); device ~₦30k/unit + airtime margin ~₦1,200/subscriber/mo.", { x: 0.6, y: 5.18, w: 8.0, h: 0.3, fontSize: 9.5, italic: true, color: FAINT, fontFace: "Calibri", isTextBox: true });
card(s, 8.85, 2.15, 3.88, 2.63, MIST);
s.addText("Pivot scenarios (activations)", { x: 9.1, y: 2.35, w: 3.4, h: 0.4, fontSize: 13.5, bold: true, color: NAVY, fontFace: "Cambria", isTextBox: true });
const sc = [["Conservative", "~1,700"], ["Base", "~2,760"], ["Stretch", "~4,000+"]];
let sy = 2.88;
sc.forEach((c) => {
  s.addText(c[0], { x: 9.1, y: sy, w: 2.2, h: 0.4, fontSize: 13, color: INK, fontFace: "Calibri", valign: "middle", margin: 0, isTextBox: true });
  s.addText(c[1], { x: 11.0, y: sy, w: 1.5, h: 0.4, fontSize: 14, bold: true, color: TEAL_D, align: "right", fontFace: "Cambria", valign: "middle", margin: 0, isTextBox: true });
  sy += 0.5;
});
s.addText("+ B2B wildcard: one security / oil / fleet contract (e.g. 500 units) can beat a quarter of consumer volume.", { x: 9.1, y: 4.3, w: 3.4, h: 0.5, fontSize: 10.5, italic: true, color: SOFT, fontFace: "Calibri", valign: "top", margin: 0, isTextBox: true });
s.addShape(pres.ShapeType.roundRect, { x: 0.6, y: 5.6, w: 12.13, h: 0.9, rectRadius: 0.1, fill: { color: TEAL_DARK }, line: { type: "none" } });
s.addText([{ text: "Why the pivot wins on profit:  ", options: { bold: true, color: "FFFFFF" } }, { text: "year-1 gross looks similar, but premium profit is one-off and the market is shrinking — the pivot's airtime profit recurs and compounds, so year 2 starts from a paying base, not zero.", options: { color: "DFF1F3" } }], { x: 0.95, y: 5.6, w: 11.4, h: 0.9, valign: "middle", align: "left", fontSize: 12, fontFace: "Calibri", margin: 0, isTextBox: true });

// ===== 16B. TWO PATHS FORWARD =====
s = pres.addSlide({ masterName: "CONTENT" });
s.addText("Two paths forward — and why we recommend one", { placeholder: "title" });
s.addText("The premium-phone plan was a sound starting assumption. The research simply showed the market has moved under it. Here are both paths, honestly.", { x: 0.6, y: 1.3, w: 12.1, h: 0.5, fontSize: 14, color: SOFT, fontFace: "Calibri", isTextBox: true });

// Path A (initial assumption)
card(s, 0.6, 1.95, 5.97, 4.05, CRITSOFT);
s.addText("PATH A — the initial plan", { x: 0.9, y: 2.15, w: 5.4, h: 0.3, fontSize: 11, bold: true, color: CRIT, charSpacing: 1, fontFace: "Calibri", isTextBox: true });
s.addText("Keep selling the premium phone", { x: 0.9, y: 2.45, w: 5.4, h: 0.4, fontSize: 16, bold: true, color: INK, fontFace: "Cambria", isTextBox: true });
s.addText("The plan: market and sell the ₦1–2M Sky Phone to consumers, with better marketing.", { x: 0.9, y: 2.9, w: 5.37, h: 0.55, fontSize: 11.5, color: SOFT, fontFace: "Calibri", valign: "top", margin: 0, isTextBox: true });
s.addText("Why, respectfully, it won't work:", { x: 0.9, y: 3.5, w: 5.37, h: 0.3, fontSize: 12, bold: true, color: CRIT, fontFace: "Calibri", isTextBox: true });
const whyNot = [
  "Price is the barrier, not the marketing — a ₦1–2M phone can't reach a market where most devices cost under $200.",
  "The people who need satellite (remote) and those who can pay (urban) rarely overlap.",
  "Satellite is becoming a built-in feature on normal phones in 2026 — the dedicated handset loses its reason to exist.",
];
s.addText(whyNot.map((t) => ({ text: t, options: { bullet: { code: "2022", indent: 16 }, color: SOFT, breakLine: true, paraSpaceAfter: 7 } })), { x: 0.95, y: 3.82, w: 5.3, h: 1.6, fontSize: 11, color: SOFT, fontFace: "Calibri", valign: "top", margin: 0, isTextBox: true });
s.addText("→  A shrinking run of one-off sales.", { x: 0.9, y: 5.55, w: 5.37, h: 0.35, fontSize: 12, bold: true, italic: true, color: CRIT, fontFace: "Calibri", margin: 0, isTextBox: true });

// Path B (recommended)
card(s, 6.76, 1.95, 5.97, 4.05, GREENSOFT);
s.addShape(pres.ShapeType.roundRect, { x: 10.95, y: 2.12, w: 1.6, h: 0.42, rectRadius: 0.21, fill: { color: GREEN }, line: { type: "none" } });
s.addText("RECOMMENDED", { x: 10.95, y: 2.12, w: 1.6, h: 0.42, align: "center", valign: "middle", fontSize: 10, bold: true, color: "FFFFFF", fontFace: "Calibri", margin: 0, isTextBox: true });
s.addText("PATH B — what the research points to", { x: 7.06, y: 2.15, w: 3.8, h: 0.3, fontSize: 11, bold: true, color: GREEN, charSpacing: 1, fontFace: "Calibri", isTextBox: true });
s.addText("Affordable device + recurring airtime", { x: 7.06, y: 2.45, w: 5.4, h: 0.4, fontSize: 16, bold: true, color: INK, fontFace: "Cambria", isTextBox: true });
s.addText("The plan: ride Thuraya's own Direct-to-Device; sell a cheap NTN phone + recurring airtime, with the app as the engine.", { x: 7.06, y: 2.9, w: 5.37, h: 0.55, fontSize: 11.5, color: SOFT, fontFace: "Calibri", valign: "top", margin: 0, isTextBox: true });
s.addText("How TSAT takes it:", { x: 7.06, y: 3.5, w: 5.37, h: 0.3, fontSize: 12, bold: true, color: GREEN, fontFace: "Calibri", isTextBox: true });
const howTo = [
  "Become the Thuraya D2D channel + airtime reseller first — lowest capital, recurring revenue.",
  "Co-brand an affordable NTN device once the app's live data proves demand.",
  "Target B2B / security first; the app drives demand, activation and retention.",
];
s.addText(howTo.map((t) => ({ text: t, options: { bullet: { code: "2713", indent: 16 }, color: SOFT, breakLine: true, paraSpaceAfter: 7 } })), { x: 7.11, y: 3.82, w: 5.3, h: 1.6, fontSize: 11, color: SOFT, fontFace: "Calibri", valign: "top", margin: 0, isTextBox: true });
s.addText("→  ~2,760 activations + a compounding ₦81M/yr recurring base.", { x: 7.06, y: 5.55, w: 5.37, h: 0.35, fontSize: 12, bold: true, italic: true, color: GREEN, fontFace: "Calibri", margin: 0, isTextBox: true });

// honest bottom line
s.addShape(pres.ShapeType.roundRect, { x: 0.6, y: 6.15, w: 12.13, h: 0.72, rectRadius: 0.1, fill: { color: TEAL_DARK }, line: { type: "none" } });
s.addText([{ text: "The honest bottom line:  ", options: { bold: true, color: "FFFFFF" } }, { text: "Path A isn't a failure of effort — it's a good product caught by a shifting market. Path B uses the same product family and the same app, pointed where the market is heading.", options: { color: "DFF1F3" } }], { x: 0.95, y: 6.15, w: 11.4, h: 0.72, valign: "middle", align: "left", fontSize: 11.5, fontFace: "Calibri", margin: 0, isTextBox: true });

// ===== 17. THE DECISION / CLOSE =====
s = pres.addSlide({ masterName: "DARK" });
s.addText("The decision", { x: 0.75, y: 0.85, w: 11.8, h: 1.0, fontSize: 38, bold: true, color: "FFFFFF", fontFace: "Cambria", isTextBox: true });
s.addText("Five moves — lowest-risk first — inside a closing 2026–2027 window.", { x: 0.8, y: 1.8, w: 11.6, h: 0.5, fontSize: 16, color: "BFE0E4", fontFace: "Calibri", isTextBox: true });
const ns = [["1", "Approve the budget", "$18,900 all-in pilot — under ₦30M (+$4,500 to add the Meta social manager)."], ["2", "Approve the pivot", "Affordable device + recurring airtime, B2B-first."], ["3", "Open Thuraya D2D", "Lowest-risk entry: reseller + airtime, little capital."], ["4", "Commission survey", "$4,500 — confirm willingness-to-pay & airtime price."], ["5", "Build within the window", "Before satellite-on-normal-phones commoditises."]];
let nx = 0.8; const nw = 2.35;
ns.forEach((n) => {
  s.addShape(pres.ShapeType.roundRect, { x: nx, y: 2.7, w: nw, h: 3.1, rectRadius: 0.1, fill: { color: "0F4A54" }, line: { color: "15707F", width: 1 } });
  badge(s, nx + 0.2, 2.95, 0.6, TEAL, n[0], "FFFFFF");
  s.addText(n[1], { x: nx + 0.2, y: 3.7, w: nw - 0.4, h: 0.85, fontSize: 14, bold: true, color: "FFFFFF", fontFace: "Cambria", valign: "top", margin: 0, isTextBox: true });
  s.addText(n[2], { x: nx + 0.2, y: 4.55, w: nw - 0.4, h: 1.1, fontSize: 11.5, color: "BFE0E4", fontFace: "Calibri", valign: "top", margin: 0, isTextBox: true });
  nx += nw + 0.13;
});
s.addText([{ text: "The app is the engine; the pivot is the vehicle.  ", options: { bold: true, color: "FFFFFF" } }, { text: "Neither works alone.", options: { color: "9FC9CF" } }], { x: 0.8, y: 6.15, w: 11.7, h: 0.4, fontSize: 15, align: "left", fontFace: "Calibri", isTextBox: true });
s.addText("A collaboration between Alpha Tek Ltd & Triceps Tech Ltd  ·  for TSAT Communications LTD  ·  bekaji007@gmail.com", { x: 0.8, y: 6.8, w: 11.9, h: 0.35, fontSize: 10.5, color: "6FA2A9", fontFace: "Calibri", isTextBox: true });

pres.writeFile({ fileName: "TSAT_Master_Proposal_Deck.pptx" }).then((f) => console.log("WROTE", f));
