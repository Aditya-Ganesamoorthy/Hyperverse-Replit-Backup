import { Router, type IRouter } from "express";
import {
  GetMentorInsightsResponse,
  GetCreatorInsightsResponse,
  GetOperatorInsightsResponse,
} from "@workspace/api-zod";
import {
  computeMentorInsights,
  computeCreatorInsights,
  computeOperatorInsights,
} from "../lib/syntheticData";

const router: IRouter = Router();

router.get("/insights/mentor", async (_req, res): Promise<void> => {
  const data = computeMentorInsights();
  res.json(GetMentorInsightsResponse.parse(data));
});

router.get("/insights/creator", async (_req, res): Promise<void> => {
  const data = computeCreatorInsights();
  res.json(GetCreatorInsightsResponse.parse(data));
});

router.get("/insights/operator", async (_req, res): Promise<void> => {
  const data = computeOperatorInsights();
  res.json(GetOperatorInsightsResponse.parse(data));
});

export default router;
