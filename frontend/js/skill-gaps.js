const resultsJSON =
    localStorage.getItem("skillGapResults");


if (!resultsJSON) {

    alert(
        "No assessment results found."
    );

    window.location.href =
        "careers.html";

}


const results =
    JSON.parse(resultsJSON);


const resultsContainer =
    document.getElementById(
        "resultsContainer"
    );


let strong = 0;

let improvement = 0;

let critical = 0;


results.forEach(result => {

    if (result.status === "Strong") {

        strong++;

    }

    else if (
        result.status ===
        "Needs Improvement"
    ) {

        improvement++;

    }

    else {

        critical++;

    }


    const element =
        document.createElement("div");


    element.className =
        "skill-result";


    element.innerHTML = `

        <div class="skill-result-header">

            <strong>
                ${result.skill}
            </strong>

            <span class="status ${getStatusClass(result.status)}">

                ${result.status}

            </span>

        </div>


        <div class="skill-comparison">

            <span>
                Your Level:
                <strong>
                    ${result.current}%
                </strong>
            </span>

            <span>
                Required:
                <strong>
                    ${result.required}%
                </strong>
            </span>

            <span>
                Gap:
                <strong>
                    ${Math.max(result.gap, 0)}%
                </strong>
            </span>

        </div>


        <div class="progress">

            <div
                class="progress-fill"
                style="width:${result.current}%">

            </div>

        </div>

    `;


    resultsContainer.appendChild(element);

});


document.getElementById("strongCount")
    .textContent = strong;


document.getElementById("improvementCount")
    .textContent =
    improvement;


document.getElementById("criticalCount")
    .textContent =
    critical;


document.getElementById("totalCount")
    .textContent =
    results.length;


// Find biggest gap

const biggestGap =
    [...results].sort(
        (a, b) => b.gap - a.gap
    )[0];


if (biggestGap) {

    document.getElementById(
        "recommendation"
    ).textContent =
        `Focus on ${biggestGap.skill}`;


    document.getElementById(
        "recommendationText"
    ).textContent =
        `Your biggest current gap is ${Math.max(biggestGap.gap, 0)}%. Improving this skill should be your next priority.`;

}


function getStatusClass(status) {

    if (status === "Strong") {

        return "status-strong";

    }

    if (
        status ===
        "Needs Improvement"
    ) {

        return "status-improvement";

    }

    return "status-critical";

}


function continueToRoadmap() {

    window.location.href =
        "roadmap.html";

}
// PERSONALIZED CAREER RECOMMENDATIONS

function generateRecommendations() {

    const container = document.getElementById(
        "recommendationList"
    );

    if (!container) return;

    const recommendations = {
        "Programming": [
            "Practise Java and Python fundamentals",
            "Solve basic coding problems",
            "Build a small programming project"
        ],

        "Data Structures": [
            "Learn arrays, stacks and queues",
            "Practise linked lists and trees",
            "Solve basic DSA problems"
        ],

        "Algorithms": [
            "Study searching and sorting",
            "Understand time complexity",
            "Practise algorithm problems"
        ],

        "Database": [
            "Learn SQL queries",
            "Understand database normalization",
            "Practise database design"
        ],

        "Git": [
            "Learn Git commands",
            "Practise GitHub repositories",
            "Upload your projects to GitHub"
        ],

        "Communication": [
            "Practise explaining technical concepts",
            "Improve presentation skills",
            "Participate in mock interviews"
        ]
    };

    const sortedResults = [...results].sort(
        (a, b) => b.gap - a.gap
    );

    container.innerHTML = "";

    sortedResults.forEach(skill => {

        const tasks = recommendations[skill.skill];

        if (!tasks) return;

        const card = document.createElement("div");

        card.className = "recommendation-card";

        const heading = document.createElement("h3");
        heading.textContent = "Improve " + skill.skill;

        const paragraph = document.createElement("p");
        paragraph.textContent =
            "Your skill gap is " + skill.gap + "%.";

        const list = document.createElement("ul");

        tasks.forEach(task => {
            const item = document.createElement("li");
            item.textContent = task;
            list.appendChild(item);
        });

        card.appendChild(heading);
        card.appendChild(paragraph);
        card.appendChild(list);

        container.appendChild(card);

    });
}

generateRecommendations();