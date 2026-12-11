const resultsJSON =
    localStorage.getItem("skillGapResults");

const careerId =
    localStorage.getItem("selectedCareerId");


if (!resultsJSON || !careerId) {

    alert(
        "Please complete the skill assessment first."
    );

    window.location.href =
        "careers.html";

}


const results =
    JSON.parse(resultsJSON);


const roadmapContainer =
    document.getElementById(
        "roadmapContainer"
    );


// =====================================================
// SKILL-SPECIFIC RECOMMENDATIONS
// =====================================================

function getRecommendation(skill) {

    const recommendations = {

        "Python":
            "Practice Python functions, OOP, file handling and solve 20 programming problems.",

        "Statistics":
            "Study probability, distributions, mean, variance, standard deviation and hypothesis testing.",

        "Machine Learning":
            "Practice regression, classification, clustering, model evaluation and feature engineering.",

        "Deep Learning":
            "Learn neural networks, activation functions, backpropagation, CNNs and build an image classification project.",

        "SQL":
            "Practice SELECT, JOIN, GROUP BY, subqueries and database design.",

        "Data Processing":
            "Practice data cleaning, preprocessing, NumPy, Pandas and handling missing values.",

        "Programming":
            "Practice programming fundamentals, functions, OOP and problem-solving.",

        "Data Structures":
            "Practice arrays, linked lists, stacks, queues, trees, graphs and hashing.",

        "Algorithms":
            "Practice searching, sorting, recursion, greedy algorithms and dynamic programming.",

        "Database":
            "Learn database concepts, SQL queries, relationships, normalization and database design.",

        "Networking":
            "Study TCP/IP, DNS, HTTP, routing, subnetting and network security basics.",

        "Operating Systems":
            "Study processes, threads, memory management, scheduling and file systems.",

        "Cybersecurity":
            "Learn authentication, encryption, common attacks, security principles and defensive techniques.",

        "Linux":
            "Practice Linux commands, file permissions, processes and shell scripting.",

        "Cloud Computing":
            "Learn cloud architecture, compute, storage, networking and deployment concepts.",

        "Docker":
            "Learn containers, Docker images, Dockerfiles and basic container deployment.",

        "DevOps":
            "Learn CI/CD, version control, automation and deployment workflows.",

        "Git":
            "Practice repositories, commits, branches, merging and pull requests.",

        "Communication":
            "Practice explaining technical concepts clearly and answering interview questions aloud.",

        "Problem Solving":
            "Solve logical problems and programming challenges regularly to improve analytical thinking.",

        "Data Analysis":
            "Practice data cleaning, exploratory data analysis, statistics and interpreting datasets.",

        "Data Visualization":
            "Practice charts, dashboards and communicating insights from datasets."

    };
    // ==========================================
// LEARNING RESOURCES
// ==========================================



    return recommendations[skill] ||
        `Study ${skill} fundamentals and complete practical exercises.`;

}
function getLearningResources(skill) {

    const resources = {

        "Python": [
            ["Python Tutorials", "https://www.youtube.com/results?search_query=python+beginner+tutorial"],
            ["Python Documentation", "https://docs.python.org/3/tutorial/"]
        ],

        "Data Structures": [
            ["DSA Tutorials", "https://www.youtube.com/results?search_query=data+structures+algorithms+tutorial"],
            ["Practice Problems", "https://www.geeksforgeeks.org/"]
        ],

        "SQL": [
            ["SQL Tutorials", "https://www.youtube.com/results?search_query=SQL+beginner+tutorial"],
            ["SQL Practice", "https://www.sqlbolt.com/"]
        ],

        "Java": [
            ["Java Tutorials", "https://www.youtube.com/results?search_query=Java+beginner+tutorial"],
            ["Java Documentation", "https://docs.oracle.com/en/java/"]
        ],

        "Machine Learning": [
            ["ML Tutorials", "https://www.youtube.com/results?search_query=machine+learning+beginner+tutorial"],
            ["ML Courses", "https://www.kaggle.com/learn"]
        ],

        "Git": [
            ["Git Tutorials", "https://www.youtube.com/results?search_query=Git+GitHub+tutorial"],
            ["Git Documentation", "https://git-scm.com/doc"]
        ]

    };

    const selectedResources = resources[skill] || [
        [
            `${skill} Tutorials`,
            `https://www.youtube.com/results?search_query=${encodeURIComponent(skill + " beginner tutorial")}`
        ],
        [
            "Practice and Learning",
            "https://www.freecodecamp.org/learn/"
        ]
    ];

    return selectedResources.map(resource => `
        <li>
            <a href="${resource[1]}" target="_blank" rel="noopener noreferrer">
                ${resource[0]} ↗
            </a>
        </li>
    `).join("");

}



// =====================================================
// SORT SKILLS BY GAP
// =====================================================

const sortedResults =
    [...results].sort(
        (a, b) => b.gap - a.gap
    );


// =====================================================
// ONLY SHOW SKILLS THAT NEED IMPROVEMENT
// =====================================================

const weakSkills =
    sortedResults.filter(
        result => result.gap > 0
    );


