import { FaEdit, FaTrash } from "react-icons/fa";
import { useState, useEffect } from "react";
import moment from "moment";
import {
  fetchTasks,
  deletetask,
  setEditingTask,
  updateTask,
} from "../store/api/TaskSlice";
import { useSelector, useDispatch } from "react-redux";
import Swal from "sweetalert2";

const CurrentTasks = () => {
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(fetchTasks());
  }, [dispatch]);

  const tasks = useSelector((state) => state.task.tasks);

  const hanleDelete = (taskId) => {
    Swal.fire({
      title: "Are you sure to delete",
      showCancelButton: true,
      confirmButtonText: "Yes",
      cancelButtonText: "No",
      confirmButtonColor: "#2196f3",
    }).then((event) => {
      if (event.isConfirmed) {
        dispatch(deletetask({ taskId }));
      }
    });
  };

  const CompletedTask = (task) => {
    dispatch(
      updateTask({
        taskId: task.id,
        updatedTask: { ...task, status: "Completed", completedAt: new Date() },
      })
    );
  };

  return (
    <div className="tasks-column">
      <h2>Current Tasks</h2>
      <table>
        <thead>
          <tr>
            <th></th>
            <th>Task</th>
            <th>Created At</th>
            <th>Due Date</th>
            <th>Priority</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {tasks &&
            tasks
              .filter((task) => task.status !== "Completed")
              .map((task) => (
                <tr key={task.id}>
                  <td>
                    <input
                      onChange={() => CompletedTask(task)}
                      type="checkbox"
                    />
                  </td>
                  <td>{task.title}</td>
                  <td>{moment(task.createdAt).format("DD-MM-YYYY")}</td>
                  <td>{moment(task.dueDate).format("DD-MM-YYYY")}</td>
                  <td
                    className={
                      task.priority === "High"
                        ? "priority-high"
                        : task.priority === "Medium"
                        ? "priority-medium"
                        : "priority-low "
                    }
                  >
                    {task.priority}{" "}
                  </td>
                  <td>
                    <button
                      className="btn-edit"
                      onClick={() => dispatch(setEditingTask(task))}
                    >
                      <FaEdit />
                    </button>
                    <button
                      className="btn-delete"
                      onClick={() => hanleDelete(task.id)}
                    >
                      {" "}
                      <FaTrash />{" "}
                    </button>
                  </td>
                </tr>
              ))}
        </tbody>
      </table>
    </div>
  );
};

export default CurrentTasks;
