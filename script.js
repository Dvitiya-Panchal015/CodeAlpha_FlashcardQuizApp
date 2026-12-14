
const flashcards = [
    {
        question: "What is HTML?",
        answer: "HTML stands for HyperText Markup Language."
    },
    {
        question: "What is CSS?",
        answer: "CSS stands for Cascading Style Sheets."
    },
    {
        question: "What is JavaScript?",
        answer: "JavaScript is a programming language used to make websites interactive."
    },
    {
        question: "What is Python?",
        answer: "Python is a high-level programming language."
    },
    {
        question: "What is SQL?",
        answer: "SQL is used to manage and manipulate databases."
    }
];

let currentCard = 0;

const questionElement = document.getElementById("question");
const answerElement = document.getElementById("answer");
const showAnswerButton = document.getElementById("showAnswer");
const nextCardButton = document.getElementById("nextCard");

function displayCard() {
    questionElement.textContent = flashcards[currentCard].question;
    answerElement.textContent = flashcards[currentCard].answer;

    answerElement.style.display = "none";
    showAnswerButton.textContent = "Show Answer";
}

showAnswerButton.addEventListener("click", function() {
    if (answerElement.style.display === "none") {
        answerElement.style.display = "block";
        showAnswerButton.textContent = "Hide Answer";
    } else {
        answerElement.style.display = "none";
        showAnswerButton.textContent = "Show Answer";
    }
});

nextCardButton.addEventListener("click", function() {
    currentCard++;

    if (currentCard >= flashcards.length) {
        currentCard = 0;
    }

    displayCard();
});

displayCard();
