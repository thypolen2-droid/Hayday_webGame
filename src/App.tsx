import React, { useState, useEffect } from 'react';
import Scene from './components/game/Scene';
import UI from './components/game/UI';
import SplashScreen from './components/SplashScreen';
import { Canvas } from '@react-three/fiber';

const App: React.FC = () => {
  const [loading, setLoading] = useState(true);

  if (loading) {
    return <SplashScreen onComplete={() => setLoading(false)} />;
  }

  return (
    <div className="w-full h-screen bg-[#7cb342] overflow-hidden">
      <Canvas shadows>
        <Scene />
      </Canvas>
      <UI />
    </div>
  );
};

export default App;
