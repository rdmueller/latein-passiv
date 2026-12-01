// Draws the figures of the Konjugationsbaukasten as SVG into src/images/, from the stone kinds of src/data/steine.yaml
// and the figure definitions below. Run: node scripts/baukasten.ts
// Each stone kind has a colour and a shape (`form`); a new shape needs a case in `shape` here and a class
// `.baukasten-form-<form>` in src/components/Baukasten.vue.
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

interface Steinart {
  id: string;
  name: string;
  farbe: string;
  schrift: string;
  form: string;
}

const root = fileURLToPath(new URL("..", import.meta.url));

/** Reads the flat list of src/data/steine.yaml (one level, `key: value` per line). */
function readSteine(): Steinart[] {
  const out: Record<string, string>[] = [];
  for (const raw of readFileSync(`${root}src/data/steine.yaml`, "utf8").split("\n")) {
    const line = raw.replace(/#(?![0-9a-fA-F]{6}").*$/, "").trimEnd();
    const m = /^(- )?\s*([a-z]+): (.*)$/.exec(line);
    if (!m) continue;
    if (m[1]) out.push({});
    const last = out.at(-1);
    if (last && m[2]) last[m[2]] = (m[3] ?? "").replace(/^"(.*)"$/, "$1");
  }
  return out.map((r) => ({
    id: r.id ?? "",
    name: r.name ?? "",
    farbe: r.farbe ?? "",
    schrift: r.schrift ?? "",
    form: r.form ?? "",
  }));
}

const steine = readSteine();
const kind = (id: string): Steinart => {
  const s = steine.find((k) => k.id === id);
  if (!s) throw new Error(`unknown stone kind ${id}`);
  return s;
};

const SANS = "'Source Sans 3', Helvetica, Arial, sans-serif";
const MONO = "DejaVu Sans Mono, Menlo, Consolas, monospace";
const INK = "#1a1a1a";
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** The outline of a stone of `form` in the box x, y, w, h. */
function shape(form: string, x: number, y: number, w: number, h: number, fill: string): string {
  const st = `fill="${fill}" stroke="${INK}" stroke-width="1.5"`;
  const r = x + w;
  const b = y + h;
  const m = y + h / 2;
  const teeth = (x0: number) => {
    // three teeth on the left edge, from the bottom up
    const d = 10;
    const pts: string[] = [];
    for (let i = 1; i <= 5; i++) pts.push(`${i % 2 ? x0 + d : x0},${b - (h * i) / 6}`);
    return pts.join(" ");
  };
  switch (form) {
    case "rechteck":
      return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" ${st}/>`;
    case "streifen":
      return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" ${st}/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="url(#streifen)"/>`;
    case "keil":
      return `<polygon points="${x},${y} ${r},${y} ${r - w * 0.15},${b} ${x + w * 0.15},${b}" ${st}/>`;
    case "sechseck":
      return `<polygon points="${x + 12},${y} ${r - 12},${y} ${r},${m} ${r - 12},${b} ${x + 12},${b} ${x},${m}" ${st}/>`;
    case "kerbe":
      return `<path d="M${x},${y} H${r - 8} Q${r},${y} ${r},${y + 8} V${b - 8} Q${r},${b} ${r - 8},${b} H${x} L${x + 12},${m} Z" ${st}/>`;
    case "spitze":
      return `<polygon points="${x},${y} ${r - 12},${y} ${r},${m} ${r - 12},${b} ${x},${b}" ${st}/>`;
    case "zacken":
      return `<polygon points="${x},${y} ${r - 6},${y} ${r},${y + 6} ${r},${b - 6} ${r - 6},${b} ${x},${b} ${teeth(x)}" ${st}/>`;
    case "zackenspitze":
      return `<polygon points="${x},${y} ${r - 12},${y} ${r},${m} ${r - 12},${b} ${x},${b} ${teeth(x)}" ${st}/>`;
    case "fahne":
      return `<polygon points="${x},${y} ${r - 14},${y} ${r},${y + 14} ${r},${b} ${x},${b}" ${st}/>`;
    case "oval":
      return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${h / 2}" fill="${fill}" stroke="${INK}" stroke-width="3"/>`;
    case "wort":
      return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="#ffffff" stroke="#5f6368" stroke-width="1.5"/>`;
    default:
      throw new Error(`unknown shape ${form}`);
  }
}

/** Extra room a shape needs on its left and right for its edge. */
const PADS: Record<string, [number, number]> = {
  kerbe: [12, 0],
  spitze: [0, 12],
  zacken: [10, 0],
  zackenspitze: [10, 12],
  fahne: [0, 10],
  sechseck: [6, 6],
  oval: [8, 8],
};
const pad = (form: string): [number, number] => PADS[form] ?? [0, 0];

const CHAR = 18; // width of one letter of the stone font at 30 px
const H = 56;

interface Piece {
  /** an id of steine.yaml, or "wort" for a plain word */
  art: string;
  text: string;
}

const widthOf = (p: Piece) => {
  const form = p.art === "wort" ? "wort" : kind(p.art).form;
  const [l, r] = pad(form);
  return Math.max(
    44,
    Array.from(new Intl.Segmenter("la", { granularity: "grapheme" }).segment(p.text.normalize("NFC"))).length * CHAR +
      24 +
      l +
      r,
  );
};

/** One stone; returns its svg and its width. */
function stone(x: number, y: number, p: Piece): { svg: string; w: number } {
  const w = widthOf(p);
  const k = p.art === "wort" ? { farbe: "#ffffff", schrift: INK, form: "wort" } : kind(p.art);
  const [l, r] = pad(k.form);
  const cx = x + l + (w - l - r) / 2;
  return {
    svg: `${shape(k.form, x, y, w, H, k.farbe)}<text x="${cx}" y="${y + 38.5}" font-family="${MONO}" font-size="30" text-anchor="middle" fill="${k.schrift}">${esc(p.text)}</text>`,
    w,
  };
}

/** A word made of stones, side by side without gap; returns svg, width and the box. */
function word(x: number, y: number, pieces: Piece[]): { svg: string; w: number } {
  let svg = "";
  let cx = x;
  for (const p of pieces) {
    const s = stone(cx, y, p);
    svg += s.svg;
    cx += s.w;
  }
  return { svg, w: cx - x };
}

const text = (x: number, y: number, t: string, size = 24, weight = 400, anchor = "start") =>
  `<text x="${x}" y="${y}" font-family="${SANS}" font-size="${size}" font-weight="${weight}" fill="${INK}" text-anchor="${anchor}">${esc(t)}</text>`;

/** Viewfinder corners around a box: the camera shows this word. */
const viewfinder = (x: number, y: number, w: number, h: number) => {
  const d = 7;
  const L = 14;
  const a = x - d;
  const b = y - d;
  const c = x + w + d;
  const e = y + h + d;
  const st = `fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="square"`;
  return `<path d="M${a},${b + L} V${b} H${a + L} M${c - L},${b} H${c} V${b + L} M${c},${e - L} V${e} H${c - L} M${a + L},${e} H${a} V${e - L}" ${st}/>`;
};

/** A small camera, its lens to the right. */
const camera = (x: number, y: number) =>
  `<g><rect x="${x}" y="${y + 4}" width="34" height="24" rx="4" fill="#3c4043"/><rect x="${x + 6}" y="${y}" width="12" height="6" rx="2" fill="#3c4043"/><polygon points="${x + 34},${y + 10} ${x + 46},${y + 4} ${x + 46},${y + 28} ${x + 34},${y + 22}" fill="#3c4043"/><circle cx="${x + 17}" cy="${y + 16}" r="7" fill="#ffffff"/></g>`;

/** The camera with its lens down, centred on x, its lens ending at y. */
const cameraDown = (x: number, y: number) =>
  `<g transform="translate(${x + 16},${y - 46}) rotate(90)">${camera(0, 0)}</g>`;

/** A small numbered disc at the top right corner of a word: the same number marks the same word in both sentences. */
const badge = (x: number, y: number, n: string) =>
  `<circle cx="${x - 2}" cy="${y + 2}" r="13" fill="#3c4043"/><text x="${x - 2}" y="${y + 9}" font-family="${SANS}" font-size="20" font-weight="700" fill="#ffffff" text-anchor="middle">${n}</text>`;

const DEFS = `<defs><pattern id="streifen" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="4" height="10" fill="#ffffff" opacity="0.18"/></pattern><marker id="pfeil" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 Z" fill="${INK}"/></marker></defs>`;

/** A legend line: a small stone of the kind, its name and its shape in words. */
function legend(x: number, y: number, art: string, label: string): string {
  const k = art === "wort" ? { farbe: "#ffffff", form: "wort" } : kind(art);
  return `${shape(k.form, x, y, 48, 30, k.farbe)}${text(x + 60, y + 24, label, 24)}`;
}

function svg(w: number, h: number, title: string, body: string): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}"><title>${esc(title)}</title>${DEFS}<rect width="${w}" height="${h}" rx="12" fill="#ffffff"/>${body}</svg>\n`;
}

const LEGEND: Record<string, string> = {
  stamm: "Stamm (blau, Rechteck)",
  perfektstamm: "Perfektstamm (dunkelblau, gestreift)",
  bindevokal: "Bindevokal (grau, Keil)",
  tempus: "Tempuszeichen (orange, Sechseck)",
  endung: "Personalendung (lila, Kerbe links)",
  infinitiv: "Infinitivendung (magenta, Spitze rechts)",
  "passiv-endung": "Passivendung (rot, Zacken links)",
  "passiv-infinitiv": "Infinitivendung Passiv (rot, Zacken und Spitze)",
  ppp: "PPP (braun, Ecke oben rechts schräg)",
  "esse-form": "Form von esse (weißes Oval)",
  wort: "Wort (weiß, grauer Rahmen)",
};

interface Group {
  label: string;
  rows: { pieces: Piece[][]; de: string }[];
}

/** Rows of forms built from stones, grouped under labels, each with its German meaning, and a legend. */
function formRows(width: number, title: string, groups: Group[], kinds: string[], svgTitle: string): string {
  let b = text(16, 40, title, 28, 700);
  let y = 60;
  for (const g of groups) {
    y += 30;
    b += text(16, y, g.label, 24, 700);
    y += 14;
    for (const row of g.rows) {
      let x = 16;
      for (const w of row.pieces) {
        const made = word(x, y, w);
        b += made.svg;
        x += made.w + 16;
      }
      b += text(16, y + 86, row.de, 22);
      y += 112;
    }
  }
  y += 6;
  for (const k of kinds) {
    b += legend(16, y, k, LEGEND[k] ?? k);
    y += 40;
  }
  return svg(width, y + 50, svgTitle, b);
}

const s = (art: string, t: string): Piece => ({ art, text: t });
const wort = (t: string): Piece => ({ art: "wort", text: t });

// ---- figures ----

interface BlickZeile {
  /** the camera's label, e.g. "Kamera auf den Täter (Aktiv)" */
  label: string;
  de: string;
  /** the words of the sentence; the first is the subject; each word is a list of pieces */
  words: Piece[][];
  /** per word its number (badge), or "" */
  badges: string[];
}

/** Two sentences of one event, each with the camera on its subject: the view change. */
function blickwechsel(title: string, rows: BlickZeile[], kinds: string[], svgTitle: string): string {
  let b = text(16, 40, title, 28, 700);
  let y = 150;
  let maxX = 0;
  for (const row of rows) {
    let x = 24;
    let first = 0;
    row.words.forEach((w, i) => {
      const made = word(x, y, w);
      if (i === 0) {
        first = made.w;
        b += viewfinder(x, y, made.w, H);
      }
      b += made.svg;
      const n = row.badges[i];
      if (n) b += badge(x + made.w, y, n);
      x += made.w + 20;
    });
    maxX = Math.max(maxX, x);
    b += cameraDown(24 + first / 2, y - 10) + text(150, y - 46, row.label, 24, 700) + text(150, y - 16, row.de, 24);
    y += H + 100;
  }
  y -= 60;
  b += viewfinder(26, y + 2, 44, 26) + text(86, y + 24, "Sucherecken: Die Kamera zeigt das Subjekt.", 24);
  if (rows.some((r) => r.badges.some(Boolean))) {
    b += badge(60, y + 50, "1") + text(86, y + 66, "Gleiche Zahl: dasselbe Wort, anderer Kasus", 24);
    y += 84;
  } else y += 44;
  for (const k of kinds) {
    b += legend(24, y, k, LEGEND[k] ?? k);
    y += 40;
  }
  const width = Math.max(
    600,
    ...rows.map((r) => 170 + Math.max(r.de.length * 12, r.label.length * 13)),
    32 + title.length * 15,
    maxX + 10,
  );
  return svg(width, y + 50, svgTitle, b);
}

interface ZeitZeile {
  satz: string;
  /** where the action of the AcI lies: before the core or at the same time */
  wann: "vorher" | "gleichzeitig";
  punkt: string;
  kern: string;
}

/** A time line per sentence, as in latein-satz-im-satz (#534): red mark = time of the core, blue dot = the AcI. */
function zeitleiste(title: string, rows: ZeitZeile[], svgTitle: string): string {
  let b = text(16, 40, title, 28, 700);
  let y = 84;
  const xs = { vorher: 110, gleichzeitig: 300, nachher: 490 };
  for (const r of rows) {
    b += text(16, y, r.satz, 24, 700);
    const ly = y + 70;
    b += `<path d="M24,${ly} H572" stroke="${INK}" stroke-width="2.5" marker-end="url(#pfeil)"/>`;
    b += text(xs.vorher, ly + 46, "vorher", 22, 400, "middle");
    b += text(xs.gleichzeitig, ly + 46, "zur selben Zeit", 22, 400, "middle");
    b += text(xs.nachher, ly + 46, "nachher", 22, 400, "middle");
    b += `<rect x="${xs.gleichzeitig - 6}" y="${ly - 26}" width="12" height="52" fill="#b3261e"/>`;
    b += text(xs.gleichzeitig + 14, ly - 30, r.kern, 22, 400);
    const px = xs[r.wann];
    b += `<circle cx="${px}" cy="${ly}" r="9" fill="#1f5fa8" stroke="${INK}" stroke-width="1.5"/>`;
    b += text(16, ly + 82, `● ${r.punkt}`, 22);
    y += 200;
  }
  b +=
    `<rect x="16" y="${y - 16}" width="12" height="28" fill="#b3261e"/>` +
    text(40, y + 6, "Rote Marke: die Zeit des Kerns", 22);
  b +=
    `<circle cx="22" cy="${y + 30}" r="9" fill="#1f5fa8" stroke="${INK}" stroke-width="1.5"/>` +
    text(40, y + 38, "Blauer Punkt: die Handlung im AcI", 22);
  b += text(16, y + 70, "Der Pfeil zeigt von früher nach später.", 22);
  return svg(600, y + 120, svgTitle, b);
}

const figures: Record<string, () => string> = {
  "blickwechsel-praesens": () =>
    blickwechsel(
      "Ein Ereignis, zwei Blickrichtungen",
      [
        {
          label: "Kamera auf den Täter (Aktiv)",
          de: "Das Volk lobt Marcus.",
          words: [[wort("Populus")], [wort("Mārcum")], [s("stamm", "lauda"), s("endung", "t")]],
          badges: ["1", "2", ""],
        },
        {
          label: "Kamera auf den Betroffenen (Passiv)",
          de: "Marcus wird vom Volk gelobt.",
          words: [[wort("Mārcus")], [wort("ā populō")], [s("stamm", "laudā"), s("passiv-endung", "tur")]],
          badges: ["2", "1", ""],
        },
      ],
      ["wort", "stamm", "endung", "passiv-endung"],
      "Blickwechsel: Populus Mārcum laudat. – Mārcus ā populō laudātur.",
    ),

  "blickwechsel-fieri": () =>
    blickwechsel(
      "facere und fierī: ein Ereignis",
      [
        {
          label: "Kamera auf den Täter (Aktiv)",
          de: "Die Sklaven machen das Essen.",
          words: [[wort("Servī")], [wort("cēnam")], [s("stamm", "faci"), s("bindevokal", "u"), s("endung", "nt")]],
          badges: ["1", "2", ""],
        },
        {
          label: "Kamera auf den Betroffenen (passive Bedeutung)",
          de: "Das Essen wird von den Sklaven gemacht.",
          words: [[wort("Cēna")], [wort("ā servīs")], [s("stamm", "fi"), s("endung", "t")]],
          badges: ["2", "1", ""],
        },
      ],
      ["wort", "stamm", "bindevokal", "endung"],
      "Blickwechsel: Servī cēnam faciunt. – Cēna ā servīs fit.",
    ),

  "verkleidet-deponens": () =>
    blickwechsel(
      "Rote Endung, Kamera auf dem Täter",
      [
        {
          label: "Aktiv: lila Endung",
          de: "Der Redner ermahnt die Bürger.",
          words: [[wort("Ōrātor")], [wort("cīvēs")], [s("stamm", "mone"), s("endung", "t")]],
          badges: ["", "", ""],
        },
        {
          label: "Deponens: rot, aber aktiv",
          de: "Der Redner ermahnt die Bürger.",
          words: [[wort("Ōrātor")], [wort("cīvēs")], [s("stamm", "hortā"), s("passiv-endung", "tur")]],
          badges: ["", "", ""],
        },
      ],
      ["wort", "stamm", "endung", "passiv-endung"],
      "Ōrātor cīvēs monet. – Ōrātor cīvēs hortātur. Beide Sätze: Der Redner ermahnt die Bürger.",
    ),

  "verkleidet-semideponens": () =>
    blickwechsel(
      "Nur im Perfekt verkleidet",
      [
        {
          label: "Präsens: lila Endung, aktiv",
          de: "Livia vertraut dem Redner.",
          words: [[wort("Līvia")], [wort("ōrātōrī")], [s("stamm", "cōnfīd"), s("bindevokal", "i"), s("endung", "t")]],
          badges: ["", "", ""],
        },
        {
          label: "Perfekt: PPP und esse, aktiv",
          de: "Livia hat dem Redner vertraut.",
          words: [[wort("Līvia")], [wort("ōrātōrī")], [s("ppp", "cōnfīsa")], [s("esse-form", "est")]],
          badges: ["", "", "", ""],
        },
      ],
      ["wort", "stamm", "bindevokal", "endung", "ppp", "esse-form"],
      "Līvia ōrātōrī cōnfīdit. – Līvia ōrātōrī cōnfīsa est. Beide Sätze aktiv.",
    ),

  "baukasten-passiv-praesens": () => {
    let b = text(16, 40, "Rote Steine für das Passiv", 28, 700);
    b += text(16, 76, "Aktiv", 24, 700) + text(280, 76, "Passiv", 24, 700);
    const rows: [Piece[], Piece[], string, string][] = [
      [
        [s("stamm", "laud"), s("endung", "ō")],
        [s("stamm", "laud"), s("passiv-endung", "or")],
        "ich lobe",
        "ich werde gelobt",
      ],
      [
        [s("stamm", "lauda"), s("endung", "t")],
        [s("stamm", "laudā"), s("passiv-endung", "tur")],
        "er, sie, es lobt",
        "er, sie, es wird gelobt",
      ],
      [
        [s("stamm", "reg"), s("bindevokal", "i"), s("endung", "s")],
        [s("stamm", "reg"), s("bindevokal", "e"), s("passiv-endung", "ris")],
        "du lenkst",
        "du wirst gelenkt",
      ],
      [
        [s("stamm", "reg"), s("bindevokal", "u"), s("endung", "nt")],
        [s("stamm", "reg"), s("bindevokal", "u"), s("passiv-endung", "ntur")],
        "sie lenken",
        "sie werden gelenkt",
      ],
    ];
    let y = 96;
    for (const [act, pas, de1, de2] of rows) {
      b += word(16, y, act).svg + word(280, y, pas).svg;
      b += `<path d="M218,${y + 28} H266" stroke="${INK}" stroke-width="2.5" marker-end="url(#pfeil)"/>`;
      b += text(16, y + 86, de1, 22) + text(280, y + 86, de2, 22);
      y += 116;
    }
    b += legend(16, y + 4, "stamm", "Stamm (blau, Rechteck)");
    b += legend(16, y + 44, "bindevokal", "Bindevokal (grau, Keil)");
    b += legend(16, y + 84, "endung", "Personalendung (lila, Kerbe links)");
    b += legend(16, y + 124, "passiv-endung", "Passivendung (rot, Zacken links)");
    return svg(560, y + 220, "Aktiv- und Passivformen von laudāre und regere aus Steinen", b);
  },
  "baukasten-passiv-imperfekt-futur": () =>
    formRows(
      560,
      "Tempuszeichen vor roten Steinen",
      [
        {
          label: "Imperfekt",
          rows: [
            {
              pieces: [[s("stamm", "laudā"), s("tempus", "bā"), s("passiv-endung", "tur")]],
              de: "er, sie, es wurde gelobt",
            },
            { pieces: [[s("stamm", "reg"), s("tempus", "ēba"), s("passiv-endung", "ntur")]], de: "sie wurden gelenkt" },
          ],
        },
        {
          label: "Futur I",
          rows: [
            {
              pieces: [[s("stamm", "laudā"), s("tempus", "bi"), s("passiv-endung", "tur")]],
              de: "er, sie, es wird gelobt werden",
            },
            {
              pieces: [[s("stamm", "laudā"), s("tempus", "be"), s("passiv-endung", "ris")]],
              de: "du wirst gelobt werden",
            },
            {
              pieces: [[s("stamm", "reg"), s("tempus", "ē"), s("passiv-endung", "tur")]],
              de: "er, sie, es wird gelenkt werden",
            },
          ],
        },
      ],
      ["stamm", "tempus", "passiv-endung"],
      "Imperfekt und Futur Passiv von laudāre und regere aus Steinen",
    ),
  "baukasten-passiv-perfekt": () =>
    formRows(
      560,
      "Zwei Steine: PPP und esse",
      [
        {
          label: "Perfekt",
          rows: [
            { pieces: [[s("ppp", "laudātus")], [s("esse-form", "est")]], de: "er ist gelobt worden, er wurde gelobt" },
            { pieces: [[s("ppp", "laudāta")], [s("esse-form", "est")]], de: "sie ist gelobt worden, sie wurde gelobt" },
            {
              pieces: [[s("ppp", "laudātī")], [s("esse-form", "sunt")]],
              de: "sie sind gelobt worden, sie wurden gelobt",
            },
          ],
        },
        {
          label: "Plusquamperfekt",
          rows: [{ pieces: [[s("ppp", "laudātus")], [s("esse-form", "erat")]], de: "er war gelobt worden" }],
        },
        {
          label: "Futur II",
          rows: [{ pieces: [[s("ppp", "laudātus")], [s("esse-form", "erit")]], de: "er wird gelobt worden sein" }],
        },
      ],
      ["ppp", "esse-form"],
      "Perfekt, Plusquamperfekt und Futur II Passiv von laudāre aus PPP und esse",
    ),
  "baukasten-infinitiv-passiv": () =>
    formRows(
      600,
      "Infinitive im Aktiv und im Passiv",
      [
        {
          label: "Infinitiv Präsens",
          rows: [
            {
              pieces: [
                [s("stamm", "laudā"), s("infinitiv", "re")],
                [s("stamm", "laudā"), s("passiv-infinitiv", "rī")],
              ],
              de: "loben – gelobt werden",
            },
            {
              pieces: [
                [s("stamm", "reg"), s("bindevokal", "e"), s("infinitiv", "re")],
                [s("stamm", "reg"), s("passiv-infinitiv", "ī")],
              ],
              de: "lenken – gelenkt werden",
            },
          ],
        },
        {
          label: "Infinitiv Perfekt",
          rows: [
            {
              pieces: [
                [s("perfektstamm", "laudāv"), s("infinitiv", "isse")],
                [s("ppp", "laudātum")],
                [s("esse-form", "esse")],
              ],
              de: "gelobt haben – gelobt worden sein",
            },
          ],
        },
      ],
      ["stamm", "perfektstamm", "bindevokal", "infinitiv", "passiv-infinitiv", "ppp", "esse-form"],
      "Infinitive Präsens und Perfekt im Aktiv und Passiv von laudāre und regere",
    ),
  "zeitleiste-aci-passiv": () =>
    zeitleiste(
      "Wann geschieht es? Gemessen am Kern",
      [
        {
          satz: "Nūntius dīcit urbem capī.",
          wann: "gleichzeitig",
          kern: "dīcit",
          punkt: "capī: dass die Stadt erobert wird",
        },
        {
          satz: "Nūntius dīcit urbem captam esse.",
          wann: "vorher",
          kern: "dīcit",
          punkt: "captam esse: dass die Stadt erobert worden ist",
        },
      ],
      "Zeitleiste: Nūntius dīcit urbem capī. – Nūntius dīcit urbem captam esse.",
    ),
};

const only = process.argv.slice(2);
for (const [name, draw] of Object.entries(figures)) {
  if (only.length && !only.includes(name)) continue;
  writeFileSync(`${root}src/images/${name}.svg`, draw());
  console.log(`src/images/${name}.svg`);
}
