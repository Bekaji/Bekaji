const pptxgen = require("pptxgenjs");

const INK = "15202B", SOFT = "4A5765", FAINT = "8795A3";
const TEAL = "0C7C8C", TEAL_D = "0A5B67", TEAL_DARK = "0B3A42";
const NAVY = "223A5E", AMBER = "D6872B", GREEN = "1C8A5B", CRIT = "A3271E";
const PAPER = "FFFFFF", MIST = "EEF3F8", LINE = "DCE4EC", TEALSOFT = "E1F0F1";
const AMBERSOFT = "FBEEDA", GREENSOFT = "E2F3EA", NAVYSOFT = "E6ECF4", CRITSOFT = "FBEBE9";

const pres = new pptxgen();
pres.defineLayout({ name: "W", width: 13.333, height: 7.5 });
pres.layout = "W";
pres.theme = { headFontFace: "Cambria", bodyFontFace: "Calibri" };
pres.author = "TSAT Communications — Executive Strategy";
pres.company = "TSAT Executive Brief";

pres.defineSlideMaster({
  title: "CONTENT", background: { color: PAPER },
  objects: [
    { placeholder: { options: { name: "title", type: "title", x: 0.6, y: 0.42, w: 12.1, h: 0.85,
      color: INK, fontSize: 30, bold: true, align: "left", fontFace: "Cambria", valign: "middle" }, text: "" } },
    { text: { text: "TSAT Communications  ·  Executive Strategy Brief  ·  Confidential", options: {
      x: 0.6, y: 7.04, w: 10, h: 0.3, fontSize: 9, color: FAINT, align: "left", fontFace: "Calibri" } } },
  ],
  slideNumber: { x: 12.55, y: 7.04, color: FAINT, fontSize: 9, fontFace: "Calibri" },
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
function th(t, a) { return { text: t, options: { bold: true, color: "FFFFFF", fill: { color: NAVY }, fontSize: 12, fontFace: "Calibri", align: a || "left", valign: "middle" } }; }
function td(t, a, i, c) { return { text: t, options: { color: c || INK, fill: { color: i % 2 ? MIST : "FFFFFF" }, fontSize: 12, fontFace: "Calibri", align: a || "left", valign: "middle" } }; }

// ============== 1. COVER ==============
let s = pres.addSlide({ masterName: "DARK" });
s.addShape(pres.ShapeType.roundRect, { x: 0.75, y: 0.7, w: 0.72, h: 0.72, rectRadius: 0.2, fill: { color: TEAL }, line: { type: "none" } });
s.addShape(pres.ShapeType.chevron, { x: 0.93, y: 0.9, w: 0.36, h: 0.32, fill: { color: "FFFFFF" }, line: { type: "none" }, rotate: 270 });
s.addText("TSAT COMMUNICATIONS LTD", { x: 1.62, y: 0.82, w: 9, h: 0.3, fontSize: 12, bold: true, color: "7FC3CE", charSpacing: 2, fontFace: "Calibri", isTextBox: true });
s.addText("Executive Strategy Brief  ·  December 2026", { x: 1.62, y: 1.12, w: 9, h: 0.3, fontSize: 11, color: "9FC9CF", fontFace: "Calibri", isTextBox: true });
s.addText("Satellite for everyone,\nnot a phone for the few", { placeholder: "title" });
s.addText("Why the Sky Phone isn't selling, the pivot that fixes it, and what the AI app really delivers in sales.", { placeholder: "body" });
const kc = [["~2,760", "device activations, year 1"], ["~2,257", "recurring subscribers"], ["₦81M", "airtime run-rate by M12"]];
let kx = 0.8;
kc.forEach((k) => {
  s.addShape(pres.ShapeType.roundRect, { x: kx, y: 5.95, w: 3.7, h: 1.0, rectRadius: 0.12, fill: { color: "0F4A54" }, line: { color: "15707F", width: 1 } });
  s.addText(k[0], { x: kx + 0.25, y: 6.08, w: 3.3, h: 0.5, fontSize: 24, bold: true, color: "FFFFFF", fontFace: "Cambria", margin: 0, isTextBox: true });
  s.addText(k[1], { x: kx + 0.27, y: 6.56, w: 3.3, h: 0.35, fontSize: 11.5, color: "BFE0E4", fontFace: "Calibri", margin: 0, isTextBox: true });
  kx += 3.9;
});

// ============== 2. THE PROBLEM ==============
s = pres.addSlide({ masterName: "CONTENT" });
s.addText("The problem: it's the product shape, not the marketing", { placeholder: "title" });
s.addText("The Sky Phone is a ₦1–2M premium satellite handset aimed at consumers — right as satellite becomes a standard feature on ordinary phones. These barriers are structural; no app can fix them.", { x: 0.6, y: 1.32, w: 12.1, h: 0.6, fontSize: 15, color: SOFT, fontFace: "Calibri", isTextBox: true });
const probs = [
  ["Price", "₦1–2M handset + ~$58/mo airtime, where 80% of devices in Africa cost under $200."],
  ["Use-case mismatch", "Satellite is needed in remote areas; the buyers with money are in cities with 4G."],
  ["Competition, now", "Starlink Direct-to-Cell & Thuraya D2D put satellite on normal phones in 2026."],
  ["Regulation", "NCC type-approval and frequency licensing add cost and delay."],
];
probs.forEach((p, i) => {
  const col = i % 2, row = Math.floor(i / 2);
  const w = 5.97, h = 2.0;
  const x = 0.6 + col * (w + 0.19), y = 2.15 + row * (h + 0.2);
  card(s, x, y, w, h, CRITSOFT);
  s.addText(p[0], { x: x + 0.3, y: y + 0.28, w: w - 0.6, h: 0.5, fontSize: 18, bold: true, color: CRIT, fontFace: "Cambria", margin: 0, isTextBox: true });
  s.addText(p[1], { x: x + 0.3, y: y + 0.9, w: w - 0.6, h: 0.95, fontSize: 13, color: SOFT, fontFace: "Calibri", valign: "top", margin: 0, isTextBox: true });
});

// ============== 3. THE PIVOT ==============
s = pres.addSlide({ masterName: "CONTENT" });
s.addText("The pivot: affordable device + recurring airtime", { placeholder: "title" });
s.addText("A sub-$200 satellite voice phone isn't possible — but a sub-$200 satellite-enabled smartphone is, and it already runs on Thuraya's own satellite (Space42 + Skylo Direct-to-Device, tested on standard Android in 2026).", { x: 0.6, y: 1.32, w: 12.1, h: 0.6, fontSize: 14.5, color: SOFT, fontFace: "Calibri", isTextBox: true });
// before/after
card(s, 0.6, 2.25, 5.97, 2.35, CRITSOFT);
s.addText("FROM — today", { x: 0.9, y: 2.45, w: 5.4, h: 0.35, fontSize: 12, bold: true, color: CRIT, charSpacing: 1, fontFace: "Calibri", isTextBox: true });
s.addText([
  { text: "Expensive hardware, consumer-aimed\n", options: { bold: true, color: INK, fontSize: 15, fontFace: "Cambria" } },
  { text: "A few high-margin ₦2M phones · one-off sales · tiny, shrinking market", options: { color: SOFT, fontSize: 12.5 } },
], { x: 0.9, y: 2.9, w: 5.4, h: 1.5, valign: "top", align: "left", fontFace: "Calibri", margin: 0, isTextBox: true });
card(s, 6.76, 2.25, 5.97, 2.35, GREENSOFT);
s.addText("TO — the pivot", { x: 7.06, y: 2.45, w: 5.4, h: 0.35, fontSize: 12, bold: true, color: GREEN, charSpacing: 1, fontFace: "Calibri", isTextBox: true });
s.addText([
  { text: "Affordable device + recurring airtime\n", options: { bold: true, color: INK, fontSize: 15, fontFace: "Cambria" } },
  { text: "Many cheap devices · recurring subscriptions · mass market + B2B", options: { color: SOFT, fontSize: 12.5 } },
], { x: 7.06, y: 2.9, w: 5.4, h: 1.5, valign: "top", align: "left", fontFace: "Calibri", margin: 0, isTextBox: true });
// partners strip
s.addText("The partner stack to assemble", { x: 0.6, y: 4.85, w: 12, h: 0.35, fontSize: 14, bold: true, color: NAVY, fontFace: "Cambria", isTextBox: true });
const partners = [["Space42 / Thuraya", "satellite (Thuraya-4)"], ["Skylo", "3GPP NTN platform"], ["MediaTek / Qualcomm", "satellite chipset"], ["Transsion / Tecno", "the device"], ["MNO + NCC", "clearance"]];
let pxx = 0.6;
const pw = 2.37;
partners.forEach((p) => {
  card(s, pxx, 5.3, pw, 1.15, MIST);
  s.addText(p[0], { x: pxx + 0.12, y: 5.45, w: pw - 0.24, h: 0.55, fontSize: 12, bold: true, color: TEAL_D, fontFace: "Calibri", valign: "middle", align: "center", margin: 0, isTextBox: true });
  s.addText(p[1], { x: pxx + 0.12, y: 5.95, w: pw - 0.24, h: 0.4, fontSize: 10.5, color: SOFT, fontFace: "Calibri", align: "center", margin: 0, isTextBox: true });
  pxx += pw + 0.1;
});

// ============== 4. WHAT THE APP REALLY PRODUCES ==============
s = pres.addSlide({ masterName: "CONTENT" });
s.addText("What the app really delivers in the pivot", { placeholder: "title" });
s.addText("The \"sale\" changes: it's no longer a ₦2M phone — it's a cheap device activation plus a recurring airtime subscription. So the app's real output is activations and subscribers, not premium units.", { x: 0.6, y: 1.32, w: 12.1, h: 0.6, fontSize: 14.5, color: SOFT, fontFace: "Calibri", isTextBox: true });
const outs = [
  ["Leads", "Qualified demand each month, filtered by the AI"],
  ["Activations", "Device + Thuraya D2D SIM sign-ups — the unit of sale"],
  ["Subscribers", "The recurring airtime base — the real asset"],
  ["B2B pipeline", "Procurement / fleet / security deals — biggest tickets"],
];
outs.forEach((o, i) => {
  const w = 2.95;
  const x = 0.6 + i * (w + 0.17);
  card(s, x, 2.2, w, 2.0);
  badge(s, x + 0.25, 2.45, 0.55, TEALSOFT, (i + 1).toString(), TEAL_D);
  s.addText(o[0], { x: x + 0.95, y: 2.47, w: w - 1.1, h: 0.5, fontSize: 15, bold: true, color: INK, fontFace: "Cambria", valign: "middle", margin: 0, isTextBox: true });
  s.addText(o[1], { x: x + 0.25, y: 3.15, w: w - 0.5, h: 0.95, fontSize: 12, color: SOFT, fontFace: "Calibri", valign: "top", margin: 0, isTextBox: true });
});
// inside vs outside
card(s, 0.6, 4.5, 5.97, 2.0, GREENSOFT);
s.addText("✓  The app delivers", { x: 0.9, y: 4.7, w: 5.4, h: 0.4, fontSize: 15, bold: true, color: GREEN, fontFace: "Cambria", isTextBox: true });
s.addText("Awareness · instant 24/7 response · qualification · activations · subscription sales & retention · B2B leads · live market data", { x: 0.9, y: 5.15, w: 5.4, h: 1.2, fontSize: 12.5, color: SOFT, fontFace: "Calibri", valign: "top", margin: 0, isTextBox: true });
card(s, 6.76, 4.5, 5.97, 2.0, MIST);
s.addText("→  TSAT & partners must deliver", { x: 7.06, y: 4.7, w: 5.4, h: 0.4, fontSize: 15, bold: true, color: NAVY, fontFace: "Cambria", isTextBox: true });
s.addText("The Thuraya D2D deal · affordable device supply · NCC approval · airtime & device pricing · inventory capital", { x: 7.06, y: 5.15, w: 5.4, h: 1.2, fontSize: 12.5, color: SOFT, fontFace: "Calibri", valign: "top", margin: 0, isTextBox: true });

// ============== 5. THE SALES COUNT ==============
s = pres.addSlide({ masterName: "CONTENT" });
s.addText("The real sales count: two futures", { placeholder: "title" });
s.addText("Same app, same demand spend — the product is what changes. The pivot sells more units and, crucially, builds a recurring subscriber base the premium phone never does.", { x: 0.6, y: 1.32, w: 12.1, h: 0.6, fontSize: 14.5, color: SOFT, fontFace: "Calibri", isTextBox: true });
const rows = [[
  th("Year 1"), th("No pivot (premium)", "right"), th("Pivot (device + airtime)", "right"),
]];
const data = [
  ["Units / activations", "~1,054", "~2,760"],
  ["Active subscribers (year-end)", "minimal", "~2,257"],
  ["Yr-1 gross profit (illustrative)", "~₦105M", "~₦98M"],
  ["Recurring profit run-rate (M12)", "~₦0", "~₦32M / yr"],
  ["Nature of profit", "one-off, shrinking", "recurring, compounding"],
];
data.forEach((r, i) => {
  rows.push([
    td(r[0], "left", i), td(r[1], "right", i, SOFT),
    td(r[2], "right", i, GREEN),
  ]);
});
s.addTable(rows, { x: 0.6, y: 2.15, w: 8.0, colW: [3.4, 2.3, 2.3], rowH: 0.5, border: { type: "solid", color: LINE, pt: 1 }, valign: "middle" });
s.addText("Illustrative: premium margin ~₦100k/unit (one-off); device ~₦30k/unit + airtime margin ~₦1,200/subscriber/mo.", { x: 0.6, y: 5.18, w: 8.0, h: 0.3, fontSize: 9.5, italic: true, color: FAINT, fontFace: "Calibri", isTextBox: true });
// scenarios card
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
// bottom honesty bar — why profit compounds
s.addShape(pres.ShapeType.roundRect, { x: 0.6, y: 5.6, w: 12.13, h: 0.9, rectRadius: 0.1, fill: { color: TEAL_DARK }, line: { type: "none" } });
s.addText([
  { text: "Why the pivot wins on profit:  ", options: { bold: true, color: "FFFFFF" } },
  { text: "year-1 gross looks similar, but premium profit is one-off and the market is shrinking — the pivot's airtime profit recurs and compounds, so year 2 starts from a paying base, not zero.", options: { color: "DFF1F3" } },
], { x: 0.95, y: 5.6, w: 11.4, h: 0.9, valign: "middle", align: "left", fontSize: 12, fontFace: "Calibri", margin: 0, isTextBox: true });

// ============== 6. THE DECISION ==============
s = pres.addSlide({ masterName: "DARK" });
s.addText("The decision", { x: 0.75, y: 0.85, w: 11.8, h: 1.0, fontSize: 38, bold: true, color: "FFFFFF", fontFace: "Cambria", isTextBox: true });
s.addText("Five moves — lowest-risk first — inside a closing 2026–2027 window.", { x: 0.8, y: 1.8, w: 11.6, h: 0.5, fontSize: 16, color: "BFE0E4", fontFace: "Calibri", isTextBox: true });
const steps = [
  ["1", "Approve the pivot", "Affordable device + recurring airtime, B2B-first."],
  ["2", "Open the Thuraya D2D channel", "Lowest-risk entry: reseller + airtime, little capital."],
  ["3", "Commission the survey", "$4,500 — confirm willingness-to-pay & airtime price."],
  ["4", "Build the app", "$17,900–$22,400 — the demand & subscription engine."],
  ["5", "Move within the window", "Before satellite-on-normal-phones commoditises."],
];
let stx = 0.8;
const sw2 = 2.35;
steps.forEach((st) => {
  s.addShape(pres.ShapeType.roundRect, { x: stx, y: 2.7, w: sw2, h: 3.1, rectRadius: 0.1, fill: { color: "0F4A54" }, line: { color: "15707F", width: 1 } });
  badge(s, stx + 0.2, 2.95, 0.6, TEAL, st[0], "FFFFFF");
  s.addText(st[1], { x: stx + 0.2, y: 3.7, w: sw2 - 0.4, h: 0.85, fontSize: 14, bold: true, color: "FFFFFF", fontFace: "Cambria", valign: "top", margin: 0, isTextBox: true });
  s.addText(st[2], { x: stx + 0.2, y: 4.55, w: sw2 - 0.4, h: 1.1, fontSize: 11.5, color: "BFE0E4", fontFace: "Calibri", valign: "top", margin: 0, isTextBox: true });
  stx += sw2 + 0.13;
});
s.addText([
  { text: "The app is the engine; the pivot is the vehicle.  ", options: { bold: true, color: "FFFFFF" } },
  { text: "Neither works alone.", options: { color: "9FC9CF" } },
], { x: 0.8, y: 6.1, w: 11.7, h: 0.5, fontSize: 15, align: "left", fontFace: "Calibri", isTextBox: true });
s.addText("Prepared for TSAT Communications LTD  ·  bekaji007@gmail.com", { x: 0.8, y: 6.85, w: 11.7, h: 0.35, fontSize: 10.5, color: "6FA2A9", fontFace: "Calibri", isTextBox: true });

pres.writeFile({ fileName: "TSAT_Executive_Strategy_Deck.pptx" }).then((f) => console.log("WROTE", f));
