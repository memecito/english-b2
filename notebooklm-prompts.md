# NotebookLM prompts — B2 First

Prompts to generate study material in NotebookLM from these sources (created 2026-11-30):

- **CF** = *Complete First* (Cambridge, 2014), B2. Main source: it follows the exam format.
- **EGU** = *English Grammar in Use* B1–B2 Supplementary Exercises with key. Grammar practice.
- **CAE** = *Cambridge Academic English* C1 Advanced, Student's Book. Above B2: use it only
  for Writing (register, academic phrases) and as a stretch goal.

## Before generating

- **Tick only the sources each prompt needs** (left panel). Otherwise NotebookLM mixes C1
  academic content into B2 material.
- **Output language: English** (Settings → Output language).
- **Check grammar answers against the books' answer keys.** NotebookLM can still get details
  wrong, even when grounded in the sources.
- **Copyright:** the generated material is for personal study. Before anything goes into the
  game (`grammar.js`, `data/translations.txt`), write the example sentences in your own words
  and never copy the books' exercises.
- If a customise box cuts the text (possible character limit), shorten the context block to
  the "weak points" line.

## Context block (paste it at the start of any custom prompt)

```
I'm a Spanish-speaking IT/DevOps engineer preparing Cambridge B2 First (June 2027), 20 min/day.
My diagnosed weak points: recommend/suggest + -ing, plural nouns after numbers, as...as comparisons,
"if" vs "because", relative "which", word formation. Use examples about technology, work and space.
Always point out typical Spanish-speaker mistakes.
```

---

## 1. Audio Overview (podcast)

**Deep Dive, one topic at a time.** Sources: CF + EGU. Replace `<TOPIC>` each time.

```
Focus only on <TOPIC: present tenses and state verbs>. Explain the rules as two hosts talking,
B2 level, slow and clear. Include 6-8 example sentences in a tech/work context, contrast correct vs
wrong versions, highlight Spanish-speaker traps, and end with a 5-question oral quiz with pauses
before each answer.
```

Next topics on the plan: present tenses and state verbs → questions (tags, *So do I*) →
adjectives (*-ed/-ing*, gradable) → participle clauses → emphasis (cleft sentences, *not only*).

**Debate format.** Source: CF.

```
Debate between two hosts about the most common mistakes Spanish speakers make in B2 First Use of
English (Parts 1-4). One host defends the "Spanish logic" behind each mistake, the other explains
why English works differently. Cover my weak points listed above.
```

## 2. Video Overview (explainer)

**Part 4: key word transformation.** Source: CF.

```
Create an explainer on B2 First Use of English Part 4 (key word transformation). Show the method
step by step, the 10 most frequent transformation types in the book (passive, reported speech,
wish/if only, too/enough, etc.), and work through 5 examples showing the common wrong answers.
```

**Writing, one text type per video.** Sources: CF (+ CAE only for linkers and register).

```
Explain how to write a B2 First <essay/email/article/review/report> in 40 minutes: required
structure, paragraph plan, useful phrases, register, and the 4 assessment scales. Show a weak
paragraph and an improved version. Keep it B2, not C1.
```

## 3. Slide Deck

**One deck per grammar unit.** Sources: EGU + CF.

```
Make a study deck on <TOPIC>: 1 slide per rule (form + use + example in a tech context),
1 slide of "Spanish-speaker traps", then 5 exercise slides (gap fill, error correction,
key word transformation) with the answers on a separate final slide.
```

## 4. Reports (Study guide / custom report)

**Summary of a Complete First unit.** Source: CF.

```
For Unit <N>, create a study guide with: grammar points, vocabulary by topic, collocations
and phrasal verbs, the exam task types practised, and the 5 items I should memorise.
```

**Vocabulary in the game's format (for `data/translations.txt`).** Source: CF.
Ask Claude to review the list before importing it (translations, duplicates, categories).

```
List the key vocabulary from Unit <N> of Complete First, one item per line, in this exact format:
english|spanish1,spanish2|category|short usage note|my own example sentence
Use these categories when they fit: collocations, phrasal, confusables, trabajo, tecnologia.
Write NEW example sentences (do not copy the book's). No duplicates, no header, no numbering.
```

**Writing phrase bank.** Sources: CAE + CF.

```
Build a phrase bank for B2 First writing, grouped by function (introducing, adding, contrasting,
giving examples, concluding, recommending). Mark each phrase as neutral/formal/informal and flag any
phrase that is too academic for B2 First.
```

## 5. Flashcards

```
Create flashcards for <collocations / phrasal verbs / word formation> from Complete First.
Front: Spanish meaning or a sentence with a gap. Back: the English answer plus one example.
Prioritise items that Spanish speakers usually get wrong.
```

## 6. Quiz

```
Create a 15-question B2 First style quiz on my weak points: recommend/suggest + -ing, plurals after
numbers, as...as, if vs because, relative which, word formation. Mix Use of English Part 2, 3 and 4
formats. Explain each answer in one line.
```

## 7. Mind map and infographic

- **Mind map** (CF): no custom prompt. Useful to see how the book's units relate to the exam parts.
- **Infographic** (CF):

```
One-page infographic on word formation for Use of English Part 3: the most common suffixes for
nouns, adjectives, adverbs and negative prefixes, with 2 examples each and the typical traps.
```

## 8. Sources written by Claude (`notebooklm/`)

Study guides about **your own mistakes**, written to be uploaded as NotebookLM sources
(created 2026-12-04, after a practice test of Parts 2 and 3: 3/16).

