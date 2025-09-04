import express from "express";
import { getAssets } from "../controllers/DataController.js";

const assetsRouter = express.Router();

assetsRouter.get("/getAssets", getAssets);

export default assetsRouter;
