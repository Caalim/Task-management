import { AiOutlineBorderInner } from "react-icons/ai";
import { addTask, updateTask, cleareEditin } from "../store/api/TaskSlice";
import { useDispatch, useSelector } from "react-redux";
import { useState, useEffect } from "react";
import moment from "moment";

const AddTask = () => {
  const dispatch = useDispatch();
  const [taskData, setTaskData] = useState({
    title: "",
    priority: "",
    createdAt: new Date(),
    dueDate: "",
    completedAt: "",
    status: "Pending",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isEditing) {
      dispatch(addTask(taskData));
      setTaskData({
        title: "",
        priority: "",
        createdAt: new Date(),
        dueDate: "",
        completedAt: "",
        status: "Pending",
      });
    } else {
      dispatch(updateTask({ taskId: taskToedit.id, updatedTask: taskData }));
      setTaskData({
        title: "",
        priority: "",
        createdAt: new Date(),
        dueDate: "",
        completedAt: "",
        status: "Pending",
      });
    }
  };

  const isEditing = useSelector((state) => state.task.editingTask);
  const taskToedit = useSelector((state) => state.task.taskToedit);

  useEffect(() => {
    if (isEditing) {
      setTaskData({
        ...taskData,
        title: taskToedit.title,
        priority: taskToedit.priority,
        dueDate: moment(taskToedit.dueDate).format("YYYY-MM-DD"),
      });
    }
  }, [taskToedit]);

  const handleCancel = () => {
    dispatch(cleareEditin());
    setTaskData({
      title: "",
      priority: "",
      createdAt: new Date(),
      dueDate: "",
      completedAt: "",
      status: "Pending",
    });
  };

  return (
    <div className="task-form">
      <h2>{isEditing ? "Edit Task" : "Add Task"}</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Task:</label>
          <input
            value={taskData.title}
            type="text"
            required
            onChange={(e) => {
              setTaskData({ ...taskData, title: e.target.value });
            }}
          />
        </div>

        <div className="form-group">
          <label>Task:</label>
          <select
            value={taskData.priority}
            onChange={(e) => {
              setTaskData({ ...taskData, priority: e.target.value });
            }}
            required
          >
            <option value="">select</option>
            <option value="High">High</option>
            <option value="Medium">Medium</option>
            <option value="Low">Low</option>
          </select>
        </div>

        <div className="form-group">
          <label>Date:</label>
          <input
            value={taskData.dueDate}
            onChange={(e) => {
              setTaskData({ ...taskData, dueDate: e.target.value });
            }}
            type="Date"
            required
          />
        </div>
        {!isEditing ? (
          <button type="Submit">Add Task</button>
        ) : (
          <div className="edit-buttons">
            <button type="Submit">Edit Task</button>
            <button
              onClick={handleCancel}
              className="btn-clear-edit"
              type="button"
            >
              Cancel
            </button>
          </div>
        )}
      </form>
    </div>
  );
};

export default AddTask;
