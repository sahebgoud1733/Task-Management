import Progresstracker from "./Componenets/Progresstracker";
import Taskform from "./Componenets/Taskform";
import TaskList from "./Componenets/TaskList";

function App() {
  return(
   <div>
   <h1>Task Focus</h1>
   <p>Our Friendly TaskManager</p>
   <Taskform />
   <TaskList />
   <Progresstracker />
   <button>Clear all tasks</button>
   </div>
  )
}
export default App;