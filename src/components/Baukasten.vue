<script setup lang="ts">
// The Konjugationsbaukasten as an exercise: the learner builds a Latin verb form from stones (one stone per slot) or
// splits a given form into its stones by setting cuts between letters. Its logic is in Baukasten.ts. It only emits
// the parts made; the explainer draws "Prüfen", checks, gives the rule of the first wrong slot, the task number and
// "Neue Aufgabe". The stone kinds (colour, shape, name) come from src/data/steine.yaml.
// Taken over from latein-konjugation (#531, MIT, same author); new here are the shapes zacken, zackenspitze, fahne
// and oval for the passive stones, and the space before a form of esse in the live line.
import { computed, ref, useId } from "vue";
import { buchstaben, generate, parts } from "./Baukasten.ts";

type Steinart = {
  /** @verbatim */
  id: string;
  name: string;
  /** @verbatim */
  farbe: string;
  /** @verbatim */
  schrift: string;
  /** @verbatim */
  form: string;
};
type Teil = {
  /** @verbatim */
  art: string;
  text: string;
  /** "bauen" only: a neutral name for the slot; its stones then show no kind (colour, shape). */
  platz?: string;
};
type Aufgabe = {
  /** @verbatim */
  modus: "bauen" | "zerlegen";
  auftrag: string;
  teile: Teil[];
  wahl?: string[][];
  regeln: string[];
};

const props = defineProps<{
  /** The stone kinds: { data: steine }. */
  steine: Steinart[];
  /** The tasks, one per task number in turn. */
  aufgaben: Aufgabe[];
  /** The live line under the stones, with {form} for what the learner made so far. */
  deineForm: string;
  /** The name of a cut button, with {b} for its letter and {n} for its position. */
  trennen: string;
  /** "zerlegen" only: how to set a cut, shown above the letters. */
  hinweis?: string;
  /** The message for more parts than the form has, with {n} for the number of stones (used by Baukasten.ts). */
  zuViele: string;
  /** The task number, which the explainer gives. */
  seed: number;
  /** Whether the explainer checked the answer shown now. */
  checked: boolean;
}>();
const emit = defineEmits<{ answer: [string[] | undefined] }>();

const uid = useId();
const task = computed(() => generate(props.seed, props));
const form = computed(() => task.value.teile.map((t) => t.text).join(""));
const letters = computed(() => buchstaben(form.value));

const chosen = ref<(string | undefined)[]>(task.value.teile.map(() => undefined));
const cuts = ref<number[]>([]);
const touched = ref(false);

const art = (id: string): Steinart =>
  props.steine.find((s) => s.id === id) ?? { id, name: id, farbe: "#5f6368", schrift: "#ffffff", form: "rechteck" };
const look = (id: string) => ({ background: art(id).farbe, color: art(id).schrift });

const made = computed(() =>
  task.value.modus === "bauen"
    ? // a form of esse is a word of its own (perfect passive): a space before it
      chosen.value.map((c, i) => (i > 0 && task.value.teile[i]?.art === "esse-form" ? " " : "") + (c ?? "…")).join("")
    : parts(form.value, cuts.value).join(" | "),
);
const live = computed(() => props.deineForm.replace("{form}", made.value));

function choose(slot: number, stone: string): void {
  touched.value = true;
  chosen.value[slot] = stone;
  const all = chosen.value.every((c) => c !== undefined);
  emit("answer", all ? chosen.value.map((c) => c ?? "") : undefined);
}

// the arrow keys move between the cut buttons, as between the stones of a slot
function move(event: KeyboardEvent): void {
  if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
  const here = event.currentTarget as HTMLElement;
  const all = Array.from(here.parentElement?.querySelectorAll<HTMLElement>(".baukasten-schnitt") ?? []);
  const next = all[all.indexOf(here) + (event.key === "ArrowRight" ? 1 : -1)];
  if (next) {
    event.preventDefault();
    next.focus();
  }
}

