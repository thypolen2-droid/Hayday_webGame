import { create } from 'zustand';

export interface Crop {
  id: string;
  name: string;
  icon: string;
  growTime: number; // in seconds
  buyPrice: number;
  sellPrice: number;
  xpReward: number;
  minLevel: number;
  color: string;
}

export const CROPS: Record<string, Crop> = {
  rice: { id: 'rice', name: 'Rice', icon: '🌾', growTime: 8, buyPrice: 2, sellPrice: 4, xpReward: 2, minLevel: 1, color: '#d8cf35' },
  corn: { id: 'corn', name: 'Corn', icon: '🌽', growTime: 14, buyPrice: 5, sellPrice: 8, xpReward: 4, minLevel: 2, color: '#5ebc35' },
  lotus: { id: 'lotus', name: 'Lotus', icon: '🪷', growTime: 20, buyPrice: 10, sellPrice: 13, xpReward: 6, minLevel: 3, color: '#d56fc4' },
  pumpkin: { id: 'pumpkin', name: 'Pumpkin', icon: '🎃', growTime: 28, buyPrice: 18, sellPrice: 22, xpReward: 9, minLevel: 4, color: '#e48028' },
};

export interface BuildingDef {
  type: string;
  name: string;
  price: number;
  icon: string;
  minLevel: number;
}

export const BUILDINGS: Record<string, BuildingDef> = {
  house: { type: 'house', name: 'Farm House', price: 0, icon: '🏠', minLevel: 1 },
  barn: { type: 'barn', name: 'Barn', price: 150, icon: '🛖', minLevel: 3 },
  silo: { type: 'silo', name: 'Silo', price: 100, icon: '🗼', minLevel: 2 },
  chicken_pen: { type: 'chicken_pen', name: 'Chicken Pen', price: 50, icon: '🐣', minLevel: 1 },
  cow_pen: { type: 'cow_pen', name: 'Cow Pen', price: 200, icon: '🐄', minLevel: 4 },
  kitchen: { type: 'kitchen', name: 'Farm Kitchen', price: 300, icon: '🍳', minLevel: 5 },
};

export interface FieldState {
  id: number;
  r: number;
  c: number;
  cropId: string | null;
  plantedAt: number;
  readyAt: number;
  isUnlocked: boolean;
}

export interface Order {
  id: number;
  customer: string;
  item: string;
  qty: number;
  coins: number;
  xp: number;
}

export interface Tree {
  id: string;
  position: [number, number, number];
  isChopped: boolean;
  regrowsAt: number;
}

export interface Animal {
  id: string;
  type: 'chicken' | 'cow';
  penId: string;
  lastFedAt: number;
  isReady: boolean;
  readyAt: number;
}

export interface Building {
  id: string;
  type: string;
  position: [number, number, number];
  production?: {
    itemId: string;
    startTime: number;
    readyAt: number;
    isReady: boolean;
  } | null;
}

interface GameState {
  level: number;
  xp: number;
  coins: number;
  gems: number;
  energy: number;
  harvestedRice: number;
  unlockedFieldsCount: number;
  inventory: Record<string, number>;
  fields: FieldState[];
  orders: Order[];
  trees: Tree[];
  animals: Animal[];
  buildings: Building[];
  activeModal: 'shop' | 'inventory' | 'market' | null;
  selectedTool: 'hand' | 'axe' | 'sickle' | 'basket' | null;
  isPlacing: string | null;
  
  // Actions
  setModal: (modal: 'shop' | 'inventory' | 'market' | null) => void;
  setTool: (tool: 'hand' | 'axe' | 'sickle' | 'basket' | null) => void;
  setPlacing: (type: string | null) => void;
  plant: (fieldId: number, cropId: string) => void;
  harvest: (fieldId: number) => void;
  chopTree: (treeId: string) => void;
  feedAnimal: (animalId: string) => void;
  collectProduct: (animalId: string) => void;
  placeBuilding: (type: string, position: [number, number, number]) => void;
  completeOrder: (orderId: number) => void;
  unlockField: (fieldId: number) => void;
  addEnergy: (amount: number) => void;
  buyItem: (itemId: string, type: 'crop' | 'building') => void;
  sellItem: (cropId: string, qty: number) => void;
  startProduction: (buildingId: string, itemId: string) => void;
  collectProduction: (buildingId: string) => void;
  tick: () => void;
}

