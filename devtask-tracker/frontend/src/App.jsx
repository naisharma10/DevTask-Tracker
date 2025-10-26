import { useEffect, useState } from "react";
import axios from "axios";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";

const API = "http://localhost:4000/tasks";

function App() {
  const [tasks, setTasks] = useState([]);
  useEffect(() => { axios.get(API).then(r => setTasks(r.data)); }, []);

  return (
    <div className="container">
      <h1>DevTask Tracker</h1>
      <TaskForm onAdd={t => setTasks([...tasks, t])}/>
      <TaskList tasks={tasks} onUpdate={setTasks}/>
    </div>
  );
}
export default App;

