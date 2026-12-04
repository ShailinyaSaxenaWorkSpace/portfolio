import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

const container = document.getElementById('root');
const renderedRoute = document.documentElement.getAttribute('data-route');
const currentRoute = window.location.pathname.replace(/\/+$/, '') || '/';

if (container.hasChildNodes() && renderedRoute === currentRoute) {
  hydrateRoot(
    container,
    <StrictMode>
      <App />
    </StrictMode>
  );
} else {
  createRoot(container).render(
    <StrictMode>
      <App />
    </StrictMode>
  );
}
