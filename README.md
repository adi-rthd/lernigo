# Lernigo

Practise German vocabulary, read short stories and play timed quizzes with friends. [Try five A1 questions](https://lernigo.onlylabs.in/#practice) or [read a story](https://lernigo.onlylabs.in/#read) without an account.

| Vocabulary practice | Short reads |
| --- | --- |
| [![German multiple-choice question about das Abendessen](docs/practice.png)](docs/practice.png) | [![A German story set at a Berlin train station with a Listen button](docs/read.png)](docs/read.png) |
| Switch between flashcards and quizzes in either translation direction. | Listen to a story and tap a paragraph to see the English translation. |

## What can I practise?

- **Vocabulary.** The [A1 deck](src/data/vocabulary.json) contains 793 cards and the [A2 deck](src/data/a2-vocabulary.json) contains 739. Filter by word type or chapter and review mistakes.
- **Reading and listening.** Follow a story, check unfamiliar words and answer a comprehension question.
- **Multiplayer.** Host a room with up to ten guests. Choose articles, nouns, verbs or a mix, then set 1–20 rounds and 5–60 seconds per question.
- **Guided study.** Lernigo Pro includes A1 and A2 lessons, grammar material through B1 and A1 exam practice.

Guests share five answers across both practice modes in each browser. Sign in for A2 practice, saved account progress and multiplayer. Some features require a Pro subscription.

## Run the app locally

Use Node.js 24 and npm. From a fresh checkout, run

```sh
npm ci
npm run dev -- --host 127.0.0.1
```

Open the URL printed by Vite and choose **Practice**. Guest mode works without Firebase credentials. For sign-in and sync, use a separate Firebase project, replace the web configuration in `src/firebase-config.js` locally and set `VITE_FIREBASE_API_KEY` in `.env.local`. Keep service credentials out of the browser bundle.

Run the automated checks with

```sh
node --test src/*.test.js billing/server.test.mjs
```

The production build requires a Firebase web API key. Run `npm run build` and then `npm run preview` to inspect the output in `dist/`. The billing service runs separately.

## Find your way around

| Area | Start here |
| --- | --- |
| React navigation and screens | [App.jsx](src/App.jsx) and [components](src/components/) |
| Answer choices and review | [study.js](src/study.js) and [challenges.js](src/challenges.js) |
| Multiplayer and access rules | [game.js](src/game.js), [gameFirebase.js](src/gameFirebase.js) and [Firestore rules](firestore.rules) |
| Deployment and subscriptions | [Operations](docs/operations.md) and [billing guide](billing/README.md) |

Read the [contribution guide](CONTRIBUTING.md) to report a translation issue, reproduce a bug or propose a change. See the [license scope](LICENSE.md) before reusing code or learning materials.
