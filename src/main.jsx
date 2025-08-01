import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './App.css'; // Important for Tailwind
import { Provider } from 'react-redux';
import { store } from './redux/store';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <Provider store={store}>
    <App />
  </Provider>
);
