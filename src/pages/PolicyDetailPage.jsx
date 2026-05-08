
import { useEffect,useState } from "react";
import { ShieldCheck, User, Briefcase, Calendar, DollarSign } from 'lucide-react';
import '../PolicyDetailPage.css';
const PolicyDetailPage = () =>
{
   const [policy, setPolicy] = useState(null);
   const [loading, setLoading] = useState(true);
   const userId = 1; // This would typically come from your Auth context

    useEffect(()=>{
    fetch(`http://localhost:8080/api/policy/policyDetail/${userId}`)
           
            .then((res)=>res.json())
            .then((data)=>{
                setPolicy(data);
                setLoading(false);   
            })
            .catch((err)=>
            {
        console.error("Policy Fetch Error:", err);
        setLoading(false);
            });
    },[userId]);

    if(loading) return <div className="loading-state">Loading Policy Information...</div>;
    if (!policy) return <div className="error-state">No active policy found for this user.</div>;
    
    return (

      <div className="policy-page">
      <div className="policy-wrapper">
       <header className="page-header">
       <h1>Policy Details</h1>
       <p>Your active insurance coverage and rate information.</p>
       </header>

      <div className="policy-card">

       <div className="policy-status-banner">
       <ShieldCheck size={20}/>
       <span>Active Coverage</span>
       </div>

         <div className="policy-content">
            {/* Header Info */}
            <div className="policy-main-info">
              <div className="info-group">
                <label>Policy Number</label>
                <h2>{policy.policyNumber}</h2>
              </div>
              <div className="rate-badge">
                <DollarSign size={18} />
                <span>${policy.hourlyRate}/hr</span>
              </div>
            </div>

            <hr className="divider" />

            {/* Detail Grid */}
            <div className="details-grid">
              <div className="detail-item">
                <User className="detail-icon" />
                <div>
                  <span className="detail-label">Insured Name</span>
                  <span className="detail-value">{policy.userName}</span>
                </div>
              </div>

              <div className="detail-item">
                <Briefcase className="detail-icon" />
                <div>
                  <span className="detail-label">Occupation</span>
                  <span className="detail-value">{policy.occupation}</span>
                </div>
              </div>

              <div className="detail-item">
                <Calendar className="detail-icon" />
                <div>
                  <span className="detail-label">Start Date</span>
                  <span className="detail-value">
                    {new Date(policy.startDate).toLocaleDateString()}
                  </span>
                </div>
              </div>

              <div className="detail-item">
                <Calendar className="detail-icon" />
                <div>
                  <span className="detail-label">End Date</span>
                  <span className="detail-value">
                    {new Date(policy.endDate).toLocaleDateString()}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="policy-footer">
            <p>This policy is valid for on-demand gig work within the specified occupation only.</p>
          </div>
        </div>
      </div>
    </div>
  );
};
export default PolicyDetailPage;