import { useFrame, useThree } from "@react-three/fiber";
import { createContext, MutableRefObject, ReactNode, useContext, useEffect, useMemo, useRef, useState } from "react";
import { Group, MathUtils } from "three";

interface ScrollState {
  damping: number;
  delta: number;
  offset: number;
  pages: number;
  scroll: MutableRefObject<number>;
}

interface ScrollControlsProps {
  children: ReactNode;
  damping?: number;
  distance?: number;
  eps?: number;
  pages?: number;
}

const ScrollContext = createContext<ScrollState | null>(null);

/** horizontal scroll area above the canvas which starts again from the beginning at the end **/
export const ScrollControls = (props: ScrollControlsProps) => {
  const { eps = 0.00001, pages = 1, distance = 1, damping = 4, children } = props;
  const { gl, size, invalidate, events } = useThree();
  const [el] = useState(() => document.createElement("div"));
  const [fill] = useState(() => document.createElement("div"));
  const [fixed] = useState(() => document.createElement("div"));
  const target = gl.domElement.parentNode as HTMLElement;
  const scroll = useRef(0);

  const state = useMemo<ScrollState>(
    () => ({ damping, delta: 0, offset: 0, pages, scroll }),
    [damping, pages],
  );

  useEffect(() => {
    el.style.position = "absolute";
    el.style.width = "100%";
    el.style.height = "100%";
    el.style.overflowX = "hidden";
    el.style.overflowY = "hidden";
    el.style.top = "0px";
    el.style.left = "0px";

    fixed.style.position = "sticky";
    fixed.style.top = "0px";
    fixed.style.left = "0px";
    fixed.style.width = "100%";
    fixed.style.height = "100%";
    fixed.style.overflow = "hidden";
    el.appendChild(fixed);

    fill.style.height = "100%";
    fill.style.width = `${pages * distance * 100}%`;
    fill.style.pointerEvents = "none";
    el.appendChild(fill);
    target.appendChild(el);

    // init scroll one pixel in to allow upward/leftward scroll
    el.scrollLeft = 1;
    const frame = requestAnimationFrame(() => events.connect?.(el));

    return () => {
      cancelAnimationFrame(frame);
      target.removeChild(el);
    };
  }, [pages, distance, el, fill, fixed, target]);

  useEffect(() => {
    const containerLength = size.width;
    const scrollLength = el.scrollWidth;
    const scrollThreshold = scrollLength - containerLength;

    let current = 0;
    let disableScroll = true;
    let firstRun = true;

    const onScroll = () => {
      // prevent first scroll because it is indirectly caused by the one pixel offset
      if (firstRun) return;

      invalidate();
      current = el.scrollLeft;
      scroll.current = current / scrollThreshold;

      if (!disableScroll) {
        if (scroll.current >= 1 - 0.001) {
          const damp = 1 - state.offset;
          el.scrollLeft = 1;
          scroll.current = state.offset = -damp;
          disableScroll = true;
        } else if (current <= 0) {
          const damp = 1 + state.offset;
          el.scrollLeft = scrollLength;
          scroll.current = state.offset = damp;
          disableScroll = true;
        }
      }
      if (disableScroll) setTimeout(() => (disableScroll = false), 40);
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    const frame = requestAnimationFrame(() => (firstRun = false));

    const onWheel = (e: WheelEvent) => {
      el.scrollLeft += e.deltaY / 2;
    };
    el.addEventListener("wheel", onWheel, { passive: true });

    return () => {
      cancelAnimationFrame(frame);
      el.removeEventListener("scroll", onScroll);
      el.removeEventListener("wheel", onWheel);
    };
  }, [el, size, state, invalidate]);

  useFrame((_, frameDelta) => {
    // frames are rendered on demand, so the time spent idle is not counted
    const delta = Math.min(frameDelta, 1 / 30);
    const last = state.offset;
    state.offset = MathUtils.damp(last, scroll.current, damping, delta);
    state.delta = MathUtils.damp(state.delta, Math.abs(last - state.offset), damping, delta);
    if (state.delta > eps) invalidate();
  });

  return <ScrollContext.Provider value={state}>{children}</ScrollContext.Provider>;
};

export const Scroll = ({ children }: { children: ReactNode }) => {
  const group = useRef<Group>(null);
  const state = useContext(ScrollContext);
  const { width } = useThree((three) => three.viewport);

  useFrame(() => {
    if (group.current && state) {
      group.current.position.x = -width * (state.pages - 1) * state.offset;
    }
  });

  return <group ref={group}>{children}</group>;
};
