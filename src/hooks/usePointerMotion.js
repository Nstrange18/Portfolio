import { useEffect, useRef, useState } from "react";
import { useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { motionSettings } from "../lib/motion";

// Motion values keep pointer work outside React's render loop.
export default function usePointerMotion(kind) {
  const reduced = useReducedMotion();
  const [finePointer, setFinePointer] = useState(false);
  const previous = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const smoothX = useSpring(x, motionSettings.pointer);
  const smoothY = useSpring(y, motionSettings.pointer);
  useEffect(() => {
    const query = matchMedia(kind === "magnetic" ? "(min-width: 1024px) and (hover: hover) and (pointer: fine)" : "(hover: hover) and (pointer: fine)");
    const update = () => setFinePointer(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, [kind]);
  const enabled = finePointer && !reduced;
  const reset = () => { x.set(0); y.set(0); previous.current = null; };
  useEffect(() => { if (!enabled) { x.set(0); y.set(0); } }, [enabled, x, y]);
  const move = event => {
    if (!enabled || event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    if (kind === "magnetic") {
      x.set(px * motionSettings.magneticDistance * 2);
      y.set(py * motionSettings.magneticDistance * 2);
    } else {
      const last = previous.current;
      const elapsed = last ? Math.max(16, event.timeStamp - last.time) : 16;
      const vx = last ? (event.clientX - last.x) / elapsed : 0;
      const vy = last ? (event.clientY - last.y) / elapsed : 0;
      const clamp = value => Math.max(-motionSettings.tiltLimit, Math.min(motionSettings.tiltLimit, value));
      x.set(clamp(-py * 3 - vy * 0.6));
      y.set(clamp(px * 3 + vx * 0.6));
      previous.current = { x: event.clientX, y: event.clientY, time: event.timeStamp };
    }
  };
  return {
    style: enabled ? kind === "magnetic" ? { x: smoothX, y: smoothY } : { rotateX: smoothX, rotateY: smoothY, transformPerspective: 900 } : undefined,
    onPointerMove: move, onPointerLeave: reset, onPointerCancel: reset, onBlur: reset,
  };
}
