import { Router, type IRouter } from "express";
import { GetModulesResponse } from "@workspace/api-zod";
import { modules } from "../lib/syntheticData";

const router: IRouter = Router();

router.get("/modules", async (_req, res): Promise<void> => {
  res.json(GetModulesResponse.parse(modules));
});

export default router;
