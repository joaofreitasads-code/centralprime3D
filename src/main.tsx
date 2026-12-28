import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

// Dificulta salvar vídeos e imagens pelo menu do botão direito ou arrastando.
// (Barreira simples: não impede quem sabe usar as ferramentas do navegador.)
document.addEventListener('contextmenu', (e) => {
  const t = e.target as HTMLElement | null;
  if (t && (t.tagName === 'VIDEO' || t.tagName === 'IMG')) e.preventDefault();
});
document.addEventListener('dragstart', (e) => {
  const t = e.target as HTMLElement | null;
  if (t && t.tagName === 'IMG') e.preventDefault();
});

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
