import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

console.log('Main.tsx starting...');
const container = document.getElementById('root');
console.log('Root container:', container);

if (container) {
  try {
    const root = createRoot(container);
    console.log('Root created, rendering...');
    root.render(
      <StrictMode>
        <App />
      </StrictMode>,
    );
  } catch (error) {
    console.error('Error rendering React app:', error);
  }
} else {
  console.error('Could not find root element');
}