- `notebooklm/part2-open-cloze.md`: method, the 7 types of gap, your mistakes and the traps.
- `notebooklm/part3-word-formation.md`: 4-step method, suffixes and prefixes, your mistakes.
- `notebooklm/card-relative-clauses.md`, `card-verb-patterns.md`: one-page study cards (rules, traps,
  your real mistakes, self-test). Good for a short video (~5 min) or a 6-8 slide deck.
- `notebooklm/my-mistakes.md`: compilation of the corrections log + practice test, by category.
  Useful as a source for a **Quiz** or **Flashcards** about your own errors.
- `notebooklm/theory-<topic>-es-en.md`: **bilingual theory** (each section in English, then in
  Spanish), written as prose for a **podcast**: big idea → steps → summary → extra details → Part 4
  → short work dialogue → practice with answers. So far: `theory-no-point-worth-es-en.md`
  and `theory-prepositions-es-en.md` (2026-12-09), `theory-at-on-in-es-en.md` (2026-12-17, only at / on / in,
  with the mistakes of the 2026-12-17 test).

Use **one notebook per file** (or untick the other sources). Otherwise the video mixes both parts.

**Video Overview** (Explainer):

```
Explain this study guide to a Spanish-speaking B2 learner. Start with the key idea, then teach the
4-step method by solving the practice sentences one by one: pause, show the clues around the gap,
then the answer. Spend most of the time on the "Real mistakes" table: explain why each wrong answer
is wrong. End with the Spanish-speaker traps. Slow and clear, B2 level, about 8 minutes.
```

**Audio Overview (Deep Dive) for the bilingual theory files** (`theory-<topic>-es-en.md`).
NotebookLM makes each audio in one language (*Output language*): first in **Spanish** to understand
the rules (the English examples stay in English), later in **English** for listening practice.
Replace `<TRAPS>` with the traps of the topic (for no-point-worth: "no point to call", "it worths",
"worth being watched").

```
Explain this grammar point to a Spanish-speaking B1-B2 learner preparing Cambridge B2 First.
Follow the document's order: the big idea, the steps, the summary. Say every English example
slowly and clearly, and repeat the key ones. Stress the safe rule and these traps: <TRAPS>.
Read the work dialogue as a short scene. End with the practice sentences: say the Spanish
sentence, pause, then give the English answer.
```

After listening, check that the hosts didn't add rules that aren't in the document: the file is
the reference.

**Slide Deck for the bilingual theory files.** Use the *Detailed deck* format (it reads well
without a presenter). Output language: **English**: the slides keep the Spanish glosses from the
document in brackets.

`theory-no-point-worth-es-en.md`:

```
Make a study deck from this document for a Spanish-speaking B1-B2 learner preparing B2 First.
1 slide: the big idea (two meanings: "no tiene sentido" vs "vale la pena").
1 slide: one Spanish sentence and its four English versions (no point / no use / pointless /
useless), with the verb after each one highlighted.
1 slide: the safe rule "-ing always works" and why (preposition + -ing).
1 slide: worth, from "worth 500 euros" to "worth watching" and "worth it".
1 slide: the three rules of worth, with the wrong version crossed out next to the right one.
1 slide: the passive trap (worth watching, not worth being watched) explained with Spanish.
1 slide: the summary in three lines.
1 slide: extra details (worthwhile, no use /juːs/, useless at, well worth).
4 slides: one Part 4 transformation per slide, with the gap empty, then 1 slide with the answers.
1 slide: the work dialogue.
5 slides: one practice sentence per slide (Spanish only), then 1 final slide with all the answers.
Keep the text short, one idea per slide. Keep the Spanish glosses from the document in brackets.
```

`theory-prepositions-es-en.md`:

```
Make a study deck from this document for a Spanish-speaking B1-B2 learner preparing B2 First.
1 slide: the big idea (two kinds: with a rule / without a rule, learn the word with its
preposition as one block; don't default to "to").
1 slide: the three groups compared with Spanish (🟢 same → translate, 🟡 different → learn the
block, 🔴 no preposition in English → add nothing), one example each.
1 slide: group 🟢, one table Spanish preposition → English preposition.
2 slides: group 🟡, organised by the meaning hints (on, at, about, for, in, to), wrong version
crossed out next to the right one.
1 slide: group 🔴, wrong version crossed out next to the right one.
1 slide: at / on / in as a funnel from big to small (time and place), plus "next Monday" and
"on the website".
1 slide: fixed phrases, with the confusing pairs side by side (on time / in time,
in the end / at the end of).
1 slide: preposition + -ing.
1 slide: the summary in three lines.
4 slides: "My real mistakes" table (wrong → correct → kind of mistake), 5 rows per slide.
4 slides: one Part 4 transformation per slide, gap empty, then 1 slide with the answers.
8 slides: one practice sentence per slide (Spanish only), then 1 final slide with all the answers.
Keep the text short, one idea per slide. Keep the Spanish glosses from the document in brackets.
```

**Slide Deck**:

```
Make a study deck from this guide: 1 slide with the key idea, 1 slide per method step with an
example, 1 slide per suffix/gap-type table, 1 slide with the real mistakes (wrong → correct → why),
1 slide of Spanish-speaker traps, then the 8 practice sentences (one per slide, no answer) and a
final answers slide. Keep the text short on each slide.
```

---

## Suggested order

1. Study guide for the next Complete First unit.
2. Slide deck + Deep Dive audio for the next grammar topic on the plan.
3. Quiz to check yourself.
