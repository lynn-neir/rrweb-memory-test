import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App-iframe.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
