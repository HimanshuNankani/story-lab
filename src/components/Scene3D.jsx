import { Canvas, useFrame } from "@react-three/fiber";
import { PerspectiveCamera } from "@react-three/drei";
import { useRef } from "react";

function Box() {
  const ref = useRef();

  useFrame(() => {
    if (ref.current) ref.current.rotation.y += 0.01;
  });

  return (
    <mesh ref={ref}>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial color="orange" />
    </mesh>
  );
}

function CameraRig({ progress }) {
  const cameraRef = useRef();

  useFrame(() => {
    if (!cameraRef.current) return;

    // move camera along z-axis based on scroll
    cameraRef.current.position.z = 18 - progress.current * 12;

    cameraRef.current.fov = 50 - progress.current * 20;
    cameraRef.current.updateProjectionMatrix();

    cameraRef.current.lookAt(0, 0, 0);
  });

  return (
    <PerspectiveCamera
      ref={cameraRef}
      makeDefault
      position={[0, 0, 18]}
      fov={50}
    />
  );
}

export default function Scene3D({ progress }) {
  return (
    <Canvas>
      <ambientLight intensity={0.5} />
      <directionalLight position={[2, 2, 2]} />
      <CameraRig progress={progress} />
      <Box />
    </Canvas>
  );
}
