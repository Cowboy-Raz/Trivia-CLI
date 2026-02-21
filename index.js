const readline = require('readline');

// Trivia questions data
const questions = [
  {
    question: "What is the capital of France?",
    options: ["A) London", "B) Paris", "C) Berlin", "D) Madrid"],
    answer: "B"
  },
  {
    question: "What is 2 + 2?",
    options: ["A) 3", "B) 5", "C) 4", "D) 6"],
    answer: "C"
  },
  {
    question: "What language runs in a web browser?",
    options: ["A) Python", "B) Java", "C) C++", "D) JavaScript"],
    answer: "D"
  },
  {
    question: "What does HTML stand for?",
    options: ["A) Hyper Text Markup Language", "B) High Tech Modern Language", "C) Hyper Transfer Main Language", "D) None of these"],
    answer: "A"
  },
  {
    question: "Which planet is closest to the sun?",
    options: ["A) Venus", "B) Earth", "C) Mercury", "D) Mars"],
    answer: "C"
  }
];

// Store user score
const userScore = {
  correct: 0,
  incorrect: 0,
  total: 0
};

// Create readline interface for user input
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// Display score at the end
function displayScore() {
  console.log("\n========== GAME OVER ==========");
  console.log(`Total Questions: ${userScore.total}`);
  console.log(`Correct Answers: ${userScore.correct}`);
  console.log(`Incorrect Answers: ${userScore.incorrect}`);
  console.log(`Final Score: ${userScore.correct}/${userScore.total}`);
  console.log("================================\n");
  rl.close();
}

// Validate answer and provide feedback
function checkAnswer(userAnswer, correctAnswer) {
  if (userAnswer.toUpperCase() === correctAnswer) {
    console.log("✅ Correct!\n");
    userScore.correct++;
  } else {
    console.log(`❌ Incorrect! The correct answer was ${correctAnswer}\n`);
    userScore.incorrect++;
  }
  userScore.total++;
}

// Ask a single question with a timer
function askQuestion(index) {
  if (index >= questions.length) {
    displayScore();
    return;
  }

  const current = questions[index];
  console.log(`\nQuestion ${index + 1}: ${current.question}`);
  current.options.forEach(option => console.log(option));

  // Timer — 10 seconds to answer
  let timeLeft = 10;
  console.log(`You have ${timeLeft} seconds to answer!`);

  const timer = setInterval(() => {
    timeLeft--;
    if (timeLeft === 0) {
      clearInterval(timer);
      console.log("\n⏰ Time's up!");
      userScore.incorrect++;
      userScore.total++;
      askQuestion(index + 1);
    }
  }, 1000);

  rl.question("Your answer (A/B/C/D): ", (answer) => {
    clearInterval(timer);
    checkAnswer(answer.trim(), current.answer);
    askQuestion(index + 1);
  });
}

// Start the game
function startGame() {
  console.log("=============================");
  console.log("   Welcome to Trivia Game!   ");
  console.log("=============================");
  console.log("Answer each question with A, B, C, or D.");
  console.log("You have 10 seconds per question!\n");
  askQuestion(0);
}

startGame();