function toggle(index: number): void {
  touched.value = true;
  cuts.value = cuts.value.includes(index) ? cuts.value.filter((c) => c !== index) : [...cuts.value, index].sort();
  emit("answer", parts(form.value, cuts.value));
}
</script>

<template>
  <div class="baukasten" :class="{ 'baukasten-checked': checked }">
    <p class="baukasten-auftrag">{{ task.auftrag }}</p>

    <template v-if="task.modus === 'bauen'">
      <fieldset v-for="(teil, slot) in task.teile" :key="slot" class="baukasten-platz">
        <legend>{{ slot + 1 }}. {{ teil.platz ?? art(teil.art).name }}</legend>
        <div class="baukasten-reihe">
          <label
            v-for="stone in task.wahl?.[slot] ?? [teil.text]"
            :key="stone"
            class="baukasten-stein"
            :class="[
              teil.platz ? 'baukasten-neutral' : `baukasten-form-${art(teil.art).form}`,
              { 'baukasten-gewaehlt': chosen[slot] === stone },
            ]"
            :style="teil.platz ? {} : look(teil.art)"
          >
            <input
              type="radio"
              :name="`${uid}-platz-${slot}`"
              :value="stone"
              :checked="chosen[slot] === stone"
              @change="choose(slot, stone)"
            />
            <span lang="la">{{ stone }}</span>
          </label>
        </div>
      </fieldset>
      <div class="baukasten-reihe baukasten-ergebnis" aria-hidden="true">
        <span
          v-for="(teil, slot) in task.teile"
          :key="slot"
          class="baukasten-stein baukasten-klein"
          :class="teil.platz ? '' : `baukasten-form-${art(teil.art).form}`"
          :style="chosen[slot] === undefined || teil.platz ? {} : look(teil.art)"
          lang="la"
          >{{ chosen[slot] ?? "…" }}</span
        >
      </div>
    </template>

    <p v-if="task.modus === 'zerlegen' && hinweis" class="baukasten-hinweis">{{ hinweis }}</p>
    <div v-if="task.modus === 'zerlegen'" class="baukasten-reihe baukasten-zerlegen" lang="la">
      <template v-for="(letter, index) in letters" :key="index">
        <button
          v-if="index < letters.length - 1"
          type="button"
          class="baukasten-schnitt"
          :aria-pressed="cuts.includes(index)"
          :aria-label="trennen.replace('{b}', letter).replace('{n}', String(index + 1))"
          @click="toggle(index)"
          @keydown="move"
        >
          {{ letter }}
        </button>
        <span v-else class="baukasten-buchstabe">{{ letter }}</span>
      </template>
    </div>

    <p class="baukasten-live" aria-live="polite">
      <span v-if="touched">{{ live }}</span>
    </p>
  </div>
</template>

