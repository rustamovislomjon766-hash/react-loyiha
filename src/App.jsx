import { useState } from "react";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);

  return (
    <div className="card">
      <h1>Hisoblagich {count}</h1>

      <button onClick={() => setCount(count + 1)}>Qo'shish +</button>
      <button onClick={() => setCount(count - 1)}>Ayirish -</button>
      <button onClick={() => setCount(0)}>Reset</button>
    </div>
  );
}

export default App;
