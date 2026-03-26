import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { ClubesProvider } from './context/ClubesContext'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <ClubesProvider>
        <App />
      </ClubesProvider>
    </BrowserRouter>
  </StrictMode>,
)
