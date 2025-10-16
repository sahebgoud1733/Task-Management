import { useEffect, useState } from "react";
import Progresstracker from "./Componenets/Progresstracker";
import Taskform from "./Componenets/Taskform";
import TaskList from "./Componenets/TaskList";

export default function App() {
  const [tasks, setTasks] = useState([]);
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks))
  });
  const addTask=(task) => {
    setTasks([...tasks,task]);
  }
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
