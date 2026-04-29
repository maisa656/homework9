import { useState, useRef } from "react";

export default function Timer() {
  const [time, setTime] = useState(0);
  const intervalRef = useRef(null);

  const start = () => {
    if (intervalRef.current) return;

    intervalRef.current = setInterval(() => {
      setTime((prev) => prev + 1);
    }, 1000);
  };

  const stop = () => {
    clearInterval(intervalRef.current);
    intervalRef.current = null;
  };

  const reset = () => {
    stop();
    setTime(0);
  };

  return (
    <div className="bg-gray-800 p-6 rounded-2xl shadow-lg text-center">
      <h1 className="text-4xl font-bold mb-4">{time}s</h1>

      <div className="flex gap-4 justify-center">
        <button onClick={start} className="bg-green-500 px-4 py-2 rounded-xl">
          Start
        </button>
        <button onClick={stop} className="bg-red-500 px-4 py-2 rounded-xl">
          Stop
        </button>
        <button onClick={reset} className="bg-yellow-500 px-4 py-2 rounded-xl">
          Reset
        </button>
      </div>
    </div>
  );
}