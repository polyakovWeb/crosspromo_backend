import mongoose from "mongoose";
import { aggStages } from "../agregationStages.js";

const Assets = mongoose.model("Assets", {}, "appDynamicData");

export const getAssets = async (req, res) => {
  try {
    const data = await Assets.aggregate(aggStages);

    return data.length === 0
      ? res.status(404).json({ message: "Assets not found" })
      : res.status(200).json(data);
  } catch (error) {
    console.error(error);
  }
};
