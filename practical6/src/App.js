import React, { useState } from "react";
import "./App.css";
import { FaEdit, FaTrash } from "react-icons/fa";

function App() {
  const [tasks, setTasks] = useState([]);
  const [task, setTask] = useState("");

  const handleAddTask = () => {
    if (task.trim()) {
      setTasks([...tasks, task]);
      setTask("");
    }
  };

  const handleDeleteTask = (index) => {
    const updatedTasks = [...tasks];
    updatedTasks.splice(index, 1);
    setTasks(updatedTasks);
  };

  return (
    <div className="wrapper">
      <div className="container">
        <h1>Get Things Done !</h1>
        <div className="input-section">
          <input
            type="text"
            placeholder="What is the task today?"
            value={task}
            onChange={(e) => setTask(e.target.value)}
          />
          <button onClick={handleAddTask}>Add Task</button>
        </div>
        <div className="task-list">
          {tasks.map((t, index) => (
            <div className="task" key={index}>
              <span>{t}</span>
              <div className="icons">
                <FaEdit className="icon edit" />
                <FaTrash className="icon delete" onClick={() => handleDeleteTask(index)} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;
