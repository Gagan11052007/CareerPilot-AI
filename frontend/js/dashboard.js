// ==========================================
// LOAD SELECTED CAREER
// ==========================================

async function loadDashboardCareer() {

    const careerId = localStorage.getItem("selectedCareerId");

    const careerElement = document.getElementById("targetCareer");

    if (!careerElement) return;

    if (!careerId) {
        careerElement.textContent = "No career selected";
        return;
    }

    try {

        const response = await fetch(
            `http://localhost:5000/api/careers/${careerId}`
        );

        const data = await response.json();

        if (data.success) {
            careerElement.textContent = data.career.name;
        } else {
            careerElement.textContent = "Career not found";
        }

    } catch (error) {

        console.error(error);

        careerElement.textContent = "Unable to load career";
    }
}


// ==========================================
// LOAD CAREER READINESS
// ==========================================

function loadReadiness() {

    const readinessData = localStorage.getItem("careerReadiness");

    if (!readinessData) return;

    try {

        const data = JSON.parse(readinessData);

        document.getElementById("dashboardReadiness").textContent =
            data.overall + "%";

        document.getElementById("dashboardSkills").textContent =
            data.skills + "%";

        document.getElementById("dashboardCommunication").textContent =
            data.communication + "%";

        document.getElementById("dashboardInterview").textContent =
            data.interview + "%";

        document.getElementById("careerReadiness").textContent =
            data.overall + "%";
            const scoreCircle = document.querySelector(".score-circle");

if (scoreCircle) {

    const score = Math.min(100, Math.max(0, Number(data.overall) || 0));

    scoreCircle.style.background = `
        conic-gradient(
            #2563eb ${score * 3.6}deg,
            #e5eaf2 ${score * 3.6}deg
        )
    `;
}

    } catch (error) {

        console.error("Unable to load readiness data:", error);
    }
}


// ==========================================
// NAVIGATION
// ==========================================

const practiceButton = document.querySelector(
    ".next-action .primary-btn"
);

if (practiceButton) {

    practiceButton.onclick = function () {
        window.location.href = "roadmap.html";
    };
}


const interviewButton = document.querySelector(
    ".interview-panel .primary-btn"
);

if (interviewButton) {

    interviewButton.onclick = function () {
        window.location.href = "interview.html";
    };
}


// ==========================================
// PERSONALIZED RECOMMENDATIONS
// ==========================================

function loadRecommendations() {

    const resultsJSON = localStorage.getItem("skillGapResults");

    const title = document.getElementById("recommendationTitle");

    const description = document.getElementById(
        "recommendationDescription"
    );

    if (!title || !description) return;

    if (!resultsJSON) {

        title.textContent = "Complete your skill assessment";

        description.textContent =
            "Complete your assessment to receive personalized recommendations.";

        return;
    }

    try {

        const results = JSON.parse(resultsJSON);

        if (!Array.isArray(results) || results.length === 0) return;

        const weakestSkill = [...results].sort(
            (a, b) => b.gap - a.gap
        )[0];

        const gap = Math.max(0, weakestSkill.gap);

        title.textContent = `Improve ${weakestSkill.skill}`;

        description.textContent =
            `Your current level in ${weakestSkill.skill} is ${weakestSkill.current}%, ` +
            `while the required level is ${weakestSkill.required}%. ` +
            `Your skill gap is ${gap}%. Prioritize learning and practising this skill.`;

    } catch (error) {

        console.error("Unable to load recommendations:", error);
    }
}


// ==========================================
// DISPLAY SKILL GAP ANALYSIS
// ==========================================

