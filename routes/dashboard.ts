import { Router, type IRouter } from "express";
import { GetDashboardSummaryResponse } from "@workspace/api-zod";
import { computeDashboardSummary } from "../lib/syntheticData";

const router: IRouter = Router();

router.get("/dashboard/summary", async (_req, res): Promise<void> => {
  const summary = computeDashboardSummary();
  res.json(GetDashboardSummaryResponse.parse(summary));
});

export default router;
