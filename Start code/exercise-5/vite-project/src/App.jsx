
import './App.css'
import Card from "./components/Card.jsx";
import { CARD_DATA } from "./data.js";

function App() {
  return (
    <div className="app">
      <h1>PNV Card Gallery</h1>
      <div className="cards-container">
        {CARD_DATA.map((item) => (
          <Card key={item.id} item={item} />
        ))}
      </div>
    </div>
  );
}

export default App;
