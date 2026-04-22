import { useEffect, useState } from "react";

function Logs() {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://localhost:8080/events")
      .then((res) => res.json())
      .then((data) => {
        setLogs(data.reverse()); // latest first
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching logs:", err);
        setLoading(false);
      });
  }, []);

  return (
    <div className="main-content">
      
      {/* Header */}
      <div className="header">
        <h2>Logs</h2>
        <p>Real-time system activity</p>
      </div>

      {/* Logs Section */}
      <div className="section logs">

        {loading ? (
          <p>Loading logs...</p>
        ) : logs.length === 0 ? (
          <p>No logs yet</p>
        ) : (
          logs.map((log) => (
            <div key={log.id} className="log-item">
              <p>🟢 {log.message}</p>
              <small>{new Date(log.timestamp).toLocaleString()}</small>
            </div>
          ))
        )}

      </div>

    </div>
  );
}

export default Logs;