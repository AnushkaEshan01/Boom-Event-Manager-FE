import React, { useRef } from 'react';
import { useGLTF } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import { Group, Euler, Vector3 } from 'three'; 

interface BandModelProps {
  color: 'Red' | 'Green' | 'Yellow' | 'Black' | 'White';
  position: [number, number, number] | Vector3;
  rotation: [number, number, number] | Euler;
  scale?: number;
  isFront?: boolean;
}

const MODEL_PATHS: Record<BandModelProps['color'], string> = {
  Red: '/BandRed.glb', 
  Green: '/BandGreen.glb',
  Yellow: '/BandYellow.glb',
  Black: '/BandBlack.glb',
  White: '/BandWhite.glb',
};

export default function BandModel({ color, position, rotation, scale = 1.0, isFront = false }: BandModelProps) {
  const modelPath = MODEL_PATHS[color];
  const group = useRef<Group>(null);
  
  const { scene } = useGLTF(modelPath) as any; 

  useFrame((state, delta) => {
    if (group.current) {
      if (isFront) {
        group.current.rotation.y += delta * 0.2; 
        const originalY = Array.isArray(position) ? position[1] : position.y;
        group.current.position.y = originalY + Math.sin(state.clock.elapsedTime * 2) * 0.05;
      }
    }
  });

  return (
    <group ref={group} position={position as [number, number, number]} rotation={rotation as [number, number, number]} scale={scale} dispose={null}>
      <primitive object={scene.clone()} /> 
    </group>
  );
}

useGLTF.preload(Object.values(MODEL_PATHS));