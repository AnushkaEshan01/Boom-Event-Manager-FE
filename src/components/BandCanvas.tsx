import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { Environment, OrbitControls, useProgress, Html } from '@react-three/drei';
import BandModel from './BandModel'; 

type BandConfig = {
    color: 'Red' | 'Green' | 'Yellow' | 'Black' | 'White';
    position: [number, number, number];
    rotation: [number, number, number];
    scale: number;
    isFront?: boolean;
}


export default function BandCanvas() {
  const bandsConfig: BandConfig[] = [
    { color: 'Red', position: [-4, 0, 0], rotation: [0, 0, 0], scale: 0.14, isFront: true  },
    { color: 'Green', position: [-2.2, 0, 0], rotation: [0, 0, 0], scale: 0.2, isFront: true  },
    { color: 'White', position: [0, 0, 0], rotation: [0, 0, 0], scale: 0.3, isFront: true }, 
    { color: 'Yellow', position: [2.2, 0, 0], rotation: [0, 0, 0], scale: 0.2, isFront: true  },
    { color: 'Black', position: [4, 0, 0], rotation: [0, 0, 0], scale: 0.14, isFront: true },
  ];

  return (
    <div className="w-full h-[350px]">
      <Canvas 
        camera={{ position: [0, 0.5, 3], fov: 50 }}
      >
        <Suspense>
          <ambientLight intensity={0.3} /> 
          <directionalLight position={[10, 10, 5]} intensity={1.0} /> 
          <directionalLight position={[-10, -10, -5]} intensity={0.3} />
          
          {bandsConfig.map((band, index) => (
            <BandModel key={index} {...band} />
          ))}

          <Environment preset="studio" /> 
          
          <OrbitControls 
            enableZoom={false} 
            enablePan={false}  
            autoRotate 
            autoRotateSpeed={0} 
            target={[0, 0, 0]} 
          />
        </Suspense>
      </Canvas>
    </div>
  );
}