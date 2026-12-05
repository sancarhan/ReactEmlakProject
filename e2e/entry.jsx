import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from '../src/App.jsx';
import { AppProvider } from '../src/context/AppContext.jsx';
import { api } from '../src/api.js';

export function mount(el) {
  createRoot(el).render(<BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}><AppProvider><App /></AppProvider></BrowserRouter>);
}
export { api };
