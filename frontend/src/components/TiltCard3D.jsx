import { useRef, useState } from "react";

/**
 * Interactive 3D perspective tilt card with mouse-tracking radial spotlight glow.
 * Respects touch devices and prefers-reduced-motion.
 */
export default function TiltCard3D({
  children,
  className = "",
  maxTilt = 8,
  glowColor = "rgba(34, 211, 238, 0.22)",
  as: Tag = "div",
  ...rest
}) {
  const ref = useRef(null);
  const [style, setStyle] = useState({
    transform: "perspective(1000px) rotateX(0deg) rotateY(0deg)",
    "--mx": "50%",
    "--my": "50%",
    "--glow": glowColor
  });
  const [active, setActive] = useState(false);

  const handleMove = (e) => {
    if (
      typeof window !== "undefined" &&
      (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ||
        window.matchMedia?.("(pointer: coarse)").matches)
    ) {
      return;
    }

    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rotY = (px - 0.5) * maxTilt * 2;
    const rotX = (0.5 - py) * maxTilt * 2;

    setStyle({
      transform: `perspective(1000px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) translateZ(4px)`,
      "--mx": `${(px * 100).toFixed(1)}%`,
      "--my": `${(py * 100).toFixed(1)}%`,
      "--glow": glowColor
    });
    if (!active) setActive(true);
  };

  const handleLeave = () => {
    setActive(false);
    setStyle({
      transform: "perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0px)",
      "--mx": "50%",
      "--my": "50%",
      "--glow": glowColor
    });
  };

  return (
    <Tag
      ref={ref}
      className={`tilt-card ${active ? "tilt-active" : ""} ${className}`}
      style={style}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      {...rest}
    >
      <div className="tilt-spotlight" aria-hidden="true" />
      <div className="tilt-card-inner">{children}</div>
    </Tag>
  );
}
