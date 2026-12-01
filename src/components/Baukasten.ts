// The logic of Baukasten.vue, the Konjugationsbaukasten: pure functions, which the build tests over fixed seeds (the
// exercise contract). A task is one of the block's tasks: build a form from stones ("bauen": one stone per slot) or
// split a given form into its stones ("zerlegen": cuts between letters). An answer is the list of parts the learner
// made, in order; it is right when every part equals the part of the solution.
// Taken over from latein-konjugation (#531, MIT, same author); only the tutor text in `about` names the passive stones.

/** A stone kind of src/data/steine.yaml. */
export interface Steinart {
  /** @verbatim */
  id: string;
  name: string;
  /** @verbatim */
  farbe: string;
  /** @verbatim */
  schrift: string;
  /** @verbatim */
  form: string;
}

/** One stone of the right form: its kind (an id of steine.yaml) and its letters. */
export interface Teil {
  /** @verbatim */
  art: string;
  text: string;
  /** "bauen" only: a neutral name for the slot; its stones then show no kind (colour, shape). */
  platz?: string;
}

export interface Aufgabe {
  /** @verbatim */
  modus: "bauen" | "zerlegen";
  /** What the learner does, e.g. "Baue: vocāre · 1. Person Plural". */
  auftrag: string;
  /** The stones of the right form, in order. */
  teile: Teil[];
  /** "bauen" only: per slot the stones to choose from, the right one among them. */
  wahl?: string[][];
  /** Per slot the rule a wrong stone or a wrong cut there is told. */
  regeln: string[];
}

export interface Props {
  steine: Steinart[];
  aufgaben: Aufgabe[];
  /** The message when the learner made more parts than the form has, with {n} for the number of stones. */
  zuViele?: string;
}

export type Task = Aufgabe;

/** The parts the learner made, in order. */
export type Answer = string[];

/** The task of `seed`: the block's tasks in turn. */
export function generate(seed: number, props: Props): Task {
  const n = props.aufgaben.length;
  const index = (((Math.trunc(seed) - 1) % n) + n) % n;
  const task = props.aufgaben[index];
  if (!task) throw new Error("Baukasten: no task");
  return task;
}

const norm = (s: string) => s.normalize("NFC").trim();

/** Whether the parts are the stones of the right form. */
export function check(task: Task, answer: Answer): boolean {
  return (
    answer.length === task.teile.length && answer.every((part, i) => norm(part) === norm(task.teile[i]?.text ?? ""))
  );
}

export function solution(task: Task): Answer {
  return task.teile.map((t) => t.text);
}

/** A wrong answer: in "bauen" another stone in the last slot, in "zerlegen" the form uncut. */
export function wrong(task: Task): Answer {
  const right = solution(task);
  if (task.modus === "zerlegen") return [right.join("")];
  const last = right.length - 1;
  const other = task.wahl?.[last]?.find((s) => norm(s) !== norm(right[last] ?? ""));
  return right.map((part, i) => (i === last ? (other ?? `${part}x`) : part));
}

/** The index of the first slot whose part is wrong, or -1. */
export function firstWrong(task: Task, answer: Answer): number {
  for (let i = 0; i < task.teile.length; i++) {
    if (norm(answer[i] ?? "") !== norm(task.teile[i]?.text ?? "")) return i;
  }
  return answer.length === task.teile.length ? -1 : task.teile.length - 1;
}

/** The rule of the first wrong slot. */
export function reason(task: Task, answer: Answer, props?: Props, _lang?: string): string | undefined {
  if (answer.length > task.teile.length && props?.zuViele)
    return props.zuViele.replace("{n}", String(task.teile.length));
  const i = firstWrong(task, answer);
  return i < 0 ? undefined : task.regeln[i];
}

export function unanswered(_props: unknown, _lang: string): string {
  return "Du bist noch nicht fertig: Wähle für jeden Platz einen Stein, oder setze beim Trennen einen Trennstrich.";
}

/** The letters of a form, one per grapheme (a vowel with its macron is one letter). */
export const buchstaben = (form: string): string[] =>
  Array.from(new Intl.Segmenter("la", { granularity: "grapheme" }).segment(form.normalize("NFC")), (s) => s.segment);

/** The parts of a form cut after the letters at `cuts` (indices of letters). */
export function parts(form: string, cuts: readonly number[]): Answer {
  const letters = buchstaben(form);
  const out: string[] = [];
  let current = "";
  letters.forEach((letter, i) => {
    current += letter;
    if (cuts.includes(i) && i < letters.length - 1) {
      out.push(current);
      current = "";
    }
  });
  out.push(current);
  return out;
}

const kind = (props: Props, id: string) => props.steine.find((s) => s.id === id)?.name ?? id;

/** The task as a learner sees it, and its solution. */
export function describe(task: Task, props: Props, _lang: string): { task: string; solution: string } {
  const right = solution(task).join(" | ");
  if (task.modus === "zerlegen") {
    return {
      task: `${task.auftrag} Setze Trennstriche zwischen die Steine von „${right.replace(/ \| /g, "")}“.`,
      solution: `${right} (${task.teile.map((t) => kind(props, t.art)).join(", ")})`,
    };
  }
  const slots = task.teile
    .map((t, i) => `${t.platz ?? kind(props, t.art)}: ${(task.wahl?.[i] ?? [t.text]).join(", ")}`)
    .join("; ");
  return { task: `${task.auftrag} Wähle je einen Stein. ${slots}.`, solution: right };
}

/** The task once, for the tutor: it changes from task to task. */
export function template(_props: Props, _lang: string): string {
  return "{Auftrag}";
}

export function params(task: Task, _props: Props, _lang: string): Record<string, string> {
  return { Auftrag: task.auftrag };
}

/** The answer of each typical mistake of about.mistakes. */
export function mistakes(task: Task, _props?: Props): (Answer | undefined)[] {
  return [wrong(task)];
}

export function show(answer: Answer, _task?: Task, _props?: Props, _lang?: string): string {
  return answer.join(" | ");
}

/** What the exercise is, for a tutor. */
export const about = {
  task: "Der Konjugationsbaukasten: Das Kind baut eine lateinische Verbform aus Steinen (Stamm, Bindevokal, Tempuszeichen, Personal- oder Passivendung; im Perfekt Passiv PPP und esse-Form) oder zerlegt eine Form durch Trennstriche in diese Steine, dann drückt es „Prüfen“.",
  answer: "Die Steine der Form in ihrer Reihenfolge.",
  correct: "Richtig, wenn jeder Stein an seinem Platz stimmt.",
  mistakes: ["Beim Bauen ein falscher Stein auf dem letzten Platz, beim Zerlegen kein Trennstrich gesetzt."],
};