const LEVELS = [0, 20, 55, 105, 175, 260, 400, 600, 900, 1300];
const ROWS = 6;
const COLS = 8;

export const useGameStore = create<GameState>((set, get) => ({
  level: 1,
  xp: 0,
  coins: 500, // Starting with more coins for testing
  gems: 10,
  energy: 50,
  harvestedRice: 0,
  unlockedFieldsCount: 12,
  inventory: { rice: 10, corn: 10, lotus: 0, pumpkin: 0, wood: 5, eggs: 0, milk: 0, rice_cake: 0, popcorn: 0 },
  fields: Array.from({ length: ROWS * COLS }, (_, i) => ({
    id: i,
    r: Math.floor(i / COLS),
    c: i % COLS,
    cropId: null,
    plantedAt: 0,
    readyAt: 0,
    isUnlocked: i < 12,
  })),
  trees: [
    { id: 't1', position: [-15, 0, -5], isChopped: false, regrowsAt: 0 },
    { id: 't2', position: [-12, 0, -15], isChopped: false, regrowsAt: 0 },
    { id: 't3', position: [-18, 0, -10], isChopped: false, regrowsAt: 0 },
    { id: 't4', position: [-22, 0, 0], isChopped: false, regrowsAt: 0 },
  ],
  animals: [
    { id: 'a1', type: 'chicken', penId: 'pen1', lastFedAt: 0, isReady: false, readyAt: 0 },
    { id: 'a2', type: 'chicken', penId: 'pen1', lastFedAt: 0, isReady: false, readyAt: 0 },
    { id: 'a3', type: 'chicken', penId: 'pen1', lastFedAt: 0, isReady: false, readyAt: 0 },
    { id: 'a4', type: 'cow', penId: 'pen1', lastFedAt: 0, isReady: false, readyAt: 0 },
    { id: 'a5', type: 'cow', penId: 'pen1', lastFedAt: 0, isReady: false, readyAt: 0 },
  ],
  buildings: [
    { id: 'b1', type: 'house', position: [0, 0, -10] },
  ],
  orders: [
    { id: 1, customer: 'Sophea', item: 'rice', qty: 5, coins: 45, xp: 15 },
    { id: 2, customer: 'Dara', item: 'corn', qty: 3, coins: 35, xp: 10 },
  ],
  activeModal: null,
  selectedTool: 'hand',
  isPlacing: null,

  setModal: (modal) => set({ activeModal: modal }),
  setTool: (tool) => set({ selectedTool: tool, isPlacing: null }),
  setPlacing: (type) => set({ isPlacing: type, selectedTool: null }),
  buyItem: (itemId, type) => {
    const { coins, level } = get();
    if (type === 'crop') {
      const crop = CROPS[itemId];
      if (!crop || coins < crop.buyPrice || level < crop.minLevel) return;
      set(state => ({
        coins: state.coins - crop.buyPrice,
        inventory: { ...state.inventory, [itemId]: (state.inventory[itemId] || 0) + 1 }
      }));
    } else if (type === 'building') {
      const def = BUILDINGS[itemId];
      if (!def || coins < def.price || level < def.minLevel) return;
      // For buildings, we set it to 'placing' mode
      set({ isPlacing: itemId, activeModal: null });
    }
  },


  plant: (fieldId, cropId) => {
    const { energy, level, fields, inventory } = get();
    const crop = CROPS[cropId];
    if (energy <= 0 || level < crop.minLevel || (inventory[cropId] || 0) < 1) return;

    set((state) => ({
      energy: Math.max(0, state.energy - 0.5),
      inventory: { ...state.inventory, [cropId]: state.inventory[cropId] - 1 },
      fields: state.fields.map((f) =>
        f.id === fieldId
          ? {
              ...f,
              cropId,
              plantedAt: Date.now(),
              readyAt: Date.now() + crop.growTime * 1000,
            }
          : f
      ),
    }));
  },

  harvest: (fieldId) => {
    const { fields, energy } = get();
    const field = fields.find((f) => f.id === fieldId);
    if (!field || !field.cropId || Date.now() < field.readyAt || energy <= 0) return;

    const crop = CROPS[field.cropId];
    set((state) => {
      const newXp = state.xp + crop.xpReward;
      let newLevel = state.level;
      if (newLevel < LEVELS.length && newXp >= LEVELS[newLevel]) {
        newLevel++;
      }

      return {
        xp: newXp,
        level: newLevel,
        inventory: {
          ...state.inventory,
          [field.cropId as string]: (state.inventory[field.cropId as string] || 0) + 2, // Harvest gives 2
        },
        harvestedRice: field.cropId === 'rice' ? state.harvestedRice + 1 : state.harvestedRice,
        fields: state.fields.map((f) =>
          f.id === fieldId ? { ...f, cropId: null, plantedAt: 0, readyAt: 0 } : f
        ),
        energy: Math.max(0, state.energy - 1),
      };
    });
  },

  chopTree: (treeId) => {
    const { trees, energy } = get();
    const tree = trees.find(t => t.id === treeId);
    if (!tree || tree.isChopped || energy < 5) return;

    set(state => ({
      energy: state.energy - 5,
      xp: state.xp + 10,
      inventory: { ...state.inventory, wood: (state.inventory.wood || 0) + 5 },
      trees: state.trees.map(t => t.id === treeId ? { ...t, isChopped: true, regrowsAt: Date.now() + 30000 } : t)
    }));
  },

  feedAnimal: (animalId) => {
    const { animals, inventory, energy } = get();
    const animal = animals.find(a => a.id === animalId);
    if (!animal || animal.isReady || animal.readyAt > 0 || inventory.corn < 1 || energy < 2) return;

    set(state => ({
      energy: state.energy - 2,
      inventory: { ...state.inventory, corn: state.inventory.corn - 1 },
      animals: state.animals.map(a => a.id === animalId ? { 
        ...a, 
        lastFedAt: Date.now(), 
        readyAt: Date.now() + (a.type === 'chicken' ? 15000 : 30000) 
      } : a)
    }));
  },

  collectProduct: (animalId) => {
    const { animals, energy } = get();
    const animal = animals.find(a => a.id === animalId);
    if (!animal || !animal.isReady || energy < 1) return;

    const product = animal.type === 'chicken' ? 'eggs' : 'milk';
    set(state => ({
      energy: state.energy - 1,
      xp: state.xp + (animal.type === 'chicken' ? 5 : 12),
      inventory: { ...state.inventory, [product]: (state.inventory[product] || 0) + 1 },
      animals: state.animals.map(a => a.id === animalId ? { ...a, isReady: false, readyAt: 0, lastFedAt: 0 } : a)
    }));
  },

  placeBuilding: (type, position) => {
    const { coins, level } = get();
    const def = BUILDINGS[type];
    if (!def || coins < def.price || level < def.minLevel) return;

    set(state => ({
      coins: state.coins - def.price,
      buildings: [...state.buildings, { id: `b${Date.now()}`, type, position, production: null }],
      isPlacing: null
    }));
  },

  startProduction: (buildingId, itemId) => {
    const { buildings, inventory, energy } = get();
    const building = buildings.find(b => b.id === buildingId);
    if (!building || building.production || energy < 3) return;

    // Production recipes
    const recipes: Record<string, { ingredients: Record<string, number>, time: number }> = {
      rice_cake: { ingredients: { rice: 3 }, time: 20 },
      popcorn: { ingredients: { corn: 2 }, time: 15 },
    };

    const recipe = recipes[itemId];
    if (!recipe) return;

    // Check ingredients
    for (const [ing, qty] of Object.entries(recipe.ingredients)) {
      if ((inventory[ing] || 0) < qty) return;
    }

    set(state => {
      const newInventory = { ...state.inventory };
      for (const [ing, qty] of Object.entries(recipe.ingredients)) {
        newInventory[ing] -= qty;
      }

      return {
        energy: state.energy - 3,
        inventory: newInventory,
        buildings: state.buildings.map(b => b.id === buildingId ? {
          ...b,
          production: {
            itemId,
            startTime: Date.now(),
            readyAt: Date.now() + recipe.time * 1000,
            isReady: false
          }
        } : b)
      };
    });
  },

  collectProduction: (buildingId) => {
    const { buildings, energy } = get();
    const building = buildings.find(b => b.id === buildingId);
    if (!building || !building.production?.isReady || energy < 1) return;

    const itemId = building.production.itemId;
    set(state => ({
      energy: state.energy - 1,
      xp: state.xp + 20,
      inventory: { ...state.inventory, [itemId]: (state.inventory[itemId] || 0) + 1 },
      buildings: state.buildings.map(b => b.id === buildingId ? { ...b, production: null } : b)
    }));
  },

  completeOrder: (orderId) => {
    const { orders, inventory } = get();
    const order = orders.find((o) => o.id === orderId);
    if (!order || (inventory[order.item] || 0) < order.qty) return;

    set((state) => ({
      coins: state.coins + order.coins,
      xp: state.xp + order.xp,
      inventory: {
        ...state.inventory,
        [order.item]: state.inventory[order.item] - order.qty,
      },
      orders: state.orders.filter((o) => o.id !== orderId),
    }));
    
    setTimeout(() => {
      const keys = Object.keys(CROPS);
      const randomCrop = keys[Math.floor(Math.random() * keys.length)];
      const newOrder: Order = {
        id: Date.now(),
        customer: ['Srey Mom', 'Vannak', 'Borith', 'Sophea', 'Dara'][Math.floor(Math.random() * 5)],
        item: randomCrop,
        qty: Math.floor(Math.random() * 5) + 2,
        coins: Math.floor(Math.random() * 40) + 30,
        xp: Math.floor(Math.random() * 15) + 10,
      };
      set((state) => ({ orders: [...state.orders, newOrder] }));
    }, 3000);
  },

  unlockField: (fieldId) => {
    const { coins, unlockedFieldsCount } = get();
    const cost = 65 + unlockedFieldsCount * 12;
    if (coins < cost) return;

    set((state) => ({
      coins: state.coins - cost,
      unlockedFieldsCount: state.unlockedFieldsCount + 1,
      fields: state.fields.map((f) => (f.id === fieldId ? { ...f, isUnlocked: true } : f)),
    }));
  },

  addEnergy: (amount) => set((state) => ({ energy: Math.min(100, state.energy + amount) })),

  sellItem: (cropId, qty) => {
    const { inventory } = get();
    if ((inventory[cropId] || 0) < qty) return;
    
    // Calculate price: Crops have sellPrice, products have fallback
    const price = CROPS[cropId as keyof typeof CROPS]?.sellPrice || 
                  (cropId === 'eggs' ? 12 : cropId === 'milk' ? 28 : cropId === 'wood' ? 8 : 5);
    
    set((state) => ({
      coins: state.coins + price * qty,
      inventory: { ...state.inventory, [cropId]: state.inventory[cropId] - qty },
    }));
  },

  tick: () => {
    const now = Date.now();
    set((state) => ({
      energy: Math.min(100, state.energy + 0.005), // Slower regen
      trees: state.trees.map(t => t.isChopped && now >= t.regrowsAt ? { ...t, isChopped: false, regrowsAt: 0 } : t),
      animals: state.animals.map(a => !a.isReady && a.readyAt > 0 && now >= a.readyAt ? { ...a, isReady: true, readyAt: 0 } : a),
      buildings: state.buildings.map(b => 
        b.production && !b.production.isReady && now >= b.production.readyAt 
          ? { ...b, production: { ...b.production, isReady: true } } 
          : b
      )
    }));
  },
}));
