/**
 * Resume analysis routes.
 * Handles file upload, parsing, skill matching, and AI feedback generation.
 */

import { Router, type IRouter } from "express";
import multer from "multer";
import { db, resumeAnalysesTable } from "@workspace/db";
import { eq, desc } from "drizzle-orm";
import { extractTextFromFile } from "../../lib/ml/text-extraction.js";
import { parseResumeText, computeSkillMatchScore, findMissingSkills, findMatchedSkills, analyzeATS, suggestActionVerbs } from "../../lib/ml/skill-parser.js";
import { generateLearningRoadmap } from "../../lib/ml/roadmap-generator.js";
import { getJobRoleById, getJobRoleByTitle } from "../../lib/ml/job-roles.js";
import { generateAIResumeFeedback } from "../../lib/ai-feedback.js";

const router: IRouter = Router();

/** Configure multer for in-memory file storage (10MB limit) */
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    const allowed = [
      "application/pdf",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      "application/msword",
    ];
    if (allowed.includes(file.mimetype) || file.originalname.endsWith(".pdf") || file.originalname.endsWith(".docx") || file.originalname.endsWith(".doc")) {
      cb(null, true);
    } else {
      cb(new Error("Only PDF and DOC/DOCX files are accepted."));
    }
  },
});

/**
 * POST /api/resume/analyze
 * Upload a resume and analyze it against a target job role.
 */
router.post("/analyze", upload.single("file"), async (req, res) => {
  try {
    if (!req.file) {
      res.status(400).json({ error: "No file uploaded. Please upload a PDF or DOCX file." });
      return;
    }

    const { jobRole } = req.body as { jobRole?: string };
    if (!jobRole) {
      res.status(400).json({ error: "jobRole is required." });
      return;
    }

    // Find the job role definition (try by ID first, then by title)
    const role = getJobRoleById(jobRole) || getJobRoleByTitle(jobRole);
    if (!role) {
      res.status(400).json({ error: `Unknown job role: ${jobRole}. Please select from the available options.` });
      return;
    }

    // Step 1: Extract text from uploaded file
    const resumeText = await extractTextFromFile(
      req.file.buffer,
      req.file.mimetype,
      req.file.originalname
    );

    if (!resumeText || resumeText.trim().length < 50) {
      res.status(400).json({ error: "Could not extract enough text from the resume. Please ensure the file is not scanned/image-based." });
      return;
    }

    // Step 2: NLP parsing - extract structured sections from resume
    const resumeSections = parseResumeText(resumeText);

    // Step 3: Skill matching against job role
    const allResumeSkills = [...resumeSections.skills, ...resumeSections.tools];
    const matchedSkills = findMatchedSkills(allResumeSkills, role.requiredSkills, role.niceToHaveSkills);
    const missingSkills = findMissingSkills(allResumeSkills, role.requiredSkills);

    // Step 4: Compute match percentage using cosine similarity (TF-IDF-based)
    const matchPercentage = computeSkillMatchScore(
      allResumeSkills,
      role.requiredSkills,
      role.niceToHaveSkills
    );

    // Step 5: ATS analysis
    const atsFeedback = analyzeATS(resumeText, role.requiredSkills, allResumeSkills);

    // Step 6: Career readiness score (weighted composite)
    // = 50% match + 30% ATS + 20% resume quality signals
    const hasProjects = resumeSections.projects.length > 0 ? 20 : 0;
    const hasExperience = resumeSections.experience.length > 0 ? 20 : 0;
    const hasEducation = resumeSections.education.length > 0 ? 15 : 0;
    const hasActionVerbs = resumeSections.actionVerbs.length >= 3 ? 15 : (resumeSections.actionVerbs.length * 5);
    const qualityScore = Math.min(70, hasProjects + hasExperience + hasEducation + hasActionVerbs);

    const careerReadinessScore = Math.round(
      (matchPercentage * 0.5) +
      (atsFeedback.score * 0.3) +
      (qualityScore * 0.2)
    );

    // Step 7: Build skill gap report with priorities
    const skillGaps = missingSkills.map((skill) => {
      // High priority = required for the role; missing required skills are most critical
      const priority = role.requiredSkills.includes(skill) ? "high" : "medium";
      return {
        skill,
        priority: priority as "high" | "medium" | "low",
        description: `${skill} is ${priority === "high" ? "a required skill" : "highly valued"} for ${role.title} roles. Consider learning this to increase your readiness.`,
      };
    });

    // Step 8: Generate action verb suggestions
    const actionVerbSuggestions = suggestActionVerbs(resumeSections.actionVerbs, role.title);

    // Step 9: Generate learning roadmap
    const learningRoadmap = generateLearningRoadmap(missingSkills, 10);

    // Step 10: AI-powered resume feedback
    const aiResumeFeedback = await generateAIResumeFeedback(
      resumeText,
      role,
      matchedSkills,
      missingSkills,
      atsFeedback,
      resumeSections.actionVerbs,
      careerReadinessScore
    );

    // Step 11: Persist to database
    const [saved] = await db.insert(resumeAnalysesTable).values({
      jobRole: role.title,
      fileName: req.file.originalname,
      resumeText: resumeText.slice(0, 10000), // Truncate to avoid huge storage
      careerReadinessScore,
      matchPercentage,
      resumeSections: resumeSections as any,
      matchedSkills: matchedSkills as any,
      missingSkills: missingSkills as any,
      skillGaps: skillGaps as any,
      atsFeedback: atsFeedback as any,
      aiResumeFeedback,
      actionVerbSuggestions: actionVerbSuggestions as any,
      learningRoadmap: learningRoadmap as any,
    }).returning();

    res.json({
      id: saved.id,
      jobRole: role.id,
      fileName: saved.fileName,
      careerReadinessScore: saved.careerReadinessScore,
      matchPercentage: saved.matchPercentage,
      resumeSections: saved.resumeSections,
      matchedSkills: saved.matchedSkills,
      missingSkills: saved.missingSkills,
      skillGaps: saved.skillGaps,
      atsFeedback: saved.atsFeedback,
      aiResumeFeedback: saved.aiResumeFeedback,
      actionVerbSuggestions: saved.actionVerbSuggestions,
      learningRoadmap: saved.learningRoadmap,
      createdAt: saved.createdAt,
    });
  } catch (err) {
    req.log.error({ err }, "Error analyzing resume");
    res.status(500).json({ error: "Failed to analyze resume. Please try again." });
  }
});

