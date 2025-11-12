import { useState } from "react";
import { useInterval } from "./Hooks/useInterval";
import { usePloink } from "./Hooks/usePloink";
import './App.css'

function App() {
  const [count, setCount] = useState(0);
  const [scale, color] = usePloink(count);
  const [isRunning, setIsRunning] = useState(true);
  
  useInterval(() => {
      setCount((prev) => prev + 1);
    }, isRunning)

  return (
    <>
      <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
        fontSize: "5rem",
        color: color,
        transform: `scale(${scale})`,
        transition: "all 0.2s ease-in-out",
      }}
    >
      {count}
    </div>
    <button onClick={() => {if (isRunning == true) setIsRunning(false); else setIsRunning(true)}}>KLIK</button>
    </>
  );
}

export default App;
