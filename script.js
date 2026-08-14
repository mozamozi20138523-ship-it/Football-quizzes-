const questions = [
    {
        question: "من فاز بكأس العالم 2022؟",
        answers: ["الأرجنتين", "فرنسا", "البرازيل", "ألمانيا"],
        correct: "الأرجنتين"
    },
    {
        question: "من هو الهداف التاريخي لدوري أبطال أوروبا؟",
        answers: ["ميسي", "رونالدو", "بنزيما", "نيمار"],
        correct: "رونالدو"
    },
    {
        question: "في أي نادٍ لعب ميسي معظم مسيرته؟",
        answers: ["برشلونة", "ريال مدريد", "ميلان", "ليفربول"],
        correct: "برشلونة"
    },
    {
        question: "كم لاعبًا يوجد في فريق كرة القدم داخل الملعب؟",
        answers: ["9", "10", "11", "12"],
        correct: "11"
    },
    {
        question: "من فاز بكأس العالم 2018؟",
        answers: ["فرنسا", "كرواتيا", "إسبانيا", "البرازيل"],
        correct: "فرنسا"
    },
    {
        question: "من هو اللاعب المعروف بلقب الدون؟",
        answers: ["ميسي", "رونالدو", "صلاح", "هالاند"],
        correct: "رونالدو"
    },
    {
        question: "من أي دولة محمد صلاح؟",
        answers: ["مصر", "المغرب", "الجزائر", "تونس"],
        correct: "مصر"
    },
    {
        question: "ما لون البطاقة التي تعني الطرد؟",
        answers: ["الصفراء", "الحمراء", "الخضراء", "الزرقاء"],
        correct: "الحمراء"
    }
];

let currentQuestion = 0;
let score = 0;

const questionElement = document.getElementById("question");
const answersElement = document.getElementById("answers");
const scoreElement = document.getElementById("score");
const questionNumberElement =
    document.getElementById("questionNumber");
const resultElement = document.getElementById("result");
const nextButton = document.getElementById("nextButton");

function loadQuestion() {
    const q = questions[currentQuestion];

    questionElement.textContent = q.question;
    questionNumberElement.textContent = currentQuestion + 1;

    answersElement.innerHTML = "";
    resultElement.textContent = "";
    nextButton.style.display = "none";

    q.answers.forEach(answer => {
        const button = document.createElement("button");

        button.textContent = answer;
        button.className = "answer";

        button.onclick = () => checkAnswer(button, answer);

        answersElement.appendChild(button);
    });
}

function checkAnswer(button, answer) {
    const correctAnswer = questions[currentQuestion].correct;
    const buttons = document.querySelectorAll(".answer");

    buttons.forEach(btn => {
        btn.disabled = true;
    });

    if (answer === correctAnswer) {
        button.classList.add("correct");

        score += 10;
        scoreElement.textContent = score;

        resultElement.textContent = "🎉 إجابة صحيحة! +10 نقاط";
    } else {
        button.classList.add("wrong");

        resultElement.textContent =
            "❌ غلط! الإجابة الصحيحة: " + correctAnswer;

        buttons.forEach(btn => {
            if (btn.textContent === correctAnswer) {
                btn.classList.add("correct");
            }
        });
    }

    nextButton.style.display = "inline-block";
}

function nextQuestion() {
    currentQuestion++;

    if (currentQuestion < questions.length) {
        loadQuestion();
    } else {
        questionElement.textContent = "🏆 انتهت المسابقة!";
        answersElement.innerHTML = "";

        resultElement.textContent =
            "🎯 نتيجتك النهائية: " + score + " من " +
            questions.length * 10;

        nextButton.textContent = "🔄 العب مرة أخرى";
        nextButton.style.display = "inline-block";

        nextButton.onclick = () => location.reload();
    }
}

loadQuestion();