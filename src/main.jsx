import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { IndexContext } from './context/IndexContext.jsx'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <IndexContext>
      <App />
    </IndexContext>
  </StrictMode>,
)