<style scoped>
.baukasten-platz {
  margin: 0 0 0.75rem;
  padding: 0.5rem;
  border: 1px solid var(--page-border);
  border-radius: 0.5rem;
}
.baukasten-platz legend {
  padding: 0 0.25rem;
  color: var(--page-text);
}
.baukasten-reihe {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  align-items: center;
}
.baukasten-stein {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 3rem;
  min-height: 2.75rem;
  padding: 0 0.9rem;
  border: 2px solid transparent;
  border-radius: 0.4rem;
  font-family: "DejaVu Sans Mono", Menlo, Consolas, monospace;
  font-size: 1.25rem;
  cursor: pointer;
}
.baukasten-stein input {
  position: absolute;
  opacity: 0;
  width: 1px;
  height: 1px;
}
.baukasten-stein:has(input:focus-visible) {
  outline: 3px solid var(--page-accent);
  outline-offset: 3px;
}
.baukasten-gewaehlt {
  border-color: var(--page-text);
  box-shadow:
    0 0 0 3px var(--page-background),
    0 0 0 5px var(--page-text);
}
.baukasten-gewaehlt::before {
  content: "●";
  margin-right: 0.4rem;
  font-size: 0.8em;
}
/* the shapes of the stone kinds, a mark besides the colour */
.baukasten-form-keil {
  min-width: 2.25rem;
  padding: 0 0.6rem;
  clip-path: polygon(0 0, 100% 0, 85% 100%, 15% 100%);
}
.baukasten-form-sechseck {
  clip-path: polygon(14% 0, 86% 0, 100% 50%, 86% 100%, 14% 100%, 0 50%);
  padding: 0 1.2rem;
}
.baukasten-form-kerbe {
  clip-path: polygon(0 0, 100% 0, 100% 100%, 0 100%, 0.7rem 50%);
  padding-left: 1.3rem;
}
.baukasten-form-spitze {
  clip-path: polygon(0 0, calc(100% - 0.7rem) 0, 100% 50%, calc(100% - 0.7rem) 100%, 0 100%);
  padding-right: 1.3rem;
}
.baukasten-form-streifen {
  background-image: repeating-linear-gradient(45deg, rgb(255 255 255 / 18%) 0 4px, transparent 4px 10px);
}
/* passive ending: a zigzag edge on the left (three teeth), unlike the single notch of the active ending */
.baukasten-form-zacken {
  clip-path: polygon(0 0, 100% 0, 100% 100%, 0 100%, 0.5rem 83%, 0 67%, 0.5rem 50%, 0 33%, 0.5rem 17%);
  padding-left: 1.2rem;
}
/* passive infinitive ending: the zigzag edge and the point of the infinitive */
.baukasten-form-zackenspitze {
  clip-path: polygon(
    0 0,
    calc(100% - 0.7rem) 0,
    100% 50%,
    calc(100% - 0.7rem) 100%,
    0 100%,
    0.5rem 83%,
    0 67%,
    0.5rem 50%,
    0 33%,
    0.5rem 17%
  );
  padding: 0 1.3rem 0 1.2rem;
}
/* PPP: a corner cut off at the top right, like a flag */
.baukasten-form-fahne {
  clip-path: polygon(0 0, calc(100% - 0.8rem) 0, 100% 0.8rem, 100% 100%, 0 100%);
  padding-right: 1.2rem;
}
/* the form of esse: a word of its own, an oval with a thick border */
.baukasten-form-oval {
  border-radius: 999px;
  border: 3px solid #1a1a1a;
}
.baukasten-gewaehlt.baukasten-form-oval {
  border-color: #1a1a1a;
}
.baukasten-neutral {
  background: var(--page-surface);
  color: var(--page-text);
  border-color: var(--page-border);
}
.baukasten-ergebnis {
  margin-top: 0.5rem;
  gap: 0.25rem;
}
.baukasten-klein {
  cursor: default;
  background: var(--page-surface);
  color: var(--page-text);
  border: 1px dashed var(--page-border);
}
/* each letter but the last is a button: pressed, a cut stands after it (a thick bar on its right) */
.baukasten-zerlegen {
  gap: 1px;
  font-family: "DejaVu Sans Mono", Menlo, Consolas, monospace;
  font-size: 1.2rem;
}
.baukasten-buchstabe,
.baukasten-schnitt {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 1.375rem;
  min-height: 2.75rem;
  padding: 0;
}
.baukasten-schnitt {
  border: 1px solid var(--page-border);
  border-right: 4px solid transparent;
  border-radius: 0.3rem;
  background: var(--page-surface);
  color: var(--page-text);
  font: inherit;
  cursor: pointer;
}
.baukasten-schnitt[aria-pressed="true"] {
  border-right-color: var(--page-accent);
  font-weight: 700;
}
.baukasten-hinweis {
  margin: 0 0 0.5rem;
  color: var(--page-muted);
}
.baukasten-live {
  min-height: 1.5rem;
  color: var(--page-text);
}
</style>
