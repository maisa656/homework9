import { useRef } from "react";

export default function ImageZoom() {
  const imgRef = useRef(null);

  return (
    <div className="overflow-hidden rounded-2xl w-32 h-32" >
      <img
        ref={imgRef}
        src="https://upload.wikimedia.org/wikipedia/commons/1/18/Lionel-Messi-Argentina-2022-FIFA-World-Cup_sharpness.jpg"
        alt="zoom"
        className="transition-transform duration-300 hover:scale-125"
      />
    </div>
  );
}