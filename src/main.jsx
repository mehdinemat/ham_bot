import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './index.css';
import { ChakraProvider } from '@chakra-ui/react';
import { theme } from './components/theme';
import { loadConfig } from './config.jsx';

console.log('🔧 main.jsx is running...');

loadConfig().then(() => {
  console.log('🚀 Config loaded, rendering app...');

  const rootElement = document.getElementById('root');
  if (rootElement) {
    ReactDOM.createRoot(rootElement).render(
      <ChakraProvider theme={theme}>
        <App />
      </ChakraProvider>
    );
  } else {
    console.error('❌ Root element not found!');
  }
});
