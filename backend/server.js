import express from "express";
import { ConnectDb } from "./config/db.js";
import dotenv from "dotenv";
import router from "./router/task.router.js";
import cors from "cors";
dotenv.config();

const PORT = process.env.PORT || 8080;

const app = express();

app.use(express.json());

app.use(cors());

app.use("/api/tasks", router);

app.listen(PORT, () => {
  ConnectDb();
  console.log(`server is running : http://localhost:${PORT}`);
});

// .then(() =>

// );
