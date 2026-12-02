import React from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/comfortaa'
import '@fontsource-variable/cairo'
import './i18n'
import App from './App'
import './style.css'
createRoot(document.getElementById('root')!).render(<React.StrictMode><App /></React.StrictMode>)
