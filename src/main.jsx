import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import { SettingsProvider } from './lib/settings';
import '@fontsource/dancing-script'; import '@fontsource/homemade-apple'; import '@fontsource/cinzel-decorative'; import '@fontsource/gochi-hand'; import '@fontsource/great-vibes';
import '@fontsource/special-elite'; import '@fontsource/eb-garamond'; import '@fontsource/eb-garamond/600.css'; import '@fontsource/quicksand/500.css'; import '@fontsource/quicksand/700.css'; import '@fontsource/caveat'; import '@fontsource/fredoka/400.css'; import '@fontsource/fredoka/600.css';
import './index.css';
createRoot(document.getElementById('root')).render(<React.StrictMode><BrowserRouter><SettingsProvider><App /></SettingsProvider></BrowserRouter></React.StrictMode>);
