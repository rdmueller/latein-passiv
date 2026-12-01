---
# Read by the hooks, the review, the evals. Schema: @lernapps/tooling/guidance/plan-front-matter.v1.schema.json
# Written by `lernapps plan` and the hooks. Never change a key or a value by hand.
# Archetype, null until chosen in Explore. Allowed values: explainer, interactive, quiz.
archetype: explainer
# Current phase. Allowed values: explore, plan, code, commit.
phase: commit
# prePushFailures: failed pre-push runs, written by the hook.
prePushFailures: 0
# failedChecks: failed rules and runs, written by lernapps check and the hooks.
failedChecks: { checks-pass: 2 }
---

# Plan: latein-passiv, first version

<!--
For you, the assistant. The process is in AGENTS.md; this plan holds the method.
- `npx --no -- lernapps plan next` prints the task to do now, `plan done` ticks it and prints the next one.
- You write only below Goal, Key decisions, Notes, Answers, Entry draft, Content method and Retrospective, in the
  creator's language. Delete the comment of a section once the section is filled.
- Work on the branch `work`, locally: push nothing before Commit.
-->

*Started 2026-12-01. Explore, Plan, Code, Commit.*

## Goal

Lernende der Klasse 9/10 (Latein als 2. Fremdsprache, 4. Lernjahr und später) sehen dieselbe Szene zweimal: einmal
aus Sicht des Täters (Aktiv), einmal aus Sicht des Betroffenen (Passiv). Sie bilden, bestimmen und übersetzen
danach alle Passivformen, fierī, die Infinitive Passiv, den AcI mit Infinitiv Passiv, Deponentien und Semideponentien.

## Key decisions

- Archetyp `explainer`: vom Orchestrator vor dem Start gesetzt; Seiten mit Erklärung und Übungen wie in den
  Schwester-Apps #531 und #534.
- Einheiten-App `subject: latein` (Karte: `explainerFocus: competency`), Stränge `formenlehre` und `satzlehre`; je Seite
  ein Strang.