function loadDashboardSkillGaps() {

    const container = document.getElementById("dashboardSkillGaps");

    if (!container) return;

    const resultsJSON = localStorage.getItem("skillGapResults");

    if (!resultsJSON) {

        container.textContent =
            "Complete your skill assessment to see your results.";

        return;
    }

    try {

        const results = JSON.parse(resultsJSON);

        if (!Array.isArray(results) || results.length === 0) return;

        container.innerHTML = "";

        const sortedSkills = [...results]
            .sort((a, b) => b.gap - a.gap)
            .slice(0, 3);

        sortedSkills.forEach(skill => {

    const item = document.createElement("div");

    item.style.padding = "15px 0";
    item.style.borderBottom = "1px solid #e8edf5";

    const name = document.createElement("strong");
    name.textContent = skill.skill;

    const details = document.createElement("p");

    details.textContent =
        `Current: ${skill.current}% | Required: ${skill.required}%`;

    details.style.margin = "7px 0";

    // Progress bar background
    const progressBackground = document.createElement("div");

    progressBackground.style.width = "100%";
    progressBackground.style.height = "9px";
    progressBackground.style.background = "#e5eaf2";
    progressBackground.style.borderRadius = "10px";
    progressBackground.style.overflow = "hidden";

    // Progress bar fill
    const progressFill = document.createElement("div");

    progressFill.style.width =
        Math.min(100, Math.max(0, skill.current)) + "%";

    progressFill.style.height = "100%";
    progressFill.style.background = "#2563eb";
    progressFill.style.borderRadius = "10px";
    progressFill.style.transition = "width 0.5s ease";

    progressBackground.appendChild(progressFill);

    item.appendChild(name);
    item.appendChild(details);
    item.appendChild(progressBackground);

    container.appendChild(item);

});

    } catch (error) {

        console.error("Unable to display skill gaps:", error);
    }
}


// ==========================================
// ROADMAP COMPLETION TRACKER
// ==========================================

function loadRoadmapProgress() {

    const resultsJSON = localStorage.getItem("skillGapResults");

    const completedJSON = localStorage.getItem(
        "careerPilotCompletedSkills"
    );

    const completionElement = document.getElementById(
        "roadmapCompletion"
    );

    if (!completionElement) return;

    try {

        const results = resultsJSON
            ? JSON.parse(resultsJSON)
            : [];

        const completedSkills = completedJSON
            ? JSON.parse(completedJSON)
            : [];

        const weakSkills = results.filter(
            skill => skill.gap > 0
        );

        const total = weakSkills.length;

        const completed = weakSkills.filter(
            skill => completedSkills.includes(skill.skill)
        ).length;

        const percentage = total === 0
            ? 0
            : Math.round((completed / total) * 100);

        completionElement.textContent = percentage + "%";

    } catch (error) {

        console.error("Unable to load roadmap progress:", error);
    }
}


// ==========================================
// RUN DASHBOARD
// ==========================================

loadDashboardCareer();

loadReadiness();

loadRecommendations();

loadDashboardSkillGaps();

loadRoadmapProgress();

console.log("CareerPilot Dashboard Loaded");
// ==========================================
// STUDENT ACTIVITY & ACHIEVEMENTS
// ==========================================

