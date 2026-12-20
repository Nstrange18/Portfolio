import { useLayoutEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { AnimatePresence, motion as Motion, useReducedMotion } from "framer-motion";
import { motionSettings } from "../lib/motion";

/** Pack once per filter/breakpoint, then keep each card in its own column. */
export default function MasonryProjects({ items, renderItem }) {
  const root = useRef(null);
  const placement = useRef({ key: "", columns: new Map() });
  const reduced = useReducedMotion();
  const [layout, setLayout] = useState(null);
  useLayoutEffect(() => {
    const element = root.current;
    if (!element || !window.ResizeObserver) return;
    const measure = (synchronous = false) => {
      const styles = getComputedStyle(element);
      const columns = Number(styles.getPropertyValue("--masonry-columns")) || 1;
      const gap = parseFloat(styles.getPropertyValue("--masonry-gap")) || 24;
      const width = (element.clientWidth - gap * (columns - 1)) / columns;
      const currentIds = new Set(items.map(item => item.id));
      const nodes = [...element.querySelectorAll(":scope > [data-masonry-id]")].filter(node => currentIds.has(node.dataset.masonryId));
      nodes.forEach(node => { if (node.style.width !== `${width}px`) node.style.width = `${width}px`; });
      const heights = nodes.map(node => node.firstElementChild.offsetHeight);
      const bottoms = Array(columns).fill(0);
      const positions = {};
      const key = `${columns}:${items.map(item => item.id).join("|")}`;
      if (placement.current.key !== key) placement.current = { key, columns: new Map() };
      nodes.forEach((node, index) => {
        // Expanding content must never migrate cards into neighbouring columns.
        const column = placement.current.columns.get(node.dataset.masonryId) ?? bottoms.indexOf(Math.min(...bottoms));
        placement.current.columns.set(node.dataset.masonryId, column);
        positions[node.dataset.masonryId] = { x: column * (width + gap), y: bottoms[column], width };
        bottoms[column] += heights[index] + gap;
      });
      const next = { positions, key, height: Math.max(0, ...bottoms) - (nodes.length ? gap : 0) };
      const update = previous => previous?.height === next.height && JSON.stringify(previous.positions) === JSON.stringify(next.positions) ? previous : { ...next, animated: Boolean(previous && previous.key !== key) };
      // ResizeObserver runs before paint. Follow native accordion height in the
      // same frame instead of adding a second, trailing position animation.
      if (synchronous) flushSync(() => setLayout(update));
      else setLayout(update);
    };
    const observer = new ResizeObserver(() => measure(true));
    observer.observe(element);
    [...element.children].forEach(node => { if (node.firstElementChild) observer.observe(node.firstElementChild); });
    measure();
    return () => observer.disconnect();
  }, [items]);

  return <div ref={root} data-reflow={Boolean(layout?.animated)} className={`secondary-projects masonry-projects mt-8 ${layout ? "masonry-enhanced" : ""}`} style={layout ? { height: layout.height } : undefined}>
    {!items.length && <p className="py-8 text-sm text-muted">No projects in this collection match this filter.</p>}
    <AnimatePresence initial={false} mode="popLayout">{items.map((item, index) => {
      const position = layout?.positions[item.id];
      return <div key={item.id} data-masonry-id={item.id} className="masonry-item" style={layout ? { position: "absolute", top: 0, left: 0, transform: `translate3d(${position?.x || 0}px, ${position?.y || 0}px, 0)`, width: position?.width } : undefined}>
        <Motion.div initial={reduced ? false : { y: motionSettings.entrance, opacity: 0.85 }} whileInView={{ y: 0, opacity: 1 }} exit={{ opacity: 0, transition: { duration: reduced ? 0 : motionSettings.quick, delay: 0 } }} viewport={{ once: true, amount: 0.08 }} transition={{ duration: reduced ? 0 : motionSettings.reveal, delay: reduced ? 0 : Math.min(index * motionSettings.stagger, motionSettings.staggerLimit), ease: motionSettings.ease }}>{renderItem(item)}</Motion.div>
      </div>;
    })}</AnimatePresence>
  </div>;
}
