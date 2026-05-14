import { useEffect, useState } from 'react';
import { User } from "lucide-react";
import { Dropdown } from 'react-bootstrap'; // Added this so the code doesn't crash  
import '../App.css';


  const Dashboard=()=>{

  const USER_ID=2;//  this is user id from user table 
  const POLICY_NUMBER="POL-123";

  const [isActive,setIsActive]=useState(false);// default toggle inactive
  const [seconds, setSeconds]= useState(0);// starting from 0 sec
  const [currentSessionId, setCurrentSessionId]=useState(null);

  

  const[startTimeStamp,setStartTimeStamp]=useState(null);
  const[isPending,setIsPending]=useState(false);

  const [userData, setUserData] = useState(null); // New state for profile info
 


  // 1. PERSISTENCE: Check localStorage when the app first loads
  useEffect(() => {
    const savedStart = localStorage.getItem('sessionStart');
    const savedId = localStorage.getItem('currentSessionId');
    
    if (savedStart && savedId) {
      setStartTimeStamp(parseInt(savedStart));
      setCurrentSessionId(parseInt(savedId));
      setIsActive(true);
      
      // Calculate initial seconds immediately
      const elapsed = Math.floor((Date.now() - parseInt(savedStart)) / 1000);
      setSeconds(elapsed);
    }
  }, []);

  

  // 3. TIMER DISPLAY: Updates the 00:00:00 every second
  useEffect(() => {
    let interval = null;
    if (isActive && startTimeStamp) {
      interval = setInterval(() => {
        const now = Date.now();
        const elapsedSeconds = Math.floor((now - startTimeStamp) / 1000);
        setSeconds(elapsedSeconds);
      // FRONTEND SAFETY LIMIT (Match your 3-minute test)
      // This will stop the timer at the exact second locally
      if (elapsedSeconds >= 180) { 
        console.log("Frontend limit reached. Stopping UI...");
        stopUI(); // Call a helper to reset the states
      }
    }, 1000);
}
    return () => clearInterval(interval);
  }, [isActive, startTimeStamp]);// Keep Dependencies


  // Helper function to keep code clean
const stopUI = () => {
  localStorage.removeItem('sessionStart');
  localStorage.removeItem('currentSessionId');
  setIsActive(false);
  setStartTimeStamp(null);
  setCurrentSessionId(null);
  setSeconds(0);
};

// 2. POLLING: Sync with Backend (Checks if scheduler auto-stopped the session)
useEffect(() => {
  let statusCheck = null;

  if (isActive && currentSessionId) {
    statusCheck = setInterval(async () => {
      try {
        // We call your existing GET endpoint for this specific user
        const response = await fetch(`http://localhost:8080/api/sessions/user/${USER_ID}`);
        if (response.ok) {
          const sessions = await response.json();
          // Find our current session in the list
          const currentSession = sessions.find(s => s.id === currentSessionId);
          
          // If the session is no longer ACTIVE in the DB, stop the React timer
          if (currentSession && currentSession.status !== 'ACTIVE') {
            console.log("Backend stopped this session. Syncing frontend...");
            
            localStorage.removeItem('sessionStart');
            localStorage.removeItem('currentSessionId');
            
            setIsActive(false);
            setStartTimeStamp(null);
            setCurrentSessionId(null);
            setSeconds(0);
          }
        }
      } catch (error) {
        console.error("Status check failed:", error);
      }
    }, 3000); // Checks every 3 seconds
  }

  return () => clearInterval(statusCheck);
}, [isActive, currentSessionId]);

// Fetch user details for the profile dropdown
  useEffect(() => {
    fetch(`http://localhost:8080/api/policies/user/${USER_ID}`)
      .then(res => res.json())
      .then(data => setUserData(data))
      .catch(err => console.error("Profile fetch error:", err));
  }, []);

  const handleToggle= async()=>{
    if(isPending)return; // stop if already processing
    setIsPending(true);
    if(!isActive){
      //  Popup Confirmation
     if(window.confirm("Do you like to start?")){
    
      try{
        //  Call Backend Start Endpoint
        const response=await fetch(`http://localhost:8080/api/sessions/start?userId=${USER_ID}&policyNumber=${POLICY_NUMBER}`,{
          method: 'POST'
        });
        
        if(response.ok){
        const data=await response.json();
        const now = Date.now();
                    
        //     // Persist to localStorage and State
        localStorage.setItem('sessionStart', now);
        localStorage.setItem('currentSessionId', data.id);
        
        
        
        setCurrentSessionId(data.id);// // Note: data.id is the actual ID from MySQL
        setStartTimeStamp(now);
        setIsActive(true); // turns toggle on
        setSeconds(0);// reset timer for new session
        }
      }catch(error){
        console.error("Failed to start session:",error);
      }
      
    }
    }else{
      // call Backed stop endpoint

      try{
        const response = await fetch(`http://localhost:8080/api/sessions/stop/${currentSessionId}`,{
          method: 'POST'
        });
        if(response.ok){
          localStorage.removeItem('sessionStart');
          localStorage.removeItem('currentSessionId');

        setIsActive(false); //moves toggle back
        setCurrentSessionId(null);
        setStartTimeStamp(null);
        setSeconds(0);
       
        }
      }catch(error){
        console.error("Failed to stop session:", error);
      }
    }
    setIsPending(false);
  };

  // Convert seconds to HH:MM:SS
  const formatTime = (total) => {
    const h = Math.floor(total / 3600).toString().padStart(2, '0');
    const m = Math.floor((total % 3600) / 60).toString().padStart(2, '0');
    const s = (total % 60).toString().padStart(2, '0');
    return { h, m, s };
  };

  const time = formatTime(seconds);

  return (
        <>
{/* //    <main className="main-content"> */}
      <header className='top-bar d-flex justify-content-end p-3'>
  <Dropdown align="end">
    <Dropdown.Toggle variant="link" id="dropdown-profile" className="p-0 text-decoration-none shadow-none">
      <div className='user-profile'>
        <div className='user-avatar'>
          <User size={20} color="#555" />
        </div>
        <span>{userData ? userData.userName : 'Sindhu V.V'}</span>
      </div>
    </Dropdown.Toggle>

    <Dropdown.Menu className="profile-dropdown-menu">
      <div className="profile-dropdown-header">User Profile</div>
      
      {userData ? (
        <>
          <div className="profile-info-item">
            <span className="profile-info-label">Full Name</span>
            <span className="profile-info-value">{userData.userName}</span>
          </div>
          
          <div className="profile-info-item">
            <span className="profile-info-label">Occupation</span>
            <span className="profile-info-value">{userData.occupation}</span>
          </div>
          
          <div className="profile-info-item">
            <span className="profile-info-label">Active Policy</span>
            <span className="profile-policy-badge">{userData.policyNumber}</span>
          </div>
        </>
      ) : (
        <div className="text-center py-2 text-muted">Loading profile...</div>
      )}

      <Dropdown.Item href="#logout" className="logout-link px-0">
        Logout
      </Dropdown.Item>
    </Dropdown.Menu>
  </Dropdown>
</header>

      <section className={`status-card ${isActive ? 'active' : 'inactive'}`}>
        <div className='status-header'>
          <div className='toggle-switch' onClick={handleToggle}>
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
          {/* {isActive && (
            <button className="stop-button" onClick={handleToggle}>
              <span className="stop-label">STOP WORK</span>
            </button>
          )} */}
        </div>
      </section>
    </>
    );
    };
export default Dashboard;