import { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import moment from "moment";
import { fetchTasks, updateTask } from "../store/api/TaskSlice";

const CompletedTask = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchTasks());
  }, [dispatch]);

  const tasks = useSelector((state) => state.task.tasks);

  const CompletedTask = (task) => {
    dispatch(
      updateTask({
        taskId: task.id,
        updatedTask: {
          ...task,
          status: "Pending",
          completedAt: task.completedAt,
        },
      })
    );
  };

  return (
    <div className="completed-tasks">
      <h2>Comppleted task</h2>
      <table>
        <thead>
          <tr>
            <th></th>
            <th>Task</th>
            <th>Completed At</th>
            <th>Priority</th>
            <th></th>
          </tr>
        </thead>

        <tbody>
          {tasks &&
            tasks
              .filter((task) => task.status === "Completed")
              .map((task) => (
                <tr key={task.id}>
                  <td>
                    <input
                      type="checkbox"
                      onChange={() => CompletedTask(task)}
                    />
                  </td>
                  <td>{task.title}</td>
                  <td>{moment(task.completedAt).format("DD-MM-YYYY")}</td>
                  <td
                    className={
                      task.priority === "High"
                        ? "priority-high"
                        : task.priority === "Medium"
                        ? "priority-medium"
                        : "priority-low"
                    }
                  >
                    {task.priority}
                  </td>
                </tr>
              ))}
        </tbody>
      </table>
    </div>
  );
};

export default CompletedTask;
