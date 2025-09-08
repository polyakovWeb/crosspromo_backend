import express from "express";
import { getAssets } from "../controllers/DataController.js";

const assetsRouter = express.Router();

assetsRouter.get("/getAssets", getAssets);
assetsRouter.get("/getAssets/:filtr", (req, res) => {
  console.log(req.query);
});

export default assetsRouter;
