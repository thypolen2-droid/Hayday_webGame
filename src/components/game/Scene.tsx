import React, { useState, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import { 
  PerspectiveCamera, 
  OrbitControls, 
  Sky, 
  ContactShadows, 
  Environment,
  Html
} from '@react-three/drei';
import { useGameStore } from '../../store/useGameStore';
import { Field } from './entities/Field';
import { Tree } from './entities/Tree';
import { Building } from './entities/Building';
import { Animal } from './entities/Animal';

// --- Scene Setup ---

function GameLoop() {
  const tick = useGameStore((state) => state.tick);
  useFrame(() => {
    tick();
  });
  return null;
}

export default function Scene() {
  const { fields, trees, buildings, animals, isPlacing, placeBuilding, setPlacing } = useGameStore();
  const [hoverPos, setHoverPos] = useState<[number, number, number] | null>(null);

  const snapToGrid = (val: number) => Math.round(val / 2) * 2;

  const handlePointerMove = (e: any) => {
    if (isPlacing) {
      setHoverPos([snapToGrid(e.point.x), 0, snapToGrid(e.point.z)]);
    } else {
      setHoverPos(null);
    }
  };

  const handlePointerDown = (e: any) => {
    if (isPlacing && hoverPos) {
      placeBuilding(isPlacing as any, hoverPos);
    }
  };

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPlacing(null);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [setPlacing]);

  return (
    <group>
      <PerspectiveCamera makeDefault position={[25, 25, 25]} fov={35} />
      <OrbitControls 
        maxPolarAngle={Math.PI / 2.2} 
        minDistance={15} 
        maxDistance={70}
        enablePan={true}
        dampingFactor={0.1}
      />
      
      <Sky sunPosition={[100, 20, 100]} />
      <ambientLight intensity={0.7} />
      <directionalLight 
        position={[30, 50, 30]} 
        intensity={1.5} 
        castShadow 
        shadow-mapSize={[2048, 2048]}
        shadow-camera-left={-50}
        shadow-camera-right={50}
        shadow-camera-top={50}
        shadow-camera-bottom={-50}
      />
      <Environment preset="forest" />

      {/* Ground */}
      <mesh 
        receiveShadow 
        rotation={[-Math.PI / 2, 0, 0]} 
        position={[0, -0.01, 0]}
        onPointerMove={handlePointerMove}
        onPointerDown={handlePointerDown}
      >
        <planeGeometry args={[200, 200]} />
        <meshStandardMaterial color="#7cb342" roughness={0.9} />
      </mesh>

      {/* Decorative River */}
      <mesh position={[40, -0.05, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[20, 200]} />
        <meshStandardMaterial color="#4fc3f7" roughness={0.1} metalness={0.5} transparent opacity={0.8} />
      </mesh>

      {/* Rocks */}
      <group position={[-20, 0, -20]}>
        {[
          { pos: [0, 0, 0], scale: [2, 1, 1.5] },
          { pos: [2, 0, 1], scale: [1, 0.8, 1] },
          { pos: [-1, 0, 2], scale: [1.5, 1.2, 1.2] },
        ].map((r, i) => (
          <mesh key={i} position={r.pos as any} scale={r.scale as any} castShadow>
            <dodecahedronGeometry args={[1, 0]} />
            <meshStandardMaterial color="#90a4ae" />
          </mesh>
        ))}
      </group>

      {/* Fence around the fields area */}
      <group position={[2, 0, 10]}>
        {Array.from({ length: 15 }).map((_, i) => (
          <React.Fragment key={i}>
            {/* North Fence */}
            <mesh position={[i * 2 - 14, 0.5, -12]} castShadow>
              <boxGeometry args={[1.8, 0.8, 0.1]} />
              <meshStandardMaterial color="#5d4037" />
            </mesh>
            {/* South Fence */}
            <mesh position={[i * 2 - 14, 0.5, 12]} castShadow>
              <boxGeometry args={[1.8, 0.8, 0.1]} />
              <meshStandardMaterial color="#5d4037" />
            </mesh>
          </React.Fragment>
        ))}
      </group>

      <gridHelper args={[100, 50, '#689f38', '#689f38']} position={[0, 0.01, 0]} />

      {/* Farm Elements */}
      <group>
        {fields.map(f => <Field key={f.id} field={f} />)}
        {trees.map(t => <Tree key={t.id} tree={t} />)}
        {buildings.map(b => <Building key={b.id} b={b} />)}
        {animals.map((a) => <Animal key={a.id} animal={a} />)}
      </group>

      {/* Placement Ghost */}
      {isPlacing && hoverPos && (
        <group position={hoverPos}>
          <mesh position={[0, 1, 0]}>
            <boxGeometry args={[3, 2, 3]} />
            <meshStandardMaterial color="#81c784" transparent opacity={0.5} />
          </mesh>
          <Html position={[0, 3, 0]} center>
            <div className="bg-white/90 text-green-800 px-3 py-1 rounded-full shadow-lg text-xs font-black whitespace-nowrap">
              CLICK TO PLACE {isPlacing.toUpperCase()}
            </div>
          </Html>
        </group>
      )}

      <ContactShadows 
        position={[0, 0, 0]} 
        opacity={0.4} 
        scale={80} 
        blur={2} 
        far={15} 
       />
      
      <GameLoop />
    </group>
  );
}
