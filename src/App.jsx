import Timer from "./components/Timer";
import ImageZoom from "./components/ImageZoom";
import VideoPlayer from "./components/VideoPlayer";

export default function App() {
  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center gap-10 p-10">
      <Timer />
      <ImageZoom />
      <VideoPlayer />
    </div>
  );
}