/**
 * AI-powered resume feedback using OpenAI GPT.
 * Generates intelligent, personalized feedback for resumes based on
 * analysis results and job role requirements.
 */

import OpenAI from "openai";
import type { JobRole } from "./ml/job-roles.js";

const openai = new OpenAI({
  apiKey: process.env.AI_INTEGRATIONS_OPENAI_API_KEY ?? "",
  baseURL: process.env.AI_INTEGRATIONS_OPENAI_BASE_URL ?? undefined,
});

interface ATSFeedback {
  score: number;
  issues: string[];
  suggestions: string[];
  keywordsFound: string[];
  keywordsMissing: string[];
}

/**
 * Generate AI-powered resume feedback using GPT.
 * Provides personalized suggestions to improve resume quality,
 * ATS compatibility, and career readiness.
 */
export async function generateAIResumeFeedback(
  resumeText: string,
  jobRole: JobRole,
  matchedSkills: string[],
  missingSkills: string[],
  atsFeedback: ATSFeedback,
  currentActionVerbs: string[],
  careerReadinessScore: number
): Promise<string> {
  const prompt = `You are an expert resume coach and career advisor. Analyze the following resume and provide personalized, actionable feedback.

**Target Job Role:** ${jobRole.title}
**Career Readiness Score:** ${careerReadinessScore}/100
**ATS Score:** ${atsFeedback.score}/100
**Skills Match:** ${matchedSkills.length} matched, ${missingSkills.length} missing

**Matched Skills:** ${matchedSkills.slice(0, 10).join(", ") || "None detected"}
**Missing Critical Skills:** ${missingSkills.slice(0, 8).join(", ") || "None"}
**ATS Issues Found:** ${atsFeedback.issues.join("; ") || "None"}
**Action Verbs Used:** ${currentActionVerbs.join(", ") || "None detected"}

**Resume Content (truncated):**
${resumeText.slice(0, 1500)}

Please provide a comprehensive resume feedback report with the following sections:

## 🎯 Overall Assessment
Brief summary of the resume's strengths and areas for improvement for the ${jobRole.title} role.

## ✅ Strengths
What the candidate has done well (2-3 specific points with examples from the resume).

## ⚠️ Areas for Improvement
The most important gaps to address, prioritized by impact (3-4 specific, actionable points).

## 📝 ATS Optimization Tips
How to improve the resume's ATS compatibility. Mention specific keywords to add.

## 💡 Content Enhancement Suggestions
Specific advice on how to improve descriptions, quantify achievements, and strengthen bullet points.

## 🚀 Career Development Advice
1-2 actionable next steps to accelerate career readiness for the ${jobRole.title} role.

Keep the feedback honest, specific, encouraging, and actionable. Use markdown formatting.`;

  try {
    const response = await openai.chat.completions.create({
      model: "gpt-5.2",
      max_completion_tokens: 1500,
      messages: [
        {
          role: "system",
          content: "You are an expert resume coach with 15+ years of experience helping candidates land jobs at top tech companies. Provide honest, specific, and encouraging feedback."
        },
        {
          role: "user",
          content: prompt
        }
      ],
    });

    return response.choices[0]?.message?.content ?? "AI feedback could not be generated. Please try again.";
  } catch (err) {
    // Return structured fallback feedback if AI call fails
    return generateFallbackFeedback(jobRole, matchedSkills, missingSkills, atsFeedback, careerReadinessScore);
  }
}

/**
 * Fallback feedback generator in case AI call fails.
 * Provides rule-based feedback using the analysis results.
 */
function generateFallbackFeedback(
  jobRole: JobRole,
  matchedSkills: string[],
  missingSkills: string[],
  atsFeedback: ATSFeedback,
  careerReadinessScore: number
): string {
  const level = careerReadinessScore >= 70 ? "strong" : careerReadinessScore >= 50 ? "moderate" : "needs improvement";

  let feedback = `## 🎯 Overall Assessment\n\nYour resume shows **${level} alignment** with the ${jobRole.title} role, with a career readiness score of ${careerReadinessScore}/100.\n\n`;

  if (matchedSkills.length > 0) {
    feedback += `## ✅ Strengths\n\nYou already have ${matchedSkills.length} matching skills: ${matchedSkills.slice(0, 5).join(", ")}. This gives you a solid foundation.\n\n`;
  }

  if (missingSkills.length > 0) {
    feedback += `## ⚠️ Areas for Improvement\n\nYou're missing ${missingSkills.length} key skills for this role. Focus on: **${missingSkills.slice(0, 5).join(", ")}**.\n\n`;
  }

  feedback += `## 📝 ATS Optimization Tips\n\nYour ATS score is ${atsFeedback.score}/100. `;
  if (atsFeedback.keywordsMissing.length > 0) {
    feedback += `Add these missing keywords: ${atsFeedback.keywordsMissing.slice(0, 5).join(", ")}.\n\n`;
  } else {
    feedback += "Your keyword coverage is good.\n\n";
  }

  feedback += `## 💡 Content Enhancement Suggestions\n\n- Quantify your achievements with numbers and percentages.\n- Use strong action verbs to start each bullet point.\n- Keep bullet points concise and impact-focused.\n\n`;
  feedback += `## 🚀 Career Development Advice\n\n1. Complete the recommended learning resources to fill your skill gaps.\n2. Consider building 1-2 portfolio projects that demonstrate ${missingSkills.slice(0, 2).join(" and ")} skills.`;

  return feedback;
}
