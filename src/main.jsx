
import React from 'react';
import ReactDOM from 'react-dom/client';
import SetupGuide from './App.jsx';

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/Crypto-Tax/sw.js');
  });
}

ReactDOM.createRoot(document.getElementById('root')).render(<SetupGuide />);
