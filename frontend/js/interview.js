// =================================
// CAREER AND INTERVIEW SETUP
// =================================

const careerId = localStorage.getItem("selectedCareerId");
const resultsJSON = localStorage.getItem("skillGapResults");

if (!careerId || !resultsJSON) {
    alert("Please complete the career assessment first.");
    window.location.href = "careers.html";
}

const skillResults = JSON.parse(resultsJSON);

let career = null;
let interviewQuestions = [];
let currentQuestion = 0;
let interviewScores = [];


// =================================
// LOAD CAREER INFORMATION
// =================================

async function loadInterview() {

    try {

        const response = await fetch(
            `http://localhost:5000/api/careers/${careerId}`
        );

        const data = await response.json();

        if (!data.success) {
            alert("Could not load career.");
            return;
        }

        career = data.career;

        document.getElementById("interviewCareer").textContent =
            `Interview for ${career.name}`;

        createInterviewQuestions();
        interviewQuestions = interviewQuestions.slice(0, 5);
        showInterviewQuestion();

    } catch (error) {

        console.error(error);
        alert("Could not connect to server.");

    }
}


// =================================
// CREATE 10 INTERVIEW QUESTIONS
// =================================

function createInterviewQuestions() {

    interviewQuestions = [];

    const skills = skillResults.length > 0
        ? skillResults.map(item => item.skill)
        : ["Programming", "Problem Solving"];

    const existingQuestions = career.interviewQuestions || [];

    existingQuestions.forEach(question => {

        interviewQuestions.push({
            question: question,
            skill: "General"
        });

    });

    const templates = [

        skill => `Explain the fundamentals of ${skill}.`,
        skill => `What are the important concepts of ${skill}?`,
        skill => `Where is ${skill} used in real-world applications?`,
        skill => `Explain ${skill} with a practical example.`,
        skill => `What are the advantages of ${skill}?`,
        skill => `What challenges can occur when using ${skill}?`,
        skill => `How would you use ${skill} in a project?`,
        skill => `Explain the difference between ${skill} and related concepts.`,
        skill => `How would you troubleshoot a problem involving ${skill}?`,
        skill => `What have you learned about ${skill}?`

    ];

    let index = 0;

    while (interviewQuestions.length < 10) {

        const skill = skills[index % skills.length];

        const question =
            templates[index % templates.length](skill);

        interviewQuestions.push({
            question: question,
            skill: skill
        });

        index++;

    }

    interviewQuestions = interviewQuestions.slice(0, 10);

    console.log(
        "Total interview questions:",
        interviewQuestions.length
    );

}


// =================================
// DISPLAY INTERVIEW QUESTION
// =================================

function showInterviewQuestion() {

    const question = interviewQuestions[currentQuestion];

    if (!question) {
        finishInterview();
        return;
    }

    document.getElementById("interviewQuestionNumber").textContent =
        `Question ${currentQuestion + 1} of ${interviewQuestions.length}`;

    const progress = Math.round(
        (currentQuestion / interviewQuestions.length) * 100
    );

    document.getElementById("interviewProgress").textContent =
        `${progress}%`;

    document.getElementById("interviewProgressBar").style.width =
        `${progress}%`;

    document.getElementById("interviewQuestion").textContent =
        question.question;

    setTimeout(() => {
        speakText(question.question);
    }, 500);

    document.getElementById("answerInput").value = "";

    document.getElementById("feedbackPanel").style.display =
        "none";

    document.getElementById("submitAnswer").disabled = false;

}


// =================================
// SUBMIT ANSWER
// =================================

document.getElementById("submitAnswer").addEventListener(
    "click",
    evaluateAnswer
);


