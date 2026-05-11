import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

import 'bootstrap/dist/css/bootstrap.min.css';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';

import Policy from './pages/Policy.jsx';
import Dashboard from './pages/Dashboard.jsx';
import Workhistory from './pages/Workhistory.jsx';
import BillingSummary from './pages/BillingSummary.jsx';



const router=createBrowserRouter([
  {
    path:'/',
    element:<App/>,// The shell containing MainNav and Outlet
    children:[
      {index: true, element:<Dashboard/>},//opens by default
      {path: 'policy',element:<Policy/>},
      {path: 'history',element:<Workhistory/>},
      {path: 'billing',element:<BillingSummary/>},
    ]
  }
])
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router}/>
  </StrictMode>,
)
