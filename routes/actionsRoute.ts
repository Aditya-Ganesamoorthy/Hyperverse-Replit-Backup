import { Router, type IRouter } from "express";
import {
  GetActionsResponse,
  CompleteActionParams,
  CompleteActionResponse,
} from "@workspace/api-zod";
import { actions } from "../lib/syntheticData";

const router: IRouter = Router();

router.get("/actions", async (_req, res): Promise<void> => {
  res.json(GetActionsResponse.parse(actions));
});

router.patch("/actions/:id/complete", async (req, res): Promise<void> => {
  const raw = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
  const params = CompleteActionParams.safeParse({ id: parseInt(raw, 10) });
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const action = actions.find(a => a.id === params.data.id);
  if (!action) {
    res.status(404).json({ error: "Action not found" });
    return;
  }

  action.completed = true;
  res.json(CompleteActionResponse.parse(action));
});

export default router;