function evaluateAnswer() {
    // Automatically stop microphone after answer submission
stopInterviewMic();

    const answer = document
        .getElementById("answerInput")
        .value.trim();

    if (!answer) {
        alert("Please enter an answer.");
        return;
    }

    const question = interviewQuestions[currentQuestion];

    const relevance = calculateRelevance(
        answer,
        question.question
    );

    const clarity = calculateClarity(answer);

    const technical = calculateQuestionTechnicalScore(
        answer,
        question.question
    );

    const explanation = calculateExplanation(answer);

    const practical = calculatePractical(answer);

    const overall = Math.round(
        (relevance + clarity + technical +
        explanation + practical) / 5
    );

    // STRENGTHS

    const strengths = [];

    if (relevance >= 70)
        strengths.push("Your answer addresses the question.");

    if (clarity >= 70)
        strengths.push("Your communication is clear.");

    if (technical >= 70)
        strengths.push("You demonstrate good technical knowledge.");

    if (explanation >= 70)
        strengths.push("You explain concepts in a structured way.");

    if (practical >= 70)
        strengths.push("You demonstrate practical understanding.");

    if (strengths.length === 0)
        strengths.push("You attempted to answer the question.");


    // IMPROVEMENTS

    const improvements = [];

    if (relevance < 60)
        improvements.push("Improve the relevance of your answer.");

    if (clarity < 60)
        improvements.push("Use clearer and more organized sentences.");

    if (technical < 60)
        improvements.push("Study the technical concepts more deeply.");

    if (explanation < 60)
        improvements.push("Explain concepts step by step.");

    if (practical < 60)
        improvements.push("Include practical applications and examples.");

    if (improvements.length === 0)
        improvements.push("Continue practising advanced questions.");


    // SAVE SCORES

    interviewScores.push({

        question: question.question,
        skill: question.skill,

        relevance,
        clarity,
        technical,
        explanation,
        practical,

        overall,
        strengths,
        improvements

    });


    // DISPLAY FEEDBACK

    showFeedback(relevance, clarity, technical, overall);

    document.getElementById("feedbackText").textContent =
        overall >= 80
            ? "Excellent performance!"
            : overall >= 60
                ? "Good attempt. Keep improving."
                : "More practice is recommended.";

    document.getElementById("explanationScore").textContent =
        explanation + "%";

    document.getElementById("practicalScore").textContent =
        practical + "%";

    document.getElementById("strengthsText").textContent =
        strengths.join(" ");

    document.getElementById("improvementsText").textContent =
        improvements.join(" ");

    document.getElementById("submitAnswer").disabled = true;

}


// =================================
// RELEVANCE SCORING
// =================================

function calculateRelevance(answer, question) {

    answer = answer.toLowerCase().trim();
    question = question.toLowerCase().trim();

    if (!answer || answer.length < 5) {
        return 0;
    }

    const concepts = getExpectedConcepts(question);

    if (concepts.length === 0) {
        return 30;
    }

    const aliases = {

        "fraudulent": ["fraudulent", "fake", "scam"],
        "email": ["email", "e-mail", "mail"],
        "personal information": [
            "personal information",
            "personal data",
            "private information"
        ],
        "social engineering": [
            "social engineering",
            "tricking people"
        ],
        "malicious link": [
            "malicious link",
            "suspicious link",
            "fake link"
        ],
        "average": ["average", "arithmetic mean"],
        "middle value": ["middle value", "median", "central value"],
        "sorted data": ["sorted data", "ordered data"],
        "outliers": ["outliers", "extreme values"],
        "virtual machines": [
            "virtual machines",
            "virtual machine",
            "vms"
        ],
        "container": ["container", "containers"],
        "prediction": ["prediction", "forecast", "predict"],
        "missing values": [
            "missing values",
            "null values",
            "empty values"
        ],
        "imputation": [
            "imputation",
            "filling missing values"
        ]

    };

    let matches = 0;

    concepts.forEach(concept => {

        const alternatives = aliases[concept] || [concept];

        if (alternatives.some(term => answer.includes(term))) {
            matches++;
        }

    });

    return Math.round(
        (matches / concepts.length) * 100
    );

}
// =================================
// CLARITY SCORING
// =================================

