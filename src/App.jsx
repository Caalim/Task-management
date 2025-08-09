import AddTask from "./components/AddTask";
import CurrentTasks from "./components/CurrentTasks";
const App = () => {
  return (
    <div className="container">
      <h1>Task management</h1>
      <div className="main-content">
        {/* current task */}
        <CurrentTasks />


        {/* Add form task */}
        <AddTask />
      </div>
    </div>
  )
}

export default App