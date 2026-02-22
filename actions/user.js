"use server"
import prisma from "@/lib/prisma";
import { auth } from "@clerk/nextjs/server";
import { err } from "inngest/types";
import { success } from "zod";
import { generateAiInsights } from "./dashboard";
export async function updateUser(data) {
    console.log(data)
    //check in clerk
    const { userId } = await auth();
    if (!userId)
        throw new Error("Unautorized")
    //check in the database
    //also after this operation the object of the user is assigned to the user variable
    const user = await prisma.user.findUnique({
        where: {
            clerkUserId: userId
        }
    });
    if (!user) throw new Error("user not found")

    try {
        const result = await prisma.$transaction(
            async (tx) => {
                //find if the industry exists
                let industryInsight = await tx.industryInsight.findUnique({
                    where: {
                        industry: data.industry
                    }
                })
                //if the industry is not exist ,create it with default values
                if (!industryInsight) {
                    const insights = await generateAiInsights(data.industry);
                    // important to check
                    console.log(insights)
                    console.log(data.industry)
                    // is this name is mandatory
                    const industryInsight = await prisma.industryInsight.create({
                        data: {
                            industry: data.industry,
                            ...insights,
                            nextUpdate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
                        }
                    })
                    // is return is not required
                }
                //update the user
                const updatedUser = await tx.user.update({
                    where: {
                        id: user.id,
                    },
                    data: {
                        industry: data.industry,
                        experience: data.experience,
                        bio: data.bio,
                        skills: data.skills,
                    },
                });

                return { updatedUser, industryInsight };


            }, {
            timeout: 10000,
        }
        );
        return { ...result, success: true }
    } catch (error) {
        console.error("Error updating user and industry:", error.message);
        throw new Error("Failed to update profile" + error.message);

    }
}
export async function getUserOnboardingStatus() {
    //check in clerk
    const { userId } = await auth();
    if (!userId)
        throw new Error("Unautorized")
    //check in the database
    //also after this operation the object of the user is assigned to the user variable
    const user = await prisma.user.findUnique({
        where: {
            clerkUserId: userId
        }
    });
    if (!user) throw new Error("user not found")
    try {
        const onboardingUser = await prisma.user.findUnique(
            {
                where: {
                    clerkUserId: userId,
                },
                select: {
                    industry: true
                }
            }
        );
        return {
            // important
            isOnboarded: !!onboardingUser?.industry,
        };
    } catch (error) {
        console.error("Error checking onboarding status:", error.message);
        throw new Error("Failed to check onboarding status");
    }

}