const careerId =
    localStorage.getItem("selectedCareerId");


let career = null;

let currentQuestion = 0;

let selectedAnswer = null;

let answers = [];


// Questions will be generated based on
// the selected career skills.

let questions = [];


async function loadAssessment() {

    if (!careerId) {

        alert("Please select a career first.");

        window.location.href =
            "careers.html";

        return;
    }


    try {

        const response = await fetch(
            `http://localhost:5000/api/careers/${careerId}`
        );


        const data = await response.json();


        if (!data.success) {

            alert("Career could not be loaded.");

            return;
        }


        career = data.career;


        document.getElementById("careerTitle")
            .textContent =
            `Assessment for ${career.name}`;


        createQuestions();

        showQuestion();

    }

    catch (error) {

        console.error(error);

        alert(
            "Could not connect to the CareerPilot server."
        );

    }

}


function createQuestions() {

    questions = [];


    career.skills.forEach(skill => {

        questions.push({

            skill: skill.name,

            question:
                `How would you rate your current knowledge of ${skill.name}?`

        });

    });

}


function showQuestion() {

    const question =
        questions[currentQuestion];


    selectedAnswer = null;


    document.getElementById("questionNumber")
        .textContent =
        `Question ${currentQuestion + 1} of ${questions.length}`;


    document.getElementById("questionText")
        .textContent =
        question.question;


    const percentage =
        Math.round(
            (currentQuestion / questions.length) * 100
        );


    document.getElementById("progressText")
        .textContent =
        `${percentage}%`;


    document.getElementById("assessmentProgress")
        .style.width =
        `${percentage}%`;


    const answerContainer =
        document.getElementById("answerOptions");


    answerContainer.innerHTML = "";


    const options = [

        {
            value: 20,
            text: "Beginner - I know very little"
        },

        {
            value: 40,
            text: "Basic - I understand the fundamentals"
        },

        {
            value: 60,
            text: "Intermediate - I can solve basic problems"
        },

        {
            value: 80,
            text: "Advanced - I can work independently"
        },

        {
            value: 100,
            text: "Expert - I can explain and apply it confidently"
        }

    ];


    options.forEach(option => {

        const button =
            document.createElement("button");


        button.className =
            "answer-option";


        button.textContent =
            option.text;


        button.addEventListener(
            "click",
            () => selectAnswer(
                option.value,
                button
            )
        );


        answerContainer.appendChild(button);

    });


    document.getElementById("nextButton")
        .disabled = true;


    if (
        currentQuestion ===
        questions.length - 1
    ) {

        document.getElementById("nextButton")
            .textContent =
            "Calculate My Skill Gaps";

    }

}


function selectAnswer(value, button) {

    selectedAnswer = value;


    document
        .querySelectorAll(".answer-option")
        .forEach(option => {

            option.classList.remove("selected");

        });


    button.classList.add("selected");


    document.getElementById("nextButton")
        .disabled = false;

}


document.getElementById("nextButton")
    .addEventListener(
        "click",
        nextQuestion
    );


function nextQuestion() {

    if (selectedAnswer === null) {

        return;

    }


    answers.push({

        skill:
            questions[currentQuestion].skill,

        score:
            selectedAnswer

    });


    currentQuestion++;


    if (
        currentQuestion >=
        questions.length
    ) {

        calculateSkillGaps();

        return;

    }


    showQuestion();

}


function calculateSkillGaps() {

    const results = [];


    answers.forEach(answer => {

        const requiredSkill =
            career.skills.find(
                skill =>
                    skill.name === answer.skill
            );


        const required =
            requiredSkill.requiredLevel;


        const current =
            answer.score;


        const gap =
            required - current;


        let status;


        if (gap <= 0) {

            status = "Strong";

        }

        else if (gap <= 20) {

            status = "Needs Improvement";

        }

        else {

            status = "Critical Gap";

        }


        results.push({

            skill: answer.skill,

            current: current,

            required: required,

            gap: gap,

            status: status

        });

    });


    localStorage.setItem(
        "skillGapResults",
        JSON.stringify(results)
    );


    window.location.href =
        "skill-gaps.html";

}


loadAssessment();