# Eesti keel · A1 → A2

A daily Estonian course (grammar, vocabulary, dialogues and A2 exam practice) built from *Tere!*, *Tere jälle!*, *E nagu Eesti* and *Teach Yourself Complete Estonian*.

Open it at **https://elshanjh.github.io/eestimarket/**

- 32 units (20 × A1, 12 × A2), ~1,080 words, 65 grammar topics, 415 drills, 319 phrases
- A1 follows *Tere!* chapter by chapter; A2 follows *Tere jälle!* parts I–VIII, with *E nagu Eesti* and *Teach Yourself* filling in vocabulary, situations and exercise types
- Each unit has a **Workbook practice** lesson (ask about the bold word, choose the right reply, odd one out, true/false, signs, sentence transformations, unscramble, put steps in order) and a **Read, write & speak** lesson (short texts with questions, forms in block capitals, e-mails with a model answer, speaking prompts)
- All sentences and texts are written for this app; they follow the books' topics and exercise types but don't copy them
- 🎭 Role-play: every unit has two dialogues you can act out together (one character each, or from memory)
- Tap any underlined Estonian word to see what it means (works for most inflected forms too)
- Every grammar topic has a list of extra example sentences with translations
- Spaced-repetition reviews, unit tests, and resume where you left off
- Separate learners (tap the name in the top bar to switch)
- Progress is saved in the browser you use

## Editing

Content lives in `content/` (`books_*.js` hold the book-based additions per unit), the app in `src/`. After a change, rebuild the page:

```
python3 scripts/build.py
```

This writes `index.html`, which GitHub Pages serves.
