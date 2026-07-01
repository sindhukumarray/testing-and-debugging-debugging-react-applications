import { useState } from "react";

function ToggleSwitch() {

  const [on, setOn] = useState(false);

  return (
    <>
      <p>{on ? "ON" : "OFF"}</p>

      <button
        onClick={() => setOn(!on)}
      >
        Toggle
      </button>
    </>
  );
}

export default ToggleSwitch;