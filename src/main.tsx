import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App';
import { applyPaletteToDocument } from './core/paint/palette';
import './styles/global.css';
import './core/paint/paint.css';

applyPaletteToDocument();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
