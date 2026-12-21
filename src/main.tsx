import React from 'react';
import ReactDOM from 'react-dom/client';
import { HashRouter } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import App from './App';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import { WishlistProvider } from './context/WishlistContext';
import './index.css';
ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode><HashRouter><MotionConfig reducedMotion="user"><AuthProvider><WishlistProvider><CartProvider><App /></CartProvider></WishlistProvider></AuthProvider></MotionConfig></HashRouter></React.StrictMode>
);
