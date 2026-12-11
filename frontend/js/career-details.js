// ======================================
// CAREER DETAILS
// ======================================

const careerId = localStorage.getItem("selectedCareerId");


// ======================================
// LOAD CAREER INFORMATION
// ======================================

async function loadCareer() {

    if (!careerId) {

        document.getElementById("careerName").textContent =
            "No career selected";

        return;
    }

    try {

        const response = await fetch(
            `http://localhost:5000/api/careers/${careerId}`
        );

        const data = await response.json();

        if (!data.success) {

            document.getElementById("careerName").textContent =
                "Career not found";

            return;
        }

        const career = data.career;

        const skills = career.skills || [];


        // CAREER HEADER

        document.getElementById("careerName").textContent =
            career.name;

        document.getElementById("careerDescription").textContent =
            career.description;


        // CATEGORY

        const categoryFallback = {
            1: "Software Engineering",
            2: "Artificial Intelligence & Data",
            3: "Artificial Intelligence & Data",
            4: "Core Computer Engineering",
            5: "Core Computer Engineering"
        };

        document.getElementById("careerCategory").textContent =
            career.category || categoryFallback[career.id] ||
            "Engineering & Technology";


        // LOAD ANALYTICS

        loadCareerStats(skills);

        loadSkillBars(skills);

        loadSkillDistribution(skills);

        loadTechnologies(skills);

    }

    catch (error) {

        console.error("Career loading error:", error);

        document.getElementById("careerName").textContent =
            "Unable to load career information.";
    }
}


// ======================================
// CAREER STATISTICS
// ======================================

function loadCareerStats(skills) {

    const total = skills.length;

    const highPriority = skills.filter(
        skill => skill.importance === "High"
    ).length;

    const average = total
        ? Math.round(
            skills.reduce(
                (sum, skill) => sum + skill.requiredLevel,
                0
            ) / total
        )
        : 0;


    document.getElementById("totalSkills").textContent =
        total;

    document.getElementById("highSkills").textContent =
        highPriority;

    document.getElementById("averageLevel").textContent =
        average + "%";
}


// ======================================
// SKILL ANALYTICS BARS
// ======================================

function loadSkillBars(skills) {

    const container =
        document.getElementById("skillsContainer");

    container.innerHTML = "";

    skills.forEach((skill, index) => {

        const skillElement =
            document.createElement("div");

        skillElement.className = "analytics-skill";

        const level = Math.max(
            0,
            Math.min(100, Number(skill.requiredLevel) || 0)
        );

        skillElement.innerHTML = `

            <div class="analytics-skill-info">

                <span>${skill.name}</span>

                <div>
                    <span class="importance-label">
                        ${skill.importance}
                    </span>

                    <strong>${level}%</strong>
                </div>

            </div>

            <div class="analytics-track">

                <div
                    class="analytics-fill"
                    style="width: 0%"
                    data-width="${level}%">
                </div>

            </div>

        `;

        container.appendChild(skillElement);


        // Animate bars

        setTimeout(() => {

            const bar =
                skillElement.querySelector(".analytics-fill");

            bar.style.width = bar.dataset.width;

        }, 100 + index * 100);

    });
}


// ======================================
// SKILL DISTRIBUTION GRAPH
// ======================================

function loadSkillDistribution(skills) {

    let advanced = 0;
    let intermediate = 0;
    let foundation = 0;

    skills.forEach(skill => {

        const level = Number(skill.requiredLevel) || 0;

        if (level >= 80) {

            advanced++;

        } else if (level >= 60) {

            intermediate++;

        } else {

            foundation++;
        }

    });


    const total = skills.length;

    const advancedPercentage =
        total ? advanced / total * 100 : 0;

    const intermediatePercentage =
        total ? intermediate / total * 100 : 0;

    const foundationPercentage =
        total ? foundation / total * 100 : 0;


    const advancedEnd = advancedPercentage;

    const intermediateEnd =
        advancedEnd + intermediatePercentage;


    const donut =
        document.getElementById("skillDonut");

    donut.style.background = `
        conic-gradient(
            #2563eb 0% ${advancedEnd}%,
            #8b5cf6 ${advancedEnd}% ${intermediateEnd}%,
            #f59e0b ${intermediateEnd}% 100%
        )
    `;


    document.getElementById("donutTotal").textContent =
        total;

    document.getElementById("advancedCount").textContent =
        advanced;

    document.getElementById("intermediateCount").textContent =
        intermediate;

    document.getElementById("foundationCount").textContent =
        foundation;
}


// ======================================
// RECOMMENDED TECHNOLOGIES
// ======================================

function loadTechnologies(skills) {

    const container =
        document.getElementById("technologyContainer");

    container.innerHTML = "";

    skills.forEach(skill => {

        const tag = document.createElement("span");

        tag.className = "technology-tag";

        tag.textContent = skill.name;

        container.appendChild(tag);

    });
}


// ======================================
// START SKILL ASSESSMENT
// ======================================

function startAssessment() {

    window.location.href = "assessment.html";

}


// ======================================
// INITIALIZE
// ======================================

loadCareer();