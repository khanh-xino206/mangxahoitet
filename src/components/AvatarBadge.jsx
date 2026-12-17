import { useState } from "react";

/**
 * Renders a circular avatar showing an uploaded image when available,
 * falling back to initials on a colored badge.
 */
function AvatarBadge({
  src = "",
  text = "",
  bg,
  alt = "Ảnh đại diện",
  className = "avatar-badge",
}) {
  const [failedSrc, setFailedSrc] = useState("");
  const showImage = Boolean(src) && failedSrc !== src;

  return (
    <span
      className={className}
      style={bg ? { backgroundColor: bg } : undefined}
    >
      {showImage ? (
        <img
          src={src}
          alt={alt}
          className="avatar-badge__img"
          onError={() => setFailedSrc(src)}
        />
      ) : (
        text
      )}
    </span>
  );
}

export default AvatarBadge;
