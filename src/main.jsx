import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import { ChakraProvider } from '@chakra-ui/react'
import { theme } from './components/theme'
import { loadConfig } from './config.jsx'

async function main() {
  await loadConfig();

  ReactDOM.createRoot(document.getElementById('root')).render(
    <ChakraProvider theme={theme}>
      <App />
    </ChakraProvider>
  );
}

main();
