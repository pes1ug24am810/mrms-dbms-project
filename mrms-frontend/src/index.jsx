import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx'; // Imports your main router
import { CssBaseline } from '@mui/material'; // MUI's style normalizer

// This finds the 'root' div in your index.html
const root = ReactDOM.createRoot(document.getElementById('root'));

// This renders your app
root.render(
  <React.StrictMode>
    <CssBaseline />
    <App />
  </React.StrictMode>
);