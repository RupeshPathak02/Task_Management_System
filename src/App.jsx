import { useState } from 'react'
import './App.css'

function App() {

  const [task, setTask] = useState({
    assignmentName: '',
    taskName: '',
    taskPriority: '',
    taskStatus: ''
  });

  const inputHandler = (e) => {
    const { name, value } = e.target;
    setTask((old) => ({ ...old, [name]: value }));
  };

  const [taskData, setTaskData] = useState([]);
  const [editIndex, setEditIndex] = useState(null);

  const addTasks = () => {
    if (editIndex == null) {
      setTaskData((oldTask) => [...oldTask, task]);
    } else {
      let clonedData = [...taskData];
      clonedData[editIndex] = task;
      setTaskData(clonedData);
      setEditIndex(null); // ✅ reset after update
    }
    resetTask();
  }

  const resetTask = () => {
    setTask({
      assignmentName: '',
      taskName: '',
      taskPriority: '',
      taskStatus: ''
    });
    setEditIndex(null); // ✅ reset edit mode
  };

  const isPrimary = {
    backgroundColor: 'red',
    color: 'black'
  };

  const notPrimary = {
    backgroundColor: 'yellow',
    color: 'black'
  };

  const deleteTask = (index) => {
    const afterDelete = taskData.filter((t, i) => index !== i);
    setTaskData(afterDelete);
  };

  const updateTask = (index) => {
    setTask(taskData[index]);
    setEditIndex(index);
  };

  return (
    <center>
      <h2>Add/Edit Tasks: </h2>
      <form>
        <label>Task Assignment Name: </label><br />
        <input type="text" name='assignmentName' value={task.assignmentName} onChange={inputHandler} /><br />

        <label>Task Name: </label><br />
        <input type="text" name='taskName' value={task.taskName} onChange={inputHandler} /><br />

        <label>Task Priority: </label><br />
        <select name="taskPriority" value={task.taskPriority} onChange={inputHandler}>
          <option value="">--Select Priority type--</option>
          <option value="None">None</option>
          <option value="Low">Low</option>
          <option value="Medium">Medium</option>
          <option value="High">High</option>
        </select><br />

        <label>Task Status: </label><br />
        <select name="taskStatus" value={task.taskStatus} onChange={inputHandler}>
          <option value="">--Select Status type--</option>
          <option value="None">None</option>
          <option value="inprogress">In Progress</option>
          <option value="Done">Done</option>
        </select><br />

        <br />
        <button type='button' onClick={addTasks}>
          {editIndex == null ? 'ADD' : 'UPDATE'}
        </button>
        <button type='button' onClick={resetTask}>Reset</button>
      </form>
      
      <div className="dashboard">

        <div className="card">
          <h2>Status Count:</h2>
          <h3 className="status-inprogress">InProgress: {taskData.filter(t => t.taskStatus === 'inprogress').length}</h3>
          <h3 className="status-done">Done: {taskData.filter(t => t.taskStatus === 'Done').length}</h3>
        </div>

        <div className="card">
          <h2>Priority Count:</h2>
          <h3 className="priority-low">Low: {taskData.filter(t => t.taskPriority === 'Low').length}</h3>
          <h3 className="priority-medium">Medium: {taskData.filter(t => t.taskPriority === 'Medium').length}</h3>
          <h3 className="priority-high">High: {taskData.filter(t => t.taskPriority === 'High').length}</h3>
        </div>

      </div>

      <table border="1">
        <thead>
          <tr>
            <th>Index No.</th>
            <th>Task Assignment Name</th>
            <th>Task Name</th>
            <th>Task Priority</th>
            <th>Task Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {
            taskData.map((t, index) => (
              <tr key={index}>
                <td>{index}</td>
                <td>{t.assignmentName}</td>
                <td>{t.taskName}</td>
                <td>{t.taskPriority}</td>
                <td>{t.taskStatus}</td>
                <td>
                  <button
                    type='button'
                    onClick={() => deleteTask(index)}
                    style={isPrimary}
                  >
                    Delete
                  </button>
                  <button
                    type='button'
                    onClick={() => updateTask(index)}
                    style={notPrimary}
                  >
                    Update
                  </button>
                </td>
              </tr>
            ))
          }
        </tbody>
      </table>
    </center>
  )
}

export default App
