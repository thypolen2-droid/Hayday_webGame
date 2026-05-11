import React from 'react';
import { useGameStore, CROPS, BUILDINGS } from '../../store/useGameStore';

export const HUD = () => {
  const { 
    coins, 
    xp, 
    level, 
    energy, 
    inventory, 
    selectedTool, 
    setTool, 
    setPlacing,
    isPlacing,
    sellItem
  } = useGameStore();

  const xpToNext = level * 100;
  const xpPercent = (xp / xpToNext) * 100;

  return (
    <div className="hud-container">
      {/* Top Bar */}
      <div className="top-bar">
        <div className="stat-card coins">
          <span className="icon">💰</span>
          <span className="value">{Math.floor(coins)}</span>
        </div>
        <div className="stat-card level">
          <span className="icon">⭐</span>
          <div className="xp-container">
            <div className="xp-bar" style={{ width: `${xpPercent}%` }}></div>
            <span className="level-text">Lv. {level}</span>
          </div>
        </div>
        <div className="stat-card energy">
          <span className="icon">⚡</span>
          <span className="value">{Math.floor(energy)}</span>
        </div>
      </div>

      {/* Tools Sidebar */}
      <div className="tools-sidebar">
        {[
          { id: 'hand', icon: '🖐️' },
          { id: 'sickle', icon: '🌾' },
          { id: 'axe', icon: '🪓' },
          { id: 'basket', icon: '🧺' }
        ].map(tool => (
          <button 
            key={tool.id}
            className={`tool-btn ${selectedTool === tool.id ? 'active' : ''}`}
            onClick={() => setTool(tool.id as any)}
            title={tool.id.charAt(0).toUpperCase() + tool.id.slice(1)}
          >
            <span className="tool-icon">{tool.icon}</span>
          </button>
        ))}
      </div>

      {/* Building Shop */}
      <div className="shop-drawer">
        <h3>🏠 Building Shop</h3>
        <div className="shop-items">
          {Object.entries(BUILDINGS).map(([id, b]: [string, any]) => (
            <div key={id} className={`shop-item ${coins < b.price ? 'locked' : ''}`}>
              <span className="item-icon">{b.icon}</span>
              <div className="item-info">
                <span className="name">{b.name}</span>
                <span className="cost">{b.price} 💰</span>
              </div>
              <button 
                disabled={coins < b.price || isPlacing === id}
                onClick={() => setPlacing(id)}
                className="buy-btn"
              >
                {isPlacing === id ? 'Placing...' : 'Buy'}
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Inventory & Selling */}
      <div className="inventory-drawer">
        <h3>📦 Silo & Barn</h3>
        <div className="inventory-grid">
          {Object.entries(inventory).map(([id, count]) => {
            const crop = CROPS[id];
            const icon = crop ? crop.icon : (id === 'wood' ? '🪵' : id === 'eggs' ? '🥚' : id === 'milk' ? '🥛' : '📦');
            return count > 0 && (
              <div key={id} className="inv-slot" onClick={() => sellItem(id, 1)}>
                <span className="icon">{icon}</span>
                <span className="count">{count}</span>
                <div className="sell-overlay">SELL</div>
              </div>
            );
          })}
        </div>
        <p className="hint">Click item to sell for coins</p>
      </div>
    </div>
  );
};