// =====================================================
// CREATE ROADMAP
// =====================================================

const roadmapSteps = [];


weakSkills.forEach(
    (skill, index) => {

        let level;


        if (skill.current < 40) {

            level = "Foundation";

        }

        else if (skill.current < 70) {

            level = "Intermediate";

        }

        else {

            level = "Advanced";

        }


       let learningTime;

if (skill.gap <= 20) {
    learningTime = "3 Days";
} else if (skill.gap <= 40) {
    learningTime = "1 Week";
} else if (skill.gap <= 60) {
    learningTime = "2 Weeks";
} else {
    learningTime = "3 Weeks";
}

roadmapSteps.push({
    number: index + 1,
    skill: skill.skill,
    current: skill.current,
    required: skill.required,
    gap: skill.gap,
    level: level,
    learningTime: learningTime
});

    }
);


// =====================================================
// DISPLAY ROADMAP
// =====================================================

roadmapContainer.innerHTML = "";


if (roadmapSteps.length === 0) {

    roadmapContainer.innerHTML = `

        <div class="roadmap-complete">

            <h2>
                You have no major skill gaps!
            </h2>

            <p>
                Your current skill levels meet
                the selected career requirements.
                You can now focus on projects
                and interview preparation.
            </p>

        </div>

    `;

}

else {

    roadmapSteps.forEach(step => {

        const element =
            document.createElement("div");


        element.className =
            "roadmap-step";


        element.innerHTML = `

    <div class="roadmap-number">
        ${step.number}
    </div>

    <div class="roadmap-content">

        <div class="roadmap-header">

            <div>
                <span class="roadmap-level">
                    ${step.level}
                </span>

                <h2>${step.skill}</h2>
            </div>

            <span class="gap-badge">
                ${step.gap}% gap
            </span>

            <span class="learning-time">
                Estimated Time: ${step.learningTime}
            </span>

        </div>

        <p>
            Current level:
            <strong>${step.current}%</strong>

            &nbsp; | &nbsp;

            Target:
            <strong>${step.required}%</strong>
        </p>

        <div class="progress">
            <div
                class="progress-fill"
                style="width:${step.current}%">
            </div>
        </div>

        <!-- RECOMMENDED ACTION -->

        <div class="roadmap-action">

            <strong>Recommended Action</strong>

            <p>
                ${getRecommendation(step.skill)}
            </p>

        </div>

        <!-- COMPLETION CHECKBOX -->

        <div class="learning-task">

            <label>
                <input
                    type="checkbox"
                    class="task-checkbox"
                    data-skill="${step.skill}">

                Mark ${step.skill} as completed
            </label>

        </div>

        <!-- LEARNING RESOURCES -->

        <div class="learning-resources">

            <h3>Recommended Learning Resources</h3>

            <ul>
                ${getLearningResources(step.skill)}
            </ul>

        </div>

    </div>

`;


        roadmapContainer.appendChild(
            element
        );

    });

}


// =====================================================
// START INTERVIEW
// =====================================================

function startInterview() {

    window.location.href =
        "interview.html";

}
// ==========================================
// LEARNING PROGRESS TRACKER
// ==========================================

const progressKey = "careerPilotCompletedSkills";

let completedSkills = JSON.parse(
    localStorage.getItem(progressKey) || "[]"
);

// Create progress dashboard

roadmapContainer.insertAdjacentHTML(
    "beforebegin",
    `
    <div class="roadmap-progress">

        <h2>My Learning Progress</h2>

        <p>
            Completed Skills:
            <strong id="completedCount">0</strong>
        </p>

        <p>
            Overall Progress:
            <strong id="progressPercentage">0%</strong>
        </p>

        <div class="progress">

            <div
                id="overallProgressBar"
                class="progress-fill"
                style="width:0%">
            </div>

        </div>

    </div>
    `
);


// Update progress

function updateLearningProgress() {

    const checkboxes = document.querySelectorAll(
        ".task-checkbox"
    );

    const total = checkboxes.length;

   const completed = Array.from(checkboxes).filter(
    box => box.checked
).length;

    const percentage = total === 0
        ? 0
        : Math.round((completed / total) * 100);

    document.getElementById(
        "completedCount"
    ).textContent = completed + "/" + total;

    document.getElementById(
        "progressPercentage"
    ).textContent = percentage + "%";

    document.getElementById(
        "overallProgressBar"
    ).style.width = percentage + "%";

    localStorage.setItem(
        progressKey,
        JSON.stringify(completedSkills)
    );

}


// Restore saved progress

document.querySelectorAll(
    ".task-checkbox"
).forEach(checkbox => {

    checkbox.checked = completedSkills.includes(
        checkbox.dataset.skill
    );

    checkbox.addEventListener(
        "change",
        function() {

            const skill = this.dataset.skill;

            if (this.checked) {

                if (!completedSkills.includes(skill)) {
                    completedSkills.push(skill);
                }

            } else {

                completedSkills =
                    completedSkills.filter(
                        item => item !== skill
                    );

            }

            updateLearningProgress();

        }
    );

});


// Initial progress calculation

updateLearningProgress();