let currentQs = [], qIndex = 0, score = 0, mistakes = [];
let totalTime = 1800; // 30 minutes in seconds
let globalTimerInterval;
let currentModule = 1;

/**
 * Initiates the full exam sequence starting from Module 1
 */
function startFullExam() {
    currentModule = 1;
    score = 0;
    mistakes = [];
    totalTime = 1800; // Reset timer to 30 minutes
    
    // Start Global Timer
    startGlobalTimer();
    
    // Load first module sequence
    loadModule(currentModule);

    // UI Transitions
    document.getElementById('home-screen').classList.add('hidden');
    document.getElementById('quiz-screen').classList.remove('hidden');
    document.getElementById('exam-timer-bar').classList.remove('hidden');
}

/**
 * Loads questions for a specific module and shuffles them
 */
function loadModule(modNum) {
    // Filter questions by module number from your questions.js file
    let filtered = allQuestions.filter(q => q.module === modNum);
    
    // Randomize question order within the module
    currentQs = filtered.sort(() => Math.random() - 0.5); 
    qIndex = 0;
    
    // Update UI Indicators
    document.getElementById('module-indicator').innerText = `Module ${modNum}`;
    loadQuestion();
}

/**
 * Manages the 30-minute countdown
 */
function startGlobalTimer() {
    clearInterval(globalTimerInterval);
    globalTimerInterval = setInterval(() => {
        totalTime--;
        
        let mins = Math.floor(totalTime / 60);
        let secs = totalTime % 60;
        
        // Update timer display with leading zeros
        document.getElementById('global-timer').innerText = 
            `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;

        // Handle Time Out
        if (totalTime <= 0) {
            clearInterval(globalTimerInterval);
            alert("EXAM TIME EXPIRED! Your progress has been lost. Please restart.");
            location.reload(); 
        }
    }, 1000);
}

/**
 * Renders the current question and options to the UI
 */
function loadQuestion() {
    const answerContainer = document.getElementById('answer-buttons');
    answerContainer.innerHTML = "";
    document.getElementById('next-btn').classList.add('hidden');
    
    let q = currentQs[qIndex];
    document.getElementById('question-number').innerText = `Question: ${qIndex + 1} / ${currentQs.length}`;
    document.getElementById('question-text').innerText = q.question;
    
    // Create option buttons
    q.options.forEach(opt => {
        const btn = document.createElement('button');
        btn.innerText = opt;
        btn.onclick = () => checkAns(btn, q.answer);
        answerContainer.appendChild(btn);
    });
}

/**
 * Validates the selected answer and provides instant feedback
 */
function checkAns(btn, correct) {
    const allBtns = document.querySelectorAll('.vertical-options button');
    
    // Disable all options after selection
    allBtns.forEach(b => b.disabled = true);

    if (btn.innerText === correct) {
        btn.classList.add('correct');
        score++;
    } else {
        btn.classList.add('incorrect');
        // Highlight the correct answer for the student
        allBtns.forEach(b => { 
            if (b.innerText === correct) b.classList.add('correct'); 
        });
        // Track mistake for the final summary
        mistakes.push({ 
            q: currentQs[qIndex].question