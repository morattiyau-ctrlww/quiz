const questions = [
  {
    question: "What is the capital of France?",
    options: ["London", "Berlin", "Paris", "Madrid"],
    answer: 2
  },
  {
    question: "Which planet is known as the Red Planet?",
    options: ["Venus", "Mars", "Jupiter", "Saturn"],
    answer: 1
  },
  {
    question: "What is 2 + 2?",
    options: ["3", "4", "5", "6"],
    answer: 1
  },
  {
    question: "Who painted the Mona Lisa?",
    options: ["Van Gogh", "Picasso", "Da Vinci", "Rembrandt"],
    answer: 2
  },
  {
    question: "What is the largest ocean on Earth?",
    options: ["Atlantic", "Indian", "Arctic", "Pacific"],
    answer: 3
  },
  {
    question: "What is the chemical symbol for water?",
    options: ["H2O", "CO2", "O2", "NaCl"],
    answer: 0
  },
  {
    question: "Which country is known as the Land of the Rising Sun?",
    options: ["China", "Japan", "Thailand", "South Korea"],
    answer: 1
  },
  {
    question: "What is the square root of 16?",
    options: ["2", "3", "4", "5"],
    answer: 2
  },
  {
    question: "Who wrote 'Romeo and Juliet'?",
    options: ["Charles Dickens", "William Shakespeare", "Jane Austen", "Mark Twain"],
    answer: 1
  },
  {
    question: "What is the smallest planet in our solar system?",
    options: ["Venus", "Earth", "Mercury", "Mars"],
    answer: 2
  },
  {
    question: "What is the boiling point of water at sea level?",
    options: ["90°C", "100°C", "110°C", "120°C"],
    answer: 1
  },
  {
    question: "Which element has the atomic number 1?",
    options: ["Helium", "Hydrogen", "Oxygen", "Carbon"],
    answer: 1
  },
  {
    question: "What is the currency of Japan?",
    options: ["Won", "Yen", "Ringgit", "Baht"],
    answer: 1
  },
  {
    question: "Who discovered penicillin?",
    options: ["Marie Curie", "Alexander Fleming", "Louis Pasteur", "Robert Koch"],
    answer: 1
  },
  {
    question: "What is the longest river in the world?",
    options: ["Amazon", "Yangtze", "Nile", "Mississippi"],
    answer: 2
  },
  {
    question: "What is 10 x 10?",
    options: ["90", "100", "110", "120"],
    answer: 1
  },
  {
    question: "Which gas do plants absorb from the atmosphere?",
    options: ["Oxygen", "Nitrogen", "Carbon dioxide", "Hydrogen"],
    answer: 2
  },
  {
    question: "What is the capital of Australia?",
    options: ["Sydney", "Melbourne", "Canberra", "Brisbane"],
    answer: 2
  },
  {
    question: "Who wrote '1984'?",
    options: ["Aldous Huxley", "George Orwell", "Ray Bradbury", "Margaret Atwood"],
    answer: 1
  },
  {
    question: "What is the approximate speed of light?",
    options: ["150,000 km/s", "200,000 km/s", "300,000 km/s", "400,000 km/s"],
    answer: 2
  }
];

function selectRandomQuestions() {
  const indices = Array.from({ length: questions.length }, (_, i) => i);
  for (let i = indices.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [indices[i], indices[j]] = [indices[j], indices[i]];
  }
  selectedQuestions = indices.slice(0, 5);
}

let currentQuestionIndex = 0;
let score = 0;
let selectedOption = null;
let selectedQuestions = [];

const questionEl = document.getElementById('question');
const optionsEl = document.getElementById('options');
const nextBtn = document.getElementById('next-btn');
const resultsEl = document.getElementById('results');
const scoreEl = document.getElementById('score');
const restartBtn = document.getElementById('restart-btn');
const quizEl = document.getElementById('quiz');

function loadQuestion() {
  const currentQuestion = questions[selectedQuestions[currentQuestionIndex]];
  questionEl.textContent = currentQuestion.question;
  optionsEl.innerHTML = '';
  selectedOption = null;
  nextBtn.style.display = 'none';

  currentQuestion.options.forEach((option, index) => {
    const optionEl = document.createElement('div');
    optionEl.className = 'option';
    optionEl.textContent = option;
    optionEl.addEventListener('click', () => selectOption(optionEl, index));
    optionsEl.appendChild(optionEl);
  });
}

function selectOption(optionEl, index) {
  if (selectedOption !== null) return;
  selectedOption = index;
  optionEl.classList.add('selected');
  nextBtn.style.display = 'block';

  const currentQuestion = questions[selectedQuestions[currentQuestionIndex]];
  const options = optionsEl.children;
  if (index === currentQuestion.answer) {
    score++;
    optionEl.classList.add('correct');
  } else {
    optionEl.classList.add('incorrect');
    options[currentQuestion.answer].classList.add('correct');
  }
}

nextBtn.addEventListener('click', () => {
  currentQuestionIndex++;
  if (currentQuestionIndex < selectedQuestions.length) {
    loadQuestion();
  } else {
    showResults();
  }
});

function showResults() {
  quizEl.style.display = 'none';
  resultsEl.style.display = 'block';
  scoreEl.textContent = `You scored ${score} out of ${selectedQuestions.length}`;
}

restartBtn.addEventListener('click', () => {
  currentQuestionIndex = 0;
  score = 0;
  selectRandomQuestions();
  resultsEl.style.display = 'none';
  quizEl.style.display = 'block';
  loadQuestion();
});

selectRandomQuestions();
loadQuestion();
