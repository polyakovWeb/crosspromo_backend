import express from "express";
import mongoose from "mongoose";
import bodyParser from "body-parser";
import dotenv from "dotenv";
import assetsRouter from "./routers/assetsRoute.js";
import cors from "cors";

const app = express();

app.use(bodyParser.json());
app.use(cors());
app.use("/api/assets", assetsRouter);

dotenv.config();
const PORT = process.env.PORT || 5000;
const CONNECTURL = process.env.CONNECT_URL;

mongoose
  .connect(CONNECTURL)
  .then(() => {
    console.log("Database connected Successfully.");
    app.listen(PORT, () => {
      console.log(`Server is running on port : ${PORT}`);
    });
  })
  .catch((error) => console.log(error));
