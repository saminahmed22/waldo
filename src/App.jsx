import "./App.css";

// Hook
import { useState } from "react";

// Components
import Dock from "./components/Dock/Dock";
import Water from "./components/Water/Water";

export default function App() {
  // States
  const [mode, setMode] = useState("halt");

  return (
    <div className="app">
      <Dock mode={mode} setMode={setMode} />

      <Water mode={mode} />
    </div>
  );
}
