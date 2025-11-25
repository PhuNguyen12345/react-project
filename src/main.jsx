import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import PatientManager from './PatientManager.jsx'
import NCMS from './NCMS.jsx'
createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* <App /> */} 
    {/* <PatientManager></PatientManager> */}
    <NCMS></NCMS>
  </StrictMode>,
)
