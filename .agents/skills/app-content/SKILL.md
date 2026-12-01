---
name: app-content
description: Use for any content work in this app - researching, writing, extending, correcting or reviewing its competencies, chapters, pages, rounds, questions, exercises, figures, terms or sources. This app's own content decisions; they take precedence over the generic lernapps content skills. Load it before you change any content.
---

# Content guide of this app

„Blickwechsel: das Passiv und die Deponentien“ (lernapps/apps#535), App-ID `latein-passiv`. Eine Einheiten-App für
Latein als 2. Fremdsprache, Klasse 9/10 (4. Lernjahr und später). Sie setzt den Konjugationsbaukasten von
`latein-konjugation` (#531) fort: Das Passiv bekommt rote Steine, und ein Kamera-Symbol zeigt, wen ein Satz ins Bild
rückt.

## Curriculum

- Grundlage ist die Lernlandkarte `map/latein.yaml` in lernapps/apps (Richtstufe 9-10), kein Lehrplan eines Landes.
  Die Karte stützt sich auf HE, BY und NW; die Kommentarzeilen der Karte nennen die Stellen.
- Kein Material des Creators. Der Bauauftrag des Orchestrators (#535) legt Zuschnitt, Didaktik und fachliche
  Sorgfalt fest; er steht im Plan `.vibe/plans/01-latein-passiv.md` unter „Answers“ und „Key decisions“.

## Competencies

Einheiten-App: `subject: latein` in `src/app.yaml`, Stränge `formenlehre` und `satzlehre`, je Seite ein Strang.

Kapitel 1 `blickwechsel` – Wer etwas erleidet

- `das-brauchst-du`: recap `latein/futur-i` („Futur I Aktiv“).
- `passiv-praesens`: `passiv-praesensstamm`, Teil 1 – „Ich kann das Passiv im Präsens, Imperfekt und Futur I an den
  Passivendungen erkennen und bilden.“ Hier: Blickwechsel, Passivendungen im Präsens, Täter im Ablativ.
- `passiv-imperfekt-futur`: `passiv-praesensstamm`, Teil 2 – Imperfekt und Futur I Passiv, legeris/legēris.
- `fieri`: `fieri` – „Ich kann die Formen von fieri erkennen und je nach Satz mit ‚werden‘, ‚geschehen‘ oder
  ‚gemacht werden‘ übersetzen.“

Kapitel 2 `perfekt` – Passiv im Perfekt

- `das-brauchst-du`: recap `latein/ppp`, `latein/esse-und-posse`, `latein/infinitiv-perfekt`, `latein/aci-vorzeitig`.
- `passiv-perfekt`: `passiv-perfektstamm` – „Ich kann Perfekt, Plusquamperfekt und Futur II Passiv aus PPP und esse
  bilden und erkennen.“
- `infinitive-passiv`: `infinitive-passiv` – „Ich kann den Infinitiv Präsens Passiv (vocari, mitti) und den Infinitiv
  Perfekt Passiv (vocatum esse) erkennen.“
- `aci-passiv`: `aci-passiv` (satzlehre) – „Ich kann einen AcI mit passivem Infinitiv erkennen und übersetzen.“

Kapitel 3 `verkleidet` – Verkleidete Verben (keine Wiederholungsseite: alles steht in Kapitel 1 und 2)

- `deponentien`: `deponentien` – „Ich kann Deponentien erkennen, die passive Formen, aber aktive Bedeutung haben,
  zum Beispiel hortatur ‚er ermahnt‘.“
- `semideponentien`: `semideponentien` – „Ich kann Semideponentien wie audere, ausus sum erkennen und richtig
  übersetzen.“

Übungs-ids je Seite (gebaut):

| Seite | Übungen |
|---|---|
| `blickwechsel/das-brauchst-du` | `futur-erkennen` |
| `blickwechsel/passiv-praesens` | `was-gleich-bleibt`, `formen-zuordnen`, `baukasten-passiv`, `taeter-finden`, `blick-wechseln`, `meldungen-uebersetzen` |
| `blickwechsel/passiv-imperfekt-futur` | `wann-gelesen`, `legeris-zeit`, `baukasten-zeiten`, `futur-tabelle`, `formen-bilden`, `futur-waehlen`, `meldungen-uebersetzen` |
| `blickwechsel/fieri` | `quid-fit`, `lesart-zuordnen`, `fieri-formen`, `fieri-tabelle`, `lesart-waehlen`, `geruechte-uebersetzen` |
| `perfekt/das-brauchst-du` | `ppp-kng` |
| `perfekt/passiv-perfekt` | `brand-meldung`, `baukasten-perfekt`, `zeiten-zuordnen`, `formen-bilden`, `meldungen-uebersetzen` |
| `perfekt/infinitive-passiv` | `liste-punkt`, `legere-infinitiv`, `infinitive-zuordnen`, `baukasten-infinitiv`, `infinitiv-waehlen`, `liste-uebersetzen` |
| `perfekt/aci-passiv` | `wann-besiegt`, `ppp-im-aci`, `aci-zuordnen`, `tor-zeit`, `meldung-uebersetzen` |
| `verkleidet/deponentien` | `redner-uebersetzen`, `deponentien-zuordnen`, `livia-fuerchtet`, `baukasten-deponens`, `formen-bilden`, `redner-uebersetzen-2` |
| `verkleidet/semideponentien` | `livia-wagt`, `gaudere-tabelle`, `zeit-waehlen`, `solitus-bedeutung`, `abend-uebersetzen`; Abschnitt `rueckblick` |

Bewusst nicht auf einer Seite: Infinitiv Futur Passiv, Imperativ Passiv und Deponens, Partizipialkonstruktionen,
Konjunktiv. Der Infinitiv Präsens Passiv (legī) steht auf `infinitive-passiv`, nicht auf `passiv-imperfekt-futur`:
Die Karte führt ihn als eigene Kompetenz (infinitive-passiv).

passiv-praesensstamm hat zwei Seiten, weil sonst eine Seite zwei neue Ideen (Blickwechsel und Tempuszeichen) und
mehr als 350 Wörter hätte.

## Content structure

- `src/app.yaml`: `intro` stellt Livia vor (die Wiederholungsseite am Anfang hat kein Setting, `recap-no-setting`).
- Jede Lernseite hat diese Abschnitte, in dieser Reihenfolge, mit festen ids:
  1. `einstieg`: zwei Sätze Szene aus Livias Stadt, das Seitenziel („Nach dieser Seite kannst du …“), eine
     Einstiegsaufgabe (`single-choice`), die man nicht per Augenschein löst.
  2. `blickwechsel` (nur `passiv-praesens`) und `baukasten` (Titel je Seite verschieden): Erklärung mit Bild aus `src/images/`, Tabelle höchstens zwei Spalten,
     ein `note` „Merke“ mit der typischen Fehlvorstellung.
  3. `woerter`: ein `vocabulary`-Block „Wörter für die Übungen“, vorher ein Satz zur Aussprache.
  4. `uebung`: mindestens vier Übungen (ohne Einstieg), leicht → schwer, Mischung wechselt von Seite zu Seite; letzter Block ein Satz
     „Als Nächstes …“.
- Wiederholungsseiten (`das-brauchst-du`): Selbstcheck als Text („Kannst du das schon? …“) mit dem Namen jeder
  Kompetenz, eine Tabelle, höchstens zwei Übungen, keine Figuren, kein Setting.
- Länge: höchstens 350 Wörter zum Lesen und 350 in Aufgaben je Seite.
- **Marcus** (17, erfunden) wohnt in Livias Straße; er zieht auf `passiv-praesens` ein Mädchen aus dem Fluss und
  schreibt auf `passiv-imperfekt-futur` seinem Lehrer. Andere Sätze verwenden für andere Personen andere Wörter
  (fīlius, puer), nie den Namen Marcus.
- Geschichte: **Livia** (16, erfunden) hält Neuigkeiten ihrer Stadt auf einer Nachrichtentafel am Forum fest. Ihre
  „Kamera“ ist die Wahl, wen eine Meldung ins Bild rückt: den Täter (Aktiv) oder den Betroffenen (Passiv). In
  Kapitel 3 hört sie einem erfundenen **Redner** auf dem Forum zu (mit Rolle eingeführt). Ort und Zeit bleiben
  allgemein („eine römische Stadt“); keine Behauptung über die echten acta diurna.
- Namen im deutschen Text deutsch und ohne Makron (Marcus), im lateinischen Satz mit Makron (Mārcus).

## Terminology

- Anrede: du.
- Aus #531 (Konjugationsbaukasten), überall gleich: **Konjugationsbaukasten**, **Stein**, **Stamm**,
  **Perfektstamm**, **Bindevokal**, **Tempuszeichen** (-ba-, -ēba-, -bi-, -ē-/-a-), **Personalendung**,
  **Zeitleiste**. Konjugationen: a-Konjugation, e-Konjugation, konsonantische, i-Konjugation, gemischte.
- Aus #534: **Kern**, **AcI**, **Subjektsakkusativ**, **Zeitverhältnis**, **gleichzeitig**, **vorzeitig**.
- Aus #532: **Kern**, **Baustein**, **andocken**; Satzglieder Subjekt, Objekt, Prädikat.
- Neu in dieser App: **Blickwechsel** (dieselbe Handlung aus der anderen Sicht), **Kamera** (zeigt, wer im Bild
  ist), **Täter** (wer handelt), **Betroffener** (wem etwas geschieht), **Aktiv**, **Passiv**, **Passivendung**
  (rote Steine), **PPP** (Partizip Perfekt Passiv), **esse-Form**, **Deponens** / **Deponentien** („verkleidete
  Verben“), **Semideponens**.
- Fachwörter beim ersten Auftreten deutsch mit lateinischem Namen in Klammern: Leideform (Passiv), Tatform (Aktiv).
- Übersetzung des Passivs: Vorgangspassiv mit „werden“ (laudātur „er wird gelobt“). „man“ als gleichwertige Variante,
  wo kein Täter steht. Perfekt Passiv: „ist gelobt worden“ und „wurde gelobt“, nie „ist gelobt“ (Zustand).
- Täter: Person ā/ab + Ablativ („von“), Sache bloßer Ablativ des Mittels („durch, mit“), Begriff aus #533.
- Schreibweise: ein Stein im Text mit geschütztem Bindestrich U+2011 (‑tur, ‑ba‑); eine zerlegte Form mit „|“:
  laudā|tur. Makrons auf allen lateinischen Wörtern.
- Aussprache restituiert: c = k, v = w, ae = „ai“.

## Exercise patterns

- **Baukasten** (`vue-component` `Baukasten`, aus #531, MIT): `bauen` (je Platz eine Radiogruppe mit Steinen) oder
  `zerlegen` (Trennstriche zwischen Buchstaben). Props: `steine: { data: steine }`, `deineForm`, `trennen`,
  `hinweis`, `zuViele`, `aufgaben` (je `modus`, `auftrag`, `teile` mit `art` aus `steine.yaml`, bei `bauen` `wahl`,
  `regeln` je Platz). Perfekt Passiv: zwei Teile `ppp` und `esse-form`; beim Zerlegen zählt das Leerzeichen als
  Buchstabe des esse-Wortes nicht, darum `bauen`. Beispiel: `blickwechsel/passiv-praesens`, Block `baukasten-bauen`.
- **Form bilden**: `language-task` mode `write` mit `cue` („vocāre · 3. Person Plural · Präsens Passiv“),
  `form: { accents: ok }`, Aufgabentext sagt „Längenzeichen musst du nicht schreiben“, `mistakes` ohne Makron.
- **Blickwechsel umformen**: `language-task` `write`, `source` ist der Aktivsatz (la), `target` der Passivsatz (la);
  `mistakes`: Akkusativ bleibt stehen, aktive Endung, ā/ab fehlt.
- **Übersetzen** la → de: `language-task` `direction: to-source`; jede gleichwertige Übersetzung ausgeschrieben
  (`accepted` expandiert keine Varianten), `examples.accepted` sichert sie ab; `mistakes` für Aktiv-Lesart und
  Zustandspassiv.
- **Zuordnen**: `matching` Form ↔ deutsche Bedeutung mit `distractors` (die aktive Bedeutung derselben Form).
- **Richtig oder falsch**: `true-false` mit `hint`.
- **Lücke wählen**: `language-task` mode `choice`, `mistakes.answer` ist das Lückenwort.
- Optionen werden nicht gemischt: Position der richtigen Option über die App wechseln. Auswahl in Texten mit „●“.

## Figures

- Bilder sind SVG, erzeugt von `scripts/baukasten.ts` (`node scripts/baukasten.ts`) aus `src/data/steine.yaml` und
  den Bilddefinitionen im Script; Ausgabe `src/images/*.svg`. 440–640 breit gezeichnet, Schrift ≥ 24, Ecke unten
  rechts frei, `source: eigene Zeichnung`, `licence: CC-BY-4.0`.
- Steinarten (`src/data/steine.yaml`), Farbe **und** Form, die Legende nennt beide:
  - `stamm` blau #1f5fa8, Rechteck · `perfektstamm` dunkelblau #163f73, gestreift · `bindevokal` grau #5f6368, Keil
    · `tempus` orange #f2a33a (schwarze Schrift), Sechseck · `endung` lila #6b3fa0, Kerbe links · `infinitiv`
    magenta #a3326e, Spitze rechts – alle aus #531.
  - Neu: `passiv-endung` rot #b3261e, Form `zacken` (Zackenkante links, drei Zacken); `passiv-infinitiv` rot #b3261e, Form `zackenspitze`
    (Zacken links, Spitze rechts) für -rī/-ī; `ppp` braun #7a4a1e, Form `fahne` (abgeschrägte Ecke oben rechts);
    `esse-form` weiß mit dickem schwarzem Rand, Form `oval`. Grün bleibt frei für den Modus-Stein von #536.
- Blickwechsel-Bilder: je Satz eine Zeile, darüber die Kamera mit dem Objektiv nach unten auf das Subjekt, daneben
  „Kamera auf den Täter (Aktiv)“ bzw. „… den Betroffenen (Passiv)“ und die deutsche Übersetzung. Sucherecken um das
  Subjekt. Nomen als weiße Wortkästen, nur das Verb aus Steinen. Dasselbe Wort in beiden Sätzen trägt dieselbe Zahl
  (dunkle Scheibe oben rechts); keine sich kreuzenden Pfeile. Funktion `blickwechsel` im Script.
- Zeilenbilder (Funktion `formRows`): Formen aus Steinen untereinander, je mit deutscher Bedeutung, Legende der
  verwendeten Steinarten. Zeitleiste (Funktion `zeitleiste`) wie in #534: rote Marke = Zeit des Kerns, blauer Punkt
  = Handlung im AcI, Bereiche vorher / zur selben Zeit / nachher.
- Bilder der App: `blickwechsel-praesens`, `baukasten-passiv-praesens` (1.1); `baukasten-passiv-imperfekt-futur`
  (1.2); `blickwechsel-fieri` (1.3); `baukasten-passiv-perfekt` (2.1); `baukasten-infinitiv-passiv` (2.2);
  `zeitleiste-aci-passiv` (2.3); `verkleidet-deponens` (3.1); `verkleidet-semideponens` (3.2). Wiederholungsseiten
  haben kein Bild.
- `alt` sagt, was zu sehen ist; `caption`, worauf man schauen soll. Kein Bild beantwortet eine Übung derselben Seite.

## Sources

- Lernlandkarte `map/latein.yaml` (lernapps/apps): ids, iCan, requires.
- Schwester-Apps (live, geöffnet am 2026-12-01): #531 latein-konjugation (Bildsprache, Baukasten), #533 latein-faelle
  (Ablativ ohne Präposition), #534 latein-satz-im-satz (AcI, Zeitverhältnis, Tempus der Übersetzung).
- Längen und Stammformen: en.wiktionary.org, je Lemma die Kopfzeile `la-verb`/`la-noun`/`la-adj` geöffnet. Alle
  Lemmata der Wortlisten, mit der Bedeutung, die überall gilt:
  vocāre (rufen) · monēre, monuī, monitum (ermahnen) · audīre (hören) · capere, cēpī, captum (fangen, ergreifen,
  erobern) · mittere, mīsī, missum (schicken) · servāre (retten) · mīles, mīlitis m (der Soldat) · fūr, fūris m (der
  Dieb) · magister, magistrī m (der Lehrer) · discipulus m (der Schüler) · nūntius m (der Bote) · epistula f (der
  Brief) · ā / ab + Abl. (von) · legere, lēgī, lēctum (lesen) · scrībere (schreiben) · terrēre (erschrecken) ·
  līberāre (befreien) · exspectāre (erwarten) · aedificāre (bauen) · nāvis f (das Schiff) · templum n (der Tempel) ·
  mox (bald) · crās (morgen) · puer, puerī m (der Junge) · fīlius m (der Sohn) · fierī, fīō (werden, geschehen, gemacht werden) · facere (machen, tun) · cēna f (das
  Essen, die Mahlzeit) · servus m (der Sklave) · lībertus m (der Freigelassene) · clāmor, clāmōris m (das Geschrei,
  der Lärm) · dux, ducis m (der Anführer) · forum n (das Forum, der Marktplatz) · subitō (plötzlich) · quid? (was?) · vincere, vīcī, victum (besiegen) · urbs f (die Stadt) · oppidum n (die Stadt (kleiner),
  die Festung) · hostis m (der Feind) · cīvis m (der Bürger) · multus, -a, -um (viel; Plural viele) · sī (wenn,
  falls) · dēbēre (müssen) · posse (können) · claudere, clausī, clausum (schließen) · aperīre, aperuī, apertum
  (öffnen) · porta f (das Tor) · līberī m Pl. (die Kinder) · dīcere, dīxī, dictum (sagen) · nūntiāre (melden) · scīre
  (wissen) · putāre (glauben, meinen) · cōnārī, cōnātus sum (versuchen) · verērī, veritus sum (fürchten, sich
  scheuen) · loquī, locūtus sum (sprechen, reden) · sequī, secūtus sum (folgen + Akk.) · patī, passus sum (erleiden,
  ertragen) · experīrī, expertus sum (versuchen, erfahren) · ōrātor, ōrātōris m (der Redner) · perīculum n (die
  Gefahr) · tum (dann, da) · audēre, ausus sum (wagen) · gaudēre, gāvīsus sum (sich freuen) · solēre, solitus sum
  (gewohnt sein, pflegen) · cōnfīdere, cōnfīsus sum (vertrauen + Dat.) · interrogāre (fragen) · respondēre
  (antworten) · victōria f (der Sieg) · cotīdiē (täglich) · vōx, vōcis f (die Stimme). Im Erklärtext glossiert:
  laudāre (loben), regere (lenken), dūcere (führen), venīre (kommen), cadere (fallen), puella, populus, flamma, dēlēre (zerstören), tuus, novus,
  Rōmānus.
- Wikipedia zu Nachrichten im alten Rom: HTTP 429, nicht geprüft; darum keine historische Behauptung.

## Adding a chapter or round

1. Kompetenz-ids aus `map/latein.yaml` holen; requires prüfen, fehlende Voraussetzungen als recap am
   Kapitelanfang.
2. Ordner `src/<kapitel>/` mit `chapter.yaml`, in `chapters` von `src/app.yaml` eintragen.
3. Seiten nach „Content structure“, Übungen nach „Exercise patterns“; neue Steinart nur als Datensatz in
   `src/data/steine.yaml` (neue Form: Fall in `scripts/baukasten.ts` und Klasse `.baukasten-form-<form>` in
   `src/components/Baukasten.vue`).
4. 1 bis 3 ihrer Übungen in `selfAssessment` aufnehmen, wie Skill `lernapps-explainer-self-assessment` sagt
   (heute: zwei je Lernseite, Schritte zu zwei oder drei Übungen).
5. Jedes neue Lemma in Wiktionary prüfen und unter „Sources“ ergänzen.
6. `node scripts/baukasten.ts`, `npx vp build`, `npx --no -- lernapps check`, Commit.

## Rules learned from mistakes

- Ein `bauen`-Platz, dessen Wahl Aktiv- und Passivendungen mischt, bekommt `platz: Endung` (neutral): Sonst färbt
  der Baukasten auch die Aktivendungen rot, und Farbe und Platzname verraten die Lösung (Fachprüfung Seite 1.1).
- Ein `bauen`-Platz mit nur einem Stein ist reines Abhaken: immer mindestens zwei echte Wahlen (voca/vocā,
  cap/capi) (Lernenden-Check 1.1).
- Regeln in `regeln`, Merke und Text auf die Form beziehen, nie „der Stamm reicht immer …“, wenn es auf derselben
  Seite Gegenbeispiele gibt (laud|or, cap|e|ris) (Fachprüfung 1.1).
- Aussprachebeispiele nie aus den Übungen der Seite nehmen (Fachprüfung 1.1).
- Lateinische Schreibaufgaben: `form: { accents: ok, case: ok, punctuation: ok }`. Mit `case: hint` meldet die
  Runtime bei kleingeschriebener Antwort ohne Makrons auch „Achte auf die Akzente“ (Lernenden-Check 1.1).
- Übersetzungen ins Deutsche: Varianten mit und ohne Artikel (`(den |)Soldaten`), Synonyme des Verbs und Sätze mit
  Täter am Anfang unter `accepted`; eine Antwort ohne Täter als `mistakes` mit eigener Meldung (Lernenden-Check 1.1).
- Ein Satz, der Lösung einer Übung ist, kommt in keiner anderen Übung derselben Seite vor (Fachprüfung 1.1).
- Eine Übungslösung kommt in keiner anderen Übung derselben Seite vor, auch nicht als Material des Einstiegs oder
  als Merke-Beispiel; die Tabelle der Erklärung zeigt nie die Formen, die eine Übung abfragt (Fachprüfung ganze App).
- fierī: Auch ohne Täter kann fit „wird gemacht“ heißen (clāmor fit). Sätze für eine Lesart so wählen, dass nur sie
  passt (Prädikatsnomen oder Täter oder quid) (Fachprüfung ganze App).
- „Die vier …“, „nur passive Formen“: keine Vollständigkeitsbehauptung ohne Beleg; „vier wichtige“, „fast nur“
  (Fachprüfung ganze App).
- Baukasten: Bei PPP + esse setzt die Live-Zeile ein Leerzeichen vor die esse-Form (Anzeige in `Baukasten.vue`);
  die Logik bleibt die von #531 (Lernenden-Check ganze App).
- Jede Figur nur mit einer Rolle: Marcus ist überall derselbe; ein zweiter Mann im Satz heißt anders
  (Lernenden-Check ganze App).
- „durch“ + Person (*durch den Lehrer*) ist im Deutschen nicht falsch (eher Vermittler als Täter): als Variante
  still annehmen, nicht als Fehler werten (Creator nach der Nachprüfung).
- „Täter“ einmal je App erklären: wer handelt, auch wenn er etwas Gutes tut (Lernenden-Check 1.1).
