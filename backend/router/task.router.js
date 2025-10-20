import { Router } from "express";
import Task from "../model/task.model.js";
import mongoose from "mongoose";
import {
  AllTasks,
  DelateTask,
  SaveTask,
  UpdateTask,
} from "../controls/task.control.js";
const router = Router();

router.get("/", AllTasks);

// router.get("/:id", async (req, res) => {
//   const { id } = req.params;

//   if (!mongoose.Types.ObjectId.isValid(id)) {
//     return res.status(400).json({ success: false, message: "inviled id" });
//   }
//   try {
//     const task = await Task.findById(id);
//     res.status(200).json({ success: true, data: task });
//   } catch (error) {
//     res
//       .status(400)
//       .json({ success: false, message: `error - ${error.message}` });
//   }
// });

router.post("/", SaveTask);

router.put("/:id", UpdateTask);

router.delete("/:id", DelateTask);

export default router;
