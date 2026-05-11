import React from 'react';
import { useGameStore, CROPS, BUILDINGS } from '../../store/useGameStore';

export default function UI() {
  const { 
    coins, xp, level, energy, inventory, activeModal, setModal, 
    orders, completeOrder, selectedTool, setTool, buyItem, sellItem 
  } = useGameStore();

  const nextLevelXp = 100 * Math.pow(2, level - 1);
  const xpProgress = (xp / nextLevelXp) * 100;

  return (
    <div className="fixed inset-0 pointer-events-none select-none font-sans">
      {/* Top Bar */}
      <div className="absolute top-4 left-4 right-4 flex justify-between items-start pointer-events-auto">
        <div className="flex gap-4">
          {/* Level & XP */}
          <div className="bg-white/90 backdrop-blur-md p-3 rounded-2xl shadow-xl border-2 border-amber-200 flex items-center gap-4">
            <div className="w-12 h-12 bg-amber-500 rounded-full flex items-center justify-center text-white font-bold text-xl shadow-inner border-2 border-amber-600">
              {level}
            </div>
            <div className="flex flex-col">
              <span className="text-amber-900 font-bold text-sm uppercase tracking-wider">Level</span>
              <div className="w-32 h-3 bg-amber-100 rounded-full overflow-hidden border border-amber-200">
                <div 
                  className="h-full bg-gradient-to-r from-amber-400 to-amber-500 transition-all duration-500"
                  style={{ width: `${xpProgress}%` }}
                />
              </div>
            </div>
          </div>

          {/* Energy */}
          <div className="bg-white/90 backdrop-blur-md p-3 rounded-2xl shadow-xl border-2 border-blue-200 flex items-center gap-4">
            <div className="w-10 h-10 bg-blue-500 rounded-xl flex items-center justify-center text-white text-xl">⚡</div>
            <div className="flex flex-col">
              <span className="text-blue-900 font-bold text-sm">Energy</span>
              <span className="text-blue-600 font-black">{Math.floor(energy)}/50</span>
            </div>
          </div>
        </div>

        {/* Currency */}
        <div className="bg-white/90 backdrop-blur-md p-3 rounded-2xl shadow-xl border-2 border-yellow-200 flex items-center gap-4">
          <div className="flex flex-col items-end">
            <span className="text-yellow-900 font-bold text-sm uppercase tracking-wider">Coins</span>
            <span className="text-yellow-600 font-black text-2xl tabular-nums">{coins}</span>
          </div>
          <div className="w-10 h-10 bg-yellow-400 rounded-full flex items-center justify-center text-white text-2xl shadow-inner border-2 border-yellow-500">
            🪙
          </div>
        </div>
      </div>

      {/* Bottom Tools */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 pointer-events-auto">
        <div className="bg-white/90 backdrop-blur-xl p-2 rounded-3xl shadow-2xl border-4 border-white flex gap-2">
          {[
            { id: 'hand', icon: '🖐️', label: 'Hand' },
            { id: 'axe', icon: '🪓', label: 'Axe' },
            { id: 'sickle', icon: '🌾', label: 'Sickle' },
            { id: 'basket', icon: '🧺', label: 'Basket' }
          ].map(tool => (
            <button
              key={tool.id}
              onClick={() => setTool(tool.id as any)}
              className={`
                w-16 h-16 rounded-2xl flex flex-col items-center justify-center transition-all duration-200
                ${selectedTool === tool.id 
                  ? 'bg-amber-500 text-white scale-110 shadow-lg -translate-y-2' 
                  : 'bg-amber-50 text-amber-900 hover:bg-amber-100'}
              `}
            >
              <span className="text-2xl">{tool.icon}</span>
              <span className="text-[10px] font-bold uppercase">{tool.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Sidebar Actions */}
      <div className="absolute right-4 top-32 flex flex-col gap-4 pointer-events-auto">
        <ActionButton icon="🛒" label="Shop" onClick={() => setModal('shop')} color="bg-emerald-500" />
        <ActionButton icon="📦" label="Storage" onClick={() => setModal('inventory')} color="bg-indigo-500" />
        <ActionButton icon="📋" label="Orders" onClick={() => setModal('market')} color="bg-rose-500" />
      </div>

      {/* Modals */}
      {activeModal === 'shop' && (
        <Modal title="Village Shop" onClose={() => setModal(null)}>
          <div className="flex flex-col gap-6">
            <div>
              <h3 className="text-amber-900 font-black mb-3 uppercase text-sm tracking-widest">Seeds & Crops</h3>
              <div className="grid grid-cols-2 gap-4">
                {Object.entries(CROPS).map(([id, crop]) => (
                  <div 
                    key={id} 
                    onClick={() => buyItem(id, 'crop')}
                    className={`
                      bg-amber-50 p-4 rounded-2xl border-2 border-amber-100 flex flex-col items-center gap-2 
                      transition-all group cursor-pointer active:scale-95
                      ${level < crop.minLevel ? 'opacity-50 grayscale cursor-not-allowed' : 'hover:border-amber-400 hover:shadow-lg'}
                    `}
                  >
                    <span className="text-4xl group-hover:scale-110 transition-transform">{crop.icon}</span>
                    <div className="text-center">
                      <div className="font-bold text-amber-900">{crop.name}</div>
                      <div className="text-xs text-amber-600">Min Level: {crop.minLevel}</div>
                    </div>
                    <div className="flex items-center gap-1 bg-amber-200 px-3 py-1 rounded-full text-sm font-bold text-amber-900">
                      🪙 {crop.buyPrice}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-amber-900 font-black mb-3 uppercase text-sm tracking-widest">Buildings</h3>
              <div className="grid grid-cols-2 gap-4">
                {Object.entries(BUILDINGS).map(([id, b]) => (
                  <div 
                    key={id} 
                    onClick={() => buyItem(id, 'building')}
                    className={`
                      bg-amber-50 p-4 rounded-2xl border-2 border-amber-100 flex flex-col items-center gap-2 
                      transition-all group cursor-pointer active:scale-95
                      ${level < b.minLevel ? 'opacity-50 grayscale cursor-not-allowed' : 'hover:border-amber-400 hover:shadow-lg'}
                    `}
                  >
                    <span className="text-4xl group-hover:scale-110 transition-transform">{b.icon}</span>
                    <div className="text-center">
                      <div className="font-bold text-amber-900">{b.name}</div>
                      <div className="text-xs text-amber-600">Min Level: {b.minLevel}</div>
                    </div>
                    <div className="flex items-center gap-1 bg-amber-200 px-3 py-1 rounded-full text-sm font-bold text-amber-900">
                      🪙 {b.price}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Modal>
      )}

      {activeModal === 'inventory' && (
        <Modal title="Barn Storage" onClose={() => setModal(null)}>
          <div className="grid grid-cols-3 gap-3">
            {Object.entries(inventory).map(([id, qty]) => (
              <div key={id} className="bg-slate-50 p-3 rounded-xl border border-slate-200 flex flex-col items-center gap-1 group relative">
                <span className="text-2xl">
                  {id === 'wood' ? '🪵' : 
                   id === 'eggs' ? '🥚' : 
                   id === 'milk' ? '🥛' : 
                   id === 'rice_cake' ? '🍘' : 
                   id === 'popcorn' ? '🍿' : 
                   CROPS[id as keyof typeof CROPS]?.icon || '📦'}
                </span>
                <span className="font-bold text-slate-700 capitalize text-xs truncate w-full text-center">{id}</span>
                <span className="bg-slate-200 px-2 rounded text-[10px] font-black">x{qty}</span>
                {qty > 0 && (
                  <button 
                    onClick={() => sellItem(id, 1)}
                    className="absolute -top-1 -right-1 bg-red-500 text-white w-6 h-6 rounded-full text-[10px] font-bold opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center shadow-lg"
                  >
                    Sell
                  </button>
                )}
              </div>
            ))}
          </div>
        </Modal>
      )}

      {activeModal === 'market' && (
        <Modal title="Orders" onClose={() => setModal(null)}>
          <div className="flex flex-col gap-4">
            {orders.map(order => (
              <div key={order.id} className="bg-white p-4 rounded-2xl border-2 border-slate-100 shadow-sm flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center text-2xl">👤</div>
                  <div>
                    <div className="font-bold text-slate-900">{order.customer}</div>
                    <div className="text-sm text-slate-500">Wants {order.qty}x {order.item}</div>
                  </div>
                </div>
                <div className="flex flex-col items-end gap-2">
                  <div className="flex gap-2">
                    <span className="bg-yellow-100 text-yellow-700 px-2 py-1 rounded-lg text-xs font-bold">🪙 {order.coins}</span>
                    <span className="bg-blue-100 text-blue-700 px-2 py-1 rounded-lg text-xs font-bold">⭐ {order.xp}</span>
                  </div>
                  <button 
                    disabled={inventory[order.item] < order.qty}
                    onClick={() => completeOrder(order.id)}
                    className="bg-emerald-500 text-white px-4 py-2 rounded-xl text-sm font-bold disabled:opacity-50 disabled:grayscale hover:bg-emerald-600 transition-colors"
                  >
                    Deliver
                  </button>
                </div>
              </div>
            ))}
          </div>
        </Modal>
      )}
    </div>
  );
}

function ActionButton({ icon, label, onClick, color }: { icon: string, label: string, onClick: () => void, color: string }) {
  return (
    <button 
      onClick={onClick}
      className={`${color} w-16 h-16 rounded-2xl shadow-lg border-b-4 border-black/20 flex flex-col items-center justify-center text-white group hover:-translate-y-1 transition-all active:translate-y-0 active:border-b-0`}
    >
      <span className="text-2xl group-hover:scale-110 transition-transform">{icon}</span>
      <span className="text-[10px] font-bold uppercase">{label}</span>
    </button>
  );
}

function Modal({ title, children, onClose }: { title: string, children: React.ReactNode, onClose: () => void }) {
  return (
    <div className="absolute inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4 pointer-events-auto">
      <div className="bg-white rounded-[2.5rem] shadow-2xl border-8 border-amber-100 w-full max-w-md overflow-hidden animate-in zoom-in duration-200">
        <div className="bg-amber-50 p-6 flex justify-between items-center border-b-4 border-amber-100">
          <h2 className="text-2xl font-black text-amber-900 uppercase tracking-tight">{title}</h2>
          <button onClick={onClose} className="w-10 h-10 bg-amber-200 rounded-full flex items-center justify-center text-amber-900 font-bold hover:bg-amber-300 transition-colors">✕</button>
        </div>
        <div className="p-6 max-h-[60vh] overflow-y-auto">
          {children}
        </div>
      </div>
    </div>
  );
}
