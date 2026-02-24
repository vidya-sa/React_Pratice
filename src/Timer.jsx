import { useState, useEffect, useRef } from "react";

function Timer() {
  const fiveMinutes = 5 * 60; //300
  const [time, setTime] = useState(fiveMinutes);
  const [runnig, setisRunning] = useState(false);
  const intervalRef = useRef(null);

  const handleStart = () => {
    if (!runnig) {
      setisRunning(true);
    }
  };
  const handlePause = () => {
    setisRunning(false);
  };
  const handleResume = () => {
    setisRunning(true);
  };
  const handleReset = () => {
    setisRunning(false);
    setTime(fiveMinutes);
  };

  useEffect(() => {
    if (runnig && time > 0)
      intervalRef.current = setInterval(() => {
        setTime((prev) => prev - 1);
      }, 1000);

    return () => clearInterval(intervalRef.current);
  }, [runnig, time]);

  const minutes = String(Math.floor(time / 60)).padStart(2, "0");
  const seconds = String(time % 60).padStart(2, "0");

  return (
    <div>
      <button onClick={handleStart} disabled={runnig}>
        Start
      </button>
      <button onClick={handlePause}>Pause</button>
      <button onClick={handleResume}>Resume</button>
      <button onClick={handleReset}>Reset</button>

      <div>
        Timer : {minutes}: {seconds}
      </div>
    </div>
  );
}

export default Timer;
