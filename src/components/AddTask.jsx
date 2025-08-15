import { AiOutlineBorderInner } from "react-icons/ai";


import { useState } from "react";

const AddTask = () => {
    const [taskData , setTaskData] = useState({
       title: "",
       priority: "",
       createdAt: new Date(),
       dueDate: "",
       completedAt: "",
       status : "Pending"
    });

    console.log(taskData)

    const handleSubmit = async( e ) => {
        e.preventDefault()

        try {
            const res = await fetch("http://localhost:4000/tasks",{
                method : "POST",
                headers : {
                    "Content-Type" : "application/Json"
                },
                body : JSON.stringify(taskData)
            });
            const data = await res.json()
        } catch (error) {
            
        }
    }
  
  return (
    <div className="task-form">
        <h2>Add Task</h2>
        <form onSubmit={handleSubmit}>
            <div className="form-group">
                <label>Task:</label>
                <input value={taskData.title}
                 type="text"
                 required
                 onChange={(e) => {setTaskData({...taskData , title: e.target.value})}}
                  />
            </div>

            <div className="form-group">
                <label>Task:</label>
                <select
                value={taskData.priority}
                onChange={(e) =>{setTaskData({...taskData, priority:e.target.value})}}
                required>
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
                onChange={(e) => {setTaskData({...taskData, dueDate:e.target.value})}}
                
                type="Date" required/>
            </div>

            <button type="Submit">Add Task</button>

        </form>
    </div>
  )
}

export default AddTask