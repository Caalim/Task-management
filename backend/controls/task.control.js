import Task from "../model/task.model.js";
import mongoose from "mongoose";

export const AllTasks = async (req, res) => {
  try {
    const Tasks = await Task.find();
    res.json({ success: true, message: Tasks });
  } catch (error) {
    console.log({ success: false, message: error.message });
  }
};

export const SaveTask = async (req, res) => {
  const task = req.body;

  if (
    !task.title ||
    !task.priority ||
    !task.status ||
    !task.completedAt ||
    !task.dueDate
  ) {
    return res
      .status(500)
      .json({ success: false, message: "please fill the blanks" });
  }

  const NewTask = await Task(task);

  try {
    await NewTask.save();
    res
      .status(201)
      .json({ success: true, message: `created new Task`, data: NewTask });
  } catch (error) {
    console.log({ success: false, message: error.message });
  }
};

export const UpdateTask = async (req, res) => {
  const taskUpdate = req.body;
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(404).json({
      success: false,
      message: "inviled taskId",
    });
  }

  try {
    const updatetask = await Task.findByIdAndUpdate(id, taskUpdate, {
      new: true,
    });
    res
      .status(200)
      .json({ success: true, message: "updated task", data: updatetask });
  } catch (error) {
    res.status(404).json({
      success: false,
      message: `erroe ${error.message}`,
    });
  }
};

export const DelateTask = async (req, res) => {
  const { id } = req.params;
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(404).json({
      success: false,
      message: "inviled taskId",
    });
  }

  try {
    const deleted = await Task.findByIdAndDelete(id);
    res
      .status(200)
      .json({ success: true, message: "deleted this book", data: deleted });
  } catch (error) {
    res.status(404).json({ success: false, message: error.message });
  }
};
