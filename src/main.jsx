/**
 * @fileoverview Application entry point. Mounts the React root into the #root
 * DOM node provided by index.html. Wraps the app in StrictMode to surface
 * potential issues during development.
 * @module main
 * @author Simon Rundell
 * @license CC-BY-NC-SA-4.0
 */

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './App.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
