<<<<<<< HEAD
import { useEffect, useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from './assets/vite.svg'
// import heroImg from './assets/hero.png'
import { User, Power, ShieldCheck } from "lucide-react";
import { Link } from 'react-router-dom';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
=======
import { useState } from 'react'

>>>>>>> 810ab3f9b04fcf7031cb81a8a83842ea3652faa2
import './App.css'
import BillingSummary from './pages/BillingSummary';
import PolicyDetailPage from './pages/PolicyDetailPage';
import ProfilePage from './pages/ProfilePage';

<<<<<<< HEAD
const Dashboard=()=>{
  const [isActive,setIsActive]=useState(true);// default to  active as per my image
  const [seconds, setSeconds]= useState(15158);// 04:12:38 in seconds

  useEffect(()=>{
    let interval=null;
    if(isActive){
      interval=setInterval(()=>{
        setSeconds((prev)=> prev+1);
      },1000);
    }
    return()=>clearInterval(interval);
  },[isActive]);

  // Convert seconds to HH:MM:SS
  const formatTime = (total) => {
    const h = Math.floor(total / 3600).toString().padStart(2, '0');
    const m = Math.floor((total % 3600) / 60).toString().padStart(2, '0');
    const s = (total % 60).toString().padStart(2, '0');
    return { h, m, s };
  };

  const time = formatTime(seconds);

  return (
    <div className="app-container"style={{ display: 'flex', minHeight: '100vh' }}>
      
      {/* Sidebar Navigation */}
       <aside className="sidebar">
        <div className="logo-section">
          <h1 className="logo-text">Gig Guard</h1>
          <p className="logo-subtext">On-Demand Insurance</p>
        </div>
            {/* DASHBOARDS PROPERTIES */}
        <nav className="nav-menu">
          <div className="nav-item active">Dashboard</div>
          <Link to ="/policyDetailPage" className='nav-item'>Policy Details</Link>
          <div className="nav-item ">Work History</div>
          <Link to="/billingSummary" className="nav-item">
  Billing
</Link>
        </nav>
        </aside>
                {/* MAIN CONTENT AREA */}
                <main className="main-content" style={{ flex: 1 ,backgroundColor: '#f8fafc' }}>
                  {/* GLOBAL HEADER - This stays visible regardless of the route */}
                 <header className='top-bar' style={{ display: 'flex', justifyContent: 'flex-end', padding: '20px 40px' }}>
                 <Link to="/profilePage" style={{ textDecoration: 'none', color: 'inherit' }}>
                 <div className='user-profile' style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
                    <User size={20} color="#555" />
                     <span>Alice</span>
                     </div>
                     </Link>
                   </header>                
                  <Routes>
                    {/* This route shows your main dashboard timer */}
                      <Route path="/" element={<>
                   <section className={`status-card ${isActive ? 'active' : 'inactive'}`}>
                    <div className='status-header'>
                      <div className='toggle-switch' onClick={()=>setIsActive(!isActive)}>
                        <div className={`toggle-bead ${isActive ? 'right' : 'left'}`}></div>
                       </div>
                      <span className='insured-label'>Insured status</span>
                    </div>
                    <div className="hero-section">
                      <h2 className="status-title">
                        {isActive ? 'YOUR COVERAGE IS ACTIVE.' : 'YOUR COVERAGE IS INACTIVE'}
                      </h2>
                      <div className="timer-display">
              <div className="timer-group">
                <span className="time-val">{time.h}</span>
                <span className="time-label">hours</span>
              </div>
              <span className="timer-separator">:</span>
              <div className="timer-group">
                <span className="time-val">{time.m}</span>
                <span className="time-label">minutes</span>
              </div>
              <span className="timer-separator">:</span>
              <div className="timer-group">
                <span className="time-val">{time.s}</span>
                <span className="time-label">seconds</span>
              </div>
            </div>
            <button className="stop-button" onClick={() => setIsActive(false)}>
              <span className="stop-label">STOP WORK</span>
              <div className="pause-icon">
                <span></span>
                <span></span>
              </div>
            </button>
                    </div>
                   </section>
                   </>
                   }/>
                  
          <Route path ="/profilePage" element={<ProfilePage />} />
          <Route path="/billingSummary" element={<BillingSummary />} />
          <Route path = "/policyDetailPage" element={<PolicyDetailPage/>}/>

                </Routes>
                </main>
                </div>
                  
                
  );
};

export default Dashboard;
=======
function App() {
  
  return (
    <>
      
    </>
  )
}

export default App
>>>>>>> 810ab3f9b04fcf7031cb81a8a83842ea3652faa2
