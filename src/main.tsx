import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App'

// Debugging for White Screen
console.log("App is initializing...");

const container = document.getElementById('root');

if (!container) {
  console.error("Critical Error: Root container not found!");
} else {
  createRoot(container).render(
    <StrictMode>
      <App />
    </StrictMode>
  );
  console.log("App rendered successfully.");
}