function calculateClarity(answer) {

    const text = answer.trim();

    if (!text) return 0;

    const words = text.split(/\s+/)
        .filter(word => word.length > 0);

    const sentences = text.split(/[.!?]+/)
        .filter(sentence => sentence.trim().length > 0);

    let score = 30;

    if (words.length >= 10) score += 10;
    if (words.length >= 25) score += 10;
    if (words.length >= 50) score += 5;

    if (sentences.length >= 2) score += 10;
    if (sentences.length >= 3) score += 5;

    const connectors = [
        "because", "therefore", "however",
        "for example", "such as", "first",
        "second", "finally", "which means"
    ];

    const connectorCount = connectors.filter(
        word => text.toLowerCase().includes(word)
    ).length;

    score += Math.min(connectorCount * 5, 15);

    if (/[.!?]$/.test(text)) score += 5;

    return Math.min(score, 100);
}


// =================================
// EXPECTED TECHNICAL CONCEPTS
// =================================

function getExpectedConcepts(question) {

    const q = question.toLowerCase();

    // SOFTWARE DEVELOPER

    if (q.includes("object-oriented programming"))
        return ["class", "object", "inheritance", "polymorphism", "encapsulation", "abstraction"];

    if (q.includes("array") && q.includes("linked list"))
        return ["array", "linked list", "memory", "pointer", "insertion", "deletion"];

    if (q.includes("database"))
        return ["data", "table", "record", "storage", "query"];

    if (q.includes("software development life cycle"))
        return ["planning", "analysis", "design", "development", "testing", "maintenance"];


    // AI/ML ENGINEER

    if (q.includes("what is machine learning"))
        return ["data", "algorithm", "model", "training", "prediction", "learning"];

    if (q.includes("supervised") && q.includes("unsupervised"))
        return ["labeled data", "unlabeled data", "classification", "regression", "clustering"];

    if (q.includes("overfitting"))
        return ["training data", "testing data", "generalization", "noise", "regularization"];

    if (q.includes("neural network"))
        return ["neurons", "layers", "input", "hidden layer", "output", "weights"];

    if (q.includes("missing data"))
        return ["missing values", "mean", "median", "mode", "imputation"];


    // DATA SCIENTIST

    if (q.includes("mean") && q.includes("median"))
        return ["average", "middle value", "sum", "sorted data", "outliers"];

    if (q.includes("regression"))
        return ["dependent variable", "independent variable", "prediction", "relationship", "model"];

    if (q.includes("data visualization"))
        return ["graphs", "charts", "patterns", "trends", "histogram"];

    if (q.includes("correlation") && q.includes("causation"))
        return ["relationship", "variables", "association", "cause", "effect"];


    // CYBERSECURITY ENGINEER

    if (q.includes("what is cybersecurity"))
        return ["security", "network", "data", "confidentiality", "integrity"];

    if (q.includes("phishing"))
        return ["fraudulent", "email", "credentials", "personal information", "social engineering"];

    if (q.includes("encryption"))
        return ["plaintext", "ciphertext", "key", "algorithm", "decryption"];

    if (q.includes("authentication") && q.includes("authorization"))
        return ["identity", "credentials", "permission", "access control", "verification"];

    if (q.includes("firewall"))
        return ["network", "traffic", "rules", "filter", "unauthorized access"];


    // CLOUD ENGINEER

    if (q.includes("what is cloud computing"))
        return ["internet", "servers", "storage", "computing resources", "scalability"];

    if (q.includes("virtualization"))
        return ["virtual machines", "physical hardware", "resources", "hypervisor"];

    if (q.includes("docker"))
        return ["container", "image", "application", "dependencies", "portability"];

    if (q.includes("iaas") && q.includes("paas") && q.includes("saas"))
        return ["infrastructure", "platform", "software", "service", "applications"];

    if (q.includes("devops"))
        return ["development", "operations", "automation", "continuous integration", "continuous deployment"];

    return [];
}


