import { lazy, Suspense } from "react";

// The 3D scenes, and Three.js with them, load in their own files after the
// page text, so the text shows without waiting for them.
const lazyCanvas = (load) => {
  const Scene = lazy(load);
  const LazyCanvas = (props) => (
    <Suspense fallback={null}>
      <Scene {...props} />
    </Suspense>
  );
  return LazyCanvas;
};

export const EarthCanvas = lazyCanvas(() => import("./Earth"));
export const BallCanvas = lazyCanvas(() => import("./Ball"));
export const ComputersCanvas = lazyCanvas(() => import("./Computers"));
export const StarsCanvas = lazyCanvas(() => import("./Stars"));