/**
 * GET /api/resume/analyses
 * List all past resume analysis summaries.
 */
router.get("/analyses", async (req, res) => {
  try {
    const analyses = await db
      .select({
        id: resumeAnalysesTable.id,
        jobRole: resumeAnalysesTable.jobRole,
        fileName: resumeAnalysesTable.fileName,
        careerReadinessScore: resumeAnalysesTable.careerReadinessScore,
        matchPercentage: resumeAnalysesTable.matchPercentage,
        createdAt: resumeAnalysesTable.createdAt,
      })
      .from(resumeAnalysesTable)
      .orderBy(desc(resumeAnalysesTable.createdAt));

    res.json(analyses);
  } catch (err) {
    req.log.error({ err }, "Error fetching analyses");
    res.status(500).json({ error: "Failed to fetch analyses." });
  }
});

/**
 * GET /api/resume/analyses/:id
 * Get a single analysis by ID.
 */
router.get("/analyses/:id", async (req, res) => {
  try {
    const id = parseInt(req.params.id, 10);
    if (isNaN(id)) {
      res.status(400).json({ error: "Invalid ID." });
      return;
    }

    const [analysis] = await db
      .select()
      .from(resumeAnalysesTable)
      .where(eq(resumeAnalysesTable.id, id));

    if (!analysis) {
      res.status(404).json({ error: "Analysis not found." });
      return;
    }

    res.json({
      id: analysis.id,
      jobRole: analysis.jobRole,
      fileName: analysis.fileName,
      careerReadinessScore: analysis.careerReadinessScore,
      matchPercentage: analysis.matchPercentage,
      resumeSections: analysis.resumeSections,
      matchedSkills: analysis.matchedSkills,
      missingSkills: analysis.missingSkills,
      skillGaps: analysis.skillGaps,
      atsFeedback: analysis.atsFeedback,
      aiResumeFeedback: analysis.aiResumeFeedback,
      actionVerbSuggestions: analysis.actionVerbSuggestions,
      learningRoadmap: analysis.learningRoadmap,
      createdAt: analysis.createdAt,
    });
  } catch (err) {
    req.log.error({ err }, "Error fetching analysis");
    res.status(500).json({ error: "Failed to fetch analysis." });
  }
});

/**
 * DELETE /api/resume/analyses/:id
 * Delete an analysis by ID.
 */
router.delete("/analyses/:id", async (req, res) => {
  try {
    const id = parseInt(req.params.id, 10);
    if (isNaN(id)) {
      res.status(400).json({ error: "Invalid ID." });
      return;
    }

    const deleted = await db
      .delete(resumeAnalysesTable)
      .where(eq(resumeAnalysesTable.id, id))
      .returning();

    if (deleted.length === 0) {
      res.status(404).json({ error: "Analysis not found." });
      return;
    }

    res.json({ success: true });
  } catch (err) {
    req.log.error({ err }, "Error deleting analysis");
    res.status(500).json({ error: "Failed to delete analysis." });
  }
});

export default router;
