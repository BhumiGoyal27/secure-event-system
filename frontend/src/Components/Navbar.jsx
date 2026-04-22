import { Link } from "react-router-dom";

function Navbar() {
  return (
    <div className="navbar">
      <h2>Secure System</h2>
      <div>
        <Link to="/">Home</Link>
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/logs">Logs</Link>
      </div>
    </div>
  );
}

export default Navbar;