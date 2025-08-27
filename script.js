

// DOM

const startScreen = document.getElementById('start-screen');
const quizScreen = document.getElementById('quiz-screen');
const resultScreen = document.getElementById('result-screen');
const startButton = document.getElementById('start-btn');
const questionText = document.getElementById('question-text');
const answersContainer = document.getElementById('answers-container');
const currentQuestionSpan = document.getElementById('current-question');
const totalQuestionsSpan = document.getElementById('total-questions');
const scoreSpan = document.getElementById('score');
const finalScoreSpan = document.getElementById('final-score');
const maxScoreSpan  = document.getElementById('max-score');
const resultMessage = document.getElementById('result-message');
const restartButton = document.getElementById('restart-btn');
const progressBar = document.getElementById('progress');

const quizQuestions = [
  {
    question: "តើ Rathin ជាឆ្កែមែនទេ?",
    answers: [
      { text: "ជាមនុស្ស", correct: false },
      { text: "ជាសត្វ", correct: false },
      { text: "ជាឆ្កែ", correct: true },
      { text: "ជារុក្ខជាតិ", correct: false },
    ],
  },
  {
    question: "តើ Rathin ជាមនុស្សឆ្កួតមែនទេ?",
    answers: [
      { text: "ជាមនុស្សត្រឹមត្រូវ", correct: false },
      { text: "ជាមនុស្សឆ្កួត", correct: true },
      { text: "មិនសូវគ្រប់", correct: false },
      { text: "សតិអារម្មណ៏", correct: false },
    ],
  },
  {
    question: "តើ Rathin មានសង្សារឬទេ?",
    answers: [
      { text: "មាន", correct: false },
      { text: "ជិតមានហើយ", correct: false },
      { text: "មិនទាន់ដឹង", correct: false },
      { text: "មិនមានទេ", correct: true },
    ],
  },
  {
    question: "តើ  Rathin មិនសូវគ្រប់មែនទេ?",
    answers: [
      { text: "មិនមែនទេ", correct: false },
      { text: "មិនប្រាកដ", correct: false },
      { text: "មែនហើយ", correct: true },
      { text: "ត្រឹមត្រូវទេ", correct: false },
    ],
  },
  {
    question: "តើ Rathin ជាខ្ទើយឬ?",
    answers: [
      { text: "ប្រុស", correct: false },
      { text: "ស្រី", correct: false },
      { text: "ជាខ្ទើយ", correct: true },
      { text: "មិនស្គាល់ភេទ", correct: false },
    ],
  },
];


// QUIZ STATE VARS


let currentQuestionIndex = 0;
let score = 0;
let answersDisabled = false;


totalQuestionsSpan.innerText = quizQuestions.length;
maxScoreSpan.innerText = quizQuestions.length;

// EVENT LISTENERS

startButton.addEventListener('click', startQuiz);
restartButton.addEventListener('click', restartQuiz);



// FUNCTIONS

function startQuiz() {
          // console.log("Quiz started");

          // reset vars

          currentQuestionIndex = 0;
          score = 0;
          scoreSpan.innerText = score;

          startScreen.classList.remove('active');
          quizScreen.classList.add('active');

          showQuestion();
     
}

function showQuestion(){

          // reset state

          answersDisabled = false;

          const currentQuestion = quizQuestions[currentQuestionIndex];

          currentQuestionSpan.innerText = currentQuestionIndex + 1;

          // update progress bar
          const progressPercent = ((currentQuestionIndex) / quizQuestions.length) * 100;
          progressBar.style.width = progressPercent + "%";


          questionText.innerText = currentQuestion.question;

          answersContainer.innerHTML = '';

          currentQuestion.answers.forEach((answer, index) => {
                    const button = document.createElement('button');
                    button.textContent = answer.text;
                    button.classList.add('answer-btn');

                    // what is dataset ? it a property that allows to store custom data attributes on HTML elements
                    button.dataset.correct = answer.correct;

                    button.addEventListener('click', selectAnswer);

                    answersContainer.appendChild(button);

          });
}

function selectAnswer(event) {
  // optimization to prevent multiple clicks
  if(answersDisabled) return;
  
  answersDisabled = true;

          const selectedButton = event.target;
          const isCorrect = selectedButton.dataset.correct === 'true';

          // highlight correct and wrong answers
          Array.from(answersContainer.children).forEach(button => {
                    if (button.dataset.correct === 'true') {
                              button.classList.add('correct');
                    } else if(button === selectedButton){ 
                              button.classList.add('incorrect');
                    }
                    button.disabled = true; // disable all buttons after selection
          });

             if (isCorrect) {
                    score++;
                    scoreSpan.innerText = score;
          }

          // move to next question after a delay
          setTimeout(() => {
                    currentQuestionIndex++;

                    if (currentQuestionIndex < quizQuestions.length) {
                              showQuestion();
                    } else {
                        progressBar.style.width = "100%";
                        setTimeout(() => {
                          showResults();
                        }, 300); 
                              
                    }
          }, 500); // 1 second delay
}

function showResults() {
  quizScreen.classList.remove('active');
  resultScreen.classList.add('active');

  finalScoreSpan.textContent = score;
  const percentage = (score / quizQuestions.length) * 100;
  
  if(percentage === 100){
    resultMessage.textContent = "អស្ចរ្យមែន 🎉";
  }else if(percentage >= 80){
    resultMessage.textContent = "ឆ្លើយខុសហើយ bro 👎";
  }else if(percentage >= 50){
  
    resultMessage.textContent = "ឆ្លើយខុសហើយ bro 👎";
  }else{
    resultMessage.textContent = "ឆ្លើយខុសហើយ bro 👎";
  }
}


function restartQuiz() {
          // console.log("restarting quiz");
          resultScreen.classList.remove('active');
          startScreen.classList.add('active');
}
