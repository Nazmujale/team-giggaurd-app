import { useEffect, useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from './assets/vite.svg'
// import heroImg from './assets/hero.png'
import { User, Power, ShieldCheck } from "lucide-react";
import './App.css'
import { Container,Nav, NavLink } from 'react-bootstrap';
import MainNav from './page-components/MainNav';
import { useLocation,Link, Outlet } from 'react-router-dom';

function App(){
  const location = useLocation(); // This detects the current URL path
  return(
    <div className="app-shell">
      {/* Optional Top Bar */}
    {/* <MainNav/> */}
    <div className='app-container'>
      <aside className='sidebar'>
        <div className='p-3'>
          <h5 className='logo-text'>GIG GUARD</h5>
          <p className="logo-subtext">On-Demand Insurance</p>
        </div>
        <Nav variant='pills' className='flex-column nav-menu'>
          <Nav.Link as={Link} to="/" active={location.pathname === '/'}>
          Dashboard
          </Nav.Link>
        <Nav.Link as={Link} to="/policy" active={location.pathname === '/policy'}>
          Policy Details
          </Nav.Link>
          <Nav.Link as={Link} to="/history" active={location.pathname === '/history'}>
          Work History
          </Nav.Link>
          <Nav.Link as={Link} to="/billing" active={location.pathname === '/billing'}>
          Billing Summary
          </Nav.Link>
        </Nav>
      </aside>
    <main className='main-content'>
  
      {/* Outlet tells React where to put Dashboard, Policy, or Workhistory */}
    <Outlet/>
 
  </main>
    </div>
</div>
  );
}
export default App;
