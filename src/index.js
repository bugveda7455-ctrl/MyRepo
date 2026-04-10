import React from 'react';
import ReactDOM from 'react-dom/client';
import './styles/globals.css';
import App from './App';
import { LanguageProvider } from './context/LanguageContext';
import { BillProvider } from './context/BillContext';
import { ThemeProvider } from './context/ThemeContext';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <ThemeProvider>
      <LanguageProvider>
        <BillProvider>
          <App />
        </BillProvider>
      </LanguageProvider>
    </ThemeProvider>
  </React.StrictMode>
);