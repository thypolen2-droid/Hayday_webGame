import React, { useState, useEffect } from 'react';
import { ThreeEvent } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import { useGameStore } from '../../../store/useGameStore';

interface TreeProps {
  tree: any;
}

export function Tree({ tree }: TreeProps) {
  const { selectedTool, chopTree, energy } = useGameStore();
  const [shake, setShake] = useState(false);
  const [floatingText, setFloatingText] = useState<string | null>(null);

  if (tree.isChopped) return null;

  const handleInteraction = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    if (selectedTool !== 'axe') {
      setFloatingText('Use Axe! 🪓');
      return;
    }
    if (energy < 5) {
      setFloatingText('No Energy! 🪫');
      return;
    }

    setShake(true);
    setTimeout(() => setShake(false), 500);
    chopTree(tree.id);
    setFloatingText('+5 🪵');
  };

  useEffect(() => {
    if (floatingText) {
      const timer = setTimeout(() => setFloatingText(null), 1500);
      return () => clearTimeout(timer);
    }
  }, [floatingText]);

  return (
    <group position={tree.position} onClick={handleInteraction}>
      <group position={[0, shake ? 0.2 : 0, 0]} rotation={[shake ? 0.1 : 0, 0, 0]}>
        <mesh castShadow position={[0, 1.5, 0]}>
          <cylinderGeometry args={[0.3, 0.4, 3]} />
          <meshStandardMaterial color="#5d4037" />
        </mesh>
        <mesh castShadow position={[0, 3.5, 0]}>
          <sphereGeometry args={[2, 16, 16]} />
          <meshStandardMaterial color="#2e7d32" />
        </mesh>
      </group>
      {floatingText && (
        <Html position={[0, 5, 0]} center>
          <div className="bg-black/60 text-white px-3 py-1 rounded-full text-sm font-black whitespace-nowrap animate-bounce backdrop-blur-sm pointer-events-none">
            {floatingText}
          </div>
        </Html>
      )}
    </group>
  );
}
