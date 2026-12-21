import { Visi } from "visi-react";
import { zenVisi } from "./zen-face";

// Volto ZEN: trasparente, si adatta al contenitore.
export default function VisiFace({
  size = 32,
  framing = "face",
  className = "",
}: {
  size?: number;
  framing?: "face" | "bust";
  className?: string;
}) {
  return (
    <div className={`visi-face ${className}`} style={{ width: size, height: size }}>
      <Visi visi={zenVisi()} framing={framing} label="ZEN Nebula" />
    </div>
  );
}
