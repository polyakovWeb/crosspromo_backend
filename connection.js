// import { MongoClient } from "mongodb";
// import dotenv from "dotenv";
// import mongoose from "mongoose";

// dotenv.config();

// const PORT = process.env.PORT || 5000;
// const CONNECTURL = process.env.CONNECT_URL;

// mongoose
//   .connect(CONNECTURL)
//   .then(() => {
//     console.log("Connection is uccessfully.");
//     app.listen(PORT, () => {
//       console.log(`Server is running on port : ${PORT}`);
//     });
//   })
//   .catch((error) => console.log(error));

// const app = express();

// const client = await MongoClient.connect(CONNECTURL);
// export const crosspromoCollection = client
//   .db("crosspromo_assets")
//   .collection("appDynamicData");
