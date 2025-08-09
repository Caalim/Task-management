import CurrentTasks from "./components/CurrentTasks";
const App = () => {
  return (
    <div className="container">
      <h1>Task management</h1>
      <div className="main-content">
        {/* current task */}
        <CurrentTasks />


        {/* Add form task */}
      </div>
    </div>
  )
}

export default App