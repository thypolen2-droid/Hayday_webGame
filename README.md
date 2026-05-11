# 🌾 HayDay Web: Immersive 3D Farming Experience

A modern, high-performance 3D farming simulator built for the web. Experience the joy of farming with premium aesthetics, smooth animations, and engaging gameplay mechanics.

![HayDay Web Banner](https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&q=80&w=2000)

## ✨ Features

### 🚜 Farming & Agriculture
- **Dynamic Field System**: Multi-stage crop growth with visual progression.
- **Diverse Crops**: Grow Rice, Corn, Lotus, and Pumpkins, each with unique growth times and rewards.
- **Intuitive Tools**: Use the Sickle for harvesting, Hand for planting, and Axe for land clearing.

### 🐄 Animal Husbandry
- **Livestock Management**: Raise Chickens and Cows.
- **Feeding & Collection**: Feed your animals corn to produce Eggs and Milk.
- **Interactive Animations**: Animals wander around their pens with smooth, physics-based movements.

### 🍳 Production & Economy
- **Processing Buildings**: Convert raw ingredients into processed goods in the **Farm Kitchen**.
- **Recipes**: Craft items like **Rice Cakes** 🍘 and **Popcorn** 🍿.
- **Order Board**: Complete requests from local villagers to earn Coins and Experience (XP).
- **Global Market**: Buy seeds and buildings from the Shop, or sell your surplus in the Market.

### 🛠️ Land Expansion
- **Unlockable Plots**: Expand your farm by unlocking new land parcels as you level up.
- **Customizable Layout**: Place buildings and decorations anywhere on your farm grid.

## 🚀 Technology Stack

- **Frontend**: [React 19](https://react.dev/)
- **3D Engine**: [React Three Fiber](https://docs.pmnd.rs/react-three-fiber) & [Three.js](https://threejs.org/)
- **State Management**: [Zustand](https://github.com/pmndrs/zustand)
- **Styling**: [Vanilla CSS](https://developer.mozilla.org/en-US/docs/Web/CSS) with modern features
- **Icons**: [Lucide React](https://lucide.dev/)
- **Build Tool**: [Vite](https://vitejs.dev/)

## 🛠️ Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/thypolen2-droid/Hayday_webGame.git
   cd Hayday_webGame
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Build for production**
   ```bash
   npm run build
   ```

## 📂 Project Structure

```text
src/
├── components/
│   ├── game/
│   │   ├── entities/    # Modular 3D objects (Field, Tree, Animal, etc.)
│   │   ├── Scene.tsx    # Main 3D environment & lighting
│   │   └── UI.tsx       # HUD, Modals, and Overlay menus
│   └── SplashScreen.tsx # Loading experience
├── store/
│   └── useGameStore.ts  # Centralized game state & logic
├── App.tsx              # Main entry point
└── index.css            # Global styles and design tokens
```

## 🎨 Design Philosophy

HayDay Web prioritizes **Visual Excellence** and **User Engagement**:
- **Vibrant Palette**: Carefully curated HSL colors for a warm, welcoming farm feel.
- **Micro-interactions**: Subtle animations on hover, click, and state changes.
- **Responsive UI**: A "glassmorphism" inspired interface that works across desktop and mobile viewports.

---
Built with ❤️ by the HayDay Web Team.
