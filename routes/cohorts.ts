import { Router, type IRouter } from "express";
import {
  GetCohortsResponse,
  GetCohortEngagementParams,
  GetCohortEngagementResponse,
} from "@workspace/api-zod";
import { cohorts, getCohortEngagementTrend } from "../lib/syntheticData";

const router: IRouter = Router();

router.get("/cohorts", async (_req, res): Promise<void> => {
  res.json(GetCohortsResponse.parse(cohorts));
});

router.get("/cohorts/:id/engagement", async (req, res): Promise<void> => {
  const raw = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
  const params = GetCohortEngagementParams.safeParse({ id: parseInt(raw, 10) });
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const trend = getCohortEngagementTrend(params.data.id);
  if (!trend) {
    res.status(404).json({ error: "Cohort not found" });
    return;
  }

  res.json(GetCohortEngagementResponse.parse(trend));
});

export default router;
