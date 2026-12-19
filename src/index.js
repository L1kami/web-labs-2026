import React from 'react';
import { createRoot } from 'react-dom/client';
import { Provider } from 'react-redux';
import './styles/global.css';
import './components/ui/ui.css';
import App from './app/App';
import { createAppStore } from './store/store';

const store = createAppStore();

createRoot(document.getElementById('root')).render(
  <Provider store={store}>
    <App />
  </Provider>
);
