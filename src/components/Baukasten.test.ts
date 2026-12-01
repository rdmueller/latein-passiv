import { expect, test } from "vite-plus/test";
import {
  buchstaben,
  check,
  describe,
  firstWrong,
  generate,
  mistakes,
  parts,
  reason,
  show,
  solution,
  wrong,
  type Props,
} from "./Baukasten.ts";

const steine = [
  { id: "stamm", name: "Stamm", farbe: "#1f5fa8", schrift: "#ffffff", form: "rechteck" },
  { id: "bindevokal", name: "Bindevokal", farbe: "#5f6368", schrift: "#ffffff", form: "keil" },
  { id: "tempus", name: "Tempuszeichen", farbe: "#f2a33a", schrift: "#1a1a1a", form: "sechseck" },
  { id: "passiv-endung", name: "Passivendung", farbe: "#b3261e", schrift: "#ffffff", form: "zacken" },
  { id: "ppp", name: "PPP", farbe: "#7a4a1e", schrift: "#ffffff", form: "fahne" },
  { id: "esse-form", name: "Form von esse", farbe: "#ffffff", schrift: "#1a1a1a", form: "oval" },
];

const props: Props = {
  steine,
  zuViele: "Die Form hat nur {n} Steine.",
  aufgaben: [
    {
      modus: "bauen",
      auftrag: "Baue: vocāre · 3. Person Plural · Passiv",
      teile: [
        { art: "stamm", text: "voca" },
        { art: "passiv-endung", text: "ntur" },
      ],
      wahl: [["voca"], ["nt", "tur", "ntur"]],
      regeln: ["Stamm-Regel", "Endungs-Regel"],
    },
    {
      modus: "zerlegen",
      auftrag: "Zerlege: capiuntur",
      teile: [
        { art: "stamm", text: "capi" },
        { art: "bindevokal", text: "u" },
        { art: "passiv-endung", text: "ntur" },
      ],
      regeln: ["Stamm bis zum i.", "Bindevokal u.", "Endung mit n."],
    },
    {
      // perfect passive: two words, built from PPP and the form of esse (UC passiv-perfektstamm)
      modus: "bauen",
      auftrag: "Baue: Die Stadt ist erobert worden.",
      teile: [
        { art: "ppp", text: "capta" },
        { art: "esse-form", text: "est" },
      ],
      wahl: [
        ["captus", "capta", "captum"],
        ["est", "erat", "erit"],
      ],
      regeln: ["Das PPP richtet sich nach dem Subjekt.", "Gefragt ist das Perfekt."],
    },
  ],
};

test("passiv-praesensstamm: the right stones are right, a wrong ending or cut is wrong", () => {
  for (let seed = 1; seed <= 50; seed++) {
    const task = generate(seed, props);
    expect(check(task, solution(task))).toBe(true);
    expect(check(task, wrong(task))).toBe(false);
    for (const answer of mistakes(task)) if (answer) expect(check(task, answer)).toBe(false);
  }
});

test("passiv-praesensstamm: the rule of the first wrong slot is told, not the solution", () => {
  const bauen = generate(1, props);
  expect(reason(bauen, ["voca", "nt"], props)).toBe("Endungs-Regel");
  expect(reason(bauen, ["voca", "ntur"], props)).toBeUndefined();
  const zerlegen = generate(2, props);
  expect(reason(zerlegen, ["capiu", "ntur"], props)).toBe("Stamm bis zum i.");
  expect(reason(zerlegen, ["capi", "untur"], props)).toBe("Bindevokal u.");
  expect(reason(zerlegen, ["cap", "i", "u", "ntur"], props)).toBe("Die Form hat nur 3 Steine.");
  expect(firstWrong(zerlegen, ["capiuntur"])).toBe(0);
});

test("passiv-perfektstamm: PPP and esse are two parts; a wrong ending of the PPP is caught", () => {
  const task = generate(3, props);
  expect(check(task, ["capta", "est"])).toBe(true);
  expect(reason(task, ["captus", "est"], props)).toBe("Das PPP richtet sich nach dem Subjekt.");
  expect(reason(task, ["capta", "erat"], props)).toBe("Gefragt ist das Perfekt.");
  expect(show(["capta", "est"])).toBe("capta | est");
});

test("cutting keeps a vowel with its macron as one letter", () => {
  expect(buchstaben("monēminī")).toHaveLength(8);
  expect(parts("monēminī", [3])).toEqual(["monē", "minī"]);
  expect(parts("capiuntur", [3, 4])).toEqual(["capi", "u", "ntur"]);
  expect(check(generate(2, props), parts("capiuntur", [3, 4]))).toBe(true);
});

test("describe names the task and the stones of the solution", () => {
  expect(describe(generate(2, props), props, "de")).toEqual({
    task: "Zerlege: capiuntur Setze Trennstriche zwischen die Steine von „capiuntur“.",
    solution: "capi | u | ntur (Stamm, Bindevokal, Passivendung)",
  });
  expect(describe(generate(1, props), props, "de").solution).toBe("voca | ntur");
});
