// ===== QUIZ QUESTIONS =====
const questions = [
    { question: "What is the capital of France?", answers: ["London", "Berlin", "Paris", "Madrid"], correct: 2 },
    { question: "Which is the programing  language?", answers: ["Html", "CSs", "javascript", ], correct: 2 },
    { question: "which is clean city?", answers: ["Noida", "panjab", "indore", "Bihar"], correct: 2 },
    { question: "What is the  favourate food ?", answers: ["pizza", "Burger", "samosa", "Madrid"], correct: 0 },
    


];

// ===== VARIABLES =====
let currentQuestion = 0;
let score = 0;
let answered = false;

// ===== START QUIZ ======
function startQuiz() {
    document.getElementById('startPage').style.display = 'none';
    document.getElementById('quizPage').style.display = 'block';
    currentQuestion = 0;
    score = 0;
    answered = false;
    showQuestion();
}

// ===== SHOW QUESTION =====
function showQuestion() {
    answered = false;
    const q = questions[currentQuestion];
    
    // Update progress bar
    const progress = ((currentQuestion + 1) / questions.length) * 100;
    document.getElementById('progressBar').style.width = progress + '%';
    
    // Update question count
    document.getElementById('questionCount').textContent = `Question ${currentQuestion + 1} of ${questions.length}`;
    
    // Show question
    document.getElementById('question').textContent = q.question;
    
    // Show answers
    const answersDiv = document.getElementById('answers');
    answersDiv.innerHTML = '';
    
    q.answers.forEach((answer, index) => {
        const btn = document.createElement('button');
        btn.className = 'answer-btn';
        btn.textContent = answer;
        btn.onclick = () => checkAnswer(index, q.correct, btn);
        answersDiv.appendChild(btn);
    });
    
    // Hide next button
    document.getElementById('nextBtn').style.display = 'none';
}

// ===== CHECK ANSWER =====
function checkAnswer(selected, correct, clickedBtn) {
    if (answered) return;
    answered = true;
    
    // Disable all buttons
    const allBtns = document.querySelectorAll('.answer-btn');
    allBtns.forEach(btn => btn.disabled = true);
    
    // Check if correct
    if (selected === correct) {
        score++;
        clickedBtn.classList.add('correct');
    } else {
        clickedBtn.classList.add('incorrect');
        allBtns[correct].classList.add('correct');
    }
    
    // Show next button
    document.getElementById('nextBtn').style.display = 'block';
}

// ===== NEXT QUESTION =====
function nextQuestion() {
    currentQuestion++;
    
    if (currentQuestion < questions.length) {
        showQuestion();
    } else {
        showResults();
    }
}

// ===== SHOW RESULTS =====
function showResults() {
    document.getElementById('quizPage').style.display = 'none';
    document.getElementById('resultsPage').style.display = 'block';
    
    const percentage = Math.round((score / questions.length) * 100);
    
    document.getElementById('finalScore').textContent = score;
    document.getElementById('totalQuestions').textContent = questions.length;
    document.getElementById('percentage').textContent = percentage;
    
    // Feedback message
    let msg = '';
    if (percentage === 100) msg = '🎉 Perfect Score!';
    else if (percentage >= 80) msg = '🌟 Excellent!';
    else if (percentage >= 60) msg = '👍 Good Job!';
    else if (percentage >= 40) msg = '📚 Keep Learning!';
    else msg = '💪 Try Again!';
    
    document.getElementById('feedback').textContent = msg;
}

// ===== RESTART QUIZ =====
function restartQuiz() {
    document.getElementById('startPage').style.display = 'block';
    document.getElementById('resultsPage').style.display = 'none';
    currentQuestion = 0;
    score = 0;
}
