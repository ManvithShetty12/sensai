"use server" 
import { auth } from "@clerk/nextjs/server";
import prisma from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const model = genAI.getGenerativeModel({
    model: "gemini-3-flash-preview",
});


export async function saveResume(content) {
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
        // what is the meaning of upsert
        const resume = await prisma.resume.upsert({
            where: {
                userId: user.id,
            },
            update: {
                content
            },
            create: {
                userId: user.id,
                content
            }
        })
        // what is this
        revalidatePath("/resume");
        return resume;
    } catch (error) {
        console.error("Error saving resume", error.message);
        throw new Error("Failed to save resume")
    }

}

export async function getResume() {
    const { userId } = await auth();
    if (!userId)
        throw new Error("Unautorized")
    const user = await prisma.user.findUnique({
        where: {
            clerkUserId: userId
        }
    });
    if (!user) throw new Error("user not found")

    return await prisma.resume.findUnique({
        where: {
            userId: user.id,
        }
    })
}
// know about the parameters after
export async function improveWithAi({ type, current }) {
    const { userId } = await auth();
    if (!userId)
        throw new Error("Unautorized")
    const user = await prisma.user.findUnique({
        where: {
            clerkUserId: userId
        }
    });
    if (!user) throw new Error("user not found")
    // important
    const prompt = `
    As an expert resume writer, improve the following ${type} description for a ${user.industry} professional.
    Make it more impactful, quantifiable, and aligned with industry standards.
    Current content: "${current}"

    Requirements:
    1. Use action verbs
    2. Include metrics and results where possible
    3. Highlight relevant technical skills
    4. Keep it concise but detailed
    5. Focus on achievements over responsibilities
    6. Use industry-specific keywords
    
    Format the response as a single paragraph without any additional text or explanations.
  `;
    try {
        const result = await model.generateContent(prompt);
       const improvedContent=result.response.text().trim();
       console.log(improvedContent)
       return improvedContent;
    } catch (error) {
console.error("Error improving content",error.message);
throw new Error("Failed to improve content")
    }
}