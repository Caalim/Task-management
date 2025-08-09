import {FaEdit , FaTrash} from 'react-icons/fa'

const CurrentTasks = () => {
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
              <tr>
                <td>
                  <input type="checkbox" />
                </td>
                <td>degisn login page</td>
                <td>3/4/2025</td>
                <td>7/4/2025</td>
                <td className="priority-high">height</td>
                <td>
                  <button className="btn-edit"><FaEdit /></button>
                  <button className="btn-delete"> <FaTrash/> </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
  )
}

export default CurrentTasks