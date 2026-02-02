import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
const HomePage = () => {
  const { isAuthenticated, user } = useAuth();

  return (
    <div className="home-container">
      <h1 className="home-title">PathGuard 🚀</h1>

      {!isAuthenticated ? (
        <>
          <p className="home-subtitle">
            Secure your paths. Please login or register.
          </p>

          <div className="home-actions">
            <Link to="/login" className="primary-btn"> Login </Link>
            <Link to="/signup" className="secondary-btn"> Signup </Link>
          </div>
        </>
      ) : (
        <>
          <p className="home-subtitle">
            Welcome back, <span>{user?.email}</span>
          </p>

          <div className="home-actions">
            <Link to="/projects" className="primary-btn"> Go to Projects </Link>
          </div>
        </>
      )}
    </div>
  );
};

export default HomePage;
