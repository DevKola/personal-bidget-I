import express from "express";
import envelopesRouter from "./envelopes/envelopes.js";
const apiRouter = express.Router();

apiRouter.use('/envelopes', envelopesRouter);

export default apiRouter;