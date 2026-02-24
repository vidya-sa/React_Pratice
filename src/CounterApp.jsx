import { useState } from "react";

export default function CounterApp() {
  const [value, setValue] = useState(0);

  const handleIncrease = () => {
    setValue((prev) => prev + 1);
  };
  const handleDecrease = () => {
    if (value > 0) {
      setValue((prev) => prev - 1);
    }
  };
  const handleReset = () => {
    setValue(0);
  };

  return (
    <div>
      <button onClick={handleIncrease}>increment</button>
      <button disabled={value === 0} onClick={handleDecrease}>
        decrement
      </button>
      <button onClick={handleReset}>Reset</button>

      <span>value: {value}</span>
    </div>
  );
}
