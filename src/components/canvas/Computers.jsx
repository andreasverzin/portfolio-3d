import { Suspense, useMemo } from "react";
import { Canvas, useThree } from "@react-three/fiber";
import { OrbitControls, Preload, useGLTF } from "@react-three/drei";
import * as THREE from "three";
import CanvasLoader from "../Loader";

const CAMERA_POSITION = [20, 3, 5];
const CAMERA_FOV = 25;
const MODEL_ROTATION = [-0.01, -0.2, -0.1];

// Share of the canvas height the model may fill.
const FILL_HEIGHT = 0.9;

// Share of the canvas width the model may fill. On narrow screens the desk
// may run past the sides so that the monitor stays a readable size.
const fillWidth = (aspect) =>
  THREE.MathUtils.mapLinear(
    THREE.MathUtils.clamp(aspect, 1, 1.8),
    1,
    1.8,
    2.1,
    0.94
  );

// Corners of every mesh's bounding box, in the model's own space and turned
// the way the model is shown. Those of the monitor screen are kept apart too:
// when the desk is cropped, the screen is what stays centred.
const getModelPoints = (scene) => {
  scene.updateMatrixWorld(true);
  const toModel = new THREE.Matrix4().copy(scene.matrixWorld).invert();
  const rotation = new THREE.Euler(...MODEL_ROTATION);
  const meshToModel = new THREE.Matrix4();
  const box = new THREE.Box3();
  const points = [];
  const screenPoints = [];

  scene.traverse((child) => {
    if (!child.isMesh) return;
    if (!child.geometry.boundingBox) child.geometry.computeBoundingBox();
    meshToModel.multiplyMatrices(toModel, child.matrixWorld);
    box.copy(child.geometry.boundingBox).applyMatrix4(meshToModel);
    const isScreen = /screen/i.test(child.name);
    for (const x of [box.min.x, box.max.x])
      for (const y of [box.min.y, box.max.y])
        for (const z of [box.min.z, box.max.z]) {
          const point = new THREE.Vector3(x, y, z).applyEuler(rotation);
          points.push(point);
          if (isScreen) screenPoints.push(point);
        }
  });

  return { points, screenPoints };
};

// The camera as OrbitControls leaves it: the polar angle is locked at 90°,
// so it sits level with its target at the origin, at the same distance.
const getCamera = (aspect) => {
  const [x, y, z] = CAMERA_POSITION;
  const distance = Math.hypot(x, y, z);
  const level = Math.hypot(x, z);
  const camera = new THREE.PerspectiveCamera(CAMERA_FOV, aspect, 0.1, 1000);
  camera.position.set((x / level) * distance, 0, (z / level) * distance);
  camera.lookAt(0, 0, 0);
  camera.updateMatrixWorld();
  return camera;
};

// Horizontal and vertical extent of the points on screen (-1 to 1).
const getExtent = (points, scale, position, camera) => {
  const projected = new THREE.Vector3();
  const extent = { minX: Infinity, maxX: -Infinity, minY: Infinity, maxY: -Infinity };
  for (const point of points) {
    projected.copy(point).multiplyScalar(scale).add(position).project(camera);
    extent.minX = Math.min(extent.minX, projected.x);
    extent.maxX = Math.max(extent.maxX, projected.x);
    extent.minY = Math.min(extent.minY, projected.y);
    extent.maxY = Math.max(extent.maxY, projected.y);
  }
  return extent;
};

// Scale and position that fit the model inside FILL_HEIGHT of the canvas
// height and fillWidth() of its width. The model sits at the top of the
// canvas, right under the text. Horizontally it is centred; when it is wider
// than the canvas, the monitor is centred instead, without leaving a gap at
// either side.
const fitModel = ({ points, screenPoints }, aspect) => {
  const camera = getCamera(aspect);
  const right = new THREE.Vector3().setFromMatrixColumn(camera.matrixWorld, 0);
  const up = new THREE.Vector3().setFromMatrixColumn(camera.matrixWorld, 1);
  const halfHeight =
    camera.position.length() * Math.tan(THREE.MathUtils.degToRad(CAMERA_FOV / 2));
  const halfWidth = halfHeight * aspect;
  const maxWidth = 2 * fillWidth(aspect);
  const maxHeight = 2 * FILL_HEIGHT;
  const top = 1 - (2 - maxHeight) / 2;

  let scale = 1;
  const position = new THREE.Vector3();

  // Perspective makes this slightly non-linear, so refine a few times.
  for (let i = 0; i < 8; i++) {
    const model = getExtent(points, scale, position, camera);
    let centreX = (model.minX + model.maxX) / 2;
    if (model.maxX - model.minX > 2 && screenPoints.length) {
      const screen = getExtent(screenPoints, scale, position, camera);
      centreX = THREE.MathUtils.clamp(
        (screen.minX + screen.maxX) / 2,
        model.minX + 1,
        model.maxX - 1
      );
    }
    position
      .addScaledVector(right, -centreX * halfWidth)
      .addScaledVector(up, (top - model.maxY) * halfHeight);

    const factor = Math.min(
      maxWidth / (model.maxX - model.minX),
      maxHeight / (model.maxY - model.minY)
    );
    scale *= factor;
    position.multiplyScalar(factor);
  }

  return { scale, position };
};

const Computers = () => {
  const computer = useGLTF("./desktop_pc/scene.gltf");
  const aspect = useThree((state) => state.size.width / state.size.height);
  const modelPoints = useMemo(() => getModelPoints(computer.scene), [computer.scene]);
  const { scale, position } = useMemo(
    () => fitModel(modelPoints, aspect),
    [modelPoints, aspect]
  );

  return (
    <group>
      <hemisphereLight intensity={3} groundColor='black' />
      <primitive
        object={computer.scene}
        scale={scale}
        position={position}
        rotation={MODEL_ROTATION}
      />
    </group>
  );
};

const ComputersCanvas = () => {
  return (
    <Canvas
      frameloop='demand'
      // Don't track the page scroll: it redrew every canvas while scrolling.
      resize={{ scroll: false }}
      dpr={[1, 2]}
      camera={{ position: CAMERA_POSITION, fov: CAMERA_FOV }}
    >
      <Suspense fallback={<CanvasLoader />}>
        <OrbitControls
          enableZoom={false}
          maxPolarAngle={Math.PI / 2}
          minPolarAngle={Math.PI / 2}
        />
        <Computers />
      </Suspense>

      <Preload all />
    </Canvas>
  );
};

export default ComputersCanvas;
