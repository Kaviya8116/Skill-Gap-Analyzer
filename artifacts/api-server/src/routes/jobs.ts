/**
 * Job roles route.
 * Returns the predefined list of supported job roles for the analyzer.
 */

import { Router, type IRouter } from "express";
import { JOB_ROLES } from "../lib/ml/job-roles.js";

const router: IRouter = Router();

/**
 * GET /api/jobs/roles
 * Return all available job roles with their required and nice-to-have skills.
 */
router.get("/roles", (_req, res) => {
  res.json(JOB_ROLES);
});

export default router;
