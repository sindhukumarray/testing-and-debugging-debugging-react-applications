import { useState } from "react";

function BuggyCounter() {

  const [count, setCount] = useState(0);

  console.log("Current Count:", count);

  if (count === 5) {
    throw new Error("Counter Crashed!");
  }

  return (
    <div>

      <h2>Count : {count}</h2>

      <button onClick={() => setCount(count + 1)}>
        Increment
      </button>

    </div>
  );
}

export default BuggyCounter;