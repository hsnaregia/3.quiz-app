# Quiz Game

A browser-based multiple-choice quiz built with vanilla JavaScript, HTML, and CSS. Players choose a trivia category, answer ten questions, and receive a final score.

## Features

- 24 trivia category choices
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
- Vanilla JavaScript
- Open Trivia Database API

## Getting Started

No package installation or build step is required.

1. Clone the repository.
2. Open `index.html` through a local static server.
3. Choose a category and start answering.

You can use the VS Code Live Server extension, or run a simple server from the project directory:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000`.

## Project Structure

```text
3.quiz-app/
├── assets/
│   └── category illustrations
├── index.html
├── main.js
└── style.css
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

GitHub Actions runs `node --check main.js` on pull requests and pushes to `main`. This validates syntax only; quiz flow and API behavior still require browser testing.
