import { useState , useEffect } from "react";

const CompletedTask = () => {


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
                <tr>
                    <td>
                        <input type="checkbox" />
                    </td>
                    <td>design login page</td>
                    <td>7/4/2025</td>
                    <td className="high">high</td>
                </tr>
            </tbody>
        </table>
    </div>
  )
}

export default CompletedTask