import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const LoginPage = () => {
  const { login, loading, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (isAuthenticated) {
      navigate("/projects");
    }
  }, [isAuthenticated, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!email || !password) {
      setError("All fields are required");
      return;
    }

    try {
      await login(email, password);
      navigate("/projects");
    } catch (err) {
      setError(err.message || "Login failed");
    }
  };

  return (
    <div className="login-container" id="loginContainer">
      <h2 className="login-heading" id="loginHeading">
        Login
      </h2>

      <form
        className="login-form"
        id="loginForm"
        onSubmit={handleSubmit}
      >
        <input
          className="login-input"
          id="emailInput"
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          className="login-input"
          id="passwordInput"
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        {error && (
          <p className="login-error" id="loginError">
            {error}
          </p>
        )}

        <button
          className="login-btn"
          id="loginBtn"
          disabled={loading}
        >
          {loading ? "Logging in..." : "Login"}
        </button>
      </form>

      <p className="login-footer" id="loginFooter">
        Don’t have an account?{" "}
        <Link to="/signup" className="login-link" id="signupLink">
          Signup
        </Link>
      </p>
    </div>
  );
};

export default LoginPage;
