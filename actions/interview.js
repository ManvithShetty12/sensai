"use server"

import { auth } from "@clerk/nextjs/server";
import prisma from "@/lib/prisma";
import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const model = genAI.getGenerativeModel({
    model: "gemini-3-flash-preview",
});

export async function generateQuiz() {
    const { userId } = await auth();
    if (!userId)
        throw new Error("Unautorized")
    const user = await prisma.user.findUnique({
        where: {
            clerkUserId: userId
        }
    });
    if (!user) throw new Error("user not found")

    try {
        const prompt = `
    Generate 10 technical interview questions for a ${user.industry
            } professional${user.skills?.length ? ` with expertise in ${user.skills.join(", ")}` : ""
            }.
    
    Each question should be multiple choice with 4 options.
    
    Return the response in this JSON format only, no additional text:
    {
      "questions": [
        {
          "question": "string",
          "options": ["string", "string", "string", "string"],
          "correctAnswer": "string",
          "explanation": "string"
        }
      ]
    }
  `;

        const result = await model.generateContent(prompt);
        const text = result.response.text();
        const cleanedText = text.replace(/```(?:json)?\n?/g, "").trim();
        const quiz = JSON.parse(cleanedText)
        return quiz.questions;
    } catch (error) {
        console.error("Error generating quiz", error)
        // what is the use of this line below throw
        throw new Error("Failed to generate quiz questions")
    }
}

export async function saveQuizResult(questions, answers, score) {
    const { userId } = await auth();
    if (!userId)
        throw new Error("Unautorized")
    const user = await prisma.user.findUnique({
        where: {
            clerkUserId: userId
        }
    });
    if (!user) throw new Error("user not found")

    const questionResults = questions.map((q, index) => (
        {
            question: q.question,
            answer: q.correctAnswer,
            userAnswer: answers[index],
            isCorrect: q.correctAnswer === answers[index],
            explanation: q.explanation
        }
    ))

    const wrongAnswers = questionResults.filter((q) => !q.isCorrect)

    let wrongQuestionsText = "";

    if (wrongAnswers.length > 0) {
        wrongQuestionsText = wrongAnswers
            .map(
                (q) =>
                    `Question: "${q.question}"\nCorrect Answer: "${q.answer}"\nUser Answer: "${q.userAnswer}"`
            )
            .join("\n\n");
    }

    const improvementPrompt = `
      The user got the following ${user.industry} technical interview questions wrong:

      ${wrongQuestionsText}

      Based on these mistakes, provide a concise, specific improvement tip.
      Focus on the knowledge gaps revealed by these wrong answers.
      Keep the response under 2 sentences and make it encouraging.
      Don't explicitly mention the mistakes, instead focus on what to learn/practice.
    `;

    let text = '';

    try {
        const result = await model.generateContent(improvementPrompt);
        text = result.response.text().trim();
    } catch (error) {
        console.error("Error generating improvement tip", error)
    }

    try {
        const assessment = await prisma.assessment.create({
            data: {
                userId: user.id,
                quizScore: score,
                questions: questionResults,
                category: "Technical",
                improvementTip: text,
            }
        })
        console.log(assessment)
        return assessment;
    } catch (error) {
        console.error("Error saving quiz result:", error)
        throw new Error("Failed to save quiz result")
    }
}

export async function getAssessments() {
    const { userId } = await auth();
    if (!userId)
        throw new Error("Unautorized")
    const user = await prisma.user.findUnique({
        where: {
            clerkUserId: userId
        }
    });
    if (!user) throw new Error("user not found")

    try {
        const assessment = await prisma.assessment.findMany({
            //how it will works with mysql
            where: {
                userId: user.id,
            },
            orderBy: {
                createdAt: "asc"
            },
        })
        return assessment;
    } catch (error) {
        console.error("Error fetching assessment: ", error)
        throw new Error("Failed to fetch assessment")
    }
}