import { AiOutlineBorderInner } from "react-icons/ai";




const AddTask = () => {
  
  return (
    <div className="task-form">
        <h2>Add Task</h2>
        <form>
            <div className="form-group">
                <label>Task:</label>
                <input type="text" required/>
            </div>

            <div className="form-group">
                <label>Task:</label>
                <select required>
                    <option value="high">high</option>
                    <option value="medium">medium</option>
                    <option value="low">low</option>
                </select>
            </div>

            <div className="form-group">
                <label>Date:</label>
                <input type="Date" required/>
            </div>

            <button type="Submit">Add Task</button>

        </form>
    </div>
  )
}

export default AddTask