// =================================
// TECHNICAL KNOWLEDGE SCORING
// =================================

function calculateQuestionTechnicalScore(answer, question) {

    const concepts = getExpectedConcepts(question);

    if (concepts.length === 0) return 30;

    const text = answer.toLowerCase();

    const aliases = {

        "fraudulent": ["fraudulent", "fake", "scam"],
        "email": ["email", "e-mail", "mail"],

        "personal information": [
            "personal information",
            "personal data",
            "private information"
        ],

        "social engineering": [
            "social engineering",
            "tricking people",
            "manipulating people"
        ],

        "average": ["average", "arithmetic mean"],
        "middle value": ["middle value", "median", "central value"],
        "sorted data": ["sorted data", "ordered data"],
        "outliers": ["outliers", "extreme values"],

        "virtual machines": [
            "virtual machines",
            "virtual machine",
            "vms"
        ],

        "container": ["container", "containers"],

        "image": [
            "image",
            "docker image",
            "container image"
        ],

        "portability": ["portability", "portable"],

        "graphs": ["graphs", "graph"],
        "charts": ["charts", "chart", "visual graphs"],
        "patterns": ["patterns", "trends"],
        "prediction": ["prediction", "forecast", "predict"],

        "identity": ["identity", "user identity"],

        "credentials": [
            "credentials",
            "login details",
            "username and password"
        ],

        "permission": ["permission", "permissions", "privileges"],

        "access control": [
            "access control",
            "controlling access"
        ],

        "plaintext": ["plaintext", "plain text"],
        "ciphertext": ["ciphertext", "encrypted text"],
        "key": ["key", "encryption key"],

        "development": ["development", "software development"],
        "operations": ["operations", "IT operations"],
        "automation": ["automation", "automated processes"],

        "missing values": [
            "missing values",
            "null values",
            "empty values"
        ],

        "imputation": [
            "imputation",
            "filling missing values"
        ]

    };

    let matches = 0;

    concepts.forEach(concept => {

        const alternatives = aliases[concept] || [concept];

        const found = alternatives.some(term =>
            text.includes(term)
        );

        if (found) matches++;

    });

    return Math.round(
        (matches / concepts.length) * 100
    );

}


// =================================
// DISPLAY FEEDBACK
// =================================

function showFeedback(relevance, clarity, technical, overall) {

    document.getElementById("feedbackPanel").style.display =
        "block";

    document.getElementById("relevanceScore").textContent =
        `${relevance}%`;

    document.getElementById("clarityScore").textContent =
        `${clarity}%`;

    document.getElementById("technicalScore").textContent =
        `${technical}%`;

    let feedback;

    if (overall >= 80) {

        feedback =
            "Strong answer. Your response was relevant and reasonably well explained.";

    } else if (overall >= 60) {

        feedback =
            "Good attempt. Try adding more explanation and a practical example.";

    } else {

        feedback =
            "Your answer needs improvement. Focus on explaining the concept clearly and giving an example.";

    }

    document.getElementById("feedbackText").textContent =
        feedback;

    document.getElementById("feedbackTitle").textContent =
        `Answer Score: ${overall}%`;

    document.getElementById("submitAnswer").disabled = true;

}


// =================================
// NEXT QUESTION
// =================================

document.getElementById("nextInterviewQuestion").addEventListener(
    "click",
    () => {

        currentQuestion++;

        if (currentQuestion >= interviewQuestions.length) {
            finishInterview();
        } else {
            showInterviewQuestion();
        }

    }
);


// =================================
// FINISH INTERVIEW
// =================================

// ==========================================
// FINISH INTERVIEW
// ==========================================

