require("dotenv").config();

const express = require("express");
const cors = require("cors");
const OpenAI = require("openai");
const path = require("path");

const careers = require("./data/careers");

const app = express();

app.use(cors());
app.use(express.json());

// SERVE FRONTEND FILES
app.use(express.static(path.join(__dirname, "../frontend")));

// OPENAI CLIENT

const openai =
    process.env.OPENAI_API_KEY &&
    process.env.OPENAI_API_KEY !== "add_key_later"
        ? new OpenAI({
            apiKey: process.env.OPENAI_API_KEY
        })
        : null;


// HOME API

app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "../frontend/index.html"));
});


// GET ALL CAREERS

app.get("/api/careers", (req, res) => {

    res.json({
        success: true,
        careers: careers
    });

});


// GET ONE CAREER

app.get("/api/careers/:id", (req, res) => {

    const id = parseInt(req.params.id);

    const career = careers.find(career => career.id === id);

    if (!career) {
        return res.status(404).json({
            success: false,
            message: "Career not found"
        });
    }

    res.json({
        success: true,
        career: career
    });

});


// AI ANSWER EVALUATION API

app.post("/api/evaluate-answer", async (req, res) => {

    try {

        const { question, answer, career, skill } = req.body;

        if (!question || !answer || !career) {
            return res.status(400).json({
                success: false,
                message: "Question, answer and career are required."
            });
        }

        if (!openai) {
    return res.status(503).json({
        success: false,
        message: "OpenAI API key is not configured."
    });
}

        const response = await openai.responses.create({

            model: "gpt-6.2-astra",

            instructions: `
            You are CareerPilot AI, an educational interview evaluator.

            Evaluate answers fairly and constructively.

            Assess:
            1. Technical knowledge
            2. Relevance
            3. Communication clarity
            4. Explanation quality
            5. Practical understanding

            Give each score from 0 to 100.

            Do not judge the student's personality.
            Do not assume dishonesty or AI assistance.
            Be encouraging and provide useful suggestions.

            Return valid JSON with these fields:
            technicalScore,
            relevanceScore,
            communicationScore,
            explanationScore,
            practicalScore,
            overallScore,
            strengths,
            improvements,
            feedback.
            `,

            input: `
            Career: ${career}
            Skill: ${skill || "General"}

            Interview question:
            ${question}

            Student answer:
            ${answer}
            `

        });

        res.json({
            success: true,
            evaluation: response.output_text
        });

    }

    catch (error) {

        console.error("AI Evaluation Error:", error);

        res.status(500).json({
            success: false,
            message: "Unable to evaluate the answer right now."
        });

    }

});


// START SERVER

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {

    console.log(
        `CareerPilot AI server running on http://localhost:${PORT}`
    );

});