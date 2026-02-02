import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const { isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };

  return (
    <nav className="nav-container">
      <h3 className="nav-heading">PathGuard</h3>

      <div className="nav-links">
        <Link to="/">Home</Link>

        {isAuthenticated && (
          <>
            <Link to="/projects">Projects</Link>
            <Link to="/profile">Profile</Link>
            <button id="logoutBTN" onClick={handleLogout}>Logout</button>
          </>
        )}

        {!isAuthenticated && (
          <>
            <Link to="/login">Login</Link>
            <Link to="/signup">Signup</Link>
          </>
        )}
      </div>
    </nav>
  );
};



export default Navbar;
