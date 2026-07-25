// STEP 1: Create the quiz questions
const questions = [
    {
        text: "What is a Variable?",
        options: ["A container for data", "A loop", "A function", "A button"],
        correct: 0
    },
    {
        text: "How do you declare a variable?",
        options: ["let, const, var", "define, set", "create, declare", "new, this"],
        correct: 0
    },
  
];

// STEP 2: Set up variables
let currentIndex = 0;
let score = 0;
let selectedAnswer = null;

// STEP 3: Get HTML elements
const startPage = document.getElementById('startPage');
const quizPage = document.getElementById('quizPage');
const resultsPage = document.getElementById('resultsPage');
const startBtn = document.getElementById('startBtn');
const nextBtn = document.getElementById('nextBtn');
const restartBtn = document.getElementById('restartBtn');
const questionText = document.getElementById('questionText');
const optionsContainer = document.getElementById('optionsContainer');
const scoreDisplay = document.getElementById('scoreDisplay');
const progressFill = document.getElementById('progressFill');
const currentQuestion = document.getElementById('currentQuestion');

// STEP 4: Add button click events
startBtn.addEventListener('click', startQuiz);
nextBtn.addEventListener('click', nextQuestion);
restartBtn.addEventListener('click', restartQuiz);

// STEP 5: Create functions

// Hide all pages
function hideAllPages() {
    startPage.style.display = 'none';
    quizPage.style.display = 'none';
    resultsPage.style.display = 'none';
}

// Start the quiz
function startQuiz() {
    currentIndex = 0;
    score = 0;
    selectedAnswer = null;
    
    hideAllPages();
    quizPage.style.display = 'block';
    
    showQuestion();
}

// Show a question
function showQuestion() {
    // Get the current question
    const question = questions[currentIndex];
    
    // Update progress bar
    const progress = ((currentIndex + 1) / questions.length) * 100;
    progressFill.style.width = progress + '%';
    
    // Update question number
    currentQuestion.textContent = currentIndex + 1;
    scoreDisplay.textContent = score;
    
    // Show question
    questionText.textContent = question.text;
    
    // Clear old options
    optionsContainer.innerHTML = '';
    
    // Add new options
    for (let i = 0; i < question.options.length; i++) {
        const btn = document.createElement('button');
        btn.className = 'option';
        btn.textContent = question.options[i];
        
        btn.addEventListener('click', function() {
            selectOption(i, btn);
        });
        
        optionsContainer.appendChild(btn);
    }
    
    // Reset
    selectedAnswer = null;
    nextBtn.disabled = true;
}

// Select an option
function selectOption(index, button) {
    if (selectedAnswer !== null) return;
    
    selectedAnswer = index;
    const question = questions[currentIndex];
    
    // Remove all highlights
    const allButtons = document.querySelectorAll('.option');
    allButtons.forEach(btn => {
        btn.classList.remove('selected');
    });
    
    // Highlight selected
    button.classList.add('selected');
    
    // Show if correct or wrong
    if (index === question.correct) {
        button.classList.add('correct');
    } else {
        button.classList.add('incorrect');
        allButtons[question.correct].classList.add('correct');
    }
    
    // Enable next button
    nextBtn.disabled = false;
}

// Check answer and go to next
function nextQuestion() {
    const question = questions[currentIndex];
    
    if (selectedAnswer === question.correct) {
        score = score + 1;
    }
    
    currentIndex = currentIndex + 1;
    
    if (currentIndex < questions.length) {
        showQuestion();
    } else {
        showResults();
    }
}

// Show results
function showResults() {
    hideAllPages();
    resultsPage.style.display = 'block';
    
    document.getElementById('finalScore').textContent = score;
    document.getElementById('finalTotal').textContent = questions.length;
    
    let message = '';
    if (score === questions.length) {
        message = 'Perfect! You got all correct! 🎉';
    } else if (score >= 4) {
        message = 'Excellent! Great job! 👏';
    } else if (score >= 3) {
        message = 'Good! Keep practicing! 👍';
    } else if (score >= 2) {
        message = 'Not bad! Try again! 📚';
    } else {
        message = 'Keep learning! 💪';
    }
    
    document.getElementById('resultMessage').textContent = message;
}

// Restart the quiz
function restartQuiz() {
    startQuiz();
}

// Show start page
hideAllPages();
startPage.style.display = 'block';
