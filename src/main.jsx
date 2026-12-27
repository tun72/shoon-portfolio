import React from 'react'
import { createRoot } from 'react-dom/client'
import { IconContext } from 'react-icons'
import '@fontsource-variable/dm-sans'
import '@fontsource-variable/outfit'
import App from './App'
import './styles.css'
import './motion.css'

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <IconContext.Provider value={{ attr: { 'aria-hidden': 'true' } }}>
      <App />
    </IconContext.Provider>
  </React.StrictMode>,
)
