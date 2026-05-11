import React, { useState, useEffect } from 'react';
import { Text, Html, Float } from '@react-three/drei';
import { useGameStore, BUILDINGS } from '../../../store/useGameStore';
import { ThreeEvent } from '@react-three/fiber';

interface BuildingProps {
  b: any;
}

export function Building({ b }: BuildingProps) {
  const { startProduction, collectProduction, selectedTool } = useGameStore();
  const [floatingText, setFloatingText] = useState<string | null>(null);
  
  const config = BUILDINGS[b.type as keyof typeof BUILDINGS];
  const color = b.type === 'house' ? '#e57373' : b.type === 'barn' ? '#8d6e63' : b.type === 'silo' ? '#78909c' : b.type === 'kitchen' ? '#ffd54f' : '#81c784';
  const height = b.type === 'silo' ? 6 : b.type === 'barn' ? 4 : 3;
  const width = b.type === 'barn' ? 5 : 3;

  const handleInteraction = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    
    if (b.production?.isReady) {
      collectProduction(b.id);
      setFloatingText(`+1 ${b.production.itemId === 'rice_cake' ? '🍘' : '🍿'}`);
    } else if (!b.production && b.type === 'kitchen') {
      // Simple logic: if click with hand, start rice cake, if something else, start popcorn
      // In a real app, this would open a production menu.
      const itemToMake = selectedTool === 'hand' ? 'rice_cake' : 'popcorn';
      startProduction(b.id, itemToMake);
      setFloatingText(`Making ${itemToMake === 'rice_cake' ? '🍘' : '🍿'}...`);
    }
  };

  useEffect(() => {
    if (floatingText) {
      const timer = setTimeout(() => setFloatingText(null), 1500);
      return () => clearTimeout(timer);
    }
  }, [floatingText]);

  return (
    <group position={b.position} onClick={handleInteraction}>
      <mesh position={[0, height/2, 0]} castShadow>
        <boxGeometry args={[width, height, width]} />
        <meshStandardMaterial color={color} />
      </mesh>
      <mesh position={[0, height + 1, 0]} rotation={[0, Math.PI / 4, 0]} castShadow>
        <coneGeometry args={[width * 0.8, 2, 4]} />
        <meshStandardMaterial color="#3e2723" />
      </mesh>
      <Text position={[0, height + 3, 0]} fontSize={0.6} color="white" outlineWidth={0.05} outlineColor="black">
        {config?.name.toUpperCase() || 'BUILDING'}
      </Text>

      {/* Production Visuals */}
      {b.production && !b.production.isReady && (
        <Html position={[0, height + 4, 0]} center>
          <div className="flex flex-col items-center gap-1">
            <div className="text-xl animate-pulse">
              {b.production.itemId === 'rice_cake' ? '🍘' : '🍿'}
            </div>
            <div className="w-16 h-2 bg-black/40 rounded-full overflow-hidden border border-white/20">
              <div className="h-full bg-yellow-400 animate-[progress_20s_linear_infinite]" style={{ width: '100%' }} />
            </div>
          </div>
        </Html>
      )}

      {b.production?.isReady && (
        <Float speed={3} rotationIntensity={0.5} floatIntensity={1}>
          <Html position={[0, height + 4, 0]} center>
            <div className="w-12 h-12 bg-white rounded-full shadow-2xl flex items-center justify-center text-2xl border-4 border-yellow-400 animate-bounce cursor-pointer">
              {b.production.itemId === 'rice_cake' ? '🍘' : '🍿'}
            </div>
          </Html>
        </Float>
      )}

      {floatingText && (
        <Html position={[0, height + 5, 0]} center>
          <div className="bg-black/60 text-white px-3 py-1 rounded-full text-sm font-black whitespace-nowrap animate-bounce backdrop-blur-sm pointer-events-none">
            {floatingText}
          </div>
        </Html>
      )}
    </group>
  );
}
