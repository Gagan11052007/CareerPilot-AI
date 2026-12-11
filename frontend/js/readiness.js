function calculateCareerReadiness() {

    const skillResults = JSON.parse(
        localStorage.getItem("skillGapResults") || "[]"
    );

    const interviewScores = JSON.parse(
        localStorage.getItem("interviewScores") || "[]"
    );

    // Check whether assessment data exists
    if (!skillResults.length) {
        console.log("Complete the skill assessment first.");
        return;
    }

    // Calculate average skill score
    const skillScore = Math.round(
        skillResults.reduce(
            (total, skill) => total + Number(skill.current || 0),
            0
        ) / skillResults.length
    );

    // Calculate interview performance
    const interviewScore = interviewScores.length
        ? Math.round(
            interviewScores.reduce(
                (total, result) => total + Number(result.overall || 0),
                0
            ) / interviewScores.length
        )
        : 0;

    // Calculate communication score
    const communicationScore = interviewScores.length
        ? Math.round(
            interviewScores.reduce(
                (total, result) => total + Number(result.clarity || 0),
                0
            ) / interviewScores.length
        )
        : 0;

    // Temporary project readiness score
    const projectScore = 50;

    // Calculate final readiness
    const readiness = Math.round(
        (skillScore * 0.50) +
        (interviewScore * 0.30) +
        (communicationScore * 0.10) +
        (projectScore * 0.10)
    );

    const readinessData = {
        overall: readiness,
        skills: skillScore,
        interview: interviewScore,
        communication: communicationScore,
        projects: projectScore
    };

    localStorage.setItem(
        "careerReadiness",
        JSON.stringify(readinessData)
    );

    console.log("Career Readiness:", readinessData);
}

calculateCareerReadiness();