import { useEffect, useState } from "react";

const calculateDuration = (start, end, status) => {
    if (status === 'ACTIVE') return "Ongoing";
    if (!start || !end) return "N/A";

    const startTime = new Date(start);
    const endTime = new Date(end);
    const diffInSeconds = Math.floor((endTime - startTime) / 1000);

    const hours = Math.floor(diffInSeconds / 3600);
    const minutes = Math.floor((diffInSeconds % 3600) / 60);
    const seconds = diffInSeconds % 60;

    // Returns format: 02h 15m 05s
    let result = "";
    if (hours > 0) result += `${hours}h `;
    if (minutes > 0 || hours > 0) result += `${minutes}m `;
    result += `${seconds}s`;
    
    return result;
};
const Workhistory = () => {
    const [history, setHistory] = useState([]);
    const userId = 2;

    // FIX 1: Added missing closing brace '}' for this function
    const getStatusBadge = (status) => {
        switch(status) {
            case 'ACTIVE': return 'bg-primary';
            case 'AUTO_STOPPED': return 'bg-danger';
            case 'COMPLETED_WITH_BONUS': return 'bg-info';
            default: return 'bg-success';
        }
    }; // Bracket was missing here

    useEffect(() => {
        fetch(`http://localhost:8080/api/sessions/user/${userId}`)
            .then(res => res.json())
            .then(data => setHistory(data));
    }, []);

    return (
        <div className="p-4">
            <h3>Work History</h3>
            <table className="table table-hover mt-3">
                <thead className="table-light">
                    <tr>
                        <th>Date</th>
                        <th>Policy</th>
                        <th>Duration</th>
                        <th>Cost</th>
                        <th>Status</th>
                    </tr>
                </thead>
                <tbody>
                    {history.map(session => (
                        <tr key={session.id}>
                            <td>{new Date(session.startTime).toLocaleDateString('en-IE')}</td>
                            <td>{session.policyNumber}</td>
                            {/* UPDATED DURATION COLUMN */}
                            <td>
                             {calculateDuration(session.startTime, session.endTime, session.status)}
                            </td>

                            <td>${session.totalCost.toFixed(2)}</td>
                            <td>
                                {/* FIX 3: Use the getStatusBadge function to change colors dynamically */}
                                <span className={`badge ${getStatusBadge(session.status)}`}>
                                    {session.status.replace('_',' ')}
                                </span>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default Workhistory;