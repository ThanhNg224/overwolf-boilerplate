import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './globals.css';
import App from './App';
import { waitForOverwolf } from './utils/overwolf';

waitForOverwolf().then(() => {
  const root = document.getElementById('root');
  if (!root) throw new Error('Missing #root mount element.');
  createRoot(root).render(
    <StrictMode>
      <App />
    </StrictMode>,
  );
});
