import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.js';
import { createElement } from 'react';

createRoot(document.getElementById('root')).render(
	createElement(StrictMode, null, createElement(App, null)),
);
