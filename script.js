const questions = [
    {
        question: "What is the correct way to create a list in Python?",
        options: ["my_list = [1, 2, 3]", "my_list = (1, 2, 3)", "my_list = {1, 2, 3}", "my_list = [1-2-3]"],
        correct: "my_list = [1, 2, 3]"
    },
    {
        question: "Which of the following is NOT a valid data structure in Python?",
        options: ["List", "Tuple", "Dictionary", "String"],
        correct: "String"
    },
    {
        question: "How do you define a function in Python?",
        options: ["def function_name():", "function function_name():", "function_name():", "define function_name():"],
        correct: "def function_name():"
    },
    {
        question: "What is the output of: print(len([1, 2, 3, 4, 5]))?",
        options: ["5", "4", "6", "3"],
        correct: "5"
    },
    {
        question: "Which loop is used when the number of iterations is known?",
        options: ["for loop", "while loop", "do-while loop", "foreach loop"],
        correct: "for loop"
    },
    {
        question: "What is the correct syntax for a while loop in Python?",
        options: ["while condition:", "while (condition):", "do while condition:", "while: condition"],
        correct: "while condition:"
    },
    {
        question: "How do you access the first character of a string 'hello'?",
        options: ["hello[0]", "hello.first()", "hello[1]", "hello.get(0)"],
        correct: "hello[0]"
    },
    {
        question: "What is the output of: 'Python'[0:3]?",
        options: ["'Pyt'", "'yth'", "'Pyth'", "'ho'"],
        correct: "'Pyt'"
    },
    {
        question: "Which string method converts a string to uppercase?",
        options: ["upper()", "upper", "uppercase()", "Upper()"],
        correct: "upper()"
    },
    {
        question: "How do you open a file for reading in Python?",
        options: ["open('file.txt', 'r')", "open('file.txt', 'w')", "open('file.txt')", "open.file('file.txt')"],
        correct: "open('file.txt', 'r')"
    },
    {
        question: "What is the correct way to close a file in Python?",
        options: ["file.close()", "file.end()", "file.delete()", "close(file)"],
        correct: "file.close()"
    },
    {
        question: "Which function is used to read all lines from a file?",
        options: ["readlines()", "read()", "readline()", "getlines()"],
        correct: "readlines()"
    },
    {
        question: "What is the output of: [1, 2, 3] + [4, 5]?",
        options: ["[1, 2, 3, 4, 5]", "[1, 2, 3, 4]", "[5, 4, 3, 2, 1]", "[1, 2, 3, [4, 5]]"],
        correct: "[1, 2, 3, 4, 5]"
    },
    {
        question: "How do you create a dictionary in Python?",
        options: ["my_dict = {1: 'a', 2: 'b'}", "my_dict = [1: 'a', 2: 'b']", "my_dict = {[1, 2]: 'a'}", "my_dict = 1: 'a', 2: 'b'"],
        correct: "my_dict = {1: 'a', 2: 'b'}"
    },
    {
        question: "What is the output of: {1: 'a', 2: 'b'}.keys()?",
        options: ["dict_keys([1, 2])", "dict_values([1, 2])", "dict_items([(1, 'a'), (2, 'b')])", "None"],
        correct: "dict_keys([1, 2])"
    },
    {
        question: "How do you add an element to a list called 'my_list'?",
        options: ["my_list.append(element)", "my_list.add(element)", "my_list.insert(element)", "my_list.push(element)"],
        correct: "my_list.append(element)"
    },
    {
        question: "What is the output of: for i in range(3): print(i)?",
        options: ["0, 1, 2", "1, 2, 3", "0, 1", "0"],
        correct: "0, 1, 2"
    },
    {
        question: "Which of the following is a mutable data structure?",
        options: ["List", "Tuple", "String", "Set"],
        correct: "List"
    },
    {
        question: "How do you write a docstring in a Python function?",
        options: ["\"\"\"This is a docstring\"\"\"", "# This is a docstring", "'docstring' = This is a docstring", "This is a docstring"],
        correct: "\"\"\"This is a docstring\"\"\""
    },
    {
        question: "What is the output of: 'hello'.replace('l', 'L')?",
        options: ["'heLLo'", "'helo'", "'hellO'", "'heLlo'"],
        correct: "'heLLo'"
    }
];

function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}

let shuffledQuestions = [...questions];
shuffle(shuffledQuestions);

// Shuffle options for each question
shuffledQuestions.forEach(q => {
    q.shuffledOptions = [...q.options];
    shuffle(q.shuffledOptions);
});

let currentQuestionIndex = 0;
let score = 0;
let selectedOption = null;

const questionEl = document.getElementById('question');
const optionsEl = document.getElementById('options');
const nextBtn = document.getElementById('next-btn');
const progress = document.getElementById('progress');
const progressText = document.getElementById('progress-text');
const quizContainer = document.getElementById('quiz-container');
const resultContainer = document.getElementById('result-container');
const scoreEl = document.getElementById('score');
const dashboardBtn = document.getElementById('dashboard-btn');
const restartBtn = document.getElementById('restart-btn');
const dashboardContainer = document.getElementById('dashboard-container');
const resultsList = document.getElementById('results-list');
const backBtn = document.getElementById('back-btn');

function displayQuestion() {
    const q = shuffledQuestions[currentQuestionIndex];
    questionEl.innerText = q.question;
    optionsEl.innerHTML = '';
    selectedOption = null;
    q.shuffledOptions.forEach(opt => {
        const div = document.createElement('div');
        div.className = 'option';
        div.innerText = opt;
        div.onclick = () => selectOption(div, opt);
        optionsEl.appendChild(div);
    });
    progress.value = currentQuestionIndex + 1;
    progressText.innerText = `Question ${currentQuestionIndex + 1} of ${shuffledQuestions.length}`;
}

function selectOption(div, opt) {
    document.querySelectorAll('.option').forEach(o => o.classList.remove('selected'));
    div.classList.add('selected');
    selectedOption = opt;
}

nextBtn.onclick = () => {
    if (selectedOption === null) return;
    if (selectedOption === shuffledQuestions[currentQuestionIndex].correct) {
        score++;
    }
    currentQuestionIndex++;
    if (currentQuestionIndex < shuffledQuestions.length) {
        displayQuestion();
    } else {
        showResult();
    }
};

function showResult() {
    quizContainer.style.display = 'none';
    resultContainer.style.display = 'block';
    scoreEl.innerText = `You scored ${score} out of ${shuffledQuestions.length}`;
    // Store result
    const results = JSON.parse(localStorage.getItem('quizResults') || '[]');
    results.push({
        date: new Date().toLocaleString(),
        score: score,
        total: shuffledQuestions.length
    });
    localStorage.setItem('quizResults', JSON.stringify(results));
}

dashboardBtn.onclick = () => {
    resultContainer.style.display = 'none';
    dashboardContainer.style.display = 'block';
    const results = JSON.parse(localStorage.getItem('quizResults') || '[]');
    resultsList.innerHTML = results.map(r => `<li>${r.date}: ${r.score}/${r.total}</li>`).join('');
};

backBtn.onclick = () => {
    dashboardContainer.style.display = 'none';
    resultContainer.style.display = 'block';
};

restartBtn.onclick = () => {
    location.reload();
};

displayQuestion();
