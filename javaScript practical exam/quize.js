// List of quiz questions, options, and correct answers
const questions = [
    { 
        q: "What does HTML stand for?", 
        o: ["Hyper Text Preprocessor", "Hyper Text Markup Language", "Hyper Text Multiple Language", "Hyper Tool Multi Language"], 
        a: 1 
    },
    { 
        q: "Which tag is used to add JavaScript?", 
        o: ["javascript", "script", "js", "scripting"], 
        a: 1 
    },
    { 
        q: "What does CSS stand for?", 
        o: ["Cascading Style Sheets", "Computer Style Sheets", "Colorful Style Sheets", "Creative Style Sheets"], 
        a: 0 
    },
    { 
        q: "Which symbol is used for comments in JS?", 
        o: ["//", "/* */", "#", "HTML Comment"], 
        a: 0 
    },
    { 
        q: "Which method prints to the console?", 
        o: ["console.log()", "print()", "echo()", "write()"], 
        a: 0 
    }
];

// Variables to track quiz state
let cur = 0, score = 0, skip = 0, timer, time = 30;

// Helper function to get element by ID
const element = id => document.getElementById(id);

// Function to show different screens (welcome, quiz, result)
const show = name => ['welcome', 'quiz', 'result'].forEach(s => element(s).classList.toggle('active', s === name));

// Function to start the quiz
function start() {
    cur = 0; score = 0; skip = 0;
    show('quiz');
    nextQuestion();
}

// Function to load the next question
function nextQuestion() {
    // If questions are finished, show results
    if (cur >= questions.length) return end();
    
    // Clear old timer and start a new one
    clearInterval(timer);
    time = 30;
    element('timer').innerText = `${time} s`;
    
    timer = setInterval(() => {
        time--;
        element('timer').innerText = `${time} s`;
        if (time <= 0) {
            clearInterval(timer);
            skip++; // Increment unanswered count when time runs out
            cur++;
            nextQuestion();
        }
    }, 1000);

    // Get data for the current question
    const q = questions[cur];
    element('qNum').innerText = `${cur + 1}.`;
    element('question').innerText = q.q;
    element('progress').innerText = `${cur + 1} of ${questions.length} Questions`;
    
    // Create buttons for options
    element('options').innerHTML = q.o.map((opt, i) => `
        <button class="option" onclick="check(${i})">
            <span class="prefix">${String.fromCharCode(65 + i)}</span>
            <span>${opt}</span>
        </button>
    `).join('');
    
    // Hide 'Next' button until an answer is selected
    element('next').style.display = 'none';
}

// Function to check the selected answer
function check(idx) {
    clearInterval(timer);
    const opts = element('options').children;
    const q = questions[cur];
    
    // Show correct and incorrect answers with colors
    Array.from(opts).forEach((btn, i) => {
        btn.disabled = true; // Disable buttons after one click
        if (i === q.a) btn.classList.add('correct');
        else if (i === idx) btn.classList.add('incorrect');
    });

    // If answer is correct, increase score
    if (idx === q.a) score++;
    element('next').style.display = 'block'; // Show 'Next' button
}

// Show next question on 'Next' button click
element('next').onclick = () => {
    cur++;
    nextQuestion();
};

// Function to show score when quiz ends
function end() {
    show('result');
    element('score').innerText = `${score} / ${questions.length}`;
    element('unanswered').innerText = `${skip} unanswered`;
}

// Set click event listeners for buttons
element('start').onclick = start;
element('restart').onclick = start;
