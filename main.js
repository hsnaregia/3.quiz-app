const API_URL = 'https://opentdb.com/api.php?amount=10&type=multiple';
const categoryBoxes = document.querySelectorAll('.boxes');
const categoryScreen = document.querySelector('.container');
const questionScreen = document.querySelector('.question_cont');
const answerButtons = Array.from(document.querySelectorAll('.btn'));
const resultScreen = document.querySelector('.end-game-screen');
const scoreLabel = document.getElementById('score');
const restartButton = document.querySelector('.loading');
const questionLabel = document.getElementById('quiz');

let questions = [];
let currentQuestion = 0;
let score = 0;
let answered = false;
let loading = false;
let answerTimeout = null;

function decodeHtml(value) {
  const textarea = document.createElement('textarea');
  textarea.innerHTML = value;
  return textarea.value;
}

function setScreen(screenToShow) {
  [categoryScreen, questionScreen, resultScreen].forEach((screen) => {
    screen.classList.toggle('show', screen === screenToShow);
    screen.classList.toggle('hide', screen !== screenToShow);
  });
}

function getCategoryFromBox(id) {
  const number = Number(id.slice(1));
  return number + 8;
}

async function startQuiz(category) {
  if (loading) return;
  loading = true;
  categoryBoxes.forEach((box) => {
    box.style.pointerEvents = 'none';
    box.setAttribute('aria-disabled', 'true');
  });

  try {
    const response = await fetch(`${API_URL}&category=${category}`);
    if (!response.ok) throw new Error(`Trivia API returned ${response.status}`);

    const data = await response.json();
    if (data.response_code !== 0 || !Array.isArray(data.results) || !data.results.length) {
      throw new Error('No questions are available for this category.');
    }

    questions = data.results.map((item) => ({
      text: decodeHtml(item.question),
      correct: decodeHtml(item.correct_answer),
      answers: shuffle([
        ...item.incorrect_answers.map(decodeHtml),
        decodeHtml(item.correct_answer),
      ]),
    }));

    currentQuestion = 0;
    score = 0;
    setScreen(questionScreen);
    renderQuestion();
  } catch (error) {
    console.error('Unable to start quiz:', error);
    alert('Questions could not be loaded. Please try another category.');
    categoryBoxes.forEach((box) => {
      box.style.pointerEvents = '';
      box.setAttribute('aria-disabled', 'false');
    });
  } finally {
    loading = false;
  }
}

function shuffle(items) {
  const shuffled = [...items];
  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[randomIndex]] = [shuffled[randomIndex], shuffled[index]];
  }
  return shuffled;
}

function renderQuestion() {
  const question = questions[currentQuestion];
  if (!question) {
    finishQuiz();
    return;
  }

  answered = false;
  questionLabel.textContent = question.text;

  answerButtons.forEach((button, index) => {
    button.classList.remove('correct', 'incorrect');
    button.disabled = false;
    button.textContent = question.answers[index];
    button.dataset.answer = question.answers[index];
  });
}

function chooseAnswer(button) {
  if (answered) return;
  answered = true;

  const selectedAnswer = button.dataset.answer;
  const correctAnswer = questions[currentQuestion].correct;

  answerButtons.forEach((answerButton) => {
    answerButton.disabled = true;
    if (answerButton.dataset.answer === correctAnswer) {
      answerButton.classList.add('correct');
    } else if (answerButton === button) {
      answerButton.classList.add('incorrect');
    }
  });

  if (selectedAnswer === correctAnswer) score += 1;

  answerTimeout = window.setTimeout(() => {
    answerTimeout = null;
    currentQuestion += 1;
    if (currentQuestion < questions.length) {
      renderQuestion();
    } else {
      finishQuiz();
    }
  }, 1200);
}

function finishQuiz() {
  scoreLabel.textContent = `You scored ${score} out of ${questions.length}`;
  setScreen(resultScreen);
}

categoryBoxes.forEach((box) => {
  const categoryName = box.querySelector('p')?.textContent.trim() || 'trivia';
  box.setAttribute('role', 'button');
  box.setAttribute('tabindex', '0');
  box.setAttribute('aria-label', `Start ${categoryName} quiz`);
  box.setAttribute('aria-disabled', 'false');

  const selectCategory = () => {
    if (!loading) startQuiz(getCategoryFromBox(box.id));
  };

  box.addEventListener('click', selectCategory);
  box.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      selectCategory();
    }
  });
});

answerButtons.forEach((button) => {
  button.addEventListener('click', () => chooseAnswer(button));
});

restartButton.addEventListener('click', () => {
  if (answerTimeout !== null) {
    window.clearTimeout(answerTimeout);
    answerTimeout = null;
  }
  questions = [];
  currentQuestion = 0;
  score = 0;
  answered = false;
  answerButtons.forEach((button) => {
    button.disabled = false;
    button.classList.remove('correct', 'incorrect');
  });
  categoryBoxes.forEach((box) => {
    box.style.pointerEvents = '';
    box.setAttribute('aria-disabled', 'false');
  });
  setScreen(categoryScreen);
});

setScreen(categoryScreen);
