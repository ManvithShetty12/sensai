"use server";
import { auth } from "@clerk/nextjs/server";
import prisma from "@/lib/prisma";
import { GoogleGenerativeAI } from "@google/generative-ai";

/* ------------------ Gemini Client (ONCE) ------------------ */
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const model = genAI.getGenerativeModel({
    model: "gemini-3-flash-preview",
});

export const generateAiInsights = async (industry) => {
    const prompt = `
          Analyze the current state of the ${industry} industry and provide insights in ONLY the following JSON format without any additional notes or explanations:
          {
            "salaryRanges": [
              { "role": "string", "min": number, "max": number, "median": number, "location": "string" }
            ],
            "growthRate": number,
            "demandLevel": "High" | "Medium" | "Low",
            "topSkills": ["skill1", "skill2"],
            "marketOutlook": "Positive" | "Neutral" | "Negative",
            "keyTrends": ["trend1", "trend2"],
            "recommendedSkills": ["skill1", "skill2"]
          }
          
          IMPORTANT: Return ONLY the JSON. No additional text, notes, or markdown formatting.
          Include at least 5 common roles for salary ranges.
          Growth rate should be a percentage.
          Include at least 5 skills and trends.
        `;
    const result = await model.generateContent(prompt);
    const text = result.response.text();

    // analyze this patterns
    const cleanedText = text.replace(/```(?:json)?\n?/g, "").trim();
    return JSON.parse(cleanedText)

}
// i have a doubt that i a function is declarated by async so if we import in another i that compalsary to use await
export async function getIndustryInsights() {
    const { userId } = await auth();
    if (!userId)
        throw new Error("Unautorized")

    const user = await prisma.user.findUnique({
        where: { clerkUserId: userId },
        include:{industryInsight:true}
    });
    if (!user) throw new Error("user not found")

    if (!user.industryInsight) {
        const insights = await generateAiInsights(user.industry);
        // important to check
      


        const industryInsight = await prisma.industryInsight.create({
            data: {
                industry: user.industry,
                ...insights,
                nextUpdate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
            }
        })
        return industryInsight;
    }
    return user.industryInsight;
}