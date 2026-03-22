import { Router, type IRouter } from "express";
import healthRouter from "./health";
import resumeRouter from "./resume/index";
import jobsRouter from "./jobs";

const router: IRouter = Router();

router.use(healthRouter);
router.use("/resume", resumeRouter);
router.use("/jobs", jobsRouter);

export default router;
