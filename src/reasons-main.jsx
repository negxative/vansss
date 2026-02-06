import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import Reasons from './Reasons.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Reasons />
  </StrictMode>,
)
