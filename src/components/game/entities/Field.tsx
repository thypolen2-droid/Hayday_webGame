import React, { useState, useEffect } from 'react';
import { ThreeEvent } from '@react-three/fiber';
import { Float, Text, Html } from '@react-three/drei';
import { useGameStore, CROPS } from '../../../store/useGameStore';

interface FieldProps {
  field: any;
}

export function Field({ field }: FieldProps) {
  const { selectedTool, plant, harvest, inventory } = useGameStore();
  const [floatingText, setFloatingText] = useState<string | null>(null);

  const isPlanted = !!field.cropId;
  const isReady = isPlanted && Date.now() >= field.readyAt;
  const crop = isPlanted ? CROPS[field.cropId] : null;
  const progress = isPlanted ? Math.min(1, (Date.now() - (field.readyAt - crop!.growTime * 1000)) / (crop!.growTime * 1000)) : 0;

  const handleInteraction = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    if (!field.isUnlocked) return;

    if (isReady && selectedTool === 'sickle') {
      harvest(field.id);
      setFloatingText(`+2 ${crop?.icon}`);
    } else if (!isPlanted && (selectedTool === 'hand' || selectedTool === 'sickle')) {
      // Find first available seed
      const seedId = Object.keys(CROPS).find(id => (inventory[id] || 0) > 0);
      if (seedId) {
        plant(field.id, seedId as any);
        setFloatingText(`-1 ${CROPS[seedId as keyof typeof CROPS].icon}`);
      } else {
        setFloatingText('No Seeds! 📦');
      }
    } else if (isReady && selectedTool !== 'sickle') {
      setFloatingText('Use Sickle! 🌾');
    }
  };

  useEffect(() => {
    if (floatingText) {
      const timer = setTimeout(() => setFloatingText(null), 1500);
      return () => clearTimeout(timer);
    }
  }, [floatingText]);

  return (
    <group position={[field.c * 2.8 - 8, 0, field.r * 2.8 + 2]} onClick={handleInteraction}>
      <mesh receiveShadow rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[2.5, 2.5]} />
        <meshStandardMaterial color={field.isUnlocked ? (isPlanted ? "#3e2723" : "#6d4c41") : "#37474f"} roughness={1} />
      </mesh>
      
      {isPlanted && (
        <group position={[0, 0.1, 0]} scale={[1, isReady ? 1 : 0.2 + progress * 0.8, 1]}>
          <mesh castShadow position={[0, 0.5, 0]}>
            <cylinderGeometry args={[0.05, 0.1, 1]} />
            <meshStandardMaterial color={isReady ? "#ffd54f" : "#81c784"} />
          </mesh>
          {isReady && (
            <Float speed={3} rotationIntensity={0.2} floatIntensity={0.5}>
               <Text position={[0, 1.2, 0]} fontSize={0.6} color="white">{crop?.icon}</Text>
            </Float>
          )}
        </group>
      )}

      {floatingText && (
        <Html position={[0, 2, 0]} center>
          <div className="bg-black/60 text-white px-3 py-1 rounded-full text-sm font-black whitespace-nowrap animate-bounce backdrop-blur-sm pointer-events-none">
            {floatingText}
          </div>
        </Html>
      )}
    </group>
  );
}
