const quizData = {
    classroom: {
        title: "Quiz 1: Classroom Objects 📚",
        intro: "Can you name these things you see every day?",
        questions: [
            {
                question: "1. What do you use to color a picture?",
                options: ["Spoon", "Color pencil", "Sharpener"],
                correctAnswer: "Color pencil"
            },
            {
                question: "2. What do you use to write on your homework?",
                options: ["Hat", "Book", "Pencil"],
                correctAnswer: "Pencil"
            },
            {
                question: "3. What holds your school papers?",
                options: ["Bag", "Pencil case", "Pillow"],
                correctAnswer: "Bag"
            },
            {
                question: "4. What do you use to draw a straight line?",
                options: ["Pen", "Desk", "Ruler"],
                correctAnswer: "Ruler"
            },
            {
                question: "5. What do you use to stick paper together?",
                options: ["Eraser", "Glue", "Water"],
                correctAnswer: "Glue"
            },
            {
                question: "6. What do you sit on during lesson time?",
                options: ["Desk", "Floor", "Chair"],
                correctAnswer: "Chair"
            }
        ]
    },
    places: {
        title: "Quiz 2: Fun Places in Malaysia 🇲🇾",
        intro: "Let's find out about great places to visit!",
        questions: [
            {
                question: "1. Which place has giant twin towers?",
                options: ["Melaka", "Kuala Lumpur (KL)", "Penang"],
                correctAnswer: "Kuala Lumpur (KL)"
            },
            {
                question: "2. Where can you visit a fun farm with animals to feed?",
                options: ["Library", "Shopping Mall", "Zoo Negara"],
                correctAnswer: "Zoo Negara"
            },
            {
                question: "3. Where can you see many sharks, fish, and turtles swimming?",
                options: ["Jungle", "Aquarium (Aquaria KLCC)", "Desert"],
                correctAnswer: "Aquarium (Aquaria KLCC)"
            },
            {
                question: "4. Which city has a famous theme park called Legoland?",
                options: ["Johor Bahru", "Ipoh", "Langkawi"],
                correctAnswer: "Johor Bahru"
            },
            {
                question: "5. Where can you see many free-flying birds in a big dome?",
                options: ["Train Station", "KL Bird Park", "Fire Station"],
                correctAnswer: "KL Bird Park"
            },
            {
                question: "6. Which places do you think are suitable for build a sandcasle?",
                options: ["Garden", "Pangkor beach", "Fun-Fair"],
                correctAnswer: "Pangkor beach"
            }
        ]
    }
};
 
function showView(viewId) {
    document.getElementById('home-view').style.display = 'none';
    document.getElementById('quiz-view').style.display = 'none';
    
    if (viewId === 'home') {
        document.getElementById('home-view').style.display = 'block';
    } else if (viewId === 'quiz') {
        document.getElementById('quiz-view').style.display = 'block';
    }
}

function startQuiz(type) {
    currentQuizType = type;
    const quiz = quizData[type];
    document.getElementById('quiz-title').textContent = quiz.title;
    document.getElementById('quiz-intro').textContent = quiz.intro;
    loadQuiz(type);
    showView('quiz');
}

function loadQuiz(quizType) {
    const questions = quizData[quizType].questions;
    const container = document.getElementById('questions-container');
    container.innerHTML = ''; 
    let allQuestionsHTML = '';
    questions.forEach((qItem, index) => {

        const questionNumber = index + 1;
        const qName = 'Q' + questionNumber;
        let optionsHTML = '';
        qItem.options.forEach(optionText => {
            const isCorrect = optionText === qItem.correctAnswer;
            const valueAttribute = isCorrect ? 'true' : 'false';
            optionsHTML += `
                <label>
                    <input type="radio" name="${qName}" value="${valueAttribute}">
                    ${optionText}
                </label><br>
            `;
        });

        allQuestionsHTML += `
            <div class="question-box">
                <p>${qItem.question}</p>
                ${optionsHTML}
            </div>
        `;
    });
    
    container.innerHTML = allQuestionsHTML;
    document.getElementById('feedbackArea').textContent = '';
}

function CheckAnswer() {
    
    const questions = quizData[currentQuizType].questions; 
    let score = 0;
    const totalQuestions = questions.length;
    const form = document.getElementById('quizForm');
    form.querySelectorAll('.correct-feedback').forEach(span => span.remove());
    questions.forEach((qItem, index) => {

        const qName = 'Q' + (index + 1);
        const questionBox = form.querySelector(input[name="${qName}"]).closest('.question-box');
        
        try {
            const selectedOption = form.elements[qName].value;
            if (selectedOption === "true") {
                score++;
            }
        } catch (e) {
           
        }
        
        form.querySelectorAll(input[name="${qName}"]).forEach(radio => {
            radio.disabled = true;
        });

        const correctAnswerInput = questionBox.querySelector(input[name="${qName}"][value="true"]);
        if (correctAnswerInput) {
            const correctAnswerLabel = correctAnswerInput.parentNode;
            const feedbackSpan = document.createElement('span');
            feedbackSpan.className = 'correct-feedback';
            const isSelectedCorrectly = correctAnswerInput.checked;

            if (isSelectedCorrectly) {
                feedbackSpan.innerHTML = ' (Correct! Good Job!)';
            } else {
                feedbackSpan.innerHTML = ' (The Correct Answer)';
            }
            
            correctAnswerLabel.appendChild(feedbackSpan);
        }
    });

    const percentage = (score / totalQuestions) * 100;
    let message = '';

    if (percentage >= 70) {
        message = "You are a Super Star! Great job on this quiz!";
    } else {
        message = "Keep practicing! You can do better next time!";
    }
    
    
}

function TakeQuizAgain() {
    loadQuiz(currentQuizType); 
}