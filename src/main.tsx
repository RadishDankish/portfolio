import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import { GameProvider } from './game/GameContext';
import { siteConfig } from './data/portfolio';
import './index.css';

// The browser tab title comes from `siteConfig.title` (src/data/portfolio.ts)
// so the site can be rebranded from one place.
document.title = siteConfig.title;

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <GameProvider>
      <App />
    </GameProvider>
  </StrictMode>,
);
