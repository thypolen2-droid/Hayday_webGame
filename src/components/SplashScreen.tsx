import React, { useState, useEffect } from 'react';

const SplashScreen: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  const [fade, setFade] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setFade(true);
      setTimeout(onComplete, 1000);
    }, 3000);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div className={`splash-screen ${fade ? 'fade-out' : ''}`}>
      <div className="splash-background" style={{ backgroundImage: `url('/hayday_splash_1778382783021.png')` }}></div>
      <div className="splash-overlay"></div>
      <div className="splash-content">
        <h1 className="splash-title">HAY DAY WEB</h1>
        <div className="loading-bar">
          <div className="loading-fill"></div>
        </div>
        <p className="splash-text">Loading your farm...</p>
      </div>
      <style>{`
        .splash-screen {
          position: fixed;
          inset: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 1000;
          transition: opacity 1s ease-in-out;
          overflow: hidden;
        }
        .splash-background {
          position: absolute;
          inset: 0;
          background-size: cover;
          background-position: center;
          filter: blur(5px) scale(1.1);
        }
        .splash-overlay {
          position: absolute;
          inset: 0;
          background: rgba(124, 179, 66, 0.4);
        }
        .fade-out {
          opacity: 0;
          pointer-events: none;
        }
        .splash-content {
          position: relative;
          text-align: center;
          color: white;
          z-index: 1;
        }
        .splash-title {
          font-size: 5rem;
          font-weight: 900;
          margin-bottom: 2rem;
          text-shadow: 0 10px 0 #558b2f, 0 15px 30px rgba(0,0,0,0.5);
          letter-spacing: -2px;
        }
        .loading-bar {
          width: 300px;
          height: 20px;
          background: rgba(0,0,0,0.3);
          border-radius: 10px;
          overflow: hidden;
          border: 4px solid white;
          margin: 0 auto 1rem;
        }
        .loading-fill {
          height: 100%;
          background: #ffd54f;
          width: 0%;
          animation: fill 3s forwards ease-in-out;
        }
        .splash-text {
          font-weight: 700;
          font-size: 1.2rem;
          text-shadow: 0 2px 4px rgba(0,0,0,0.5);
        }
        @keyframes fill {
          0% { width: 0%; }
          100% { width: 100%; }
        }
      `}</style>
    </div>
  );
};

export default SplashScreen;
