import {FaEdit , FaTrash} from 'react-icons/fa'
import { useState,useEffect } from "react";
import moment from "moment";
const CurrentTasks = () => {
    const [tasks , setTasks] = useState([]);
    useEffect( () =>{
        const taskFetch = async() => {
            try {
                const res = await fetch("http://localhost:4000/tasks");
                const data = await res.json();
                setTasks(data)
            } catch (error) {
                console.log(error.message)
            }
        }

        taskFetch()
    },[])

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
              {tasks && tasks.filter( (task) => task.status!== "completed").map( (task) => (
                <tr key={task.id}>
                <td>
                  <input type="checkbox" />
                </td>
                <td>{task.title}</td>
                <td>{moment(task.createdAt).format("DD-MM-YYYY")}</td>
                <td>{moment(task.dueDate).format("DD-MM-YYYY")}</td>
                <td className={task.priority === "High"? "priority-high" : task.priority=== "Medium"? "priority-medium" : "priority-low "}>{task.priority} </td>
                <td>
                  <button className="btn-edit"><FaEdit /></button>
                  <button className="btn-delete"> <FaTrash/> </button>
                </td>
              </tr>
              ) )}
              
            </tbody>
          </table>
        </div>
  )
}

export default CurrentTasks