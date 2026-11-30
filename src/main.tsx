import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import { LangProvider } from './i18n';
import '@fontsource/kaushan-script/400.css';
import '@fontsource/montserrat/800.css';
import '@fontsource/montserrat/900.css';
import '@fontsource/playfair-display/900.css';
import '@fontsource/playfair-display/400-italic.css';
import '@fontsource/barlow/500.css';
import '@fontsource/barlow/600.css';
import '@fontsource/barlow/700.css';
import './index.css';

// Discourage saving images: no right-click menu and no dragging on pictures.
// (Browsers can't fully prevent copying — screenshots still work — but this stops casual "Save image as".)
const onImage = (e: Event) => e.target instanceof Element && !!e.target.closest('img, picture, svg image');
document.addEventListener('contextmenu', e => { if (onImage(e)) e.preventDefault(); });
document.addEventListener('dragstart', e => { if (onImage(e)) e.preventDefault(); });

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <LangProvider>
      <App />
    </LangProvider>
  </StrictMode>
);
