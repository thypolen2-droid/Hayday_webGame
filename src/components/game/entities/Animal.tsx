import React, { useState, useRef, useEffect } from 'react';
import { useFrame, ThreeEvent } from '@react-three/fiber';
import { Float, Html } from '@react-three/drei';
import * as THREE from 'three';
import { useGameStore } from '../../../store/useGameStore';

interface AnimalProps {
  animal: any;
}

export function Animal({ animal }: AnimalProps) {
  const { selectedTool, collectProduct, feedAnimal } = useGameStore();
  const [floatingText, setFloatingText] = useState<string | null>(null);
  const groupRef = useRef<THREE.Group>(null);
  const [targetPos, setTargetPos] = useState(new THREE.Vector3(...animal.position));
  const currentPos = useRef(new THREE.Vector3(...animal.position));

  // Wander logic
  useEffect(() => {
    const interval = setInterval(() => {
      if (Math.random() > 0.7) {
        const angle = Math.random() * Math.PI * 2;
        const dist = Math.random() * 3;
        setTargetPos(new THREE.Vector3(
          animal.position[0] + Math.cos(angle) * dist,
          0,
          animal.position[2] + Math.sin(angle) * dist
        ));
      }
    }, 3000);
    return () => clearInterval(interval);
  }, [animal.position]);

  useFrame((_, delta) => {
    if (groupRef.current) {
      currentPos.current.lerp(targetPos, delta * 0.5);
      groupRef.current.position.copy(currentPos.current);
      
      // Look at target
      const lookAtTarget = targetPos.clone();
      lookAtTarget.y = 0;
      if (currentPos.current.distanceTo(lookAtTarget) > 0.1) {
        groupRef.current.lookAt(lookAtTarget);
      }
    }
  });

  const handleInteraction = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    if (animal.isReady && selectedTool === 'basket') {
      collectProduct(animal.id);
      setFloatingText(`+1 ${animal.type === 'cow' ? '🥛' : '🥚'}`);
    } else if (!animal.isReady && (selectedTool === 'hand' || selectedTool === 'basket')) {
      feedAnimal(animal.id);
      setFloatingText('Fed! ❤️');
    }
  };

  useEffect(() => {
    if (floatingText) {
      const timer = setTimeout(() => setFloatingText(null), 1500);
      return () => clearTimeout(timer);
    }
  }, [floatingText]);

  return (
    <group ref={groupRef} onClick={handleInteraction}>
      <Float speed={3} rotationIntensity={0.2} floatIntensity={0.2}>
        <mesh castShadow position={[0, 0.5, 0]}>
          <boxGeometry args={animal.type === 'cow' ? [1.2, 0.8, 1.8] : [0.5, 0.5, 0.5]} />
          <meshStandardMaterial color={animal.type === 'cow' ? "#ffffff" : "#ffeb3b"} />
        </mesh>
        {animal.type === 'cow' && (
           <mesh position={[0, 0.5, 0.9]} scale={[0.8, 0.8, 0.2]}>
             <boxGeometry />
             <meshStandardMaterial color="#5d4037" />
           </mesh>
        )}
      </Float>
      {animal.isReady && (
        <Html position={[0, 1.8, 0]} center>
          <div className="bubble-icon animate-bounce">
            {animal.type === 'cow' ? '🥛' : '🥚'}
          </div>
        </Html>
      )}
      {floatingText && (
        <Html position={[0, 2.5, 0]} center>
          <div className="bg-black/60 text-white px-3 py-1 rounded-full text-sm font-black whitespace-nowrap animate-bounce backdrop-blur-sm pointer-events-none">
            {floatingText}
          </div>
        </Html>
      )}
    </group>
  );
}
