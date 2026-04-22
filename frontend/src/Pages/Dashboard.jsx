import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import "../App.css";

function Dashboard() {

  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: ""
  });

  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [step, setStep] = useState(0);
  const [runFlow, setRunFlow] = useState(false);
  const [users, setUsers] = useState([]);
  const [userCount, setUserCount] = useState(0);

  // ✅ Protect Dashboard
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/login");
    }
  }, []);

  // ✅ Fetch users with token
  const fetchUsers = () => {
    const token = localStorage.getItem("token");

    fetch("http://localhost:8080/users", {
      headers: {
        Authorization: "Bearer " + token
      }
    })
      .then(res => res.json())
      .then(data => {
        setUsers(data);
        setUserCount(data.length);
      })
      .catch(() => console.log("Error fetching users"));
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // Logs
  const addLog = (text) => {
    setLogs((prev) => {
      const stored = JSON.parse(localStorage.getItem("logs")) || [];
      const updated = [...stored, text];
      localStorage.setItem("logs", JSON.stringify(updated));
      return updated;
    });
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // ✅ Create user with token
  const handleSubmit = async (e) => {
    e.preventDefault();
    setRunFlow(true);
    setLoading(true);

    const token = localStorage.getItem("token");

    addLog("🟡 Frontend sending request...");

    try {
      const res = await fetch("http://localhost:8080/users", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: "Bearer " + token
        },
        body: JSON.stringify(form)
      });

      if (!res.ok) throw new Error();

      setStep(1);

      setTimeout(() => {
        addLog("🔵 Backend processing...");
        setStep(2);
      }, 500);

      setTimeout(() => {
        addLog("🟣 RabbitMQ queueing...");
        setStep(3);
      }, 1000);

      setTimeout(() => {
        addLog("🟢 Consumer executed!");
        setStep(4);
        setLoading(false);
        setSuccess(true);

        setForm({
          name: "",
          email: "",
          password: ""
        });

        fetchUsers();

        setTimeout(() => {
          setSuccess(false);
          setStep(0);
          setRunFlow(false);
        }, 2000);
      }, 1500);

    } catch {
      addLog("❌ Backend error");
      setLoading(false);
    }
  };

  // ✅ Delete user with token
  const handleDelete = (id) => {
    const token = localStorage.getItem("token");

    fetch(`http://localhost:8080/users/${id}`, {
      method: "DELETE",
      headers: {
        Authorization: "Bearer " + token
      }
    })
      .then(() => fetchUsers())
      .catch(() => console.log("Delete failed"));
  };

  return (
    <div className="dashboard">

      {/* Sidebar */}
      <div className="sidebar">
        <h2>System</h2>
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/logs">Logs</Link>
      </div>

      {/* Main */}
      <div className="main">
        <div className="main-content">

          {/* Header */}
          <div className="header">
            <h2>Dashboard</h2>
            <p>Monitor your event-driven system</p>
          </div>

          {/* Stats */}
          <div className="stats">
            <div className="stat">Users: {userCount}</div>
            <div className="stat">Queue Active</div>
            <div className="stat">System Healthy</div>
          </div>

          {/* Form */}
          <div className="section">
            <h3>Create User</h3>

            {success && (
              <p style={{ color: "#22c55e", marginBottom: "10px" }}>
                User created successfully
              </p>
            )}

            <form onSubmit={handleSubmit}>
              <input name="name" value={form.name} placeholder="Name" onChange={handleChange} required />
              <input name="email" value={form.email} placeholder="Email" onChange={handleChange} required />
              <input name="password" value={form.password} type="password" placeholder="Password" onChange={handleChange} required />

              <button type="submit" disabled={loading}>
                {loading ? "Creating..." : "Create User"}
              </button>
            </form>
          </div>

          {/* Flow */}
          <div className="section">
            <h3>System Flow</h3>

            <div className="flow">
              <div className={`node ${step >= 1 ? "active" : ""}`}>Frontend</div>
              <div className="arrow">→</div>
              <div className={`node ${step >= 2 ? "active" : ""}`}>Backend</div>
              <div className="arrow">→</div>
              <div className={`node ${step >= 3 ? "active" : ""}`}>RabbitMQ</div>
              <div className="arrow">→</div>
              <div className={`node ${step >= 4 ? "active" : ""}`}>Consumer</div>
            </div>
          </div>

          {/* Logs */}
          <div className="section logs">
            <h3>Activity Logs</h3>

            {logs.map((log, index) => (
              <p key={index}>{log}</p>
            ))}
          </div>

        </div>

        {/* Users Table */}
        <div className="section">
          <h3>Users</h3>

          {users.length === 0 ? (
            <p>No users yet</p>
          ) : (
            <table className="user-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {users.map(user => (
                  <tr key={user.id}>
                    <td>{user.id}</td>
                    <td>{user.name}</td>
                    <td>{user.email}</td>

                    <td>
                      <button
                        className="delete-btn"
                        onClick={() => handleDelete(user.id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

        </div>
      </div>
    </div>
  );
}

export default Dashboard;