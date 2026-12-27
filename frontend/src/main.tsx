import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@/styles/styles.css';
import '@/styles/features-v.css';
import '@/styles/mobile-polish.css';
import App from './App';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
