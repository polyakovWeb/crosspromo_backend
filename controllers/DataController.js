import mongoose from "mongoose";
import { aggStages } from "../agregationStages.js";

const Assets = mongoose.model("Assets", {}, "appDynamicData");

// Метод получения данных как без GET-параметров, так и с ними с последующей подстановкой в этапы агрегации данных
export const getAssets = async (req, res) => {
  try {
    const getParamsObj = req.query;
    let pipeline = [];

    if (Object.keys(getParamsObj).length > 0) {
      const matchObj = {};

      for (const param in getParamsObj) {
        if (getParamsObj[param] !== undefined && getParamsObj[param] !== "") {
          matchObj[`Cluster.${param}`] = {
            $regex: getParamsObj[param],
            $options: "i",
          };
        }
      }

      if (Object.keys(matchObj).length > 0) {
        pipeline.push({
          $match: matchObj,
        });
      }
    }

    pipeline = pipeline.concat(aggStages);
    const data = await Assets.aggregate(pipeline);

    return data.length === 0
      ? res.status(404).json({ message: "Assets not found" })
      : res.status(200).json(data);
  } catch (error) {
    console.error(error);
  }
};