function finishInterview() {

    // Save interview results
    localStorage.setItem(
        "interviewScores",
        JSON.stringify(interviewScores)
    );

    // Increase completed interview count
    let interviewCount = Number(
        localStorage.getItem("interviewPracticeCount")
    ) || 0;

    interviewCount++;

    localStorage.setItem(
        "interviewPracticeCount",
        interviewCount
    );

    // Open results page
    window.location.href = "interview-results.html";
}
// ==========================================
// WEBCAM FUNCTIONALITY
// ==========================================

const cameraPreview = document.getElementById("cameraPreview");
const startCameraBtn = document.getElementById("startCamera");
const toggleCameraBtn = document.getElementById("toggleCamera");
const cameraStatus = document.getElementById("cameraStatus");

let cameraStream = null;

if (startCameraBtn) {
    startCameraBtn.addEventListener("click", async function () {

        try {

            if (!navigator.mediaDevices ||
                !navigator.mediaDevices.getUserMedia) {

                alert("Camera access is not supported. Please use Chrome or Edge.");

                return;
            }

            cameraStream = await navigator.mediaDevices.getUserMedia({
                video: true,
                audio: false
            });

            if (cameraPreview) {
                cameraPreview.srcObject = cameraStream;
                await cameraPreview.play();
            }

            if (cameraStatus) {
                cameraStatus.textContent = "Camera is active";
            }

            startCameraBtn.disabled = true;
// Enable microphone only after camera starts
if (toggleMicBtn) {
    toggleMicBtn.disabled = false;
    toggleMicBtn.textContent = "Microphone Off";
}
            if (toggleCameraBtn) {
                toggleCameraBtn.disabled = false;
                toggleCameraBtn.textContent = "Camera Off";
            }

        } catch (error) {

            console.error("Camera error:", error);

            if (cameraStatus) {
                cameraStatus.textContent = "Camera access denied or unavailable.";
            }

            alert("Please allow camera permission in your browser.");
        }

    });
}


if (toggleCameraBtn) {

    toggleCameraBtn.addEventListener("click", function () {

        if (!cameraStream) return;

        const videoTrack = cameraStream.getVideoTracks()[0];

        if (!videoTrack) return;

        videoTrack.enabled = !videoTrack.enabled;

        if (videoTrack.enabled) {

            toggleCameraBtn.textContent = "Camera Off";

            if (cameraStatus) {
                cameraStatus.textContent = "Camera is active";
            }

        } else {// Camera OFF: automatically stop microphone
stopInterviewMic();

if (toggleMicBtn) {
    toggleMicBtn.disabled = true;
}

            toggleCameraBtn.textContent = "Camera On";

            if (cameraStatus) {
                cameraStatus.textContent = "Camera is paused";
            }
        }

    });
}


// ==========================================
// MICROPHONE FUNCTIONALITY
// ==========================================

const toggleMicBtn = document.getElementById("toggleMic");
const answerBox = document.getElementById("answerInput");

let recognition;
let isListening = false;
// Microphone is available only when camera is active
if (toggleMicBtn) {
    toggleMicBtn.disabled = true;
    toggleMicBtn.textContent = "Microphone Off";
}

// Check whether camera is active
function isCameraOn() {
    if (!cameraStream) return false;

    const videoTrack = cameraStream.getVideoTracks()[0];

    return videoTrack && videoTrack.enabled;
}

// Stop microphone automatically
function stopInterviewMic() {
    if (recognition && isListening) {
        recognition.stop();
    }

    isListening = false;

    if (toggleMicBtn) {
        toggleMicBtn.textContent = "Microphone Off";
    }
}

const SpeechRecognition =
    window.SpeechRecognition ||
    window.webkitSpeechRecognition;


