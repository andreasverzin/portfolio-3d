import { Suspense, useMemo, useRef, useState } from "react";
import { Canvas, createPortal, useFrame, useThree } from "@react-three/fiber";
import { Decal, useTexture } from "@react-three/drei";
import * as THREE from "three";

// All the balls share one canvas. Phone browsers allow only 8 WebGL canvases
// per page, so a canvas for each ball made the oldest ones (the desk and the
// first balls) disappear.

const CAMERA_DISTANCE = 5;
const CAMERA_FOV = 75;

const Ball = ({ imgUrl }) => {
  const [decal] = useTexture([imgUrl]);

  // A slightly different resting pose for each ball. It is fixed: all the balls
  // are redrawn when one is dragged, and the others must not move.
  const [t] = useState(() => Math.random() * 2 * Math.PI);

  return (
    <group
      position={[0, Math.sin(t) / 5, 0]}
      rotation={[Math.cos(t) / 8, Math.sin(t) / 8, Math.sin(t) / 20]}
    >
      <ambientLight intensity={0.85} />
      <directionalLight position={[0, 0, 0.45]} />
      <mesh scale={2.75}>
        <icosahedronGeometry args={[1, 1]} />
        <meshStandardMaterial
          color="#fff8eb"
          polygonOffset
          polygonOffsetFactor={-5}
          flatShading
        />
        <Decal
          position={[0, 0, 1]}
          rotation={[2 * Math.PI, 0, 6.25]}
          scale={1}
          map={decal}
          flatShading
        />
      </mesh>
    </group>
  );
};

// Each ball has its own scene and camera, drawn into the part of the canvas
// that lies behind its cell in the grid.
const Scenes = ({ items, cells, angles, redraw }) => {
  const invalidate = useThree((state) => state.invalidate);
  redraw.current = invalidate;

  const views = useMemo(
    () =>
      items.map(() => ({
        scene: new THREE.Scene(),
        camera: new THREE.PerspectiveCamera(CAMERA_FOV, 1, 0.1, 1000),
      })),
    [items]
  );

  // A priority above 0 hands the rendering over to this function.
  useFrame(({ gl, size }) => {
    gl.setScissorTest(false);
    gl.clear();
    gl.setScissorTest(true);

    views.forEach(({ scene, camera }, i) => {
      const cell = cells.current[i];
      if (!cell) return;
      const { offsetLeft: left, offsetTop: top, offsetWidth: width, offsetHeight: height } = cell;
      const { theta, phi } = angles.current[i];

      camera.position.setFromSphericalCoords(CAMERA_DISTANCE, phi, theta);
      camera.lookAt(0, 0, 0);

      // WebGL measures from the bottom of the canvas.
      gl.setViewport(left, size.height - top - height, width, height);
      gl.setScissor(left, size.height - top - height, width, height);
      gl.render(scene, camera);
    });
  }, 1);

  return items.map((item, i) =>
    createPortal(
      <Suspense fallback={null}>
        <Ball imgUrl={item.icon} />
      </Suspense>,
      views[i].scene,
      { key: item.name }
    )
  );
};

const BallsCanvas = ({ items }) => {
  const cells = useRef([]);
  const angles = useRef(items.map(() => ({ theta: 0, phi: Math.PI / 2 })));
  const redraw = useRef(() => {});
  const drag = useRef(null);

  const startDrag = (index) => (event) => {
    event.currentTarget.setPointerCapture(event.pointerId);
    drag.current = { index, x: event.clientX, y: event.clientY };
  };

  // Turns the camera around the ball, one full turn per cell height dragged.
  const moveDrag = (event) => {
    if (!drag.current) return;
    const { index, x, y } = drag.current;
    const perPixel = (2 * Math.PI) / event.currentTarget.offsetHeight;
    const angle = angles.current[index];

    angle.theta -= (event.clientX - x) * perPixel;
    angle.phi = THREE.MathUtils.clamp(
      angle.phi - (event.clientY - y) * perPixel,
      0.01,
      Math.PI - 0.01
    );
    drag.current = { index, x: event.clientX, y: event.clientY };
    redraw.current();
  };

  const endDrag = () => {
    drag.current = null;
  };

  return (
    <div className="relative">
      <Canvas
        frameloop="demand"
        resize={{ scroll: false }}
        dpr={[1, 2]}
        style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
      >
        <Scenes items={items} cells={cells} angles={angles} redraw={redraw} />
      </Canvas>

      <div className="flex flex-row flex-wrap justify-center gap-10">
        {items.map((item, i) => (
          // touch-pan-y: a vertical swipe scrolls the page, a sideways one turns the ball.
          <div
            key={item.name}
            ref={(element) => (cells.current[i] = element)}
            className="w-28 h-28 touch-pan-y cursor-grab active:cursor-grabbing"
            role="img"
            aria-label={item.name}
            onPointerDown={startDrag(i)}
            onPointerMove={moveDrag}
            onPointerUp={endDrag}
            onPointerCancel={endDrag}
          />
        ))}
      </div>
    </div>
  );
};

export default BallsCanvas;
