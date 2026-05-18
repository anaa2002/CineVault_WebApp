import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { Link, useNavigate } from "react-router-dom";

function LoginPage() {
  const { login } = useAuth();
  const [userForm, setUserForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  function handleChange(e) {
    const { name, value } = e.target;
    setUserForm((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    try {
      await login(userForm);
      navigate("/");
    } catch (error) {
      setError(error.response?.data?.message || "Login failed.");
    }
  }

  return (
    <main className="auth-page">
      <section className="auth-card">
        <h1 className="auth-logo">CineVault</h1>
        <h2 className="auth-title">Welcome back</h2>
        <p className="auth-subtitle">Step into your private cinema archive.</p>

        {error && <p className="auth-error">{error}</p>}

        <form className="auth-form" onSubmit={handleSubmit}>
          <input
            className="auth-input"
            name="email"
            type="email"
            placeholder="Email"
            value={userForm.email}
            onChange={handleChange}
          />

          <input
            className="auth-input"
            name="password"
            type="password"
            placeholder="Password"
            value={userForm.password}
            onChange={handleChange}
          />

          <button className="auth-button" type="submit">
            Login
          </button>
        </form>

        <p className="auth-footer">
          No account? <Link to="/signup">Sign up</Link>
        </p>
      </section>
    </main>
  );
}

export default LoginPage;
