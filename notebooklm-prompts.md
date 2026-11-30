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

---

## Suggested order

1. Study guide for the next Complete First unit.
2. Slide deck + Deep Dive audio for the next grammar topic on the plan.
3. Quiz to check yourself.
