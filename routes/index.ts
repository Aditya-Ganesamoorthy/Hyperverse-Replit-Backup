import { Router, type IRouter } from "express";
import healthRouter from "./health";
import insightsRouter from "./insights";
import learnersRouter from "./learners";
import modulesRouter from "./modules";
import cohortsRouter from "./cohorts";
import actionsRouter from "./actionsRoute";
import dashboardRouter from "./dashboard";

const router: IRouter = Router();

router.use(healthRouter);
router.use(insightsRouter);
router.use(learnersRouter);
router.use(modulesRouter);
router.use(cohortsRouter);
router.use(actionsRouter);
router.use(dashboardRouter);

export default router;
