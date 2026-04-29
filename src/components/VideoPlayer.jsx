import { useRef } from "react";

export default function VideoPlayer() {
  const videoRef = useRef(null);

  return (
    <div className="bg-gray-800 p-6 rounded-2xl shadow-lg text-center">
      <video
        ref={videoRef}
        className="rounded-xl mb-4"
        width="300"
        src="https://www.w3schools.com/html/mov_bbb.mp4"
      />

      <div className="flex gap-4 justify-center">
        <button
          onClick={() => videoRef.current.play()}
          className="bg-green-500 px-4 py-2 rounded-xl"
        >
          Start
        </button>
        <button
          onClick={() => videoRef.current.pause()}
          className="bg-red-500 px-4 py-2 rounded-xl"
        >
          Stop
        </button>
      </div>
    </div>
  );
}