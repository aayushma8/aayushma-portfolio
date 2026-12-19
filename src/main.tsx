import './style.css';
import App from './App';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import Lenis from 'lenis';

// smooth scroll
const lenis = new Lenis({
  duration: 0.8,
});
function raf(time: number) {
  lenis.raf(time);
  requestAnimationFrame(raf);
}

createRoot(document.getElementById('app')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

export { raf, lenis };
