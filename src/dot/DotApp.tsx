import { useRef, useState } from "react";
import { api } from "../api";

// Pallino ZEN: trascinabile sempre su schermo.
// - click (senza spostarlo)  -> apre il pannello ESATTAMENTE lì
// - trascinato verso l'alto  -> si riposa nella finestrella e sparisce
export default function DotApp() {
  const drag = useRef({ on: false, moved: false, sx: 0, sy: 0, wx: 0, wy: 0 });
  const [hot, setHot] = useState(false);

  const dpr = () => window.devicePixelRatio || 1;

  const down = async (e: React.PointerEvent) => {
    (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
    const [wx, wy] = await api.dotPos();
    drag.current = {
      on: true,
      moved: false,
      sx: e.screenX * dpr(),
      sy: e.screenY * dpr(),
      wx,
      wy,
    };
  };

  const move = (e: React.PointerEvent) => {
    const d = drag.current;
    if (!d.on) return;
    const dx = e.screenX * dpr() - d.sx;
    const dy = e.screenY * dpr() - d.sy;
    if (!d.moved && Math.abs(dx) + Math.abs(dy) > 5) d.moved = true;
    if (!d.moved) return;
    const ny = d.wy + dy;
    setHot(ny < 40);
    api.dotMove(d.wx + dx, ny).catch(() => undefined);
  };

  const up = async () => {
    const d = drag.current;
    if (!d.on) return;
    d.on = false;
    if (!d.moved) {
      // click secco: pannello qui
      setHot(false);
      api.dotOpen().catch(() => undefined);
      return;
    }
    const [, y] = await api.dotPos();
    if (y < 40) {
      // riposato nella finestrella: sparisce
      setHot(false);
      api.dotHide().catch(() => undefined);
    } else {
      setHot(false);
    }
  };

  return (
    <div id="dot-root" onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}>
      <div className={`dot-ball ${hot ? "hot" : ""}`}>
        <span className="dot-core" />
      </div>
    </div>
  );
}
