import { useState } from "react";
import "./App.css";

function App() {
  const [list, setList] = useState([
    { id: 1 },
    { id: 2 },
    { id: 3 }
  ]);

  const removeItem = (id) => {
    const updatedList = list.filter((item) => item.id !== id);
    setList(updatedList);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Remove Item Example</h2>

      {list.map((item) => (
        <div key={item.id}>
          <span>Item {item.id} </span>
          <button onClick={() => removeItem(item.id)}>
            Remove
          </button>
        </div>
      ))}
    </div>
  );
}

export default App;