function loadStudentActivity() {

    // Completed skills
    const completedJSON = localStorage.getItem(
        "careerPilotCompletedSkills"
    );

    const completedSkills = completedJSON
        ? JSON.parse(completedJSON)
        : [];

    document.getElementById("completedSkillsCount").textContent =
        completedSkills.length;


    // Interview practice sessions
    const interviewCount = Number(
        localStorage.getItem("interviewPracticeCount")
    ) || 0;

    document.getElementById("interviewPracticeCount").textContent =
        interviewCount;


    // Learning progress
    const roadmapPercentage = document.getElementById(
        "roadmapCompletion"
    );

    const learningValue = document.getElementById(
        "learningProgressValue"
    );

    if (roadmapPercentage && learningValue) {
        learningValue.textContent = roadmapPercentage.textContent;
    }


    // Achievement badges
    const achievements = document.getElementById(
        "recentAchievements"
    );

    if (!achievements) return;

    achievements.innerHTML = "";

    const badges = [];

    // First interview
    if (interviewCount >= 1) {
        badges.push({
            icon: "🎤",
            name: "First Interview",
            description: "Completed your first interview!"
        });
    }

    // Five interviews
    if (interviewCount >= 5) {
        badges.push({
            icon: "🌟",
            name: "Interview Star",
            description: "Completed 5 interview sessions!"
        });
    }

    // Five completed skills
    if (completedSkills.length >= 5) {
        badges.push({
            icon: "🏅",
            name: "Skill Master",
            description: "Completed 5 learning skills!"
        });
    }

    // All roadmap skills completed
    const roadmapText = roadmapPercentage
        ? roadmapPercentage.textContent
        : "0%";

    const roadmapProgress = parseInt(roadmapText) || 0;

    if (roadmapProgress >= 100) {
        badges.push({
            icon: "🏆",
            name: "Career Champion",
            description: "Completed 100% of your learning roadmap!"
        });
    }


    // Display unlocked and locked badges

// Achievement progress tracker

const allBadges = [
    {
        icon: "🎤",
        name: "First Interview",
        description: "Complete your first interview!",
        progress: Math.min(interviewCount, 1),
        target: 1
    },
    {
        icon: "🌟",
        name: "Interview Star",
        description: "Complete 5 interview sessions!",
        progress: Math.min(interviewCount, 5),
        target: 5
    },
    {
        icon: "🏅",
        name: "Skill Master",
        description: "Complete 5 learning skills!",
        progress: Math.min(completedSkills.length, 5),
        target: 5
    },
    {
        icon: "🏆",
        name: "Career Champion",
        description: "Complete 100% of your roadmap!",
        progress: Math.min(roadmapProgress, 100),
        target: 100
    }
];

allBadges.forEach(function(badge) {

    const badgeCard = document.createElement("div");

    const percentage = Math.round(
        (badge.progress / badge.target) * 100
    );

    const unlocked = percentage >= 100;

    badgeCard.className = unlocked
        ? "achievement-badge unlocked"
        : "achievement-badge locked";

    badgeCard.innerHTML = `
        <span class="badge-icon">
            ${unlocked ? badge.icon : "🔒"}
        </span>

        <div class="badge-details">
            <strong>${badge.name}</strong>
            <p>${badge.description}</p>

            <div class="achievement-progress">
                <div class="achievement-progress-fill"
                     style="width: ${percentage}%">
                </div>
            </div>

            <small>
                ${badge.progress}/${badge.target} completed
                (${percentage}%)
            </small>
        </div>
    `;

    achievements.appendChild(badgeCard);

});
// Overall achievement summary

const unlockedCount = allBadges.filter(function(badge) {
    return badge.progress >= badge.target;
}).length;

const totalBadges = allBadges.length;

const achievementPercentage = Math.round(
    (unlockedCount / totalBadges) * 100
);

const summary = document.createElement("div");

summary.className = "achievement-summary";

summary.innerHTML = `
    <h3>🏆 Achievement Overview</h3>

    <p>${unlockedCount} of ${totalBadges} achievements unlocked</p>

    <div class="achievement-progress">
        <div class="achievement-progress-fill"
             style="width: ${achievementPercentage}%">
        </div>
    </div>

    <strong>${achievementPercentage}% completed</strong>
`;

achievements.appendChild(summary);

allBadges.forEach(function(badge) {

    const badgeCard = document.createElement("div");

    badgeCard.className = badge.unlocked
        ? "achievement-badge unlocked"
        : "achievement-badge locked";

    badgeCard.innerHTML = `
        <span class="badge-icon">
            ${badge.unlocked ? badge.icon : "🔒"}
        </span>
        <div>
            <strong>${badge.name}</strong>
            <p>${badge.description}</p>
            <small>
                ${badge.unlocked ? "✓ Unlocked" : "Not unlocked yet"}
            </small>
        </div>
    `;

    achievements.appendChild(badgeCard);

});

}

loadStudentActivity();