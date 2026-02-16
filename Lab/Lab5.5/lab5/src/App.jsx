import { useState } from 'react';
import './App.css';

const DeleteBtn = ({ id, onConfirm }) => {
  return <button onClick={() => onConfirm(id)}>Delete</button>;
};

function App() {
  // Example list of items
  const [tasks, setTasks] = useState([
    { id: 1, name: 'Task 1' },
    { id: 2, name: 'Task 2' },
    { id: 3, name: 'Task 3' },
  ]);

  // Function to delete an item by id
  const handleDelete = (id) => {
    const updatedTasks = tasks.filter(task => task.id !== id);
    setTasks(updatedTasks);
  };

  return (
    <div>
      <h1>My Tasks</h1>
      {tasks.map(task => (
        <div key={task.id} style={{ marginBottom: '10px' }}>
          <span>{task.name}</span>
          <DeleteBtn id={task.id} onConfirm={handleDelete} />
        </div>
      ))}
    </div>
  );
}

export default App;