- Bildsprache und `src/data/steine.yaml` des Konjugationsbaukastens (#531) übernommen: Stamm blau `rechteck`,
  Perfektstamm dunkelblau `streifen`, Bindevokal grau `keil`, Tempuszeichen orange `sechseck`, Personalendung lila
  `kerbe`, Infinitivendung magenta `spitze`. Neu (Creator: „Die Passiv-Endung braucht also Rot und eine eigene
  Form“; „PPP nicht grün“): `passiv-endung` rot mit Form `zacken` (Zackenkante links, drei Zacken), `ppp` braun mit Form
  `fahne` (abgeschrägte Ecke oben rechts), `esse-form` weißes Oval (`oval`); Grün bleibt für den Modus-Stein von #536.
  Kamera-Symbol zeigt die Blickrichtung.
- passiv-praesensstamm auf zwei Seiten: Seite 1 führt den Blickwechsel, die roten Steine und den Täter im Ablativ am
  Präsens ein; Seite 2 setzt die Tempuszeichen davor (Imperfekt, Futur, legeris/legēris). Grund: eine neue Idee je
  Seite und höchstens 350 Wörter. (guess)
- Futur II Passiv ist drin (Karte: iCan von passiv-perfektstamm nennt es). Infinitiv Futur Passiv (laudātum īrī) ist
  nicht drin (Karte verlangt ihn nicht).
- Rahmengeschichte: erfundene Schreiberin Livia (16) hält Neuigkeiten aus einer römischen Stadt auf einer
  Nachrichtentafel fest; der „Blickwechsel“ ist ihre Kamera: Wen rückt die Meldung ins Bild? Kapitel 3: ein erfundener
  Redner auf dem Forum (Deponentien: loquitur, hortātur). Keine historische Behauptung über eine reale Zeitung. (guess)
- Komponente `Baukasten` aus #531 übernommen (MIT, Quelltext vom Creator), Modi `bauen` und `zerlegen`; Creator:
  „Keine neue Komponente SteineTrennen. Übernimm den Baukasten aus #531.“ Neue Formen nur als CSS-Klassen und im
  Bild-Script `scripts/baukasten.ts`. Perfekt Passiv als zwei Teile (`ppp`, `esse-form`).
- Futur II Passiv: Seite erklärt knapp „vor einem Punkt in der Zukunft abgeschlossen“; Perfekt als deutsche Variante
  annehmen (Creator).
- Figuren: Livia (16, erfunden) und ein erfundener Redner (Kapitel 3, mit Rolle eingeführt); Creator: „Neue Figuren
  sind hier richtig.“
- Kein `scope`: keine `open-task` und kein Material des Creators (structure.md, „`scope`“).

## Notes

### Fach, Stränge, Kompetenzen (Karte `map/latein.yaml`, lernapps/apps, Stand 2026-12-01)

Einheiten-App, `subject: latein`. Alle sieben Kompetenzen Richtstufe 9-10, alle ohne App (Lücken).

| Kapitel | Seite (Datei) | Kompetenz (Strang) | requires |
|---|---|---|---|
| 1 Wer etwas erleidet | `blickwechsel/das-brauchst-du` | recap: `futur-i` | – |
| | `blickwechsel/passiv-praesens` | `passiv-praesensstamm` (formenlehre), Teil 1 | futur-i |
| | `blickwechsel/passiv-imperfekt-futur` | `passiv-praesensstamm` (formenlehre), Teil 2 | futur-i |
| | `blickwechsel/fieri` | `fieri` (formenlehre) | passiv-praesensstamm |
| 2 Passiv im Perfekt | `perfekt/das-brauchst-du` | recap: `ppp`, `esse-und-posse`, `infinitiv-perfekt`, `aci-vorzeitig` | – |
| | `perfekt/passiv-perfekt` | `passiv-perfektstamm` (formenlehre) | ppp, esse-und-posse, passiv-praesensstamm |
| | `perfekt/infinitive-passiv` | `infinitive-passiv` (formenlehre) | passiv-perfektstamm, infinitiv-perfekt |
| | `perfekt/aci-passiv` | `aci-passiv` (satzlehre) | aci-vorzeitig, infinitive-passiv |
| 3 Verkleidete Verben | `verkleidet/deponentien` | `deponentien` (formenlehre) | passiv-perfektstamm |
| | `verkleidet/semideponentien` | `semideponentien` (formenlehre) | deponentien |

- Kapitel 3 braucht nichts von außen (passiv-perfektstamm steht in Kapitel 2): keine Wiederholungsseite.
- Futur I (`futur-i`) übt keine Schwester-App (#531 hat kein Futur): Wiederholungsseite mit Tabelle -bō/-bis bzw.
  -am/-ēs, sonst Link auf die Karte.
- PPP (`ppp`) ist in #534 noch nicht gebaut: Die Wiederholung in Kapitel 2 zeigt die Bildung (4. Stammform, KNG wie
  bonus, -a, -um); `passiv-perfekt` erklärt sie zusätzlich in zwei Sätzen, damit die Seite ohne Wiederholung trägt.
- Täter mit ā/ab (Präpositionen mit Ablativ, #533) und Ablativ des Mittels (`ablativ-funktionen`, #533) sind keine
  `requires` von passiv-praesensstamm; die Seite erklärt sie knapp im Text. (guess)

### Wie Lernende hinkommen und welche Fehlvorstellung die Meldung fängt

- passiv-praesensstamm (1): leiten aus dem Blickwechsel ab, dass das Objekt zum Subjekt wird und der Täter in den
  Ablativ wandert; tauschen dann die lila gegen rote Endungen. Fehlvorstellung: Passiv = Vergangenheit („wird
  gelobt“ als „lobte“); der Ablativ ā patre als Subjekt gelesen.
- passiv-praesensstamm (2): setzen das Tempuszeichen aus dem Aktiv ein (-ba-, -bi-/-e-) und hängen rote Endungen an.
  Fehlvorstellung: legeris (Präsens) = legēris (Futur); laudāberis falsch wie laudābiris.
- fieri: sehen, dass fierī das Passiv von facere vertritt; wählen je Satz eine Lesart. Fehlvorstellung: fit immer
  „wird“; fīunt als Aktiv „sie machen“.
- passiv-perfektstamm: bauen aus zwei Steinen (PPP + esse) und stimmen das PPP mit dem Subjekt ab. Fehlvorstellung:
  laudātus est = „ist gelobt“ (Zustand) oder „wird gelobt“ (Präsens wegen est); PPP ohne KNG.
- infinitive-passiv: leiten Infinitiv Präsens Passiv aus -re → -rī, kons./gem. -ere → -ī ab; Infinitiv Perfekt Passiv
  als PPP + esse. Fehlvorstellung: *legerī; Infinitiv Passiv als Aktiv übersetzt.
- aci-passiv: wenden das Zeitverhältnis aus #534 an; PPP stimmt mit dem Subjektsakkusativ. Fehlvorstellung: captam
  esse als „erobert zu sein“ (Zustand) statt „erobert worden ist“; KNG mit dem Subjekt des Kerns.
- deponentien: erkennen rote Endungen und übersetzen trotzdem aktiv („verkleidet“: die Kamera zeigt den Täter).
  Fehlvorstellung: hortātur = „er wird ermahnt“.
- semideponentien: vergleichen Präsens (Aktivendungen) und Perfekt (PPP + esse) desselben Verbs. Fehlvorstellung:
  ausus est = „er ist gewagt worden“.

### Prüfungen der ganzen App (behoben)

- Fachprüfung (31 Befunde): Lösungen in anderen Übungen, Merke oder Tabellen derselben Seite (fierī, Infinitive,
  AcI, Semideponentien) ersetzt; fierī-Lesarten eindeutig; Makron laudā|bā|tur; Legende Bindevokal; weitere
  Übersetzungen (falls, ohne Artikel, Synonyme); „vier wichtige“, „fast nur“; Rückmeldungen präzisiert.
- Lernenden-Check: Marcus eingeführt (17, Nachbar) und nur in einer Rolle; Glossen (cadit, venit, regeris, dūcere,
  vēnisse, Quid fit?, puer, cīvis, tum); Krieg auf der Perfekt-Seite eingeführt; Bote auf 2.2/2.3 gleich; Kern
  erklärt; Leerzeichen bei PPP + esse im Baukasten; Glossar um Futur II, Deponens, Semideponens ergänzt; weitere
  Übersetzungen. Nicht änderbar (Runtime): Link-Text der Wiederholung zeigt die id; Tabellen-Feedback nennt den
  Zellinhalt; „Worum geht es?“ wiederholt das Intro (gewollt, recap-no-setting).
- Während des Lernenden-Checks habe ich einmal neu gebaut; der Prüfer hat fierī und 1.2 danach neu gespielt.

### Umfang

- Drin: Indikativ Passiv aller Tempora (Präsens, Imperfekt, Futur I, Perfekt, Plusquamperfekt, Futur II) in allen
  Konjugationen (a, e, kons., i, gemischt), fierī (Präsens, Imperfekt, Futur, Infinitiv, Perfekt factus sum),
  Infinitiv Präsens und Perfekt Passiv, AcI mit Infinitiv Passiv (gleichzeitig, vorzeitig), Deponentien aus allen
  Konjugationen, die vier Semideponentien audēre, gaudēre, solēre, cōnfīdere.
- Nicht drin: Aktivformen (#531); PPP als Partizipialkonstruktion (#534); Konjunktiv (#536); Infinitiv Futur Passiv;
  Imperativ Passiv/Deponens; Partizipien der Deponentien außer einem Satz zur aktiven Bedeutung des PPP.
- Sprache: Deutsch, lateinische Beispiele mit Makrons. Kein Hören und Sprechen: für Latein gibt es keine Stimme
  (README: nur en, fr, es, it); Aussprachehinweise als Text (restituiert).
- Was die App nicht kann: Sie prüft nur Geschriebenes; eine nicht gelistete richtige Übersetzung zählt als falsch.

### Quellen

- Lernlandkarte `map/latein.yaml` (lernapps/apps, geklont am 2026-12-01): ids, iCan, requires – geprüft.
- Live-Schwester-Apps, geöffnet: #531 (Seiten imperfekt, Bild-SVGs: Farben/Formen der Steine), #534
  (aci/vorher-geschehen, aci/gestern-gemeldet: Zeitverhältnis, Tempus der Übersetzung), #533
  (kasus/ablativ-funktionen) – geprüft.
- Makrons und Stammformen jedes Lemmas: Wiktionary (de/en), in Code je Lemma, Liste im Content-Guide – noch offen.
- Wikipedia (Hintergrund Nachrichten in Rom): HTTP 429, nicht geprüft; darum keine historische Behauptung im Text.

## Explore

<!--
- Find out what the app teaches, for whom, how much and how it looks. Ask; write no code, run no `create`.
- An answer counts only in the creator's words under "Answers". At most 2 questions per message, one topic each.
-->

### Tasks

- [x] Check the start: the folder `.agents/skills/lernapps-app` exists (else stop and tell the creator that the folder
      was not started with `init`), and `git branch --show-current` prints `work` (else `git switch -c work`).
- [x] Load skill `lernapps-app`. Tell the creator in two sentences what a lernapps app is and where it will live: at
      their own address, free and public, and once listed as a copy on lernapps.net. Say that the technical part
      (GitHub) comes at the end and that you do it.
- [x] Interview: ask the topics "Goal" and "Learners" of "Answers".
- [x] Load skill `lernapps-map-assignment` and read the learning map of the subject as it says. The creator brings
      the content themselves (material, a word list, the pages): note under "Notes" which competencies of the map it
      covers. Else write the skill's assignment, with its story; the creator's yes answers the topics Content and
      Amount. A subject without a map: skip this task and say so.
- [x] Load skill `lernapps-exercise-patterns` and read its reference for the subject. Note under "Notes" how learners
      will practise what the goal names.
- [x] Choose the archetype as skill `lernapps-app` says: read the README of each archetype in question, then tell the
      creator in plain words what the chosen one can and cannot do. Write the archetype and its reason under "Key
      decisions".
- [x] (skipped: Archetyp vom Orchestrator vor dem Start gesetzt) Run `npx --no -- lernapps skills --archetype <name>` with the chosen archetype. It installs the archetype's
      skills and adds the archetype's tasks to this plan.
- [x] Load skill `lernapps-explainer-design`. An explainer has the look of the runtime: write "fixed by the
      archetype" under the topic "Look and feel" of "Answers".
- [x] Interview: ask every other topic of "Answers", in order. Leave out only a topic that an answer of the creator
      already covers, and note which answer. A topic nobody answered is asked once before you write an assumption
      with "(guess)".
- [x] Load skill `lernapps-content-research` and research as it says. Write under "Notes": the strand or subject, the
      competencies by chapter with their ids, the sources you opened.
- [x] Write under "Notes" which competency goes on which page and which pages form a chapter, as "Map the content" of
      skill `lernapps-explainer-design` says. Per page, name the prerequisites the app does not practise.
- [x] Write under "Notes", one line per competency: how learners get there (they derive it, they do not only read it
      off), and which misconception the feedback catches.
- [x] Write under "Notes" the scope: what is in, what is out and why, the data range (for example "all main-group
      elements", never a silent "1–20"), the languages.
- [x] **Checkpoint:** research. Show in plain words: the strand or why none, the competencies by chapter, the didactic
      approach, the scope, every "(guess)", the sources and what is unchecked, the archetype and its reason. Stop and
      wait. Changes: change them, then ask again.
      Creator: Go für Recherche und Plan, mit drei Änderungen. 1. Keine neue Komponente SteineTrennen, übernimm den Baukasten aus #531. 2. Passiv-Endung braucht Rot und eine eigene Form. 3. PPP nicht grün. Livia (16) und die Nachrichtentafel passen gut für Kl. 9/10. Weiter mit der Musterseite (1.1 passiv-praesens).

### Answers

<!-- The interview: per topic the creator's answer, in their words. Keep the topics. -->

Quelle: Bauauftrag des Orchestrators (Creator) zu lernapps/apps#535, wörtlich zitiert, wo in Anführungszeichen.

- Goal: „Ich weiß, dass das Passiv dieselbe Handlung aus der Sicht des Betroffenen zeigt, und kann Passivformen und
  Deponentien bilden, bestimmen und übersetzen.“
- Learners: „Klasse 9/10“, „Latein ist die 2. Fremdsprache; 9-10 = 4. Lernjahr und später. Reflexionssprache Deutsch.“
- Model and focus: „Der Konjugationsbaukasten von #531 … bekommt einen ‚Blickwechsel‘: dieselbe Szene zweimal, einmal
  aus Sicht des Täters (Aktiv), einmal aus Sicht des Betroffenen (Passiv); ein Kamera-Symbol zeigt die Blickrichtung.“
- Hurdles: „legeris (Präsens, kurzes e) gegen legēris (Futur)“; „laudātus est = ‚ist gelobt worden‘ / ‚wurde
  gelobt‘ …, nicht ‚ist gelobt‘ (Zustandspassiv)“; Infinitiv „legī, capī“ statt *legerī; PPP-KNG mit dem Subjekt bzw.
  Subjektsakkusativ; Deponentien „aktiv übersetzen“; Semideponentien „nur im Perfekt verkleidet“.
- Content: ich schreibe ihn nach Karte, Bauauftrag und Schwester-Apps; kein Material des Creators.
- Amount: „alle 9-10, daher erste Version = alle drei Kapitel“, 7 Bausteine.
- Languages: Deutsch (Erklärung), Latein (Beispiele). (aus „Reflexionssprache Deutsch“)
- Look and feel: fixed by the archetype.
- Terms: „Begriffe der Schwester-Apps übernehmen“: Stein, Stamm, Perfektstamm, Bindevokal, Tempuszeichen,
  Personalendung (#531); Kern, Baustein, andocken (#532); Subjektsakkusativ, gleichzeitig, vorzeitig, Zeitverhältnis
  (#534). Neu aus dem Auftrag: Blickwechsel, Kamera, Täter, Betroffener, Passivendung, „verkleidete Verben“.
- Finding the app: Passiv Latein, Deponentien, Semideponentien, fieri, AcI Passiv, Infinitiv Passiv, Klasse 9 10.
  (guess)

## Plan

<!--
- Map the confirmed content onto the archetype. No new content questions: a gap in the content goes back to Explore.
- The creator confirms the plan in one read. After the yes you work on your own.
-->

### Tasks

- [x] Map the content as "Map the content" of skill `lernapps-explainer-design` says, and write the result under
      "Content method".
- [x] Choose a pattern per competency as skill `lernapps-exercise-patterns` says, and add it to "Content method".
- [x] Add to "Content method" one line per page, as "Engagement" of skill `lernapps-explainer-design` says: the
      opening task, the change of activity, the reward, the story.
- [x] Add the tasks of Code, each one a piece of work that ends in a commit. First the pattern: one complete page or
      screen, `npx --no -- lernapps plan add --at pattern "<task>"`. Then the others, one call each:
      `npx --no -- lernapps plan add --at pages "<task>"`. Each task says what it builds and what it shows.
- [x] Draw a sketch of each screen, component or interactive exercise: a static SVG or image, or the steps with what
      learners see after each. Keep the files in `.vibe/sketches/`.
- [x] Show the creator, short: goal, competencies by chapter, the Code tasks, the sketches, and the content method in
      plain words (what learners see and do, what the app cannot do). At most 2 questions.
- [x] **Checkpoint:** confirm the plan and the content method. Stop and wait for an explicit yes. Changes: change
      them, then ask again.
      Creator: Go für Recherche und Plan (Checkpoint a deckt Recherche und Plan zusammen), mit den drei Änderungen Baukasten aus #531, rote Passiv-Endung mit eigener Form, PPP nicht grün. Weiter mit der Musterseite.

### Content method

Entwurf, wird nach dem Ja in die Plan-Aufgaben übernommen.

**Muster** (Kürzel für die Seitenliste):
- W = `language-task` mode `write` mit `cue` (Form bilden: „laudāre · 3. Pers. Pl. · Imperfekt Passiv“), `accents: ok`.
- T = `language-task` mode `table` (Formenreihe mit Lücken), nie direkt unter der gleichen Tabelle der Erklärung.
- C = `language-task` mode `choice` (Lücke im lateinischen Satz, Ablenker = echte Nachbarformen).
- Ü = `language-task` Übersetzung la → de mit allen gleichwertigen Varianten ausgeschrieben (Vorgangspassiv, „man“
  wo passend; Perfekt: „wurde gelobt“ und „ist gelobt worden“), `mistakes` für Zustandspassiv/Aktiv-Lesart.
- U = Umformen Aktiv ↔ Passiv („Blickwechsel“) als `write`.
- Z = `matching` (Form ↔ Bestimmung oder Übersetzung, mit `distractors`).
- E = `single-choice` mit `info` je Option; R = `true-false` mit `hint`; O = `ordering` (Steine/Wörter ordnen).
- K = Komponente `Baukasten` (#531): `bauen` (je Platz eine Radiogruppe) oder `zerlegen` (Trennstriche zwischen
  Buchstaben); prüft jeden Platz, `reason` nennt die Regel des ersten falschen Platzes. Kann nicht prüfen, ob die
  Lernenden die Bedeutung verstehen.

**Bilder** (SVG von Hand, große Schrift, Legende Farbe + Form, bei 360 px lesbar):
- „Blickwechsel“-Doppelbild: oben Szene mit Kamera auf den Täter (Aktivsatz in Steinen), unten Kamera auf den
  Betroffenen (Passivsatz); Pfeil zeigt, wie Akkusativ → Nominativ und Nominativ → ā/ab + Ablativ wandert.
  Lernhandlung: Sie verfolgen, welches Wort wohin wandert, und sagen dann selbst, wer im Passivsatz Subjekt ist.
- Baukasten-Bilder je Seite: Stamm + (Tempuszeichen) + rote Passivendung; Perfekt: grüner PPP-Stein + esse-Wort;
  Deponens: rote Endung mit „Maske“ und Kamera auf den Täter. Lernhandlung: Steine vergleichen, Unterschied benennen.
- Zeitleiste für AcI Passiv im Stil von #534 (rote Marke Kern, blauer Punkt AcI-Handlung).

**Daten:** keine `generated` (Formen hängen an Stammformen, Fehler sind sprachlich); Wörter in den `vocabulary`-
Blöcken je Seite; Lemma-Liste mit Makrons im Content-Guide.

**Seiten** (Einstieg → Wechsel → Belohnung → Geschichte; Übungen leicht → schwer):

| Seite | Einstieg | Übungen | Belohnung / Geschichte |
|---|---|---|---|
| 1.0 recap futur-i | Selbstcheck: 2 Fragen zu vocābit/mittet | ≤ 2 | kein Setting |
| 1.1 passiv-praesens | Zwei Meldungen, eine Szene: „Wer steht im Bild?“ (E) | Z, K, U, Ü, C | Livia schreibt die Meldung um; nächste Meldung von gestern |
| 1.2 passiv-imperfekt-futur | „legeris oder legēris – wann?“ (E) | O, T, R (legeris), W, Ü | Tafel mit Ankündigungen für morgen |
| 1.3 fieri | „Quid fit? – Was …?“ drei Lesarten (E) | Z, C, W, Ü | Gerücht auf dem Markt |
| 2.0 recap ppp, esse, inf. perf., AcI vorzeitig | Selbstcheck je Kompetenz in einem Satz | ≤ 2 | kein Setting |
| 2.1 passiv-perfekt | „laudātus est – ist gelobt?“ (E, Ablenker Zustandspassiv) | K, T (KNG), Z, Ü, W | Meldung vom Brand des Vortags |
| 2.2 infinitive-passiv | Vier Infinitive: welcher ist passiv? (Z) | R (legī), W, C, Ü | Livia notiert, was getan werden muss |
| 2.3 aci-passiv | „Nūntius dīcit urbem captam esse“ – wann erobert? (E) | Zeitleiste, Z, C (KNG), Ü, O | Bote auf dem Forum |
| 3.1 deponentien | „hortātur – wer ermahnt?“ (E, Ablenker „wird ermahnt“) | Z, K, W, Ü, R | Redner auf dem Forum |
| 3.2 semideponentien | audet vs. ausus est (E) | T, C, Ü, W; Abschluss-Rückblick | Livia wagt die letzte Meldung; Rückblick über die App |

Jede Seite: Einstieg → Erklärung mit Bild → „Merke“ (Fehlvorstellung) → `vocabulary` → ≥ 4 Übungen, Mischung wechselt
(keine Seite mit derselben Menge wie die Hälfte der anderen).

**Wiederholungsseiten:** 1.0 (futur-i) und 2.0 (ppp, esse-und-posse, infinitiv-perfekt, aci-vorzeitig): je
`recap: [latein/…]`, kein Setting, keine Figuren, ≤ 2 Übungen; Text nennt jede Kompetenz mit `name.de`.

**Später:** neues Kapitel = Ordner unter `src/`, Seiten mit `competencies`, Bildsprache und Muster aus dem
Content-Guide.

## Code

<!--
- Build the app, locally on `work`, on your own. After each task: `plan done`, then one commit with the work and this
  plan. The hooks check each commit; a failing check is fixed from its message, as skill `lernapps-cli` says.
- What you cannot decide: choose, write it under "Key decisions" with "(guess)", go on.
- The creator asks for a change: say your reading in one sentence first, then change every place it holds for
  (`feedback-applied-everywhere`).
-->

### Tasks

- [x] Load skill `lernapps-cli`. Create the app as its section "Create" says:
      `npx --no -- lernapps create --archetype explainer`.
- [x] Fill the content guide `.agents/skills/app-content/SKILL.md` from "Notes" and "Content method": every heading,
      no "FILL IN" left. Commit it before any content.
- [x] Load skill `lernapps-explainer`.
- [x] Load skill `lernapps-content-questions`. Read whole, with your file tool:
      `.agents/skills/lernapps-explainer/references/blocks.md` and
      `.agents/skills/lernapps-explainer/references/exercises.md`. A foreign language: also
      `references/language-tasks.md` in the same folder. A component in the plan: also `references/components.md`.
- [x] Decide whether the app needs `scope`, as "`scope`" in
      `.agents/skills/lernapps-explainer/references/structure.md` says. Write the choice under "Key decisions".
- [x] Musterseite 1.1 blickwechsel/passiv-praesens: Baukasten mit steine.yaml (neue Formen welle, fahne, oval), Bild-Script, Blickwechsel-Bild, Einstieg, Erklärung, Wörter, ≥ 4 Übungen; zeigt den Blickwechsel und die roten Passivendungen im Präsens
<!-- tasks: pattern (1 added): the one page or screen that is the pattern for the others -->
- [x] **Checkpoint:** the pattern page. Load skill `lernapps-learner-check` and do its learner check on the page. Fix
      what it finds. Then show the creator the page and ask whether the others may follow it. Stop and wait. A
      change: change the pattern first.
      Creator: Musterseite freigegeben. Die übrigen Seiten dürfen diesem Muster folgen. Für 1.2 legeris/legēris, -beris/-bitur gegen -ēris/-ētur; 2.1 ist gelobt worden/wurde gelobt annehmen, ist gelobt ablehnen, Futur II mit Perfekt-Variante; 2.3 Tempusregeln wie #534; 3.x zuerst Fehlvorstellung wird ermahnt aufdecken.
- [x] Seite 1.0 blickwechsel/das-brauchst-du (recap futur-i); zeigt die Futurformen als Selbstcheck
- [x] Seite 1.2 blickwechsel/passiv-imperfekt-futur; zeigt Tempuszeichen + Passivendung, legeris/legēris
- [x] Seite 1.3 blickwechsel/fieri; zeigt die Formen und drei Lesarten von fierī
- [x] Seite 2.0 perfekt/das-brauchst-du (recap ppp, esse-und-posse, infinitiv-perfekt, aci-vorzeitig)
- [x] Seite 2.1 perfekt/passiv-perfekt; zeigt den Zwei-Stein-Bau PPP + esse mit KNG, Perfekt, Plusquamperfekt, Futur II
- [x] Seite 2.2 perfekt/infinitive-passiv; zeigt Infinitiv Präsens und Perfekt Passiv
- [x] Seite 2.3 perfekt/aci-passiv; zeigt den AcI mit Infinitiv Passiv auf der Zeitleiste
- [x] Seite 3.1 verkleidet/deponentien; zeigt verkleidete Verben aller Konjugationen
- [x] Seite 3.2 verkleidet/semideponentien; zeigt Verben, die nur im Perfekt verkleidet sind, mit Rückblick
<!-- tasks: pages (9 added): the other pages or screens, after the pattern -->
- [x] Update the content guide so that it describes the app as built (`app-content-matches`).
- [x] Run `npx --no -- lernapps check` until it passes.
- [x] Look at every screen and state, at 360 px and on a desktop, as "Look at the app" of skill `lernapps-cli` says.
      Compare each with its sketch.
- [x] Do the whole-app check of skill `lernapps-learner-check`. Fix what it finds and write under "Notes" what you
      fixed.

## Commit

<!--
- Put the app on GitHub, publish it with the creator's yes, then list it. A push to `main` publishes.
- Open the pull requests (to `main`, to the catalog) without asking: they publish nothing.
- The creator asked to stop before publishing (a trial): stop here and say so.
-->

### Tasks

- [x] Load skill `lernapps-explainer-self-assessment`. Add the self-assessment as it says, or write under "Key
      decisions" why the app has none. Commit.
- [x] (skipped: Repo, gh-pages und Pages hat der Orchestrator vor dem Start eingerichtet) Load skill `lernapps-github`. Set up the repository and Pages as it says. Ask for the repository's name and
      every click only the creator can make, in one message.
- [x] Push `work`, open the preview pull request and see its checks to green, as skill `lernapps-github` says.
- [x] **Checkpoint:** publish. Show what the app does and the preview link from the comment "Vorschau der App". Ask
      whether it may go online. Stop and wait for the yes.
      Creator: Ja, darf online. Die Nachprüfung ist geprüft. Nr. 14 ist vertretbar. „durch den Lehrer“ im Plan-PR als Variante annehmen, still richtig.
- [x] (skipped: Squash-Merge von PR 1 hat der Mensch gemacht, nicht der Builder) Load skill `lernapps-commit`. Publish as skill `lernapps-github` says: `work` into `main` as one squash commit,
      the run of `Pages` watched to its end.
- [x] Open the address the job `deploy` printed and confirm that the app shows. Never use a derived address.
- [x] Load skill `lernapps-listing`. Write the entry under "Entry draft" as it says, with the creator's answer to
      "Finding the app".
- [x] Fill the retrospective.
- [x] (skipped: Plan geht per Pull Request nach main, den Merge macht der Mensch) Commit this plan on `main` and push it: the listing check and the review read it there.
- [x] **Checkpoint:** list. Open the listing pull request as skill `lernapps-listing` says, without asking first: the
      pull request is the review. See it to "bestanden", then show the creator the pull request and its result.
      Creator: Eintrag im Fork bereit, Listing-Prüfung bestanden; Listing-PR öffnet der Mensch.
- [x] (skipped: Plan geht mit Pull Request 2 nach main, den Merge macht der Mensch) If the plan changed since its last push, commit it on `main` and push again.

### Entry draft

Entwurf ohne `commit` (kommt nach dem Merge vom Orchestrator).

```yaml
# yaml-language-server: $schema=https://lernapps.net/apps/schemas/entry.v1.schema.json
title: "Blickwechsel: das Passiv und die Deponentien"
subject: latein
grades: [9, 10]
summary: >-
  Du siehst dieselbe Szene zweimal: einmal mit der Kamera auf dem Täter (Aktiv), einmal auf dem Betroffenen
  (Passiv). Im Konjugationsbaukasten baust du Passivformen aus roten Steinen und aus PPP und esse, übersetzt fierī,
  die Infinitive Passiv und den AcI mit Infinitiv Passiv und entlarvst Deponentien als verkleidete Verben.
url: https://rdmueller.github.io/latein-passiv/
keywords:
  - Passiv Latein
  - Perfekt Passiv
  - PPP
  - fieri
  - Infinitiv Passiv
  - AcI Passiv
  - Deponentien
  - Semideponentien
  - Konjugationsbaukasten
creator:
  name: Ralf D. Müller
  url: https://github.com/rdmueller
source: https://github.com/rdmueller/latein-passiv
fitness:
  account: false
  install: false
  storage: device
  thirdParty: none
  checked: false
```

## Retrospective

<!-- At the end of Commit, before the listing pull request. Facts, short, no names. Read by review and evals. -->

### Phases reached

commit; Recherche und Plan bestätigt (Checkpoint a), Musterseite bestätigt (b), Veröffentlichen bestätigt (c) nach
einer Nachprüfung. PR #1 squash-gemergt (b714c26), Pages-Lauf grün, App live unter
https://rdmueller.github.io/latein-passiv/ (Adresse aus dem Job deploy). Katalogeintrag im Fork (commit b714c26), Listing-Prüfung bestanden; den Listing-PR öffnet der Mensch.

### Creator turns after the plan

5 Nachrichten des Creators (Orchestrator) nach der Bestätigung:
1. Musterseite freigegeben, Hinweise für 1.2, 2.1, 2.3, 3.x.
2. Checkpoint (c) fast: Nachprüfung des Diffs vor dem Merge verlangt.
3. Checkpoint (c) Ja; „durch den Lehrer“ später als Variante annehmen.
4. Korrektur dazu: still als richtig annehmen, kein Hinweis.
5. (keine weitere bis zum Merge)

### Where I had to guess

- Rahmengeschichte Livia/Nachrichtentafel und Redner: vorgeschlagen, vom Creator bestätigt.
- passiv-praesensstamm auf zwei Seiten (Begründung im Guide); Futur II drin, Infinitiv Futur Passiv nicht (Karte).
- Infinitiv Präsens Passiv (legī) auf infinitive-passiv statt auf 1.2, weil die Karte ihn als eigene Kompetenz führt.
- Steinformen zacken/zackenspitze/fahne/oval und Farben #b3261e/#7a4a1e; Leerzeichen vor der esse-Form in der
  Live-Zeile des Baukastens (einzige Code-Änderung außer CSS).
- Wiederholungsseite 1.0 vor der Musterseite gebaut (sonst Warnung prerequisites-in-order).
- Kein `scope` (keine open-task, kein Material des Creators).
- Lücken der Notation: language-task kennt kein „richtig mit Hinweis“; Tabellen-Feedback nennt die Lösung; Link-Text
  der Wiederholung zeigt die id (als Tooling-Funde gemeldet).
- Panne: einmal neu gebaut, während der Lernenden-Check lief; danach nie mehr.
