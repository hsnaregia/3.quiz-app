# Quiz Game

A browser-based multiple-choice quiz built with vanilla JavaScript, HTML, and CSS. Players choose one of 24 trivia categories, answer ten questions, and receive a final score.

## Features

- 24 Open Trivia Database category choices
- Ten multiple-choice questions per quiz
- Questions loaded from the Open Trivia Database
- Randomized answer order
- Immediate correct/incorrect feedback
- Keyboard-accessible category selection
- One-time answer handling to prevent duplicate scoring
- Final score and return-to-category flow

## Tech Stack

- HTML
- CSS
- Vanilla JavaScript ES modules
- Node.js built-in test runner
- Open Trivia Database API

## Getting Started

Requirements: Node.js 22 or later.

1. Clone the repository.
2. Run a local static server from the project directory:

```bash
python -m http.server 8000
```

3. Open `http://localhost:8000` and choose a category.

## Tests

Run the pure quiz utility tests:

```bash
node --test
```

The tests cover all category tile IDs, option shuffling, answer comparison, and scoring. They do not make network requests to OpenTDB.

## Project Structure

```text
3.quiz-app/
├── assets/
│   └── category illustrations
├── tests/
│   └── quiz-utils.test.mjs
├── index.html
├── main.js
├── quiz-utils.mjs
└── package.json
```

## API

Questions are requested from the Open Trivia Database:

```text
https://opentdb.com/api.php?amount=10&type=multiple&category={category}
```

An internet connection is required. Question availability depends on the selected category and the external API.

## Scoring

Each correct answer is worth one point. The final result is displayed as a score out of the number of questions returned by the API.

## Continuous Integration

GitHub Actions checks JavaScript module syntax and runs the quiz utility tests on pull requests and pushes to `main`. Live quiz flow and API behavior still require browser verification.
