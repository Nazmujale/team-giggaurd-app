import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Dashboard from './pages/Dashboard.jsx'
import { BrowserRouter, Routes, Route } from 'react-router-dom';

createRoot(document.getElementById('root')).render(
  <StrictMode>
<<<<<<< HEAD
    <BrowserRouter>
     <App />
    </BrowserRouter>
   
=======
    <App />
    <div> GigGaurd for Freelancer </div>
>>>>>>> 810ab3f9b04fcf7031cb81a8a83842ea3652faa2
  </StrictMode>,
)