if (SpeechRecognition && toggleMicBtn && answerBox) {

    recognition = new SpeechRecognition();

    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.lang = "en-IN";


    recognition.onresult = function (event) {

        let transcript = "";

        for (let i = 0; i < event.results.length; i++) {

            transcript += event.results[i][0].transcript + " ";

        }

        answerBox.value = transcript.trim();

    };


    recognition.onerror = function (event) {

        console.error("Speech recognition error:", event.error);

        isListening = false;

        toggleMicBtn.textContent = "Microphone Off";

    };


    recognition.onend = function () {

        isListening = false;

        toggleMicBtn.textContent = "Microphone Off";

    };


    toggleMicBtn.addEventListener("click", function () {
if (!isCameraOn()) {
    alert("Please turn on your camera before activating the microphone.");
    return;
}
        if (!isListening) {

            try {

                recognition.start();

                isListening = true;

                toggleMicBtn.textContent = "Microphone On";

            } catch (error) {

                console.error("Microphone error:", error);

            }

        } else {

            recognition.stop();

            isListening = false;

            toggleMicBtn.textContent = "Microphone Off";

        }

    });

} else if (toggleMicBtn) {

    toggleMicBtn.disabled = true;

    toggleMicBtn.textContent = "Voice Input Unsupported";

}


// ==========================================
// AI VOICE FUNCTIONALITY
// ==========================================

const speakQuestionBtn =
    document.getElementById("speakQuestion");


function speakText(text) {

    if (!("speechSynthesis" in window)) {

        alert("Your browser does not support voice output.");

        return;
    }

    window.speechSynthesis.cancel();

    const speech = new SpeechSynthesisUtterance(text);

    speech.lang = "en-IN";
    speech.rate = 0.9;
    speech.pitch = 1;

    const voices = window.speechSynthesis.getVoices();

    const englishVoice =
        voices.find(voice => voice.lang === "en-IN") ||
        voices.find(voice => voice.lang.startsWith("en"));

    if (englishVoice) {

        speech.voice = englishVoice;

    }

    window.speechSynthesis.speak(speech);

}


if (speakQuestionBtn) {

    speakQuestionBtn.addEventListener("click", function () {

        const question =
            document.getElementById("interviewQuestion");

        if (question) {

            speakText(question.textContent);

        }

    });

}


// ==========================================
// FOLLOW-UP QUESTION
// ==========================================

function createFollowUpQuestion(answer) {

    const text = answer.toLowerCase();

    if (text.includes("example")) {

        return "Can you explain that example step by step?";

    }

    if (text.includes("object oriented") ||
        text.includes("oops")) {

        return "Can you explain the four main principles of object-oriented programming?";

    }

    if (text.includes("database") ||
        text.includes("sql")) {

        return "Can you explain how databases help applications store and manage information?";

    }

    if (text.includes("algorithm")) {

        return "Can you explain how you would evaluate the efficiency of that algorithm?";

    }

    return "Can you explain your answer further and provide a practical example?";

}


// ==========================================
// EXPLANATION SCORE
// ==========================================

function calculateExplanation(answer) {

    const words = answer.trim().split(/\s+/);

    if (words.length < 5) return 10;

    let score = 30;

    if (words.length >= 15) score += 15;

    if (words.length >= 30) score += 15;

    const explanationWords = [
        "because",
        "therefore",
        "first",
        "second",
        "finally",
        "means",
        "process",
        "which",
        "thus"
    ];

    const matches = explanationWords.filter(word =>
        answer.toLowerCase().includes(word)
    ).length;

    score += Math.min(matches * 8, 40);

    return Math.min(score, 100);

}


// ==========================================
// PRACTICAL KNOWLEDGE SCORE
// ==========================================

function calculatePractical(answer) {

    const text = answer.toLowerCase();

    const practicalConcepts = [
        "example",
        "project",
        "application",
        "implementation",
        "real world",
        "used in",
        "develop",
        "system",
        "scenario",
        "experience"
    ];

    const matches = practicalConcepts.filter(word =>
        text.includes(word)
    ).length;

    if (matches === 0) return 15;

    return Math.min(30 + matches * 14, 100);

}


// ==========================================
// START INTERVIEW
// ==========================================

loadInterview();