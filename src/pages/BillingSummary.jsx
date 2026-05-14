import React, { useEffect, useState } from 'react';
import { CreditCard, Clock, Calendar, CheckCircle } from 'lucide-react';
import '../BillingSummary.css'; // Importing the separate CSS file

const BillingSummary = () => {
  const [billingData, setBillingData] = useState(null);
  const [loading, setLoading] = useState(true);

  // Example ID - this should come from your login session/context
  const userId = 2;

  useEffect(() => {
    fetch(`http://localhost:8080/api/billing/user/${userId}`)
      .then((res) => res.json())
      .then((data) => {
        setBillingData(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching billing:", err);
        setLoading(false);
      });
  }, [userId]);

  if (loading) return <div className="loading-state">Loading your billing details...</div>;
  if (!billingData) return <div className="error-state">No billing data found.</div>;

  return (
    <div className="billing-page">
      <div className="billing-wrapper">
        <header className="page-header">
          <h1>Billing Summary</h1>
          <p>Detailed overview of your insurance sessions and earnings.</p>
        </header>

        {/* Top Summary Cards */}
        <section className="summary-section">
          <div className="summary-card">
            <div className="icon-box blue-bg">
              <CreditCard size={24} color="#2563eb" />
            </div>
            <div className="card-text">
              <span className="label">Total Amount</span>
              <span className="value">€{billingData.totalAmount.toFixed(2)}</span>
            </div>
          </div>

          <div className="summary-card">
            <div className="icon-box green-bg">
              <Clock size={24} color="#16a34a" />
            </div>
            <div className="card-text">
              <span className="label">Total Hours</span>
              <span className="value">{billingData.totalHours}h</span>
            </div>
          </div>

          <div className="summary-card">
            <div className="icon-box purple-bg">
              <Calendar size={24} color="#7c3aed" />
            </div>
            <div className="card-text">
              <span className="label">Total Sessions</span>
              <span className="value">{billingData.totalSessions}</span>
            </div>
          </div>
        </section>

        {/* History Table */}
        <section className="history-section">
          <h2 className="section-title">Session History</h2>
          <div className="table-container">
            <table className="custom-table">
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Policy No.</th>
                  <th>Status</th>
                  <th>Cost</th>
                </tr>
              </thead>
              <tbody>
                {billingData.sessions.map((session) => (
                  <tr key={session.id}>
                    <td>{new Date(session.startTime).toLocaleDateString()}</td>
                    <td className="policy-cell">{session.policyNumber || "GIG-7721"}</td>
                    <td>
                      <span className="status-pill">
                        <CheckCircle size={12} /> {session.status}
                      </span>
                    </td>
                    <td className="cost-cell">€{session.totalCost.toFixed(2)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  );
};

export default BillingSummary;