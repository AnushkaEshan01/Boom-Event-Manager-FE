import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { useGLTF, OrbitControls, Environment } from '@react-three/drei';
import { Mesh } from 'three';

const GLB_MODEL_PATH = '/IphoneBlack.glb'; 

const Model = () => {
  const { scene } = useGLTF(GLB_MODEL_PATH);
  const meshRef = useRef<Mesh>(null!);

  const clonedScene = useMemo(() => scene.clone(), [scene]);

  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.4 * delta;
    }
  });

  const X_ROTATION_UPRIGHT = -Math.PI / 1;
  const Z_ROTATION_LEAN = -Math.PI / 1; 
  const Y_ROTATION_FLIP = Math.PI / 1; 

  return (
    <primitive 
      ref={meshRef} 
      object={clonedScene} 
      scale={[3.3, 3.3, 3.3]}
      position={[0, -0.18, 0.4]}
      rotation={[X_ROTATION_UPRIGHT, Y_ROTATION_FLIP, Z_ROTATION_LEAN]} 
    />
  );
};

const IphoneModel = () => {
  return (
    <Canvas 
      camera={{ position: [0, 0, 1], fov: 50 }} 
    >
      <ambientLight intensity={0.5} />
      <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} />
      <pointLight position={[-10, -10, -10]} />
      
      <Environment preset="city" /> 
      
      <React.Suspense fallback={null}>
        <Model />
      </React.Suspense>

      <OrbitControls 
        enablePan={false} 
        enableZoom={false} 
        autoRotate={false} 
      />

    </Canvas>
  );
};

useGLTF.preload(GLB_MODEL_PATH);

export default IphoneModel;