// =================================
// INTERVIEW PERFORMANCE REPORT
// =================================

const scoresJSON = localStorage.getItem("interviewScores");

if (!scoresJSON) {

    alert("No interview results found.");

    window.location.href = "interview.html";

} else {

    const scores = JSON.parse(scoresJSON);

    if (!scores.length) {

        alert("No interview answers found.");

        window.location.href = "interview.html";

    } else {

        const count = scores.length;

        // Calculate average scores

        function average(key) {

            return Math.round(
                scores.reduce((total, item) =>
                    total + (Number(item[key]) || 0), 0
                ) / count
            );

        }

        const technical = average("technical");
        const clarity = average("clarity");
        const relevance = average("relevance");
        const explanation = average("explanation");
        const practical = average("practical");
        const overall = average("overall");


        // Display overall scores

        document.getElementById("overallScore").textContent =
            overall + "%";

        document.getElementById("scoreCircle").textContent =
            overall + "%";

        document.getElementById("technicalScore").textContent =
            technical + "%";

        document.getElementById("clarityScore").textContent =
            clarity + "%";

        document.getElementById("relevanceScore").textContent =
            relevance + "%";

        document.getElementById("explanationScore").textContent =
            explanation + "%";

        document.getElementById("practicalScore").textContent =
            practical + "%";

        document.getElementById("questionCount").textContent =
            count;


        // Overall message

        document.getElementById("overallMessage").textContent =
            overall >= 80
                ? "Strong interview performance. Keep improving!"
                : overall >= 65
                    ? "Good performance. Continue practising."
                    : overall >= 50
                        ? "You have a foundation. Keep developing your skills."
                        : "Focus on fundamentals and practise explaining concepts.";


        // Question-by-question performance

        const questionResults =
            document.getElementById("questionResults");

        scores.forEach((result, index) => {

            const element = document.createElement("div");

            element.className = "interview-result-item";

            const heading = document.createElement("h3");

            heading.textContent =
                `Question ${index + 1} - ${result.overall}%`;

            const question = document.createElement("p");

            question.textContent = result.question;

            const details = document.createElement("p");

            details.textContent =
                `Technical: ${result.technical}% | ` +
                `Communication: ${result.clarity}% | ` +
                `Relevance: ${result.relevance}% | ` +
                `Explanation: ${result.explanation || 0}% | ` +
                `Practical: ${result.practical || 0}%`;

            element.appendChild(heading);
            element.appendChild(question);
            element.appendChild(details);

            questionResults.appendChild(element);

        });


        // Collect strengths and improvements

        const allStrengths = [];
        const allImprovements = [];

        scores.forEach(result => {

            if (Array.isArray(result.strengths)) {
                allStrengths.push(...result.strengths);
            }

            if (Array.isArray(result.improvements)) {
                allImprovements.push(...result.improvements);
            }

        });


        // Display improvement areas

        const weakAreas =
            document.getElementById("weakAreas");

        const categories = [
            ["Technical Knowledge", technical],
            ["Communication", clarity],
            ["Answer Relevance", relevance],
            ["Explanation Quality", explanation],
            ["Practical Knowledge", practical]
        ];

        const weakCategories =
            categories.filter(item => item[1] < 65);

        if (weakCategories.length === 0) {

            weakAreas.textContent =
                "No major improvement areas identified. Keep practising!";

        } else {

            weakCategories.forEach(item => {

                const card = document.createElement("div");

                card.className = "weak-area";

                card.textContent =
                    `${item[0]} - ${item[1]}%. ` +
                    "Continue practising this area.";

                weakAreas.appendChild(card);

            });

        }


        // Personalized next action

        const weakest = [...categories].sort(
            (a, b) => a[1] - b[1]
        )[0];

        document.getElementById("nextAction").textContent =
            "Improve your " + weakest[0];

        document.getElementById("nextActionText").textContent =
            "Your current score is " + weakest[1] +
            "%. Review the relevant concepts and practise more interview questions.";


        // Display strengths and suggestions

        console.log("Interview strengths:", allStrengths);

        console.log("Improvement suggestions:", allImprovements);

        localStorage.setItem(
            "lastInterviewReport",
            JSON.stringify({
                overall,
                technical,
                clarity,
                relevance,
                explanation,
                practical,
                strengths: allStrengths,
                improvements: allImprovements
            })
        );

    }

}


// Dashboard navigation

function goToDashboard() {

    window.location.href = "dashboard.html";

}