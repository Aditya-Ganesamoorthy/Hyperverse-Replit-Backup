import { Router, type IRouter } from "express";
import {
  GetLearnersResponse,
  GetLearnerParams,
  GetLearnerResponse,
} from "@workspace/api-zod";
import { learners, learnerDetailMap } from "../lib/syntheticData";

const router: IRouter = Router();

router.get("/learners", async (_req, res): Promise<void> => {
  res.json(GetLearnersResponse.parse(learners));
});

router.get("/learners/:id", async (req, res): Promise<void> => {
  const raw = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
  const params = GetLearnerParams.safeParse({ id: parseInt(raw, 10) });
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const learner = learnerDetailMap[params.data.id];
  if (!learner) {
    const baseLearner = learners.find(l => l.id === params.data.id);
    if (!baseLearner) {
      res.status(404).json({ error: "Learner not found" });
      return;
    }
    const detail = {
      ...baseLearner,
      modulePerformance: [],
      weeklyActivity: [],
      feedbackLogs: [],
    };
    res.json(GetLearnerResponse.parse(detail));
    return;
  }

  res.json(GetLearnerResponse.parse(learner));
});

export default router;
