import { useState } from "react";

// Shows a warm gradient if the image fails to load.
export default function Photo({ src, alt, className = "", imgClass = "" }) {
  const [failed, setFailed] = useState(false);
  return (
    <div className={`overflow-hidden bg-linear-to-br from-sand to-stone ${className}`}>
      {!failed && (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          onError={() => setFailed(true)}
          className={`h-full w-full object-cover ${imgClass}`}
        />
      )}
    </div>
  );
}
