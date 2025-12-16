import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { store } from './app/store';
import { Provider } from 'react-redux';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    {/* Provides the Redux store to the entire React application */}
    <Provider store={store}>
      <App />
    </Provider>
  </React.StrictMode>
);