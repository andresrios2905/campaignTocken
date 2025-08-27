import { Router } from "express";
import authRouter from "./auth.router";
import activityRouter from "./activity.router";
const appRouter = Router();

appRouter.use("/auth", authRouter);
appRouter.use("/activity", activityRouter);

export default appRouter;